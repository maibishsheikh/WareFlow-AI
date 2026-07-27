import React, { useState } from 'react';
import IndustrialLayout from '@/components/IndustrialLayout';
import { AlertTriangle, Clock, ShieldAlert, CheckCircle2, Zap, ArrowRight, RefreshCw, FileText, Check } from 'lucide-react';
import { toast } from 'sonner';

interface RiskEvent {
  id: string;
  sku?: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
  actionText: string;
  resolved: boolean;
}

const initialRiskEvents: RiskEvent[] = [
  {
    id: 'RISK-401',
    sku: 'SKU-1002',
    severity: 'critical',
    title: 'SKU-1002 Projected Stockout Gap',
    description: 'Stock level (45 units) is under 3-day projected demand cover. Lead time buffer depleted.',
    timestamp: '12 mins ago',
    actionText: 'Trigger Emergency PO',
    resolved: false,
  },
  {
    id: 'RISK-402',
    sku: 'SKU-1005',
    severity: 'critical',
    title: 'SKU-1005 Below Safety Stock Threshold',
    description: 'Current stock (18 units) fell below 30-unit safety stock limit in Zone D.',
    timestamp: '28 mins ago',
    actionText: 'Re-Allocate Zone Stock',
    resolved: false,
  },
  {
    id: 'RISK-403',
    severity: 'warning',
    title: 'Zone B Cold Storage Capacity Threshold (94%)',
    description: 'HVAC ambient sensor reporting high fill rate. Temperature maintained at 4.2°C.',
    timestamp: '1 hour ago',
    actionText: 'Balance Zone Slotting',
    resolved: false,
  },
  {
    id: 'RISK-404',
    severity: 'warning',
    title: 'Wave #105 Route Departure Delay',
    description: 'Traffic congestion on Metro-East route adding +18 mins to estimated ETA.',
    timestamp: '2 hours ago',
    actionText: 'Reroute Dispatch Wave',
    resolved: false,
  },
  {
    id: 'RISK-405',
    severity: 'info',
    title: 'AI Forecast Calibration Completed',
    description: 'Prophet time-series model updated demand projections for 6 active SKUs.',
    timestamp: '3 hours ago',
    actionText: 'View Audit Log',
    resolved: true,
  },
];

export default function Risk() {
  const [events, setEvents] = useState<RiskEvent[]>(initialRiskEvents);
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'critical' | 'warning'>('all');

  const handleResolve = (id: string, actionText: string) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, resolved: true } : ev))
    );
    toast.success(`Action Executed for ${id}`, {
      description: `Executed: ${actionText}`,
    });
  };

  const filteredEvents = events.filter((ev) => {
    if (filterSeverity === 'all') return true;
    return ev.severity === filterSeverity;
  });

  return (
    <IndustrialLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-mono uppercase">
            Stockout Exception & Operational Risk Timeline
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Real-time anomaly tracking, safety stock breaches, and automated resolution workflows.
          </p>
        </div>

        <button
          onClick={() => {
            setEvents((prev) => prev.map((ev) => ({ ...ev, resolved: true })));
            toast.success('All Operational Exceptions Resolved');
          }}
          className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4" />
          Batch Resolve Active Alerts
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl glass-panel border border-red-500/20 bg-red-950/10">
          <span className="text-[10px] font-mono text-red-400 font-bold uppercase">Critical Exceptions</span>
          <div className="text-2xl font-bold font-mono text-red-400 mt-1">
            {events.filter((e) => e.severity === 'critical' && !e.resolved).length} Alerts
          </div>
          <p className="text-[11px] text-red-500/80 mt-1">Immediate action required</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-amber-500/20 bg-amber-950/10">
          <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">Warnings & Delays</span>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-1">
            {events.filter((e) => e.severity === 'warning' && !e.resolved).length} Alerts
          </div>
          <p className="text-[11px] text-amber-500/80 mt-1">Under continuous monitoring</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Resolved Events (Today)</span>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
            {events.filter((e) => e.resolved).length} Events
          </div>
          <p className="text-[11px] text-emerald-500/80 mt-1">Mitigated by AI Optimizer</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Stockout Prevention Rate</span>
          <div className="text-2xl font-bold font-mono text-blue-400 mt-1">98.5%</div>
          <p className="text-[11px] text-gray-400 mt-1">Zero unhandled stockouts</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="p-4 rounded-xl glass-panel border border-white/10 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-mono font-bold text-gray-300 uppercase">Severity Filter:</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <button
            onClick={() => setFilterSeverity('all')}
            className={`px-3 py-1.5 rounded border transition-all ${
              filterSeverity === 'all'
                ? 'bg-blue-600 text-white border-blue-400'
                : 'bg-slate-900 text-gray-400 border-white/10'
            }`}
          >
            All Events
          </button>
          <button
            onClick={() => setFilterSeverity('critical')}
            className={`px-3 py-1.5 rounded border transition-all ${
              filterSeverity === 'critical'
                ? 'bg-red-600 text-white border-red-400'
                : 'bg-slate-900 text-gray-400 border-white/10'
            }`}
          >
            Critical Only
          </button>
          <button
            onClick={() => setFilterSeverity('warning')}
            className={`px-3 py-1.5 rounded border transition-all ${
              filterSeverity === 'warning'
                ? 'bg-amber-600 text-white border-amber-400'
                : 'bg-slate-900 text-gray-400 border-white/10'
            }`}
          >
            Warnings Only
          </button>
        </div>
      </div>

      {/* Risk Stepper Timeline */}
      <div className="space-y-4 mb-8">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className={`p-5 rounded-xl border transition-all ${
              event.resolved
                ? 'bg-slate-950/40 border-white/5 opacity-60'
                : event.severity === 'critical'
                ? 'bg-red-950/20 border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                : event.severity === 'warning'
                ? 'bg-amber-950/20 border-amber-500/40'
                : 'bg-slate-900/60 border-white/10'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`p-2 rounded-lg mt-0.5 font-bold ${
                    event.resolved
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : event.severity === 'critical'
                      ? 'bg-red-500/20 text-red-400 animate-pulse'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {event.resolved ? <Check className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-gray-400">{event.id}</span>
                    <h3 className="text-sm font-bold font-mono text-white">{event.title}</h3>
                    {event.resolved && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        RESOLVED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-300 font-sans mt-1">{event.description}</p>
                  <span className="text-[10px] font-mono text-gray-500 mt-2 block">{event.timestamp}</span>
                </div>
              </div>

              {!event.resolved && (
                <button
                  onClick={() => handleResolve(event.id, event.actionText)}
                  className={`px-4 py-2 rounded-lg font-mono font-bold text-xs uppercase tracking-wider transition-all shrink-0 ${
                    event.severity === 'critical'
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                      : 'bg-amber-600 hover:bg-amber-500 text-white'
                  }`}
                >
                  {event.actionText}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </IndustrialLayout>
  );
}
