import React, { useState } from 'react';
import IndustrialLayout from '@/components/IndustrialLayout';
import IndustrialChart from '@/components/IndustrialChart';
import { Cpu, TrendingUp, Calendar, Target, Sliders, Zap, Download, Layers, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface ForecastPoint {
  day: string;
  actual?: number;
  forecast: number;
  lowerBound: number;
  upperBound: number;
}

const baselineForecastData: ForecastPoint[] = [
  { day: 'Day 1', actual: 410, forecast: 420, lowerBound: 390, upperBound: 450 },
  { day: 'Day 2', actual: 440, forecast: 450, lowerBound: 420, upperBound: 480 },
  { day: 'Day 3', actual: 510, forecast: 500, lowerBound: 470, upperBound: 540 },
  { day: 'Day 4', forecast: 530, lowerBound: 490, upperBound: 570 },
  { day: 'Day 5', forecast: 610, lowerBound: 560, upperBound: 660 },
  { day: 'Day 6', forecast: 590, lowerBound: 540, upperBound: 640 },
  { day: 'Day 7', forecast: 670, lowerBound: 610, upperBound: 730 },
  { day: 'Day 8', forecast: 710, lowerBound: 640, upperBound: 780 },
  { day: 'Day 9', forecast: 680, lowerBound: 610, upperBound: 750 },
  { day: 'Day 10', forecast: 740, lowerBound: 670, upperBound: 810 },
];

export default function Forecasting() {
  const [selectedModel, setSelectedModel] = useState<'ARIMA' | 'Prophet' | 'XGBoost' | 'NeuralTrend'>('Prophet');
  const [promoMultiplier, setPromoMultiplier] = useState(1.0);
  const [confidenceLevel, setConfidenceLevel] = useState<'95%' | '80%'>('95%');

  const modelMetrics = {
    ARIMA: { accuracy: '91.8%', mape: '6.4%', confidence: '92%', latency: '14ms' },
    Prophet: { accuracy: '95.4%', mape: '4.2%', confidence: '96%', latency: '32ms' },
    XGBoost: { accuracy: '96.1%', mape: '3.8%', confidence: '97%', latency: '48ms' },
    NeuralTrend: { accuracy: '94.7%', mape: '4.9%', confidence: '94%', latency: '82ms' },
  };

  const currentMetrics = modelMetrics[selectedModel];

  // Adjusted chart data according to selected promo multiplier
  const adjustedChartData = baselineForecastData.map((pt) => ({
    ...pt,
    forecast: Math.round(pt.forecast * promoMultiplier),
    lowerBound: Math.round(pt.lowerBound * promoMultiplier),
    upperBound: Math.round(pt.upperBound * promoMultiplier),
  }));

  const skuForecasts = [
    { sku: 'SKU-1001', name: 'Eco Solar Battery Module', stock: 420, forecast7d: 380, forecast30d: 1450, risk: 'Optimal' },
    { sku: 'SKU-1002', name: 'HVAC Smart Controller', stock: 45, forecast7d: 190, forecast30d: 780, risk: 'High Risk' },
    { sku: 'SKU-1003', name: 'Coolant Fluid (50L)', stock: 92, forecast7d: 110, forecast30d: 460, risk: 'Warning' },
    { sku: 'SKU-1004', name: 'High Torque Servo Actuator', stock: 310, forecast7d: 220, forecast30d: 940, risk: 'Optimal' },
    { sku: 'SKU-1005', name: 'Heavy Duty Steel Enclosure', stock: 18, forecast7d: 85, forecast30d: 340, risk: 'Critical' },
  ];

  return (
    <IndustrialLayout>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-mono uppercase">
            AI SKU Demand Forecasting Matrix
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Weighted time-series projections, confidence bounds, multi-model comparison, and promotion simulation.
          </p>
        </div>

        <button
          onClick={() => toast.success('Forecast Projections Exported (CSV)')}
          className="px-4 py-2 rounded-lg bg-slate-900 border border-white/10 hover:border-white/20 text-gray-300 text-xs font-mono font-bold uppercase flex items-center gap-2 transition-all"
        >
          <Download className="w-4 h-4 text-blue-400" />
          Export Predictions
        </button>
      </div>

      {/* Model Selection Tabs */}
      <div className="p-4 rounded-xl glass-panel border border-white/10 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-blue-400 animate-pulse" />
          <span className="text-xs font-mono font-bold text-gray-300 uppercase">Selected ML Engine:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
          {(['ARIMA', 'Prophet', 'XGBoost', 'NeuralTrend'] as const).map((model) => (
            <button
              key={model}
              onClick={() => {
                setSelectedModel(model);
                toast.info(`Switched to ${model} Engine`);
              }}
              className={`px-4 py-2 rounded-lg border transition-all uppercase ${
                selectedModel === model
                  ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                  : 'bg-slate-900 text-gray-400 border-white/10 hover:text-white'
              }`}
            >
              {model}
            </button>
          ))}
        </div>
      </div>

      {/* Model Accuracy Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Forecast Accuracy</span>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">{currentMetrics.accuracy}</div>
          <p className="text-[11px] text-gray-400 mt-1">Cross-Validation R²</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Mean Absolute Error (MAPE)</span>
          <div className="text-2xl font-bold font-mono text-blue-400 mt-1">{currentMetrics.mape}</div>
          <p className="text-[11px] text-gray-400 mt-1">Average Residual Gap</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Model Confidence</span>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-1">{currentMetrics.confidence}</div>
          <p className="text-[11px] text-gray-400 mt-1">Statistical Significance</p>
        </div>

        <div className="p-4 rounded-xl glass-panel border border-white/10">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Inferencing Latency</span>
          <div className="text-2xl font-bold font-mono text-purple-400 mt-1">{currentMetrics.latency}</div>
          <p className="text-[11px] text-gray-400 mt-1">Python FastAPI Execution</p>
        </div>
      </div>

      {/* Scenario Multiplier Controls */}
      <div className="p-5 rounded-xl glass-panel border border-white/10 mb-6 bg-slate-900/60">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-mono font-bold uppercase text-white">Demand Promotion & Spike Simulator</h3>
          </div>
          <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
            Multiplier: {(promoMultiplier * 100).toFixed(0)}%
          </span>
        </div>

        <input
          type="range"
          min="0.8"
          max="1.8"
          step="0.05"
          value={promoMultiplier}
          onChange={(e) => setPromoMultiplier(Number(e.target.value))}
          className="w-full accent-blue-500 bg-slate-800 h-2.5 rounded-lg cursor-pointer mb-2"
        />

        <div className="flex justify-between text-[10px] font-mono text-gray-500">
          <span>-20% Low Season</span>
          <span>1.0x Normal Demand</span>
          <span>+80% Flash Promotion Surge</span>
        </div>
      </div>

      {/* Demand Curve Chart */}
      <div className="mb-8">
        <IndustrialChart
          title={`Aggregated Demand Forecast (${selectedModel} Engine - ${confidenceLevel} Confidence Interval)`}
          data={adjustedChartData}
          type="area"
          dataKey="forecast"
          stroke="#3b82f6"
          fill="#3b82f6"
          height={320}
        />
      </div>

      {/* SKU Level Predictions Table */}
      <div className="glass-panel rounded-xl border border-white/10 overflow-hidden mb-8">
        <div className="p-4 bg-[#0f172a] border-b border-white/10">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-white">
            SKU-Level 7-Day & 30-Day Demand Predictions
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-[#0b1326] text-gray-400 uppercase tracking-widest border-b border-white/10">
              <tr>
                <th className="p-4">SKU Code</th>
                <th className="p-4">Product Name</th>
                <th className="p-4 text-right">Current Stock</th>
                <th className="p-4 text-right">7-Day Demand</th>
                <th className="p-4 text-right">30-Day Demand</th>
                <th className="p-4 text-center">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {skuForecasts.map((item) => (
                <tr key={item.sku} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-bold text-blue-400">{item.sku}</td>
                  <td className="p-4 text-white font-sans font-semibold">{item.name}</td>
                  <td className="p-4 text-right text-gray-300 font-bold">{item.stock} units</td>
                  <td className="p-4 text-right text-blue-400 font-bold">{Math.round(item.forecast7d * promoMultiplier)} units</td>
                  <td className="p-4 text-right text-emerald-400 font-bold">{Math.round(item.forecast30d * promoMultiplier)} units</td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.risk === 'Critical' || item.risk === 'High Risk'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse'
                          : item.risk === 'Warning'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {item.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </IndustrialLayout>
  );
}
