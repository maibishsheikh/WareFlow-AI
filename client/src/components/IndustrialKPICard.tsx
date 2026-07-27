import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface IndustrialKPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  status?: 'optimal' | 'warning' | 'danger';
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
  const statusColors = {
    optimal: 'rgba(16, 185, 129, 0.1)',
    warning: 'rgba(245, 158, 11, 0.1)',
    danger: 'rgba(239, 68, 68, 0.1)',
  };

  const statusTextColors = {
    optimal: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
  };

  const statusBorderColors = {
    optimal: 'rgba(16, 185, 129, 0.3)',
    warning: 'rgba(245, 158, 11, 0.3)',
    danger: 'rgba(239, 68, 68, 0.3)',
  };

  return (
    <div
      className="glass-panel p-6 rounded-lg group cursor-pointer relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        border: `1px solid ${statusBorderColors[status]}`,
      }}
    >
      {/* Animated background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at top right, ${statusColors[status]}, transparent)`,
        }}
      />

      <div className="relative z-10">
        {/* Header with icon and title */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
              {title}
            </p>
          </div>
          {icon && (
            <div
              className="p-2 rounded-lg"
              style={{
                backgroundColor: statusColors[status],
                color: statusTextColors[status],
              }}
            >
              {icon}
            </div>
          )}
        </div>

        {/* Main value */}
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span
              className="font-mono text-3xl font-bold"
              style={{ color: '#dae2fd' }}
            >
              {value}
            </span>
            {unit && (
              <span className="text-sm text-gray-400 font-mono">{unit}</span>
            )}
          </div>

          {/* Trend indicator */}
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {trend > 0 ? (
                <>
                  <TrendingUp size={14} style={{ color: '#10b981' }} />
                  <span className="text-xs font-mono text-green-400">
                    +{trend}% vs yesterday
                  </span>
                </>
              ) : (
                <>
                  <TrendingDown size={14} style={{ color: '#ef4444' }} />
                  <span className="text-xs font-mono text-red-400">
                    {trend}% vs yesterday
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Sparkline chart */}
        {sparkline && (
          <div className="mb-4 h-8 flex items-end gap-1">
            {sparkline.map((value, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t transition-all duration-200 group-hover:opacity-80"
                style={{
                  height: `${(value / Math.max(...sparkline)) * 100}%`,
                  backgroundColor: statusTextColors[status],
                  opacity: 0.6,
                  minHeight: '2px',
                }}
              />
            ))}
          </div>
        )}

        {/* AI Insight */}
        {aiInsight && (
          <div
            className="text-xs p-2 rounded border"
            style={{
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              borderColor: 'rgba(59, 130, 246, 0.3)',
              color: '#adc6ff',
            }}
          >
            💡 {aiInsight}
          </div>
        )}
      </div>

      {/* Animated border on hover */}
      <style>{`
        @keyframes borderGlow {
          0%, 100% {
            border-color: ${statusBorderColors[status]};
            box-shadow: 0 0 0 0 ${statusColors[status]};
          }
          50% {
            border-color: ${statusTextColors[status]};
            box-shadow: 0 0 12px ${statusColors[status]};
          }
        }
        
        .glass-panel:hover {
          animation: borderGlow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
