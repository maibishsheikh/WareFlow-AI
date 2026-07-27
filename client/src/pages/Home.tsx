import React, { useState, useEffect } from 'react';
import IndustrialLayout from '@/components/IndustrialLayout';
import IndustrialKPICard from '@/components/IndustrialKPICard';
import IndustrialChart from '@/components/IndustrialChart';
import WarehouseFloorMap from '@/components/WarehouseFloorMap';
import ScenarioControlPanel from '@/components/ScenarioControlPanel';
import {
  BarChart3,
  Truck,
  Package,
  AlertTriangle,
  Zap,
  TrendingUp,
  Activity,
  CheckCircle2,
  RefreshCw,
  Clock,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';

const initialChartData = [
  { name: 'Day 1', value: 420, baseline: 400 },
  { name: 'Day 2', value: 480, baseline: 420 },
  { name: 'Day 3', value: 520, baseline: 450 },
  { name: 'Day 4', value: 490, baseline: 440 },
  { name: 'Day 5', value: 610, baseline: 500 },
  { name: 'Day 6', value: 580, baseline: 490 },
  { name: 'Day 7', value: 640, baseline: 510 },
];

const initialStockoutData = [
  { name: 'Today', value: 2, critical: 1 },
  { name: '+1d', value: 3, critical: 1 },
  { name: '+2d', value: 5, critical: 3 },
  { name: '+3d', value: 4, critical: 2 },
  { name: '+5d', value: 6, critical: 4 },
  { name: '+7d', value: 3, critical: 1 },
];

export default function Home() {
  const [demandForecastData, setDemandForecastData] = useState(initialChartData);
  const [stockoutRiskData, setStockoutRiskData] = useState(initialStockoutData);
  const [isExecuting, setIsExecuting] = useState(false);
  const [lastOptimizedTime, setLastOptimizedTime] = useState('Just now');
  const [activityLogs, setActivityLogs] = useState([
    {
      id: 1,
      icon: <Zap size={16} />,
      title: 'Python FastApi Wave Optimization Executed',
      desc: 'Demand multiplier set to 115%. Re-allocated 420 units to Wave 104.',
      time: 'Just now',
      color: '#3b82f6',
    },
    {
      id: 2,
      icon: <Package size={16} />,
      title: 'Automatic Replenishment PO Created',
      desc: 'SKU-1002 (HVAC Controller) • PO #4092 sent to Preferred Supplier.',
      time: '2 min ago',
      color: '#4edea3',
    },
    {
      id: 3,
      icon: <Truck size={16} />,
      title: 'Dock 03 Wave Dispatched',
      desc: 'Truck TR-109 cleared for Express Route North • ETA 45 mins.',
      time: '12 min ago',
      color: '#10b981',
    },
    {
      id: 4,
      icon: <AlertTriangle size={16} />,
      title: 'Stockout Risk Alert Detected',
      desc: 'SKU-2005 projected cover gap under 3 days. Safety stock buffer active.',
      time: '25 min ago',
      color: '#f59e0b',
    },
  ]);

  const handleRunAutomation = async (policy: {
    demandMultiplier: number;
    leadTimeDays: number;
    serviceLevel: number;
    sustainabilityWeight: number;
  }) => {
    setIsExecuting(true);
    try {
      // Call backend API if running
      const res = await fetch('/api/automation/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(policy),
      });

      if (res.ok) {
        const data = await res.json();
        // Update chart data according to forecast results
        if (data?.automation?.forecasts) {
          const newChart = data.automation.forecasts.map((f: any, idx: number) => ({
            name: `Day ${idx + 1}`,
            value: f.forecast || 500,
            baseline: 400,
          }));
          setDemandForecastData(newChart);
        }
      } else {
        // Fallback local update
        const factor = policy.demandMultiplier / 100;
        setDemandForecastData(
          initialChartData.map((d) => ({
            ...d,
            value: Math.round(d.value * factor),
          }))
        );
      }

      setLastOptimizedTime(new Date().toLocaleTimeString());
      setActivityLogs((prev) => [
        {
          id: Date.now(),
          icon: <Zap size={16} />,
          title: `Scenario Simulated: ${policy.demandMultiplier}% Demand Surge`,
          desc: `Recalculated lead time buffer (${policy.leadTimeDays}d) & service level (${policy.serviceLevel}%).`,
          time: 'Just now',
          color: '#3b82f6',
        },
        ...prev.slice(0, 5),
      ]);
    } catch (e) {
      // Fallback calculation on client side if server is offline
      const factor = policy.demandMultiplier / 100;
      setDemandForecastData(
        initialChartData.map((d) => ({
          ...d,
          value: Math.round(d.value * factor),
        }))
      );
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <IndustrialLayout>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-white font-mono uppercase">
              Mission Control Command Center
            </h1>
            <span className="px-2.5 py-1 text-xs font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-full flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
              REAL-TIME MATRIX ACTIVE
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            High-density SKU monitoring, Python AI forecasting, route-aware wave planning, and automated stockout prevention.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-gray-300 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>Last Optimized: <strong className="text-white">{lastOptimizedTime}</strong></span>
          </div>
        </div>
      </div>

      {/* Interactive Scenario Control Panel */}
      <div className="mb-8">
        <ScenarioControlPanel onRunAutomation={handleRunAutomation} isExecuting={isExecuting} />
      </div>

      {/* KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <IndustrialKPICard
          title="Operational Health Score"
          value="94.2"
          unit="%"
          status="optimal"
          trend={2.4}
          icon={<BarChart3 size={18} />}
          sparkline={[70, 75, 82, 85, 89, 92, 94]}
          aiInsight="Python Optimizer: Zero throughput bottlenecks in Zone A"
        />

        <IndustrialKPICard
          title="Dispatch Wave Efficiency"
          value="98.4"
          unit="%"
          status="optimal"
          trend={1.8}
          icon={<Truck size={18} />}
          sparkline={[88, 90, 92, 94, 96, 97, 98]}
          aiInsight="Truck volume utilization optimized to 94% average fill"
        />

        <IndustrialKPICard
          title="Stockout Risk Score"
          value="HIGH"
          status="danger"
          icon={<AlertTriangle size={18} />}
          sparkline={[20, 35, 45, 60, 75, 82, 90]}
          aiInsight="3 SKUs critical: Safety stock buffer active for SKU-1002"
        />

        <IndustrialKPICard
          title="Warehouse Facility Occupancy"
          value="78"
          unit="%"
          status="warning"
          trend={-0.8}
          icon={<Package size={18} />}
          sparkline={[60, 65, 70, 72, 75, 77, 78]}
          aiInsight="Zone B Cold Storage approaching 94% capacity limit"
        />
      </div>

      {/* 2D Spatial Floor Matrix Component */}
      <div className="mb-8">
        <WarehouseFloorMap />
      </div>

      {/* Data Visualization Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <IndustrialChart
          title="Demand Forecast Curve (Next 7 Days vs Baseline)"
          data={demandForecastData}
          type="line"
          dataKey="value"
          stroke="#3b82f6"
          fill="#3b82f6"
          height={300}
        />

        <IndustrialChart
          title="Stockout Risk Timeline & Critical Exceptions"
          data={stockoutRiskData}
          type="area"
          dataKey="value"
          stroke="#ef4444"
          fill="#ef4444"
          height={300}
        />
      </div>

      {/* Live Socket Activity Log Feed */}
      <div className="glass-panel p-6 rounded-xl border border-white/10 bg-gradient-to-br from-[#171f33] to-[#0b1326]">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400 animate-pulse" />
            <h2 className="text-sm font-bold font-mono uppercase tracking-widest text-white">
              SOCKET.IO REAL-TIME OPERATIONAL LOG
            </h2>
          </div>
          <span className="text-xs font-mono text-gray-400">Stream Status: Connected</span>
        </div>

        <div className="space-y-3 thin-scrollbar max-h-72 overflow-y-auto">
          {activityLogs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-lg bg-slate-900/70 border border-white/5 flex items-start gap-3 transition-all hover:border-white/20"
            >
              <div
                className="p-2 rounded-lg mt-0.5 shrink-0"
                style={{
                  backgroundColor: `${log.color}20`,
                  color: log.color,
                  border: `1px solid ${log.color}30`,
                }}
              >
                {log.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold text-gray-200 truncate">{log.title}</h4>
                  <span className="text-[10px] font-mono text-gray-400 shrink-0">{log.time}</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{log.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </IndustrialLayout>
  );
}
