import { inventory, orders, routes, warehouses } from "../data/seed.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

let state = {
  warehouses: clone(warehouses),
  inventory: clone(inventory),
  orders: clone(orders),
  routes: clone(routes),
  shipments: [],
  events: [
    {
      id: "EVT-1000",
      type: "system",
      message: "Demo data loaded and automation engine is ready.",
      createdAt: new Date().toISOString()
    }
  ],
  automation: null
};

export function getState() {
  return clone(state);
}

export function resetState() {
  state = {
    warehouses: clone(warehouses),
    inventory: clone(inventory),
    orders: clone(orders),
    routes: clone(routes),
    shipments: [],
    events: [],
    automation: null
  };
  addEvent("system", "Warehouse state reset to seeded demo data.");
  return getState();
}

export function updateInventoryStock(sku, delta, reason = "Manual adjustment") {
  const item = state.inventory.find((entry) => entry.sku === sku);
  if (!item) return null;
  item.stock = Math.max(0, Math.min(item.capacity, item.stock + Number(delta)));
  addEvent("inventory", `${sku} adjusted by ${delta} units. ${reason}`);
  return clone(item);
}

export function applyAutomation(plan, policy) {
  state.automation = {
    ...plan,
    policy,
    ranAt: new Date().toISOString()
  };

  const reservationBySku = new Map();
  for (const wave of plan.dispatchWaves || []) {
    for (const pick of wave.picks || []) {
      reservationBySku.set(pick.sku, (reservationBySku.get(pick.sku) || 0) + pick.qty);
    }
  }

  state.inventory = state.inventory.map((item) => {
    const reserved = reservationBySku.get(item.sku) || 0;
    return {
      ...item,
      stock: Math.max(0, item.stock - reserved),
      lastForecast: plan.forecasts?.find((forecast) => forecast.sku === item.sku)?.forecast || 0
    };
  });

  state.shipments = (plan.dispatchWaves || []).map((wave, index) => ({
    ...wave,
    id: `SHP-${String(index + 1).padStart(4, "0")}`,
    status: index < 2 ? "loading" : "planned",
    createdAt: new Date().toISOString()
  }));

  state.orders = state.orders.map((order, index) => ({
    ...order,
    status: index < 2 ? "picking" : "queued"
  }));

  addEvent("automation", `Automation created ${state.shipments.length} dispatch waves and ${plan.reorders?.length || 0} reorder actions.`);
  return getState();
}

export function updateShipmentStatus(id, status) {
  const shipment = state.shipments.find((entry) => entry.id === id);
  if (!shipment) return null;
  shipment.status = status;
  addEvent("dispatch", `${id} moved to ${status}.`);
  return clone(shipment);
}

export function addEvent(type, message) {
  const event = {
    id: `EVT-${Date.now()}`,
    type,
    message,
    createdAt: new Date().toISOString()
  };
  state.events = [event, ...state.events].slice(0, 25);
  return clone(event);
}
