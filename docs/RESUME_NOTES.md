# Resume Notes

## Project Title

WareFlow AI - Warehouse Inventory and Dispatch Automation

## Short Description

Developed a hackathon MVP for demand-based warehouse logistics using React, Node.js, Express, MongoDB, and Python. The system forecasts SKU demand, identifies stockout risk, recommends replenishment, and generates capacity-aware dispatch waves in a real-time operations dashboard.

## Strong Resume Bullets

- Built a MERN + Python warehouse automation platform that reduced manual planning steps by combining inventory visibility, demand forecasting, reorder logic, and dispatch scheduling in one dashboard.
- Implemented a FastAPI optimization microservice that calculates SKU-level forecasts, reorder quantities, stockout risk, and route-specific dispatch waves.
- Designed an interactive React operations console with live KPIs, scenario sliders, barcode-style stock adjustment, dispatch status updates, and Socket.IO event streaming.
- Created an Express API with MongoDB-ready models and an in-memory fallback for reliable hackathon demos without external setup.

## Interview Talking Points

- Why the project uses a Python microservice: forecasting and optimization logic can evolve independently from the Node API.
- Why the app supports an in-memory fallback: hackathon demos must remain resilient even when database setup fails.
- What could be added next: real barcode scanner integration, map routing API, warehouse slotting optimization, role-based access, and real purchase order workflows.
