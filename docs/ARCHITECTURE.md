# WareFlow AI — System Architecture & Technical Specifications

## Architectural Overview

WareFlow AI uses a decoupled microservices architecture designed for real-time responsiveness, modular scalability, and algorithmic isolation.

```mermaid
graph TD
  subgraph Frontend["Frontend (React + Vite)"]
    A[App.tsx] -->|React.lazy| B[Home]
    A -->|React.lazy| C[Inventory]
    A -->|React.lazy| D[Dispatch]
    A -->|React.lazy| E[Forecasting]
    A -->|React.lazy| F[Risk]
    A --> G[ErrorBoundary]
  end

  subgraph Backend["API Tier (Node.js ESM)"]
    H[Express Router] --> I[memoryStore.js]
    H --> J[dashboard.js]
    H --> K[optimizer.js]
  end

  subgraph Python["AI Optimization (FastAPI)"]
    L[Forecasting Engine]
    M[Reorder Calculator]
    N[Dispatch Wave Planner]
  end

  Frontend -->|REST + Socket.IO| Backend
  K -->|HTTP POST /optimize| Python
```

### 1. Frontend Tier (`client/`)
- **Framework**: React 18 + Vite 5 SPA with TypeScript.
- **Routing**: Lightweight client-side routing via `wouter`.
- **State & Data Fetching**: Async state synchronization with Express API endpoints and live Socket.IO WebSocket streams.
- **Type System**: Centralized TypeScript interfaces in `src/types/index.ts` (`InventoryItem`, `DashboardData`, `DispatchWave`, `ForecastResult`, `RiskEvent`, etc.).
- **Performance Optimizations**:
  - Code-splitting via `React.lazy` and `Suspense` for all page routes.
  - Vite `rollupOptions.manualChunks` for vendor splitting (framework, charts, Radix UI, icons).
  - `ErrorBoundary` component wraps the entire app for graceful crash recovery.
- **Accessibility**: WCAG 2.1 AA compliant — skip navigation, ARIA landmarks/labels, focus-visible rings, keyboard navigation, semantic HTML.
- **Linting**: ESLint 9 flat config with `typescript-eslint` recommended rules.

### 2. API Tier (`server/`)
- **Runtime**: Node.js ESM.
- **Server Framework**: Express.js with HTTP Server wrapping Socket.IO.
- **Data Layer**: In-Memory state store (`memoryStore.js`) with seeded mock telemetry data (`data/seed.js`), alongside optional Mongoose/MongoDB connection interface.
- **Optimizer Proxy**: `optimizer.js` delegates heavy mathematical computations to the Python FastAPI microservice via HTTP `POST /optimize`.
- **Linting**: ESLint 9 flat config with recommended rules for Node.js ESM.

### 3. AI Optimization Tier (`python_service/`)
- **Framework**: FastAPI (Python 3.11).
- **Core Algorithms**:
  1. **Weighted Time-Series Forecasting**: Computes trend slope and weighted historical averages, adjusted for user-defined demand multipliers.
  2. **Reorder Point & Safety Stock Calculator**: Estimates lead time buffers based on statistical target service levels (e.g. 95% fill rate).
  3. **Capacity-Aware Dispatch Wave Clustering**: Prioritizes route urgency, clusters SKUs into truck waves subject to weight/volume capacity limits, and applies eco-routing penalty formulas.

## Build Output (Production)

| Chunk | Size (gzip) | Contents |
|-------|-------------|----------|
| `vendor-framework` | ~54 KB | React, React-DOM, React-Router |
| `vendor-charts` | ~100 KB | Recharts |
| `vendor-radix` | ~3 KB | Radix UI primitives |
| `vendor-icons` | ~3 KB | Lucide icons |
| Page chunks | 1-7 KB each | Individual lazy-loaded route components |
| CSS | ~21 KB | Complete Tailwind-based stylesheet |

## CI/CD Pipeline

GitHub Actions workflow (`.github/workflows/ci.yml`) runs:
1. **Lint** — Client + Server ESLint
2. **Test** — Client Vitest (10 tests) + Server Vitest (4 tests)
3. **Build** — Production bundle verification
4. **Python** — FastAPI tests via pytest
