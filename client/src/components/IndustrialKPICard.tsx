import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { StockStatus } from '../types';

interface IndustrialKPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  status?: StockStatus;
  icon?: React.ReactNode;
  sparkline?: number[];
  aiInsight?: string;
}

export default function IndustrialKPICard({
  title,
  value,
  unit,
  trend,
  status = 'optimal',
  icon,
  sparkline,
  aiInsight,
}: IndustrialKPICardProps) {
  const statusStyles: Record<StockStatus, { bg: string; text: string; border: string; glow: string }> = {
    optimal: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      glow: 'group-hover:border-emerald-400/60',
    },
    warning: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      glow: 'group-hover:border-amber-400/60',
    },
    danger: {
      bg: 'bg-red-500/10',
      text: 'text-red-400',
      border: 'border-red-500/30',
      glow: 'group-hover:border-red-400/60',
    },
  };

  const currentStyle = statusStyles[status] || statusStyles.optimal;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={`${title}: ${value} ${unit || ''}`}
      className={`glass-panel p-5 rounded-xl group cursor-pointer relative overflow-hidden transition-all duration-300 border ${currentStyle.border} ${currentStyle.glow} hover:shadow-lg focus-visible:ring-2 focus-visible:ring-blue-400`}
    >
      <div className="relative z-10">
        {/* Header with icon and title */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-1">
              {title}
            </p>
          </div>
          {icon && (
            <div className={`p-2 rounded-lg ${currentStyle.bg} ${currentStyle.text}`}>
              {icon}
            </div>
          )}
        </div>

        {/* Main value */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl font-extrabold text-white tracking-tight">
              {value}
            </span>
            {unit && <span className="text-xs text-gray-400 font-mono font-medium">{unit}</span>}
          </div>

          {/* Trend indicator */}
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-1.5">
              {trend >= 0 ? (
                <>
                  <TrendingUp size={14} className="text-emerald-400" aria-hidden="true" />
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    +{trend}% vs yesterday
                  </span>
                </>
              ) : (
                <>
                  <TrendingDown size={14} className="text-red-400" aria-hidden="true" />
                  <span className="text-xs font-mono font-bold text-red-400">
                    {trend}% vs yesterday
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Sparkline chart */}
        {sparkline && sparkline.length > 0 && (
          <div
            className="mb-3 h-8 flex items-end gap-1"
            aria-label={`Sparkline trend data points: ${sparkline.join(', ')}`}
          >
            {sparkline.map((val, idx) => {
              const maxVal = Math.max(...sparkline, 1);
              const heightPercent = (val / maxVal) * 100;
              return (
                <div
                  key={idx}
                  className={`flex-1 rounded-t transition-all duration-200 ${currentStyle.bg} hover:opacity-100`}
                  style={{
                    height: `${Math.max(10, heightPercent)}%`,
                    backgroundColor: status === 'optimal' ? '#10b981' : status === 'warning' ? '#f59e0b' : '#ef4444',
                    opacity: 0.65,
                  }}
                />
              );
            })}
          </div>
        )}

        {/* AI Insight */}
        {aiInsight && (
          <div className="text-xs p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 font-sans flex items-start gap-1.5">
            <span className="shrink-0" aria-hidden="true">💡</span>
            <span>{aiInsight}</span>
          </div>
        )}
      </div>
    </div>
  );
}
