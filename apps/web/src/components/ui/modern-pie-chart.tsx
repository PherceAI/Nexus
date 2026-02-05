"use client";

import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { cn } from '@/lib/utils';

interface ChartDataItem {
    name: string;
    value: number;
}

interface ModernPieChartProps {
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

const ModernPieChart: React.FC<ModernPieChartProps> = ({ data, colors = DEFAULT_COLORS, className }) => {
    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-full text-muted-foreground text-sm">No hay datos</div>;
    }

    const totalValue = data.reduce((sum, item) => sum + item.value, 0);
    if (totalValue === 0) {
        return <div className="flex items-center justify-center h-full text-muted-foreground text-sm">Sin valores</div>;
    }

    return (
        <div className={cn("w-full h-[200px] sm:h-[250px]", className)}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} className="stroke-background stroke-2" />
                        ))}
                    </Pie>
                    <Tooltip
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                return (
                                    <div className="rounded-lg border bg-popover p-2 shadow-sm">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs uppercase text-muted-foreground font-bold">
                                                {payload[0].name}
                                            </span>
                                            <span className="font-bold text-foreground">
                                                {payload[0].value}
                                            </span>
                                        </div>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Legend
                        layout="vertical"
                        verticalAlign="middle"
                        align="right"
                        iconType="circle"
                        formatter={(value, entry: any) => (
                            <span className="text-xs font-medium text-muted-foreground ml-1">{value}</span>
                        )}
                        wrapperStyle={{ paddingLeft: "10px" }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ModernPieChart;
