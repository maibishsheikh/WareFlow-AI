import { Clock, Truck, Package, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DispatchWaveCardProps {
  waveId: string;
  departureTime: string;
  trucks: number;
  packages: number;
  capacity: number;
  status: 'scheduled' | 'in-progress' | 'completed';
  route?: string;
  onClick?: () => void;
}

export default function DispatchWaveCard({
  waveId,
  departureTime,
  trucks,
  packages,
  capacity,
  status,
  route,
  onClick,
}: DispatchWaveCardProps) {
  const statusColors = {
    scheduled: 'bg-warning/10 border-warning/30 text-warning',
    'in-progress': 'bg-primary/10 border-primary/30 text-primary',
    completed: 'bg-success/10 border-success/30 text-success',
  };

  const capacityPercent = (capacity / 100) * 100;

  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200',
        onClick && 'cursor-pointer hover:border-primary/50'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-sora font-600 text-foreground">Wave {waveId}</h4>
          <p className="text-xs text-muted-foreground mt-1">{departureTime}</p>
        </div>
        <div className={cn('px-2 py-1 rounded-full text-xs font-500', statusColors[status])}>
          <span className="capitalize">{status}</span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Truck size={16} className="text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Trucks</p>
            <p className="font-600 text-foreground">{trucks}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Package size={16} className="text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Packages</p>
            <p className="font-600 text-foreground">{packages}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Route</p>
            <p className="font-600 text-foreground">{route || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Capacity Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-muted-foreground">Capacity</p>
          <p className="text-xs font-600 text-foreground">{capacity}%</p>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-300',
              capacity < 70 ? 'bg-success' : capacity < 90 ? 'bg-warning' : 'bg-destructive'
            )}
            style={{ width: `${capacityPercent}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
