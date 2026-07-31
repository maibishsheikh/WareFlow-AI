import { describe, it, expect, vi } from "vitest";
import { createApiRouter } from "./api.js";

const mockIo = {
  emit: vi.fn(),
};

describe("WareFlow Server API Routes", () => {
  it("GET /api/health returns ok status", () => {
    let jsonBody = null;
    const req = {};
    const resMock = {
      json: (data) => {
        jsonBody = data;
      },
    };

    const router = createApiRouter(mockIo);
    const healthLayer = router.stack.find((layer) => layer.route && layer.route.path === "/health");
    healthLayer.route.stack[0].handle(req, resMock);

    expect(jsonBody).toBeDefined();
    expect(jsonBody.ok).toBe(true);
    expect(jsonBody.service).toBe("wareflow-api");
  });

  it("GET /api/snapshot returns inventory, dashboard, and automation state", () => {
    let jsonBody = null;
    const req = {};
    const resMock = {
      json: (data) => {
        jsonBody = data;
      },
    };

    const router = createApiRouter(mockIo);
    const snapshotLayer = router.stack.find((layer) => layer.route && layer.route.path === "/snapshot");
    snapshotLayer.route.stack[0].handle(req, resMock);

    expect(jsonBody).toBeDefined();
    expect(jsonBody.dashboard).toBeDefined();
    expect(Array.isArray(jsonBody.inventory)).toBe(true);
    expect(jsonBody.inventory.length).toBeGreaterThan(0);
  });

  it("PATCH /api/inventory/:sku/adjust updates stock level", () => {
    let jsonBody = null;
    const req = {
      params: { sku: "PKG-101" },
      body: { delta: 15, reason: "Cycle Count" },
    };
    const resMock = {
      json: (data) => {
        jsonBody = data;
      },
      status: () => resMock,
    };

    const router = createApiRouter(mockIo);
    const adjustLayer = router.stack.find((layer) => layer.route && layer.route.path === "/inventory/:sku/adjust");
    adjustLayer.route.stack[0].handle(req, resMock);

    expect(jsonBody).toBeDefined();
    expect(jsonBody.item).toBeDefined();
    expect(mockIo.emit).toHaveBeenCalledWith("wareflow:update", expect.any(Object));
  });

  it("POST /api/reset restores default system state", () => {
    let jsonBody = null;
    const req = {};
    const resMock = {
      json: (data) => {
        jsonBody = data;
      },
    };

    const router = createApiRouter(mockIo);
    const resetLayer = router.stack.find((layer) => layer.route && layer.route.path === "/reset");
    resetLayer.route.stack[0].handle(req, resMock);

    expect(jsonBody).toBeDefined();
    expect(jsonBody.inventory).toBeDefined();
    expect(mockIo.emit).toHaveBeenCalledWith("wareflow:update", expect.any(Object));
  });

  it("PATCH /api/inventory/:sku/adjust returns 404 for unknown SKU", () => {
    let jsonBody = null;
    let statusCode = null;
    const req = {
      params: { sku: "UNKNOWN-999" },
      body: { delta: 5, reason: "Test" },
    };
    const resMock = {
      json: (data) => {
        jsonBody = data;
        return resMock;
      },
      status: (code) => {
        statusCode = code;
        return resMock;
      },
    };

    const router = createApiRouter(mockIo);
    const adjustLayer = router.stack.find((layer) => layer.route && layer.route.path === "/inventory/:sku/adjust");
    adjustLayer.route.stack[0].handle(req, resMock);

    expect(statusCode).toBe(404);
    expect(jsonBody.message).toBe("SKU not found");
  });

  it("PATCH /api/shipments/:id/status returns 404 when no shipments exist", () => {
    let jsonBody = null;
    let statusCode = null;
    const req = {
      params: { id: "SHP-9999" },
      body: { status: "in-transit" },
    };
    const resMock = {
      json: (data) => {
        jsonBody = data;
        return resMock;
      },
      status: (code) => {
        statusCode = code;
        return resMock;
      },
    };

    const router = createApiRouter(mockIo);
    const shipmentLayer = router.stack.find((layer) => layer.route && layer.route.path === "/shipments/:id/status");
    shipmentLayer.route.stack[0].handle(req, resMock);

    expect(statusCode).toBe(404);
    expect(jsonBody.message).toBe("Shipment not found");
  });
});
