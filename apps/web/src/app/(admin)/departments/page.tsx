"use client";

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
    WashingMachine,
    BedDouble,
    ConciergeBell,
    Wrench,
    UtensilsCrossed,
    Package,
    ArrowRight,
    Sparkles
} from 'lucide-react';

// Department type definition
interface Department {
    id: string;
    name: string;
    description: string;
    href: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    colorClass: string; // Tailwind class for text/bg colors
    gradientClass: string; // Gradient for icons/accents
    size?: 'large' | 'normal'; // To break the grid monotony
    comingSoon?: boolean;
}

// Department configuration - centralized and extendable
const DEPARTMENTS: Department[] = [
    {
        id: 'laundry',
        name: 'Lavandería',
        description: 'Gestión inteligente de ciclos, máquinas y consumo de insumos.',
        href: '/dashboard/laundry',
        icon: WashingMachine,
        colorClass: 'text-blue-600 bg-blue-50',
        gradientClass: 'from-blue-500 to-cyan-400',
        size: 'large', // Hero item
    },
    {
        id: 'housekeeping',
        name: 'Housekeeping',
        description: 'Estado de habitaciones y asignación de limpieza.',
        href: '/rooms',
        icon: BedDouble,
        colorClass: 'text-emerald-600 bg-emerald-50',
        gradientClass: 'from-emerald-500 to-teal-400',
        size: 'normal',
    },
    {
        id: 'reception',
        name: 'Recepción',
        description: 'Check-ins, reservas y concierge.',
        href: '/dashboard',
        icon: ConciergeBell,
        colorClass: 'text-amber-600 bg-amber-50',
        gradientClass: 'from-amber-500 to-orange-400',
        size: 'normal',
    },
    {
        id: 'inventory',
        name: 'Inventario',
        description: 'Control de stock y suministros.',
        href: '/warehouse',
        icon: Package,
        colorClass: 'text-slate-600 bg-slate-100',
        gradientClass: 'from-slate-600 to-zinc-500',
        size: 'normal',
    },
    {
        id: 'maintenance',
        name: 'Mantenimiento',
        description: 'Tareas correctivas y preventivas.',
        href: '#',
        icon: Wrench,
        colorClass: 'text-rose-600 bg-rose-50',
        gradientClass: 'from-rose-500 to-red-400',
        size: 'normal',
        comingSoon: true,
    },
    {
        id: 'kitchen',
        name: 'Cocina',
        description: 'Restaurante y menús diarios.',
        href: '#',
        icon: UtensilsCrossed,
        colorClass: 'text-fuchsia-600 bg-fuchsia-50',
        gradientClass: 'from-fuchsia-500 to-pink-400',
        size: 'normal',
        comingSoon: true,
    },
];

interface DepartmentCardProps {
    department: Department;
    index: number;
}

const DepartmentCard: React.FC<DepartmentCardProps> = ({ department, index }) => {
    const Icon = department.icon;
    const isDisabled = department.comingSoon;
    const isLarge = department.size === 'large';

    const CardContent = (
        <div
            className={cn(
                "group relative flex flex-col p-8 h-full rounded-[2rem]",
                "bg-white border border-slate-100",
                "transition-all duration-500 ease-out",
                "hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1",
                isDisabled ? "opacity-60 grayscale cursor-not-allowed" : "cursor-pointer"
            )}
        >
            {/* Top Row: Icon & Status */}
            <div className="flex justify-between items-start mb-6">
                <div
                    className={cn(
                        "relative w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform duration-500",
                        "bg-gradient-to-br", department.gradientClass,
                        !isDisabled && "group-hover:scale-110 group-hover:rotate-3"
                    )}
                >
                    <Icon className="w-8 h-8" strokeWidth={1.5} />
                    {/* Inner glow */}
                    <div className="absolute inset-0 rounded-2xl bg-white/20 mix-blend-overlay" />
                </div>

                {isDisabled && (
                    <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-slate-100 text-slate-400 rounded-full border border-slate-200">
                        Próximamente
                    </span>
                )}
                {!isDisabled && isLarge && (
                    <span className="flex items-center gap-1 px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                        <Sparkles className="w-3 h-3" />
                        Destacado
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-end">
                <h3 className={cn(
                    "font-bold text-slate-900 mb-2 transition-colors group-hover:text-primary",
                    isLarge ? "text-3xl" : "text-xl"
                )}>
                    {department.name}
                </h3>

                <p className={cn(
                    "text-slate-500 font-medium leading-relaxed mb-6",
                    isLarge ? "text-lg" : "text-sm"
                )}>
                    {department.description}
                </p>

                {/* Action Link */}
                {!isDisabled && (
                    <div className={cn(
                        "flex items-center gap-2 font-semibold transition-all duration-300",
                        department.colorClass.split(' ')[0], // Get text color class
                        "group-hover:translate-x-2"
                    )}>
                        <span>Acceder al panel</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </div>
                )}
            </div>
        </div>
    );

    if (isDisabled) {
        return (
            <div className={cn("h-full", isLarge ? "md:col-span-2 md:row-span-2" : "")}>
                {CardContent}
            </div>
        );
    }

    return (
        <Link
            href={department.href}
            className={cn("block h-full outline-none focus-visible:ring-2 ring-primary ring-offset-2 rounded-[2rem]", isLarge ? "md:col-span-2 md:row-span-2" : "")}
        >
            {CardContent}
        </Link>
    );
};

const DepartmentsPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-50/50 p-6 lg:p-12 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent -z-10" />
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-100/30 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto cursor-default">
                {/* Header */}
                <div className="mb-12 md:flex justify-between items-end border-b border-slate-200 pb-8">
                    <div className="max-w-2xl">
                        <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block animate-in fade-in slide-in-from-bottom-2 duration-500">
                            Nexus Dashboard 2.0
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700">
                            Áreas Operativas
                        </h1>
                        <p className="text-lg md:text-xl text-slate-500 leading-relaxed max-w-xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
                            Selecciona un departamento para gestionar sus operaciones, métricas y personal en tiempo real.
                        </p>
                    </div>
                </div>

                {/* Asymmetric Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-forwards">
                    {DEPARTMENTS.map((dept, idx) => (
                        <DepartmentCard key={dept.id} department={dept} index={idx} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DepartmentsPage;

