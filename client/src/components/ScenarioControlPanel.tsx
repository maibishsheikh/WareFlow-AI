import React, { useState } from 'react';
import { Sliders, Zap, RotateCcw, AlertCircle, CheckCircle2, Leaf, Shield, Clock, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

interface ScenarioControlPanelProps {
  onRunAutomation: (policy: {
    demandMultiplier: number;
    leadTimeDays: number;
    serviceLevel: number;
    sustainabilityWeight: number;
  }) => Promise<void>;
  isExecuting?: boolean;
}

export default function ScenarioControlPanel({ onRunAutomation, isExecuting = false }: ScenarioControlPanelProps) {
  const [demandMultiplier, setDemandMultiplier] = useState(115);
  const [leadTimeDays, setLeadTimeDays] = useState(4);
  const [serviceLevel, setServiceLevel] = useState(94);
  const [sustainabilityWeight, setSustainabilityWeight] = useState(35);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    try {
      await onRunAutomation({
        demandMultiplier,
        leadTimeDays,
        serviceLevel,
        sustainabilityWeight,
      });
      toast.success('Scenario Optimization Complete!', {
        description: `Recalculated demand surge (${demandMultiplier}%), lead time (${leadTimeDays}d), and service target (${serviceLevel}%).`,
      });
    } catch (err: any) {
      toast.error('Simulation Failed', {
        description: err?.message || 'Could not connect to optimization engine.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setDemandMultiplier(100);
    setLeadTimeDays(4);
    setServiceLevel(95);
    setSustainabilityWeight(20);
    toast.info('Parameters Reset to Baseline');
  };

  return (
    <div className="glass-panel p-5 rounded-xl border border-white/10 bg-gradient-to-br from-[#171f33] to-[#0b1326] relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white font-mono tracking-wide uppercase">
              WHAT-IF SCENARIO OPTIMIZER ENGINE
            </h2>
            <p className="text-xs text-gray-400">
              Adjust policy variables to simulate supply chain shocks, demand surges, and eco-routing rules.
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-2 rounded-lg bg-black/40 hover:bg-slate-800 text-gray-400 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5 transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Baseline
        </button>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Slider 1: Demand Multiplier */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <label className="text-xs font-mono font-bold text-gray-200">Demand Surge</label>
            </div>
            <span className="font-mono text-sm font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              {demandMultiplier}%
            </span>
          </div>

          <input
            type="range"
            min="80"
            max="200"
            step="5"
            value={demandMultiplier}
            onChange={(e) => setDemandMultiplier(Number(e.target.value))}
            className="w-full accent-blue-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
          />

          <div className="flex justify-between text-[10px] font-mono text-gray-500">
            <span>80% (Slump)</span>
            <span>100% (Normal)</span>
            <span>200% (Spike)</span>
          </div>
        </div>

        {/* Slider 2: Lead Time */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <label className="text-xs font-mono font-bold text-gray-200">Supplier Lead Time</label>
            </div>
            <span className="font-mono text-sm font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              {leadTimeDays} Days
            </span>
          </div>

          <input
            type="range"
            min="1"
            max="14"
            step="1"
            value={leadTimeDays}
            onChange={(e) => setLeadTimeDays(Number(e.target.value))}
            className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
          />

          <div className="flex justify-between text-[10px] font-mono text-gray-500">
            <span>1d (Fast)</span>
            <span>4d (Avg)</span>
            <span>14d (Delay)</span>
          </div>
        </div>

        {/* Slider 3: Target Service Level */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <label className="text-xs font-mono font-bold text-gray-200">Service Level</label>
            </div>
            <span className="font-mono text-sm font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {serviceLevel}%
            </span>
          </div>

          <input
            type="range"
            min="80"
            max="99"
            step="1"
            value={serviceLevel}
            onChange={(e) => setServiceLevel(Number(e.target.value))}
            className="w-full accent-emerald-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
          />

          <div className="flex justify-between text-[10px] font-mono text-gray-500">
            <span>80% (Standard)</span>
            <span>95% (High)</span>
            <span>99% (Strict)</span>
          </div>
        </div>

        {/* Slider 4: Sustainability Eco-Weight */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-300" />
              <label className="text-xs font-mono font-bold text-gray-200">Eco-Route Weight</label>
            </div>
            <span className="font-mono text-sm font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
              {sustainabilityWeight}%
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={sustainabilityWeight}
            onChange={(e) => setSustainabilityWeight(Number(e.target.value))}
            className="w-full accent-teal-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
          />

          <div className="flex justify-between text-[10px] font-mono text-gray-500">
            <span>0% (Speed)</span>
            <span>50% (Balanced)</span>
            <span>100% (Green)</span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-white/10">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
          <CheckCircle2 className="w-4 h-4 text-blue-400" />
          <span>Python Optimization Microservice: Ready for matrix calculation</span>
        </div>

        <button
          onClick={handleRun}
          disabled={loading || isExecuting}
          className={`w-full sm:w-auto px-8 py-3 rounded-lg font-mono font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
            loading || isExecuting
              ? 'bg-blue-800/50 text-gray-400 cursor-not-allowed border border-blue-500/20'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_25px_rgba(59,130,246,0.5)] hover:shadow-[0_0_35px_rgba(59,130,246,0.8)] border border-blue-400/50'
          }`}
        >
          <Zap className={`w-4 h-4 ${loading || isExecuting ? 'animate-bounce' : ''}`} />
          {loading || isExecuting ? 'OPTIMIZING MATRIX...' : 'RUN ONE-CLICK AI AUTOMATION'}
        </button>
      </div>
    </div>
  );
}
