import React, { useState } from 'react';
import IndustrialLayout from '@/components/IndustrialLayout';
import { AlertTriangle, ShieldAlert, CheckCircle2, Check } from 'lucide-react';
import { toast } from 'sonner';
import { RiskEvent, RiskSeverity } from '@/types';
import { initialRiskEvents } from '@/data/mockData';

export default function Risk() {
  const [events, setEvents] = useState<RiskEvent[]>(initialRiskEvents);
  const [filterSeverity, setFilterSeverity] = useState<'all' | RiskSeverity>('all');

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
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-mono uppercase">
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
          aria-label="Batch resolve all active risk alerts"
          className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          Batch Resolve Active Alerts
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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
      <div className="p-4 rounded-xl glass-panel border border-white/10 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-blue-400" aria-hidden="true" />
          <span className="text-xs font-mono font-bold text-gray-300 uppercase">Severity Filter:</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs font-bold" role="tablist" aria-label="Risk severity filters">
          <button
            role="tab"
            aria-selected={filterSeverity === 'all'}
            onClick={() => setFilterSeverity('all')}
            className={`px-3 py-1.5 rounded border transition-all focus-visible:ring-2 focus-visible:ring-blue-400 ${
              filterSeverity === 'all'
                ? 'bg-blue-600 text-white border-blue-400'
                : 'bg-slate-900 text-gray-400 border-white/10 hover:text-white'
            }`}
          >
            All Events
          </button>
          <button
            role="tab"
            aria-selected={filterSeverity === 'critical'}
            onClick={() => setFilterSeverity('critical')}
            className={`px-3 py-1.5 rounded border transition-all focus-visible:ring-2 focus-visible:ring-blue-400 ${
              filterSeverity === 'critical'
                ? 'bg-red-600 text-white border-red-400'
                : 'bg-slate-900 text-gray-400 border-white/10 hover:text-white'
            }`}
          >
            Critical Only
          </button>
          <button
            role="tab"
            aria-selected={filterSeverity === 'warning'}
            onClick={() => setFilterSeverity('warning')}
            className={`px-3 py-1.5 rounded border transition-all focus-visible:ring-2 focus-visible:ring-blue-400 ${
              filterSeverity === 'warning'
                ? 'bg-amber-600 text-white border-amber-400'
                : 'bg-slate-900 text-gray-400 border-white/10 hover:text-white'
            }`}
          >
            Warnings Only
          </button>
        </div>
      </div>

      {/* Risk Stepper Timeline */}
      <div className="space-y-4 mb-8" role="feed" aria-label="Operational risk event timeline">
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
                  {event.resolved ? <Check className="w-5 h-5" aria-hidden="true" /> : <AlertTriangle className="w-5 h-5" aria-hidden="true" />}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-gray-400">{event.id}</span>
                    <h2 className="text-sm font-bold font-mono text-white">{event.title}</h2>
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
                  aria-label={`Execute action for ${event.id}: ${event.actionText}`}
                  className={`px-4 py-2 rounded-lg font-mono font-bold text-xs uppercase tracking-wider transition-all shrink-0 focus-visible:ring-2 focus-visible:ring-blue-400 ${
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
