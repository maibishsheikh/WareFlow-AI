import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface IndustrialChartProps {
  title: string;
  data: any[];
  type?: 'line' | 'area' | 'bar';
  dataKey: string;
  stroke?: string;
  fill?: string;
  height?: number;
}

export default function IndustrialChart({
  title,
  data,
  type = 'line',
  dataKey,
  stroke = '#3b82f6',
  fill = '#3b82f6',
  height = 300,
}: IndustrialChartProps) {
  const chartConfig = {
    margin: { top: 10, right: 30, left: 0, bottom: 0 },
    stroke: stroke,
    fill: fill,
  };

  const renderChart = () => {
    switch (type) {
      case 'area':
        return (
          <AreaChart data={data} {...chartConfig}>
            <defs>
              <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={fill} stopOpacity={0.3} />
                <stop offset="95%" stopColor={fill} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '4px',
                color: '#dae2fd',
              }}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={stroke}
              fillOpacity={1}
              fill="url(#colorArea)"
              isAnimationActive={true}
              animationDuration={1000}
            />
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart data={data} {...chartConfig}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '4px',
                color: '#dae2fd',
              }}
            />
            <Bar
              dataKey={dataKey}
              fill={fill}
              radius={[2, 2, 0, 0]}
              isAnimationActive={true}
              animationDuration={1000}
            />
          </BarChart>
        );

      case 'line':
      default:
        return (
          <LineChart data={data} {...chartConfig}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="rgba(255, 255, 255, 0.3)"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '4px',
                color: '#dae2fd',
              }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={stroke}
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
              animationDuration={1000}
            />
          </LineChart>
        );
    }
  };

  return (
    <div
      className="glass-panel p-6 rounded-lg"
      style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-300 mb-4">
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={height}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
}
