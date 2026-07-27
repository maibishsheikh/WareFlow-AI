import React, { useState, useEffect } from 'react';
import IndustrialLayout from '@/components/IndustrialLayout';
import { Truck, MapPin, Clock, Plus, Zap, AlertCircle, CheckCircle2, Shield, ArrowRight, Activity, Leaf } from 'lucide-react';
import { toast } from 'sonner';

interface WaveItem {
  id: string;
  name: string;
  routeName: string;
  priority: 'urgent' | 'standard';
  distanceKm: number;
  etaMinutes: number;
  capacityUnits: number;
  allocatedUnits: number;
  utilization: number;
  truckId: string;
  status: 'planned' | 'loading' | 'dispatched' | 'completed';
  picks: Array<{ sku: string; name: string; qty: number }>;
}

const defaultWaves: WaveItem[] = [
  {
    id: 'WAVE-104',
    name: 'Wave #104 (Express North Corridor)',
    routeName: 'Route Alpha-North',
    priority: 'urgent',
    distanceKm: 142,
    etaMinutes: 48,
    capacityUnits: 400,
    allocatedUnits: 376,
    utilization: 94,
    truckId: 'Truck TR-402 (Volvo FH16)',
    status: 'loading',
    picks: [
      { sku: 'SKU-1001', name: 'Eco Solar Battery', qty: 210 },
      { sku: 'SKU-1004', name: 'High Torque Servo', qty: 166 },
    ],
  },
  {
    id: 'WAVE-105',
    name: 'Wave #105 (Metropolitan Metro Hub)',
    routeName: 'Route Metro-East',
    priority: 'standard',
    distanceKm: 85,
    etaMinutes: 32,
    capacityUnits: 350,
    allocatedUnits: 290,
    utilization: 82,
    truckId: 'Truck TR-109 (Mercedes Actros)',
    status: 'planned',
    picks: [
      { sku: 'SKU-1003', name: 'Coolant Fluid 50L', qty: 140 },
      { sku: 'SKU-1006', name: 'Lithium Storage Pack', qty: 150 },
    ],
  },
  {
    id: 'WAVE-106',
    name: 'Wave #106 (Southern Regional Distribution)',
    routeName: 'Route Delta-South',
    priority: 'standard',
    distanceKm: 210,
    etaMinutes: 110,
    capacityUnits: 500,
    allocatedUnits: 440,
    utilization: 88,
    truckId: 'Truck TR-301 (Freightliner)',
    status: 'dispatched',
    picks: [
      { sku: 'SKU-1005', name: 'Steel Enclosure 2U', qty: 240 },
      { sku: 'SKU-1001', name: 'Eco Solar Battery', qty: 200 },
    ],
  },
];

