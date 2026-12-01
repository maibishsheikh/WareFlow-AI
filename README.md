# WareFlow AI - Industrial Logistics & AI Optimization Platform

**WareFlow AI** is a production-grade, modular MERN + Python FastAPI industrial warehouse management system and AI logistics autopilot platform. It features real-time demand forecasting, 2D spatial floor matrix telemetry, What-If supply chain scenario simulation, capacity-optimized dispatch wave clustering, and automated stockout prevention.

---

## 🏛️ System Architecture

```
                       +-----------------------------------+
                       |    React 18 + Vite 5 + Tailwind   |
                       |    (Client Single-Page App)      |
                       +-----------------+-----------------+
                                         |
                       REST API (HTTP)   |   Socket.IO (WebSocket)
                                         v
                       +-----------------+-----------------+
                       |    Node.js + Express 4.21 API    |
                       |    (Real-time State & Dispatch)   |
                       +-----------------+-----------------+
                                         |
                                         | HTTP /optimize
                                         v
                       +-----------------+-----------------+
                       |   Python FastAPI AI Engine 2.0   |
                       |   (Time-Series & Wave Clustering) |
                       +-----------------------------------+
```

---

## 🚀 Key Modules & Capabilities

- **Mission Control Dashboard (`/`)**: High-density operational KPIs, 2D spatial warehouse floor matrix (Zones A–D, Bays 01–06, AGV telemetry), What-If scenario simulator, and Socket.IO real-time event feed.
- **SKU Inventory Matrix (`/inventory`)**: Stock level progress indicators, zone/category filters, stock adjustment modal with audit reasoning, and 1-click PO restock triggers.
- **Route-Aware Dispatch Engine (`/dispatch`)**: Capacity-optimized truck wave clustering, priority route scheduling, fleet volume/weight fill gauges, corridor ETAs, and status stage triggers.
- **AI Demand Forecasting (`/forecasting`)**: Weighted time-series projections (**ARIMA**, **Prophet**, **XGBoost**, **Neural Trend**), confidence intervals, and promotion surge simulation.
- **Stockout Exceptions & Risk (`/risk`)**: Real-time operational anomaly tracking with severity filters and automated resolution workflows.

---

## 🎨 Technology Stack & Design System

- **Frontend**: React 18, Vite 5, TypeScript 5, Tailwind CSS v4, Wouter Router, Lucide Icons, Recharts, Radix UI.
- **Backend**: Node.js, Express 4, Socket.IO, Mongoose (with automated in-memory demo store fallback).
- **AI Optimization Service**: Python 3.11, FastAPI, Pydantic, NumPy.
- **Code Quality & Testing**: Vitest, React Testing Library, ESLint 9 Flat Config, Pytest, GitHub Actions CI.

---

## 🛠️ Getting Started & Local Development

### 1. Prerequisites
- **Node.js**: v18.0.0 or later
- **Python**: 3.9+
- **npm**: Node Package Manager

### 2. Installation
```bash
# Install root, client, and server dependencies
npm run install:all

# Install Python AI Service dependencies
pip install -r python_service/requirements.txt
```

### 3. Running Locally
Run all three microservices (Frontend + Express API + Python AI Engine) concurrently:
```bash
npm run dev
```

Service URLs:
- **Frontend App**: `http://localhost:5173`
- **Express API**: `http://localhost:5000`
- **Python AI Service**: `http://localhost:8000`

---

## 🧪 Testing & Code Verification

Run automated test suites and code quality checks across all project tiers:

```bash
# Run TypeScript type check (Client & Server)
npm run check

# Run ESLint style & quality checks
npm run lint

# Run Vitest test suites (Client & Server)
npm run test

# Run Client Vitest with coverage report
npm run test:coverage --prefix client

# Run Python AI Service tests
pytest python_service/test_main.py

# Build production bundle
npm run build
```

---

## ⌨️ Accessibility & UX Standards (WCAG 2.1 AA)

- **Keyboard Navigation**: Press `Ctrl + K` (or `Cmd + K`) anywhere to open global search. Press `Escape` to close modals.
- **WCAG Compliance**: High contrast ratios on dark industrial surfaces, standard focus rings (`focus-visible:ring-2 focus-visible:ring-blue-400`), and semantic HTML5 landmarks (`<main>`, `<header>`, `<nav>`, `<aside>`).
- **Screen Reader Readiness**: Form controls and interactive elements feature explicit `aria-label`, `aria-expanded`, `aria-describedby`, and `role` attributes.

---

## 📁 Project Directory Structure

```
Warehouse/
├── .github/workflows/ci.yml       # GitHub Actions CI workflow (Lint, Test, Build, Pytest)
├── client/                        # React 18 + Vite Frontend Application
│   ├── eslint.config.js           # Flat ESLint Configuration
│   ├── src/
│   │   ├── components/            # Reusable UI, KPI & Layout Components
│   │   ├── data/                  # Initial state & mock datasets (mockData.ts)
│   │   ├── types/                 # Centralized TypeScript definitions (index.ts)
│   │   ├── pages/                 # SPA Page Views (Home, Inventory, Dispatch, etc.)
│   │   ├── test/                  # Vitest Test Setup & Mocks
│   │   └── App.tsx                # App Entrypoint with Code-Splitting & Lazy Loading
│   ├── package.json
│   └── vite.config.ts             # Manual Chunks code splitting & Vitest config
├── server/                        # Node.js + Express API Server
│   ├── eslint.config.js           # Flat ESLint Configuration
│   ├── src/
│   │   ├── lib/                   # In-Memory Store & Optimizer Integration
│   │   ├── routes/                # API Endpoints (/api/snapshot, /api/automation/run)
│   │   └── index.js               # Express & Socket.IO HTTP Server
│   └── package.json
├── python_service/                # Python FastAPI Optimization Microservice
│   ├── main.py                    # Demand Forecasting & Wave Clustering Logic
│   ├── test_main.py               # Pytest Test Suite
│   └── requirements.txt
└── docs/                          # Architecture & Technical Documentation
    ├── ARCHITECTURE.md            # System Architecture & Event Flows
    ├── COMPONENTS.md             # Component Specifications & Interfaces
    └── API.md                     # REST & WebSocket API Contracts
```

---

## 📄 Documentation

For deep technical dives, refer to the documentation files in `docs/`:
- [Architecture & Data Flows](file:///c:/Users/HP/Documents/Myprojects/Warehouse/docs/ARCHITECTURE.md)
- [Component Specifications](file:///c:/Users/HP/Documents/Myprojects/Warehouse/docs/COMPONENTS.md)
- [API Contracts & Endpoints](file:///c:/Users/HP/Documents/Myprojects/Warehouse/docs/API.md)

---

## 🌐 Free Portfolio Deployment

This repository includes a unified multi-stage [Dockerfile](Dockerfile) and [render.yaml](render.yaml) Blueprint that runs the built React SPA, Node.js/Express + Socket.IO API, and Python FastAPI AI optimizer in a single container using the built-in seeded demo store (no external database or paid plan required).

- **1-Click Deploy to Render (Free Tier)**:
  https://render.com/deploy?repo=https://github.com/maibishsheikh/WareFlow-AI
- **Run Unified Production Container Locally**:
  ```bash
  docker build -t wareflow-ai .
  docker run -p 7860:7860 wareflow-ai
  ```
