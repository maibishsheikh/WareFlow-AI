import React, { useState } from 'react';
import { Package, Truck, Activity, Cpu, ShieldCheck, Thermometer, ArrowRight } from 'lucide-react';

interface ZoneData {
  id: string;
  name: string;
  code: string;
  category: string;
  capacity: number;
  occupancy: number;
  temperature?: string;
  status: 'optimal' | 'warning' | 'danger';
  activeSkus: string[];
  agvCount: number;
}

const zones: ZoneData[] = [
  {
    id: 'zone-a',
    name: 'Zone A - High Velocity Pick',
    code: 'ZA-PICK',
    category: 'Fast Moving Consumer Goods',
    capacity: 5000,
    occupancy: 88,
    status: 'optimal',
    activeSkus: ['SKU-1001 (Eco Solar Battery)', 'SKU-1004 (Thermal Controller)'],
    agvCount: 3,
  },
  {
    id: 'zone-b',
    name: 'Zone B - Cold Storage & Pharma',
    code: 'ZB-COLD',
    category: 'Climate Controlled (2°C - 8°C)',
    capacity: 2500,
    occupancy: 94,
    temperature: '4.2°C',
    status: 'warning',
    activeSkus: ['SKU-2002 (Coolant Fluid X)', 'SKU-2005 (Bio-Gel Vials)'],
    agvCount: 2,
  },
  {
    id: 'zone-c',
    name: 'Zone C - Electronics & Heavy Gear',
    code: 'ZC-ELEC',
    category: 'High-Value Electronics',
    capacity: 3500,
    occupancy: 62,
    status: 'optimal',
    activeSkus: ['SKU-3001 (Li-Ion Pack v2)', 'SKU-3008 (Servo Drives)'],
    agvCount: 1,
  },
  {
    id: 'zone-d',
    name: 'Zone D - Bulk Reserve Racks',
    code: 'ZD-BULK',
    category: 'Pallet Racking & Bulk Oversize',
    capacity: 8000,
    occupancy: 45,
    status: 'optimal',
    activeSkus: ['SKU-4001 (Heavy Enclosure)', 'SKU-4010 (Frame Steel)'],
    agvCount: 2,
  },
];

const dockDoors = [
  { id: 1, name: 'Dock 01', status: 'LOADING', truck: 'Truck TR-402', progress: 85, wave: 'Wave #104' },
  { id: 2, name: 'Dock 02', status: 'UNLOADING', truck: 'Inbound IB-881', progress: 40, wave: 'Inbound Supply' },
  { id: 3, name: 'Dock 03', status: 'READY', truck: 'Truck TR-109', progress: 100, wave: 'Wave #105' },
  { id: 4, name: 'Dock 04', status: 'IDLE', truck: 'None', progress: 0, wave: 'Available' },
  { id: 5, name: 'Dock 05', status: 'DISPATCHED', truck: 'Truck TR-301', progress: 100, wave: 'Express South' },
  { id: 6, name: 'Dock 06', status: 'MAINTENANCE', truck: 'Dock Closed', progress: 0, wave: 'N/A' },
];

