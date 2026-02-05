import React from 'react';
import { cn } from '@/lib/utils';

interface ChartDataItem {
  name: string;
  value: number;
}

interface PieChartProps {
  data: ChartDataItem[];
  colors?: string[];
  className?: string;
}

const DEFAULT_COLORS = [
  '#3b82f6', // blue-500
  '#8b5cf6', // violet-500
  '#14b8a6', // teal-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
  '#6366f1', // indigo-500
];

const PieChart: React.FC<PieChartProps> = ({ data, colors = DEFAULT_COLORS, className }) => {
  if (!data || data.length === 0) {
    return <div className="flex items-center justify-center h-full text-slate-400">No hay datos para mostrar</div>;
  }
  
  const totalValue = data.reduce((sum, item) => sum + item.value, 0);
  if (totalValue === 0) {
      return <div className="flex items-center justify-center h-full text-slate-400">Los valores de los datos son cero.</div>;
  }

  let cumulativePercent = 0;

  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return (
    <div className={cn("flex flex-col sm:flex-row items-center justify-between gap-6", className)}>
      <div className="relative w-44 h-44">
        <svg viewBox="-1 -1 2 2" className="transform -rotate-90">
          {data.map((item, index) => {
            const percent = item.value / totalValue;
            const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
            cumulativePercent += percent;
            const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
            const largeArcFlag = percent > 0.5 ? 1 : 0;

            const pathData = [
              `M ${startX} ${startY}`,
              `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
              'L 0 0',
            ].join(' ');

            return (
              <path
                key={item.name}
                d={pathData}
                fill={colors[index % colors.length]}
              />
            );
          })}
        </svg>
      </div>
      <div className="flex-1 w-full">
        <ul className="space-y-2 text-sm">
          {data.map((item, index) => {
             const percentage = ((item.value / totalValue) * 100).toFixed(1);
             return (
              <li key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors[index % colors.length] }}
                  ></span>
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{percentage}%</span>
              </li>
             );
          })}
        </ul>
      </div>
    </div>
  );
};

export default PieChart;




