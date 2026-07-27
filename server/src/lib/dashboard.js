export function buildDashboard(state) {
  const forecasts = state.automation?.forecasts || [];
  const reorders = state.automation?.reorders || [];
  const shipments = state.shipments || [];
  const stockValue = state.inventory.reduce((sum, item) => sum + item.stock * (item.unitWeight * 18 + 40), 0);
  const lowStock = state.inventory.filter((item) => {
    const forecast = forecasts.find((entry) => entry.sku === item.sku);
    return forecast ? item.stock < forecast.reorderPoint : item.stock < item.safetyStock * 2;
  });
  const allocated = shipments.reduce((sum, shipment) => sum + shipment.allocatedUnits, 0);
  const capacity = shipments.reduce((sum, shipment) => sum + shipment.capacityUnits, 0);
  const fillRate = forecasts.length
    ? Math.round(
        forecasts.reduce((sum, forecast) => {
          const item = state.inventory.find((entry) => entry.sku === forecast.sku);
          return sum + Math.min(1, item.stock / Math.max(1, forecast.forecast));
        }, 0) / forecasts.length * 100
      )
    : 91;

  return {
    warehouse: state.warehouses[0],
    metrics: {
      activeSkus: state.inventory.length,
      lowStock: lowStock.length,
      fillRate,
      dispatchUtilization: capacity ? Math.round((allocated / capacity) * 100) : 0,
      stockValue: Math.round(stockValue),
      openOrders: state.orders.filter((order) => order.status !== "dispatched").length
    },
    categoryMix: Object.values(
      state.inventory.reduce((acc, item) => {
        acc[item.category] ||= { category: item.category, stock: 0, capacity: 0 };
        acc[item.category].stock += item.stock;
        acc[item.category].capacity += item.capacity;
        return acc;
      }, {})
    ),
    riskTimeline: forecasts.map((forecast, index) => ({
      day: `D+${index + 1}`,
      demand: forecast.forecast,
      risk: forecast.riskScore
    })),
    reorders,
    events: state.events
  };
}
