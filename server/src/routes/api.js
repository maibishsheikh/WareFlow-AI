import express from "express";
import { applyAutomation, getState, resetState, updateInventoryStock, updateShipmentStatus } from "../lib/memoryStore.js";
import { buildDashboard } from "../lib/dashboard.js";
import { optimizePlan } from "../lib/optimizer.js";

export function createApiRouter(io) {
  const router = express.Router();

  router.get("/health", (req, res) => {
    res.json({ ok: true, service: "wareflow-api", timestamp: new Date().toISOString() });
  });

  router.get("/snapshot", (req, res) => {
    const state = getState();
    res.json({
      dashboard: buildDashboard(state),
      inventory: state.inventory,
      orders: state.orders,
      routes: state.routes,
      shipments: state.shipments,
      automation: state.automation
    });
  });

  router.post("/automation/run", async (req, res) => {
    const state = getState();
    const policy = {
      demandMultiplier: Number(req.body.demandMultiplier || 115),
      leadTimeDays: Number(req.body.leadTimeDays || 4),
      serviceLevel: Number(req.body.serviceLevel || 94),
      sustainabilityWeight: Number(req.body.sustainabilityWeight || 35)
    };

    const plan = await optimizePlan({
      inventory: state.inventory,
      orders: state.orders,
      routes: state.routes,
      policy
    });

    const nextState = applyAutomation(plan, policy);
    const payload = {
      dashboard: buildDashboard(nextState),
      inventory: nextState.inventory,
      orders: nextState.orders,
      routes: nextState.routes,
      shipments: nextState.shipments,
      automation: nextState.automation
    };
    io.emit("wareflow:update", payload);
    res.json(payload);
  });

  router.patch("/inventory/:sku/adjust", (req, res) => {
    const item = updateInventoryStock(req.params.sku, Number(req.body.delta || 0), req.body.reason);
    if (!item) return res.status(404).json({ message: "SKU not found" });
    const state = getState();
    const payload = { item, dashboard: buildDashboard(state), inventory: state.inventory, events: state.events };
    io.emit("wareflow:update", { dashboard: payload.dashboard, inventory: payload.inventory, events: payload.events });
    return res.json(payload);
  });

  router.patch("/shipments/:id/status", (req, res) => {
    const shipment = updateShipmentStatus(req.params.id, req.body.status || "planned");
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });
    const state = getState();
    const payload = { shipment, shipments: state.shipments, dashboard: buildDashboard(state), events: state.events };
    io.emit("wareflow:update", payload);
    return res.json(payload);
  });

  router.post("/reset", (req, res) => {
    const state = resetState();
    const payload = {
      dashboard: buildDashboard(state),
      inventory: state.inventory,
      orders: state.orders,
      routes: state.routes,
      shipments: state.shipments,
      automation: state.automation
    };
    io.emit("wareflow:update", payload);
    res.json(payload);
  });

  return router;
}
