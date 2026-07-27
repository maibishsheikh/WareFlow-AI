import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  status?: 'healthy' | 'warning' | 'critical';
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
  description?: string;
  onClick?: () => void;
}

export default function KPICard({
  title,
  value,
  unit,
  status = 'healthy',
  trend,
  trendValue,
  icon,
  description,
  onClick,
}: KPICardProps) {
  const statusColors = {
    healthy: 'bg-success/10 border-success/30 text-success',
    warning: 'bg-warning/10 border-warning/30 text-warning',
    critical: 'bg-destructive/10 border-destructive/30 text-destructive',
  };

  const statusBgColors = {
    healthy: 'bg-success',
    warning: 'bg-warning',
    critical: 'bg-destructive',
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
        'bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200',
        onClick && 'cursor-pointer hover:border-primary/50'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-500 mb-1">{title}</p>
        </div>
        {icon && <div className="text-2xl opacity-60">{icon}</div>}
      </div>

      {/* Value */}
      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="font-sora font-700 text-3xl text-foreground">{value}</span>
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </div>
      </div>

      {/* Status & Trend */}
      <div className="flex items-center justify-between">
        {/* Trend */}
        {trend && trendValue && (
          <div className={cn('flex items-center gap-1 text-sm font-500', trendColors[trend])}>
            {trend === 'up' && <TrendingUp size={16} />}
            {trend === 'down' && <TrendingDown size={16} />}
            <span>{trendValue}</span>
          </div>
        )}

        {/* Status Badge */}
        <div className={cn('flex items-center gap-1 px-2 py-1 rounded-full text-xs font-500', statusColors[status])}>
          <div className={cn('w-2 h-2 rounded-full', statusBgColors[status])}></div>
          <span className="capitalize">{status}</span>
        </div>
      </div>

      {/* Description */}
      {description && <p className="text-xs text-muted-foreground mt-3">{description}</p>}
    </div>
  );
}
