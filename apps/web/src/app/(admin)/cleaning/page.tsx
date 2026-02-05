"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { ClipboardList } from "lucide-react";

export default function CleaningPage() {
    return (
        <div className="p-6 lg:p-10 space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <ClipboardList className="w-8 h-8" />
                    Tareas
                </h1>
                <p className="text-slate-400 mt-1">Administración de tareas de limpieza y mantenimiento</p>
            </div>

            {/* Coming Soon Section */}
            <Card className="p-12 text-center bg-white/[0.02] border-white/[0.08]">
                <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                        <ClipboardList className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-xl font-semibold text-white mb-2">
                        Módulo de Tareas
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                        Este módulo se conectará a la base de datos PostgreSQL para gestionar las tareas operativas.
                        Próximamente disponible.
                    </p>
                </div>
            </Card>
        </div>
    );
}
