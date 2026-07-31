# WareFlow AI — REST API & Socket.IO Specification

## Base URL

```
http://localhost:5000/api
```

## REST API Endpoints

### 1. `GET /api/health`
- **Description**: Returns operational health status of the Express API.
- **Response** (`200 OK`):
```json
{
  "ok": true,
  "service": "wareflow-api",
  "timestamp": "2026-07-28T00:00:00.000Z"
}
```

### 2. `GET /api/snapshot`
- **Description**: Returns full application snapshot including dashboard KPIs, active inventory, open orders, routes, shipments, and automation output.
- **Response** (`200 OK`):
```json
{
  "dashboard": { "totalSkus": 8, "totalStock": 3919, "fillRate": 67.4, ... },
  "inventory": [ { "sku": "PKG-101", "name": "Corrugated Boxes M", "stock": 1180, ... } ],
  "orders": [ { "id": "ORD-9011", "customer": "North Retail Cluster", ... } ],
  "routes": [ { "id": "N-12", "name": "North Retail Cluster", ... } ],
  "shipments": [],
  "automation": null
}
```

### 3. `POST /api/automation/run`
- **Description**: Runs What-If policy optimization against Python AI service and updates system state. Broadcasts result via Socket.IO.
- **Request Body**:
```json
{
  "demandMultiplier": 118,
  "leadTimeDays": 4,
  "serviceLevel": 94,
  "sustainabilityWeight": 35
}
```
- **Response** (`200 OK`): Full state snapshot with `automation` populated.

### 4. `PATCH /api/inventory/:sku/adjust`
- **Description**: Adjusts SKU stock level with an audit reason tag. Broadcasts update via Socket.IO.
- **Request Body**:
```json
{
  "delta": 15,
  "reason": "Cycle Count"
}
```
- **Response** (`200 OK`):
```json
{
  "item": { "sku": "PKG-101", "stock": 1195, ... },
  "dashboard": { ... },
  "inventory": [ ... ],
  "events": [ ... ]
}
```
- **Error** (`404 Not Found`): `{ "message": "SKU not found" }`

### 5. `PATCH /api/shipments/:id/status`
- **Description**: Updates shipment status. Broadcasts update via Socket.IO.
- **Request Body**:
```json
{
  "status": "in-transit"
}
```
- **Response** (`200 OK`):
```json
{
  "shipment": { "id": "SHP-0001", "status": "in-transit", ... },
  "shipments": [ ... ],
  "dashboard": { ... },
  "events": [ ... ]
}
```
- **Error** (`404 Not Found`): `{ "message": "Shipment not found" }`

### 6. `POST /api/reset`
- **Description**: Resets demo warehouse state to default seed data. Broadcasts reset via Socket.IO.
- **Response** (`200 OK`): Full state snapshot with cleared shipments and automation.

---

## WebSocket Events (Socket.IO)

| Event | Direction | Description |
|-------|-----------|-------------|
| `wareflow:hello` | Server → Client | Emitted on client connection with initial greeting |
| `wareflow:update` | Server → All Clients | Broadcast whenever inventory, shipment status, or automation state changes |

### `wareflow:update` Payload Structure
```json
{
  "dashboard": { ... },
  "inventory": [ ... ],
  "orders": [ ... ],
  "routes": [ ... ],
  "shipments": [ ... ],
  "automation": { ... }
}
```

---

## Python AI Service (FastAPI)

### `POST /optimize`
- **Base URL**: `http://localhost:8000`
- **Description**: Performs demand forecasting, reorder point calculations, and dispatch wave planning.
- **Request Body**: Inventory, orders, routes, and policy parameters.
- **Response**: Forecasts, reorder actions, and dispatch wave allocations.
