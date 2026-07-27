import { AlertTriangle, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SKUItem {
  id: string;
  name: string;
  stock: number;
  reorderPoint: number;
  status: 'healthy' | 'warning' | 'critical';
  demand?: number;
}

interface InventoryGridProps {
  items: SKUItem[];
  onItemClick?: (item: SKUItem) => void;
}

export default function InventoryGrid({ items, onItemClick }: InventoryGridProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-success/20 border-success/40 text-success';
      case 'warning':
        return 'bg-warning/20 border-warning/40 text-warning';
      case 'critical':
        return 'bg-destructive/20 border-destructive/40 text-destructive';
      default:
        return 'bg-muted/20 border-muted/40 text-muted-foreground';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => onItemClick?.(item)}
          className={cn(
            'bg-card border-2 rounded-lg p-4 transition-all duration-200',
            getStatusColor(item.status),
            onItemClick && 'cursor-pointer hover:shadow-md hover:scale-105'
          )}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h4 className="font-sora font-600 text-sm text-foreground">{item.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">SKU: {item.id}</p>
            </div>
            {item.status === 'critical' && <AlertTriangle size={16} className="text-destructive" />}
            {item.status === 'warning' && <TrendingDown size={16} className="text-warning" />}
          </div>

          {/* Stock Info */}
          <div className="mb-3">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-sora font-700 text-lg text-foreground">{item.stock}</span>
              <span className="text-xs text-muted-foreground">units</span>
            </div>
            <p className="text-xs text-muted-foreground">Reorder: {item.reorderPoint}</p>
          </div>

          {/* Demand */}
          {item.demand !== undefined && (
            <div className="text-xs text-muted-foreground">
              <p>Demand: {item.demand} units/day</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
