"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
    LogoIcon,
    GridIcon,
    ChipIcon,
    BedIcon,
    BoxIcon,
    ClipboardListIcon,
    UsersIcon,
    BuildingOfficeIcon,
    BellIcon,
    CogIcon,
    ChartPieIcon,
} from "./Icons";

const NAV_ICONS: { [key: string]: React.FC<{ className?: string }> } = {
    Dashboard: GridIcon,
    "Orquestador IA": ChipIcon,
    Analítica: ChartPieIcon,
    Habitaciones: BedIcon,
    Inventario: BoxIcon,
    Tareas: ClipboardListIcon,
    Empleados: UsersIcon,
    Departamentos: BuildingOfficeIcon,
    Notificaciones: BellIcon,
    Ajustes: CogIcon,
};

const Sidebar: React.FC = () => {
    const pathname = usePathname();

    return (
        <aside className="w-72 h-full flex flex-col flex-shrink-0 bg-white border-r border-slate-200 relative z-20">
            {/* Logo Area */}
            <div className="h-24 flex items-center px-6 gap-4">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-10 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative bg-white p-3 rounded-xl ring-1 ring-slate-200 shadow-sm">
                        <LogoIcon className="w-7 h-7 text-primary" />
                    </div>
                </div>
                <div>
                    <h1 className="text-2xl font-black tracking-tight text-slate-900">
                        Nexus
                    </h1>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest">
                        Hotelero Pro
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto custom-scrollbar">
                <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                    Módulos Principales
                </p>

                {NAV_ITEMS.map((item) => {
                    const Icon = NAV_ICONS[item.name];
                    const isActive = pathname === item.path;

                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={cn(
                                "group flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden",
                                isActive
                                    ? "text-white shadow-md shadow-primary/20"
                                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                            )}
                        >
                            {/* Active Background Gradient */}
                            {isActive && (
                                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-100"></div>
                            )}

                            {/* Icon */}
                            <div className="relative z-10">
                                {Icon && (
                                    <Icon
                                        className={cn(
                                            "w-5 h-5 transition-transform group-hover:scale-110",
                                            isActive
                                                ? "text-white"
                                                : "text-slate-400 group-hover:text-primary"
                                        )}
                                    />
                                )}
                            </div>

                            {/* Text */}
                            <span className="relative z-10 font-semibold text-sm flex-1">
                                {item.name}
                            </span>

                            {/* Indicators */}
                            {item.status === "active" && (
                                <span className="relative z-10 flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                            )}
                            {item.badge && (
                                <span className="relative z-10 bg-danger text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                                    {item.badge}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer / User Profile */}
            <div className="p-4 mt-auto">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3 hover:bg-slate-100 transition-colors cursor-pointer group">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent p-[2px] shadow-sm">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                            <span className="font-bold text-xs text-primary">AD</span>
                        </div>
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-bold text-slate-900 truncate group-hover:text-primary transition-colors">
                            Admin User
                        </p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter truncate">
                            Gerente General
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;





