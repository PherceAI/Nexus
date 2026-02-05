"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    iconColor?: string;
    trend?: {
        value: number;
        positive: boolean;
    };
}

export function StatCard({ title, value, icon: Icon, iconColor = "text-slate-600", trend }: StatCardProps) {
    return (
        <Card className="p-4 bg-white border border-slate-200 hover:border-slate-300 transition-colors">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm text-slate-500 font-medium">{title}</p>
                    <p className="text-2xl font-semibold text-slate-900 mt-1">{value}</p>
                    {trend && (
                        <p className={`text-xs mt-1 ${trend.positive ? "text-emerald-600" : "text-red-500"}`}>
                            {trend.positive ? "↑" : "↓"} {Math.abs(trend.value)}%
                        </p>
                    )}
                </div>
                <div className={`p-2.5 rounded-lg bg-slate-50 ${iconColor}`}>
                    <Icon className="w-5 h-5" />
                </div>
            </div>
        </Card>
    );
}
