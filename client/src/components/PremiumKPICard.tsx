import { TrendingUp, TrendingDown, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PremiumKPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  status?: 'healthy' | 'warning' | 'critical';
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
  description?: string;
  sparkline?: number[];
  aiInsight?: string;
  onClick?: () => void;
}

export default function PremiumKPICard({
  title,
  value,
  unit,
  status = 'healthy',
  trend,
  trendValue,
  icon,
  description,
  sparkline,
  aiInsight,
  onClick,
}: PremiumKPICardProps) {
  const statusColors = {
    healthy: 'from-success/20 to-success/5 border-success/30',
    warning: 'from-warning/20 to-warning/5 border-warning/30',
    critical: 'from-destructive/20 to-destructive/5 border-destructive/30',
  };

  const statusBadgeColors = {
    healthy: 'bg-success/20 text-success border-success/30',
    warning: 'bg-warning/20 text-warning border-warning/30',
    critical: 'bg-destructive/20 text-destructive border-destructive/30',
  };

  const trendColors = {
    up: 'text-success',
    down: 'text-destructive',
    neutral: 'text-muted-foreground',
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden rounded-2xl p-6 backdrop-blur-xl',
        'bg-gradient-to-br', statusColors[status],
        'border-2 transition-all duration-300',
        'hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1',
        onClick && 'cursor-pointer hover:border-primary/50'
      )}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      {/* Content */}
      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{title}</p>
          </div>
          {icon && <div className="text-3xl opacity-70 group-hover:opacity-100 transition-opacity">{icon}</div>}
        </div>

        {/* Main Value */}
        <div className="space-y-1">
          <div className="flex items-baseline gap-2">
            <span className="font-sora font-700 text-4xl bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              {value}
            </span>
            {unit && <span className="text-sm text-muted-foreground font-medium">{unit}</span>}
          </div>
        </div>

        {/* Sparkline Chart (simple representation) */}
        {sparkline && (
          <div className="h-8 flex items-end gap-1 opacity-60">
            {sparkline.map((val, idx) => (
              <div
                key={idx}
                className="flex-1 bg-gradient-to-t from-primary to-accent rounded-sm transition-all duration-300 group-hover:opacity-100"
                style={{ height: `${(val / 100) * 100}%` }}
              ></div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          {/* Trend */}
          {trend && trendValue && (
            <div className={cn('flex items-center gap-1 text-sm font-semibold', trendColors[trend])}>
              {trend === 'up' && <TrendingUp size={16} />}
              {trend === 'down' && <TrendingDown size={16} />}
              <span>{trendValue}</span>
            </div>
          )}

          {/* Status Badge */}
          <div className={cn('flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border', statusBadgeColors[status])}>
            <div className={cn('w-2 h-2 rounded-full', {
              'bg-success': status === 'healthy',
              'bg-warning': status === 'warning',
              'bg-destructive': status === 'critical',
            })}></div>
            <span className="capitalize">{status}</span>
          </div>
        </div>

        {/* Description */}
        {description && <p className="text-xs text-muted-foreground">{description}</p>}

        {/* AI Insight */}
        {aiInsight && (
          <div className="mt-3 pt-3 border-t border-white/10 flex gap-2">
            <Zap size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground italic">{aiInsight}</p>
          </div>
        )}
      </div>

      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 20px rgba(59, 130, 246, 0.1)',
        }}
      ></div>
    </div>
  );
}
