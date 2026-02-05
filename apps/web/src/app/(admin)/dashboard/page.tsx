"use client";

import React from "react";
import { LayoutGrid, TrendingUp, Users, Coffee, DollarSign } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/card";

const PLACEHOLDER_STATS = [
    { title: "Ocupación", value: "—", icon: Users, iconColor: "text-blue-600" },
    { title: "Desayunos", value: "—", icon: Coffee, iconColor: "text-amber-600" },
    { title: "Ingresos", value: "—", icon: TrendingUp, iconColor: "text-emerald-600" },
    { title: "Egresos", value: "—", icon: DollarSign, iconColor: "text-rose-600" },
];

export default function DashboardPage() {
    return (
        <div className="p-6 lg:p-8 space-y-6">
            <PageHeader
                title="Dashboard"
                description="Vista general del hotel en tiempo real"
                icon={<LayoutGrid className="w-5 h-5" />}
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PLACEHOLDER_STATS.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            {/* Coming Soon Section */}
            <Card className="p-10 text-center bg-white border border-slate-200">
                <div className="max-w-md mx-auto">
                    <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-slate-100 flex items-center justify-center">
                        <LayoutGrid className="w-7 h-7 text-slate-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-slate-900 mb-2">
                        Dashboard en desarrollo
                    </h2>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Este dashboard mostrará estadísticas en tiempo real desde la base de datos PostgreSQL.
                        Los módulos de Lavandería y Housekeeping ya están conectados.
                    </p>
                </div>
            </Card>
        </div>
    );
}
