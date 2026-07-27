# Architecture

WareFlow AI uses a practical hackathon architecture:

```mermaid
flowchart LR
  User["Warehouse operator"] --> Client["React command center"]
  Client --> API["Express API"]
  API --> Store["MongoDB or seeded memory store"]
  API --> Optimizer["Python FastAPI optimizer"]
  Optimizer --> API
  API --> Realtime["Socket.IO event stream"]
  Realtime --> Client
```

## Core Flow

1. The React client requests dashboard, inventory, order, and dispatch data from the Express API.
2. The API reads from MongoDB when `MONGO_URI` is configured, otherwise it uses seeded in-memory demo data.
3. When automation runs, Express sends the current inventory, route, and policy inputs to the Python optimizer.
4. Python returns demand forecasts, reorder recommendations, and dispatch waves.
5. Express applies the plan, emits a live Socket.IO update, and returns the new operations snapshot.

## MVP Boundaries

- Barcode scanning is simulated through SKU lookup and quick stock adjustment.
- Forecasting is intentionally explainable: weighted moving average plus surge and service-policy factors.
- Route optimization is capacity-aware and priority-aware, suitable for demo and extension.
- MongoDB persistence can be enabled without changing frontend code.