export default function WarehouseFloorMap() {
  const [selectedZone, setSelectedZone] = useState<ZoneData>(zones[0]);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  return (
    <section
      aria-label="Warehouse floor map and zone inspector"
      className="glass-panel p-5 rounded-xl border border-white/10 relative overflow-hidden bg-gradient-to-br from-[#131b2e] to-[#0b1326]"
    >
      {/* Top Bar Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-400 animate-pulse" />
            <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono">
              2D Spatial Warehouse Floor Matrix
            </h2>
            <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
              LIVE TELEMETRY
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            Interactive facility layout: Click zones to inspect capacity, AGV routes, and dock door waves.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/30 border border-white/5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-gray-300">8 AGVs Active</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/30 border border-white/5">
            <Thermometer className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-gray-300">HVAC: 19.5°C Ambient</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Layout Map (Left) + Zone Inspector Details (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Spatial SVG Floor Map */}
        <div className="lg:col-span-8 bg-[#070d1a] p-4 rounded-lg border border-white/10 relative min-h-[380px] flex flex-col justify-between">
          {/* Map Grid overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none rounded-lg"
            style={{
              backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Dock Doors Header Line */}
          <div className="mb-4">
            <div className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-400" />
              NORTH RECEIVING & DISPATCH DOCKS (BAY 01 - 06)
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2" role="list" aria-label="Loading dock bays">
              {dockDoors.map((dock) => (
                <div
                  role="listitem"
                  aria-label={`${dock.name}: ${dock.status}, ${dock.truck}`}
                  key={dock.id}
                  className={`p-2 rounded border text-center transition-all ${
                    dock.status === 'LOADING'
                      ? 'bg-blue-950/40 border-blue-500/40 text-blue-300'
                      : dock.status === 'UNLOADING'
                      ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                      : dock.status === 'READY'
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : dock.status === 'DISPATCHED'
                      ? 'bg-purple-950/40 border-purple-500/40 text-purple-300'
                      : 'bg-slate-900/50 border-white/5 text-gray-500'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold">{dock.name}</div>
                  <div className="text-[9px] font-mono truncate">{dock.truck}</div>
                  <div className="w-full bg-black/40 h-1 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className={`h-full ${
                        dock.status === 'LOADING'
                          ? 'bg-blue-400'
                          : dock.status === 'READY'
                          ? 'bg-emerald-400'
                          : 'bg-amber-400'
                      }`}
                      style={{ width: `${dock.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Zones SVG Interactive Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2 relative z-10" role="listbox" aria-label="Warehouse zones">
            {zones.map((zone) => {
              const isSelected = selectedZone.id === zone.id;
              const isHovered = hoveredZone === zone.id;

              return (
                <div
                  key={zone.id}
                  role="option"
                  aria-selected={isSelected}
                  aria-label={`${zone.name}, ${zone.occupancy}% occupied, ${zone.agvCount} AGVs active`}
                  tabIndex={0}
                  onClick={() => setSelectedZone(zone)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedZone(zone); } }}
                  onMouseEnter={() => setHoveredZone(zone.id)}
                  onMouseLeave={() => setHoveredZone(null)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 relative group overflow-hidden focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none ${
                    isSelected
                      ? 'bg-blue-900/25 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.25)]'
                      : isHovered
                      ? 'bg-slate-800/60 border-white/30'
                      : 'bg-slate-900/50 border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Subtle indicator bar */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      zone.status === 'danger'
                        ? 'bg-red-500'
                        : zone.status === 'warning'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                  />

                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 rounded bg-black/40 text-blue-300 border border-blue-500/20">
                        {zone.code}
                      </span>
                      <h3 className="text-sm font-bold text-white mt-1.5">{zone.name}</h3>
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        zone.status === 'warning'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {zone.occupancy}% FILL
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mb-3 line-clamp-1">{zone.category}</p>

                  {/* Occupancy bar */}
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-white/5 mb-2">
                    <div
                      className={`h-full transition-all duration-500 ${
                        zone.occupancy > 90
                          ? 'bg-gradient-to-r from-amber-500 to-red-500'
                          : 'bg-gradient-to-r from-blue-500 to-emerald-400'
                      }`}
                      style={{ width: `${zone.occupancy}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                    <span>AGVs: {zone.agvCount} unit(s)</span>
                    {zone.temperature && (
                      <span className="text-blue-300 font-semibold">{zone.temperature}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* AGV Path Animated Track Line */}
          <div className="mt-3 py-2 px-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-gray-300">
              <Activity className="w-4 h-4 text-emerald-400 animate-spin" />
              <span>AGV Highway Fleet: Active Routing (Zone A ↔ Dock 03)</span>
            </div>
            <div className="text-blue-400 font-semibold flex items-center gap-1">
              <span>View Route Mesh</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Selected Zone Detail Inspector (Right Column) */}
        <div className="lg:col-span-4 bg-slate-900/70 p-5 rounded-lg border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div>
                <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-widest">
                  ZONE INSPECTOR
                </span>
                <h3 className="text-lg font-bold text-white">{selectedZone.name}</h3>
              </div>
              <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono text-xs font-bold">
                {selectedZone.code}
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Category:</span>
                  <span className="text-white font-medium">{selectedZone.category}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Total Rack Bins:</span>
                  <span className="font-mono text-emerald-400 font-bold">{selectedZone.capacity.toLocaleString()} Bins</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Occupancy Level:</span>
                  <span className="font-mono text-amber-400 font-bold">{selectedZone.occupancy}%</span>
                </div>
                {selectedZone.temperature && (
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">HVAC Sensor:</span>
                    <span className="font-mono text-blue-300 font-bold">{selectedZone.temperature}</span>
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Active Stored SKUs
                </h4>
                <div className="space-y-2">
                  {selectedZone.activeSkus.map((sku, idx) => (
                    <div key={idx} className="p-2.5 rounded bg-slate-800/80 border border-white/5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-blue-400" />
                        <span className="font-mono text-gray-200">{sku}</span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        IN STOCK
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-500/20 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-blue-300">
                  <ShieldCheck className="w-4 h-4" />
                  <span>AI Placement Recommendation</span>
                </div>
                <p className="text-gray-300 text-[11px] leading-relaxed">
                  Zone velocity score is high. Move fast-selling SKU-1004 closer to Dock 03 to decrease pick cycle times by 14.2 seconds per order.
                </p>
              </div>
            </div>
          </div>

          <button aria-label="Rebalance zone slotting for selected zone" className="w-full mt-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none">
            <Activity className="w-4 h-4" />
            REBALANCING ZONE SLOTTING
          </button>
        </div>
      </div>
    </section>
  );
}
