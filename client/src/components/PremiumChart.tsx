import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { cn } from '@/lib/utils';

interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
}

interface PremiumChartProps {
  title: string;
  description?: string;
  data: ChartDataPoint[];
  type?: 'line' | 'bar' | 'area';
  height?: number;
  showGrid?: boolean;
  gradient?: boolean;
  className?: string;
}

const GradientDef = () => (
  <defs>
    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="oklch(0.4 0.15 260)" stopOpacity={0.8} />
      <stop offset="95%" stopColor="oklch(0.65 0.2 140)" stopOpacity={0.1} />
    </linearGradient>
  </defs>
);

export default function PremiumChart({
  title,
  description,
  data,
  type = 'area',
  height = 300,
  showGrid = true,
  gradient = true,
  className,
}: PremiumChartProps) {
  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            {gradient && <GradientDef />}
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
            <XAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: '12px' }} />
            <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                backdropFilter: 'blur(10px)',
              }}
              cursor={{ stroke: 'rgba(59, 130, 246, 0.3)' }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="oklch(0.4 0.15 260)"
              strokeWidth={3}
              dot={false}
              isAnimationActive={true}
              animationDuration={800}
            />
          </LineChart>
        );
      case 'bar':
        return (
          <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            {gradient && <GradientDef />}
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
            <XAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: '12px' }} />
            <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                backdropFilter: 'blur(10px)',
              }}
            />
            <Bar
              dataKey="value"
              fill="url(#colorGradient)"
              radius={[8, 8, 0, 0]}
              isAnimationActive={true}
              animationDuration={800}
            />
          </BarChart>
        );
      case 'area':
      default:
        return (
          <AreaChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            {gradient && <GradientDef />}
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
            <XAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: '12px' }} />
            <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                backdropFilter: 'blur(10px)',
              }}
              cursor={{ stroke: 'rgba(59, 130, 246, 0.3)' }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="oklch(0.4 0.15 260)"
              strokeWidth={2}
              fill="url(#colorGradient)"
              isAnimationActive={true}
              animationDuration={800}
            />
          </AreaChart>
        );
    }
  };

  return (
    <div className={cn('rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-6 shadow-xl', className)}>
      {/* Header */}
      <div className="mb-6">
        <h3 className="font-sora font-600 text-lg text-foreground">{title}</h3>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>

      {/* Chart */}
      <div className="w-full" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
