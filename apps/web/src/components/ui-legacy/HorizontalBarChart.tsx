import React from 'react';
import { cn } from '@/lib/utils';

interface ChartDataItem {
  name: string;
  value: number;
}

interface HorizontalBarChartProps {
  data: ChartDataItem[];
  formatter?: (value: number) => string;
  className?: string;
  color?: string; // a single tailwind bg color like 'bg-blue-500'
}

const HorizontalBarChart: React.FC<HorizontalBarChartProps> = ({
  data,
  formatter = (value) => value.toLocaleString(),
  className,
  color = 'bg-primary'
}) => {
  if (!data || data.length === 0) {
    return <div className="flex items-center justify-center h-full text-slate-400">No hay datos para mostrar</div>;
  }

  const maxValue = Math.max(...data.map(item => item.value), 0);
  if (maxValue === 0) {
      return <div className="flex items-center justify-center h-full text-slate-400">Los valores de los datos son cero.</div>;
  }

  return (
    <div className={cn("space-y-3", className)}>
      {data.map((item, index) => {
        const barWidth = (item.value / maxValue) * 100;
        return (
          <div key={index} className="space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-600 truncate">{item.name}</span>
              <span className="font-semibold text-slate-800">{formatter(item.value)}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5">
              <div
                className={cn("h-2.5 rounded-full transition-all duration-1000 ease-out", color)}
                style={{ width: `${barWidth}%` }}
                role="progressbar"
                aria-valuenow={item.value}
                aria-valuemin={0}
                aria-valuemax={maxValue}
                aria-label={`${item.name}: ${formatter(item.value)}`}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HorizontalBarChart;





