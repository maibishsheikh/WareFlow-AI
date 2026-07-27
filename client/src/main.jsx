import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
import { io } from "socket.io-client";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  Boxes,
  ClipboardCheck,
  Loader2,
  PackageCheck,
  Radar,
  RefreshCcw,
  Route,
  ScanLine,
  Send,
  Truck,
  Zap
} from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import "./styles.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function StatCard({ icon: Icon, label, value, hint, tone = "teal" }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-icon">
        <Icon size={20} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <p>{hint}</p>
      </div>
    </article>
  );
}

function App() {
  const [snapshot, setSnapshot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [selectedSku, setSelectedSku] = useState("PKG-101");
  const [adjustment, setAdjustment] = useState(24);
  const [policy, setPolicy] = useState({
    demandMultiplier: 118,
    leadTimeDays: 4,
    serviceLevel: 94,
    sustainabilityWeight: 35
  });

  async function loadSnapshot() {
    const response = await axios.get(`${API_URL}/api/snapshot`);
    setSnapshot(response.data);
    setLoading(false);
  }

  useEffect(() => {
    loadSnapshot();
    const socket = io(API_URL);
    socket.on("wareflow:update", (payload) => {
      setSnapshot((current) => ({ ...current, ...payload }));
    });
    return () => socket.disconnect();
  }, []);

  const dashboard = snapshot?.dashboard;
  const inventory = snapshot?.inventory || [];
  const shipments = snapshot?.shipments || [];
  const automation = snapshot?.automation;
  const forecastMap = useMemo(() => {
    return new Map((automation?.forecasts || []).map((entry) => [entry.sku, entry]));
  }, [automation]);

  async function runAutomation() {
    setRunning(true);
    const response = await axios.post(`${API_URL}/api/automation/run`, policy);
    setSnapshot(response.data);
    setRunning(false);
  }

  async function resetDemo() {
    setLoading(true);
    const response = await axios.post(`${API_URL}/api/reset`);
    setSnapshot(response.data);
    setLoading(false);
  }

  async function adjustStock() {
    const response = await axios.patch(`${API_URL}/api/inventory/${selectedSku}/adjust`, {
      delta: Number(adjustment),
      reason: "Scanner simulation"
    });
    setSnapshot((current) => ({
      ...current,
      dashboard: response.data.dashboard,
      inventory: response.data.inventory
    }));
  }

  async function updateShipment(id, status) {
    const response = await axios.patch(`${API_URL}/api/shipments/${id}/status`, { status });
    setSnapshot((current) => ({
      ...current,
      dashboard: response.data.dashboard,
      shipments: response.data.shipments
    }));
  }

  if (loading || !snapshot) {
    return (
      <main className="loading-screen">
        <Loader2 className="spin" size={34} />
        <strong>Starting WareFlow AI command center</strong>
      </main>
    );
  }

  const categoryData = dashboard.categoryMix.map((entry) => ({
    category: entry.category,
    used: Math.round((entry.stock / entry.capacity) * 100),
    stock: entry.stock
  }));

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Bot size={26} />
          </div>
          <div>
            <h1>WareFlow AI</h1>
            <p>Hackathon logistics autopilot</p>
          </div>
        </div>
        <nav>
          <a href="#overview" className="active"><BarChart3 size={18} /> Overview</a>
          <a href="#inventory"><Boxes size={18} /> Inventory</a>
          <a href="#automation"><Zap size={18} /> Automation</a>
          <a href="#dispatch"><Truck size={18} /> Dispatch</a>
        </nav>
        <div className="side-status">
          <span>Optimizer</span>
          <strong>{automation?.engine || "standby"}</strong>
          <p>{automation?.ranAt ? new Date(automation.ranAt).toLocaleString() : "Run automation to generate a plan"}</p>
        </div>
      </aside>

      <main className="main">
        <header className="hero" id="overview">
          <div className="hero-copy">
            <span className="eyebrow">Warehouse command center</span>
            <h2>Demand forecast, stock risk, and dispatch planning in one live dashboard.</h2>
            <p>{dashboard.warehouse.name} - {dashboard.warehouse.city} - {dashboard.warehouse.dockDoors} active dock doors</p>
          </div>
          <div className="hero-actions">
            <button className="ghost-button" onClick={resetDemo}><RefreshCcw size={18} /> Reset</button>
            <button className="primary-button" onClick={runAutomation} disabled={running}>
              {running ? <Loader2 className="spin" size={18} /> : <Zap size={18} />}
              {running ? "Optimizing" : "Run AI automation"}
            </button>
          </div>
        </header>

        <section className="stats-grid">
          <StatCard icon={PackageCheck} label="Active SKUs" value={dashboard.metrics.activeSkus} hint="Tracked inventory lines" />
          <StatCard icon={AlertTriangle} label="Stock Risk" value={dashboard.metrics.lowStock} hint="Below policy threshold" tone="amber" />
          <StatCard icon={ClipboardCheck} label="Fill Rate" value={`${dashboard.metrics.fillRate}%`} hint="Projected order coverage" tone="blue" />
          <StatCard icon={Truck} label="Dispatch Load" value={`${dashboard.metrics.dispatchUtilization}%`} hint="Truck capacity allocated" tone="green" />
          <StatCard icon={Activity} label="Stock Value" value={currency.format(dashboard.metrics.stockValue)} hint="Estimated inventory value" tone="violet" />
          <StatCard icon={Send} label="Open Orders" value={dashboard.metrics.openOrders} hint="Queued or picking" tone="red" />
        </section>

        <section className="dashboard-grid">
          <article className="panel chart-panel">
            <div className="panel-title">
              <div>
                <span className="eyebrow">Demand intelligence</span>
                <h3>SKU risk timeline</h3>
              </div>
              <Radar size={20} />
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={dashboard.riskTimeline}>
                <defs>
                  <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f766e" stopOpacity={0.34} />
                    <stop offset="95%" stopColor="#0f766e" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#dbe2dc" strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="risk" stroke="#0f766e" fill="url(#riskGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </article>

          <article className="panel chart-panel">
            <div className="panel-title">
              <div>
                <span className="eyebrow">Capacity</span>
                <h3>Storage used by category</h3>
              </div>
              <Boxes size={20} />
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={categoryData}>
                <CartesianGrid stroke="#dbe2dc" strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="used" radius={[6, 6, 0, 0]}>
                  {categoryData.map((entry, index) => (
                    <Cell key={entry.category} fill={["#0f766e", "#315c96", "#c97916", "#7c3aed", "#b43c44", "#247344"][index % 6]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </article>
        </section>

        <section className="automation-panel" id="automation">
          <div className="panel-title">
            <div>
              <span className="eyebrow">Scenario simulator</span>
              <h3>Tune policy and rerun automation</h3>
            </div>
            <button className="primary-button small" onClick={runAutomation} disabled={running}>
              {running ? <Loader2 className="spin" size={16} /> : <Zap size={16} />}
              Optimize
            </button>
          </div>
          <div className="controls-grid">
            {[
              ["demandMultiplier", "Demand surge", "%", 80, 170],
              ["leadTimeDays", "Lead time", "days", 1, 10],
              ["serviceLevel", "Service level", "%", 84, 99],
              ["sustainabilityWeight", "Eco routing weight", "%", 0, 80]
            ].map(([key, label, suffix, min, max]) => (
              <label className="range-field" key={key}>
                <span>{label}</span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  value={policy[key]}
                  onChange={(event) => setPolicy((current) => ({ ...current, [key]: Number(event.target.value) }))}
                />
                <strong>{policy[key]} {suffix}</strong>
              </label>
            ))}
          </div>
          <div className="insights">
            {(automation?.insights || ["Run automation to generate AI planning insights."]).map((insight) => (
              <p key={insight}><Bot size={16} /> {insight}</p>
            ))}
          </div>
        </section>

        <section className="panel" id="inventory">
          <div className="panel-title">
            <div>
              <span className="eyebrow">Inventory control</span>
              <h3>SKU health and scanner simulation</h3>
            </div>
            <div className="scanner">
              <ScanLine size={18} />
              <select value={selectedSku} onChange={(event) => setSelectedSku(event.target.value)}>
                {inventory.map((item) => <option key={item.sku}>{item.sku}</option>)}
              </select>
              <input type="number" value={adjustment} onChange={(event) => setAdjustment(event.target.value)} />
              <button onClick={adjustStock}>Adjust</button>
            </div>
          </div>
          <div className="inventory-table">
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Item</th>
                  <th>Zone</th>
                  <th>Stock</th>
                  <th>Forecast</th>
                  <th>Cover</th>
                  <th>Risk</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => {
                  const forecast = forecastMap.get(item.sku);
                  const used = Math.round((item.stock / item.capacity) * 100);
                  const risk = forecast?.riskScore || Math.max(4, Math.round((item.safetyStock / Math.max(1, item.stock)) * 60));
                  return (
                    <tr key={item.sku}>
                      <td><strong>{item.sku}</strong><span>{item.category}</span></td>
                      <td>{item.name}<span>Supplier: {item.supplier}</span></td>
                      <td>{item.zone}</td>
                      <td>
                        <div className="bar"><i style={{ width: `${Math.min(100, used)}%` }} /></div>
                        <span>{item.stock} / {item.capacity}</span>
                      </td>
                      <td>{forecast?.forecast || "Run AI"}</td>
                      <td>{forecast?.daysOfCover ? `${forecast.daysOfCover} days` : "n/a"}</td>
                      <td><span className={`risk ${risk > 70 ? "high" : risk > 42 ? "med" : "low"}`}>{risk}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="dispatch-layout" id="dispatch">
          <article className="panel">
            <div className="panel-title">
              <div>
                <span className="eyebrow">Dispatch board</span>
                <h3>Capacity-aware truck waves</h3>
              </div>
              <Route size={20} />
            </div>
            <div className="shipment-grid">
              {shipments.length ? shipments.map((shipment) => (
                <div className="shipment-card" key={shipment.id}>
                  <div className="shipment-head">
                    <div>
                      <strong>{shipment.id}</strong>
                      <span>{shipment.routeName}</span>
                    </div>
                    <b className={shipment.priority}>{shipment.priority}</b>
                  </div>
                  <div className="shipment-meter"><i style={{ width: `${Math.min(100, shipment.utilization)}%` }} /></div>
                  <p>{shipment.allocatedUnits} units - {shipment.utilization}% capacity - ETA {shipment.etaMinutes} min</p>
                  <ul>
                    {shipment.picks.slice(0, 4).map((pick) => (
                      <li key={`${shipment.id}-${pick.sku}`}><span>{pick.zone} / {pick.sku}</span><strong>{pick.qty}</strong></li>
                    ))}
                  </ul>
                  <div className="shipment-actions">
                    {["planned", "loading", "dispatched"].map((status) => (
                      <button
                        key={status}
                        className={shipment.status === status ? "selected" : ""}
                        onClick={() => updateShipment(shipment.id, status)}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              )) : <div className="empty-state">Run automation to generate dispatch waves.</div>}
            </div>
          </article>

          <article className="panel">
            <div className="panel-title">
              <div>
                <span className="eyebrow">Replenishment</span>
                <h3>Purchase actions</h3>
              </div>
              <AlertTriangle size={20} />
            </div>
            <div className="reorder-list">
              {(dashboard.reorders.length ? dashboard.reorders : []).map((item) => (
                <div className="reorder-card" key={item.sku}>
                  <strong>{item.sku} - {item.name}</strong>
                  <span>{item.qty} units from {item.supplier}</span>
                  <p>{item.reason}</p>
                </div>
              ))}
              {!dashboard.reorders.length && <div className="empty-state">No active purchase recommendations yet.</div>}
            </div>
            <div className="event-feed">
              <h4>Live operations feed</h4>
              {dashboard.events.slice(0, 6).map((event) => (
                <p key={event.id}><span>{event.type}</span>{event.message}</p>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
