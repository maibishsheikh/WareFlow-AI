# WareFlow AI — Component Documentation & Layout Guide

## Application Shell

### `App.tsx`
- **Purpose**: Root application entry point. Wraps the entire app in `ErrorBoundary` and `TooltipProvider`.
- **Key Features**:
  - All page routes are lazy-loaded via `React.lazy()` with a `Suspense` fallback (`PageLoader` spinner).
  - `ErrorBoundary` provides graceful crash recovery with a retry mechanism.
  - Routes: `/` (Home), `/inventory`, `/dispatch`, `/forecasting`, `/risk`, `/404`.

### `ErrorBoundary.tsx`
- **Purpose**: React error boundary that catches render errors and displays a recovery UI.
- **Features**: "Try Again" button to reset error state and retry rendering.

---

## Layout Components

### `IndustrialLayout.tsx`
- **Purpose**: Global master layout providing top navigation bar, sidebar navigation, system telemetry indicators, and quick search modal.
- **Key Features**:
  - Skip-to-main-content link for keyboard accessibility.
  - `Ctrl + K` / `Cmd + K` global keyboard shortcut for search modal.
  - Responsive mobile drawer with hamburger toggle and focus management.
  - Real-time UTC clock and Socket.IO node status telemetry badge.
  - ARIA landmarks: `role="banner"`, `role="navigation"`, `role="main"`.
  - Focus-visible rings on all interactive elements.

---

## Dashboard Components

### `WarehouseFloorMap.tsx`
- **Purpose**: Interactive 2D spatial grid representation of the warehouse floor.
- **Features**:
  - Visualizes Zones A through D with occupancy fill bars, rack bays 01–06, AGV bot counts, and temperature sensors.
  - Click or keyboard-select zones to inspect capacity details in the right inspector panel.
  - Dock door status grid (Loading, Unloading, Ready, Dispatched, Idle, Maintenance) with progress bars.
  - Responsive: 1-col zones on mobile, 2-col on tablet+; 3-col docks on mobile, 6-col on desktop.
  - ARIA: `role="listbox"` for zones, `role="option"` with `aria-selected`, `role="list"` for dock bays.
  - Keyboard navigation: `Enter`/`Space` to select zones, `Tab` to navigate.

### `ScenarioControlPanel.tsx`
- **Purpose**: What-If scenario simulation panel with dynamic range sliders.
- **Adjustable Parameters**:
  - Demand Surge Multiplier (80% – 170%)
  - Supplier Lead Time (1 – 10 days)
  - Target Service Level (84% – 99%)
  - Eco Routing Penalty Weight (0% – 80%)

### `IndustrialKPICard.tsx`
- **Purpose**: Standardized KPI telemetry card with sparkline, status indicator, trend badge, and value display.
- **Features**:
  - `role="region"` with descriptive `aria-label` for screen readers.
  - Focus-visible ring for keyboard navigation.
  - Hover micro-animation (subtle scale transform).

### `IndustrialChart.tsx`
- **Purpose**: Recharts-based area/bar chart component with dark theme styling.
- **Features**: Gradient fills, custom tooltips, responsive container sizing.

### `DispatchWaveCard.tsx`
- **Purpose**: Individual dispatch wave status card showing wave ID, route, item count, weight, and status badge.

### `InventoryGrid.tsx`
- **Purpose**: Compact inventory summary grid for the Home dashboard.

---

## Page Components

### `Home.tsx`
- **Purpose**: Main dashboard with KPI cards, warehouse floor map, scenario control panel, and inventory overview.
- **Layout**: Responsive 1→2→4 column grid for KPI cards; 8/4 split for floor map and controls.

### `Inventory.tsx`
- **Purpose**: Full SKU management table with search, filter, sort, and stock adjustment modal.
- **Features**: ARIA labels on all form controls, responsive table with horizontal scroll, keyboard-accessible modal.

### `Dispatch.tsx`
- **Purpose**: Route-aware dispatch wave planner with wave queue list and manifest inspector panel.
- **Features**: Selectable wave cards, status badges (Loading, Dispatched, Queued), item manifest breakdown.

### `Forecasting.tsx`
- **Purpose**: Demand forecasting charts with trend analysis and reorder recommendations.
- **Features**: Time-series area charts, forecast vs. actual comparisons, reorder point indicators.

### `Risk.tsx`
- **Purpose**: Stockout risk analysis and exception monitoring dashboard.
- **Features**: Risk event timeline, severity indicators, category filters, SKU-level risk scoring.

### `NotFound.tsx`
- **Purpose**: 404 error page with navigation link back to the dashboard.

---

## Shared Type System (`types/index.ts`)

All components import centralized TypeScript interfaces:

| Interface | Description |
|-----------|-------------|
| `InventoryItem` | SKU data including stock, capacity, safety stock, demand history |
| `DashboardData` | Aggregate KPI metrics (fill rate, active SKUs, alerts, etc.) |
| `DispatchWave` | Wave ID, route, items, weight, status, timestamps |
| `ForecastResult` | SKU forecast data with trend slopes and confidence |
| `RiskEvent` | Stockout risk events with severity and category |
| `PolicyOptions` | What-If scenario parameters |

---

## Mock Data (`data/mockData.ts`)

Contains fallback/demo datasets for all page components, enabling offline development and testing without a running backend.
