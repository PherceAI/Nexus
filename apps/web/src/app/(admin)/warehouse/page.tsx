"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Package } from "lucide-react";

export default function WarehousePage() {
    return (
        <div className="p-6 lg:p-10 space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Package className="w-8 h-8" />
                    Inventario
                </h1>
                <p className="text-slate-400 mt-1">Control de suministros y stock</p>
            </div>

            {/* Coming Soon Section */}
            <Card className="p-12 text-center bg-white/[0.02] border-white/[0.08]">
                <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                        <Package className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-xl font-semibold text-white mb-2">
                        Módulo de Inventario
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                        Este módulo se conectará a la base de datos PostgreSQL para gestionar el inventario del hotel.
                        Próximamente disponible.
                    </p>
                </div>
            </Card>
        </div>
    );
}