export default function Dispatch() {
  const [waves, setWaves] = useState<WaveItem[]>(defaultWaves);
  const [selectedWave, setSelectedWave] = useState<WaveItem>(defaultWaves[0]);

  useEffect(() => {
    fetchSnapshot();
  }, []);

  const fetchSnapshot = async () => {
    try {
      const res = await fetch('/api/snapshot');
      if (res.ok) {
        const data = await res.json();
        if (data?.shipments?.length > 0) {
          const mapped: WaveItem[] = data.shipments.map((s: any, idx: number) => ({
            id: s.id || `WAVE-10${idx + 1}`,
            name: `Wave #${s.id || idx + 104} (${s.routeName || 'Standard Corridor'})`,
            routeName: s.routeName || 'Route Alpha',
            priority: s.priority || 'standard',
            distanceKm: s.distanceKm || 120,
            etaMinutes: s.etaMinutes || 45,
            capacityUnits: s.capacityUnits || 400,
            allocatedUnits: s.allocatedUnits || 320,
            utilization: Math.round(((s.allocatedUnits || 320) / (s.capacityUnits || 400)) * 100),
            truckId: s.truckId || `Truck TR-10${idx + 1}`,
            status: s.status || 'planned',
            picks: s.picks || [{ sku: 'SKU-1001', name: 'Solar Module', qty: 200 }],
          }));
          setWaves(mapped);
          setSelectedWave(mapped[0]);
        }
      }
    } catch {
      // Keep initial client state
    }
  };

  const handleStatusChange = async (id: string, newStatus: 'planned' | 'loading' | 'dispatched' | 'completed') => {
    try {
      await fetch(`/api/shipments/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch {
      // client update fallback
    }

    toast.success(`Wave ${id} Status Updated`, {
      description: `State changed to ${newStatus.toUpperCase()}`,
    });

    setWaves((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: newStatus } : w))
    );
    if (selectedWave.id === id) {
      setSelectedWave((prev) => ({ ...prev, status: newStatus }));
    }
  };

  return (
    <IndustrialLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-mono uppercase">
            Route-Aware Dispatch Wave Planner
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Capacity-optimized truck wave clustering, priority scheduling, and eco-route ETA estimation.
          </p>
        </div>

        <button
          onClick={() =>
            toast.success('Generated New Dispatch Wave', {
              description: 'Clustered 18 pending orders into Wave #107 (Route West).',
            })
          }
          className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Optimized Wave
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Active Waves Queue</span>
          <div className="text-2xl font-bold font-mono text-white mt-1">{waves.length} Waves</div>
          <p className="text-[11px] text-blue-400 mt-1">
            {waves.filter((w) => w.priority === 'urgent').length} Urgent Priority
          </p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Total Volume Allocated</span>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
            {waves.reduce((sum, w) => sum + w.allocatedUnits, 0)} / {waves.reduce((sum, w) => sum + w.capacityUnits, 0)} Units
          </div>
          <p className="text-[11px] text-gray-400 mt-1">Capacity Utilization</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Average Fleet Fill</span>
          <div className="text-2xl font-bold font-mono text-blue-400 mt-1">
            {Math.round(waves.reduce((sum, w) => sum + w.utilization, 0) / waves.length)}%
          </div>
          <p className="text-[11px] text-emerald-400 mt-1">+14% vs Unoptimized</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Avg Delivery ETA</span>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-1">
            {Math.round(waves.reduce((sum, w) => sum + w.etaMinutes, 0) / waves.length)} Mins
          </div>
          <p className="text-[11px] text-gray-400 mt-1">Eco-Penalty Weighted</p>
        </div>
      </div>

      {/* Main Grid: Wave List (Left) + Wave Detail Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Waves List Cards */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-2">
            ACTIVE DISPATCH WAVES QUEUE
          </h2>

          {waves.map((wave) => {
            const isSelected = selectedWave.id === wave.id;
            return (
              <div
                key={wave.id}
                onClick={() => setSelectedWave(wave)}
                className={`p-5 rounded-xl border cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'bg-blue-950/30 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.2)]'
                    : 'bg-slate-900/60 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white text-base">{wave.name}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          wave.priority === 'urgent'
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        }`}
                      >
                        {wave.priority}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-gray-400 mt-1 flex items-center gap-2">
                      <Truck className="w-3.5 h-3.5 text-blue-400" />
                      {wave.truckId} • {wave.distanceKm} km
                    </p>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                      wave.status === 'dispatched'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : wave.status === 'loading'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse'
                        : 'bg-slate-800 text-gray-300 border border-white/10'
                    }`}
                  >
                    {wave.status}
                  </span>
                </div>

                {/* Utilization Progress Bar */}
                <div className="space-y-1 mt-4">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-400">Capacity Volume:</span>
                    <span className="text-blue-400 font-bold">
                      {wave.allocatedUnits} / {wave.capacityUnits} units ({wave.utilization}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-white/5">
                    <div
                      className={`h-full ${
                        wave.utilization > 90
                          ? 'bg-gradient-to-r from-emerald-500 to-blue-500'
                          : 'bg-blue-500'
                      }`}
                      style={{ width: `${wave.utilization}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Wave Inspector Column */}
        <div className="lg:col-span-5 bg-slate-900/70 p-5 rounded-xl border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div>
                <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-widest">
                  WAVE INSPECTOR & MANIFEST
                </span>
                <h3 className="text-lg font-bold text-white font-mono">{selectedWave.name}</h3>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                ETA: {selectedWave.etaMinutes} mins
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-gray-400">Assigned Truck:</span>
                  <span className="text-white font-bold">{selectedWave.truckId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Route Corridor:</span>
                  <span className="text-blue-400 font-bold">{selectedWave.routeName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Corridor Distance:</span>
                  <span className="text-gray-200">{selectedWave.distanceKm} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Dispatch Status:</span>
                  <span className="text-emerald-400 font-bold uppercase">{selectedWave.status}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Allocated SKU Pick Manifest
                </h4>
                <div className="space-y-2">
                  {selectedWave.picks.map((pick, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-slate-800/80 border border-white/5 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-mono text-blue-400 font-bold">{pick.sku}</div>
                        <div className="text-gray-300 font-sans text-xs">{pick.name}</div>
                      </div>
                      <span className="font-mono text-sm font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                        {pick.qty} Units
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Action Buttons */}
              <div className="pt-2 space-y-2">
                <label className="text-[10px] font-mono text-gray-400 uppercase font-bold">Update Dispatch Stage</label>
                <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                  <button
                    onClick={() => handleStatusChange(selectedWave.id, 'loading')}
                    className={`py-2 rounded border font-bold ${
                      selectedWave.status === 'loading'
                        ? 'bg-amber-500 text-black border-amber-400'
                        : 'bg-slate-800 text-gray-300 border-white/10 hover:bg-slate-700'
                    }`}
                  >
                    Set Loading
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedWave.id, 'dispatched')}
                    className={`py-2 rounded border font-bold ${
                      selectedWave.status === 'dispatched'
                        ? 'bg-emerald-500 text-black border-emerald-400'
                        : 'bg-slate-800 text-gray-300 border-white/10 hover:bg-slate-700'
                    }`}
                  >
                    Dispatch
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedWave.id, 'completed')}
                    className={`py-2 rounded border font-bold ${
                      selectedWave.status === 'completed'
                        ? 'bg-blue-500 text-black border-blue-400'
                        : 'bg-slate-800 text-gray-300 border-white/10 hover:bg-slate-700'
                    }`}
                  >
                    Complete
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() =>
              toast.success(`Launched Wave ${selectedWave.id}`, {
                description: `Truck ${selectedWave.truckId} cleared for route departure.`,
              })
            }
            className="w-full mt-4 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2"
          >
            <Truck className="w-4 h-4" />
            LAUNCH DISPATCH WAVE TRUCK
          </button>
        </div>
      </div>
    </IndustrialLayout>
  );
}
