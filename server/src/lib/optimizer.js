import axios from "axios";

const PYTHON_URL = process.env.PYTHON_OPTIMIZER_URL || "http://localhost:8000";

function localForecast(item, demandMultiplier) {
  const history = item.demandHistory || [0];
  const weighted = history.reduce((sum, value, index) => sum + value * (index + 1), 0);
  const divisor = history.reduce((sum, _, index) => sum + index + 1, 0);
  return Math.round((weighted / divisor) * (demandMultiplier / 100));
}

function localPlan(payload) {
  const { inventory, routes, policy } = payload;
  const demandMultiplier = Number(policy.demandMultiplier || 100);
  const serviceLevel = Number(policy.serviceLevel || 92);
  const globalLeadTime = Number(policy.leadTimeDays || 4);

  const forecasts = inventory.map((item) => {
    const forecast = localForecast(item, demandMultiplier);
    const leadTime = Math.max(globalLeadTime, item.leadTimeDays || globalLeadTime);
    const buffer = 1 + (serviceLevel - 80) / 100;
    const reorderPoint = Math.ceil(forecast * leadTime + item.safetyStock * buffer);
    const riskScore = Math.min(100, Math.round((reorderPoint / Math.max(1, item.stock)) * 45));
    return {
      sku: item.sku,
      name: item.name,
      forecast,
      reorderPoint,
      riskScore,
      daysOfCover: Number((item.stock / Math.max(1, forecast)).toFixed(1))
    };
  });

  const reorders = forecasts
    .map((forecast) => {
      const item = inventory.find((entry) => entry.sku === forecast.sku);
      const target = Math.min(item.capacity, forecast.reorderPoint + forecast.forecast * 5);
      return {
        sku: forecast.sku,
        name: forecast.name,
        supplier: item.supplier,
        qty: Math.max(0, Math.ceil(target - item.stock)),
        reason: forecast.daysOfCover < globalLeadTime ? "Critical cover gap" : "Reorder point reached"
      };
    })
    .filter((entry) => entry.qty > 0)
    .sort((a, b) => b.qty - a.qty);

  const dispatchWaves = routes.map((route) => {
    const picks = forecasts
      .map((forecast) => {
        const item = inventory.find((entry) => entry.sku === forecast.sku);
        const demand = Math.round(forecast.forecast * route.demandShare);
        const available = Math.max(0, item.stock - item.safetyStock);
        return { sku: item.sku, name: item.name, zone: item.zone, qty: Math.min(available, demand) };
      })
      .filter((pick) => pick.qty > 0)
      .sort((a, b) => b.qty - a.qty);

    let remaining = route.capacityUnits;
    const cappedPicks = [];
    for (const pick of picks) {
      if (remaining <= 0) break;
      const qty = Math.min(pick.qty, remaining);
      cappedPicks.push({ ...pick, qty });
      remaining -= qty;
    }

    const allocatedUnits = cappedPicks.reduce((sum, pick) => sum + pick.qty, 0);
    return {
      routeId: route.id,
      routeName: route.name,
      priority: route.priority,
      distanceKm: route.distanceKm,
      etaMinutes: Math.round(30 + route.distanceKm * 1.8),
      capacityUnits: route.capacityUnits,
      allocatedUnits,
      utilization: Math.round((allocatedUnits / route.capacityUnits) * 100),
      picks: cappedPicks
    };
  });

  return {
    engine: "node-fallback",
    forecasts,
    reorders,
    dispatchWaves,
    insights: [
      `${reorders.length} SKUs need replenishment under current service policy.`,
      `${dispatchWaves.filter((wave) => wave.priority === "urgent").length} urgent routes were prioritized.`,
      "Python service was unavailable, so the API used the built-in optimizer fallback."
    ]
  };
}

export async function optimizePlan(payload) {
  try {
    const response = await axios.post(`${PYTHON_URL}/optimize`, payload, { timeout: 2500 });
    return response.data;
  } catch {
    return localPlan(payload);
  }
}
