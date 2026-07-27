# WareFlow AI - Industrial Operations & AI Logistics Command Center

WareFlow AI is a MERN + Python FastAPI warehouse management and intelligent dispatch automation platform built as a job-interview-ready, hackathon-level showcase project. It features real-time demand forecasting, 2D spatial facility mapping, What-If supply chain scenario simulation, capacity-optimized dispatch waves, and stockout exception handling.

---

## 🚀 Key Features

- **Mission Control Dashboard (`/`)**: Real-time operational health KPIs, 2D spatial warehouse floor matrix (Zones A–D, Bays 01–06, AGV tracking), What-If scenario sliders, and live Socket.IO operational stream.
- **SKU Inventory Matrix (`/inventory`)**: High-density SKU data table with zone filters, real-time search, stock level progress gauges, stock adjustment modal, and 1-click PO restock triggers.
- **Dispatch Wave Planner (`/dispatch`)**: Priority route clustering, truck volume & weight fill gauges, corridor ETAs, SKU pick manifests, and stage dispatch triggers.
- **AI Demand Forecasting (`/forecasting`)**: Multi-model time-series forecasting (**ARIMA**, **Prophet**, **XGBoost**, **Neural Trend**), confidence intervals, and promotion surge simulation.
- **Stockout Risk Timeline (`/risk`)**: Interactive alert timeline with severity filters and one-click automated resolution actions.

---

## 🎨 Design & Tech Stack

- **Design System**: Industrial Intelligence dark cyber theme (`#0b1326` background, glassmorphic panels, glowing status chips, JetBrains Mono font for monospaced metrics, Inter for UI).
- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Wouter Router, Radix UI / Shadcn.
- **Backend API**: Node.js, Express, Socket.IO, Mongoose (with in-memory fallback data store).
- **AI Optimization Service**: Python, FastAPI, NumPy.

---

## 🛠️ How to Run Locally

1. **Install Node Dependencies**:
   ```bash
   npm run install:all
   ```

2. **Install Python Dependencies**:
   ```bash
   pip install -r python_service/requirements.txt
   ```

3. **Start All Microservices (Frontend + Express API + Python FastAPI)**:
   ```bash
   npm run dev
   ```

- **Frontend App**: `http://localhost:5173`
- **Express API**: `http://localhost:5000`
- **Python FastAPI Service**: `http://localhost:8000`

---

## 💼 Resume Bullet

> **Built WareFlow AI**: A full-stack MERN & Python FastAPI warehouse management command center that optimizes supply chain logistics by forecasting SKU-level demand (ARIMA/Prophet), tracking 2D spatial facility telemetry, simulating What-If supply chain shocks, and clustering capacity-aware truck dispatch waves.
