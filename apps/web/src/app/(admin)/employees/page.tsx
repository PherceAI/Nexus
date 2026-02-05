"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function EmployeesPage() {
    return (
        <div className="p-6 lg:p-10 space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Users className="w-8 h-8" />
                    Empleados
                </h1>
                <p className="text-slate-400 mt-1">Gestión de personal</p>
            </div>

            {/* Coming Soon Section */}
            <Card className="p-12 text-center bg-white/[0.02] border-white/[0.08]">
                <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-xl font-semibold text-white mb-2">
                        Módulo de Empleados
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                        Este módulo se conectará a la base de datos PostgreSQL.
                        Use la sección Trabajadores para gestionar el personal.
                    </p>
                </div>
            </Card>
        </div>
    );
}
