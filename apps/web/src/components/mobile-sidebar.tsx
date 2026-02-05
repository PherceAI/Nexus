"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutGrid,
    Bot,
    PieChart,
    BedDouble,
    Package,
    ClipboardList,
    Users,
    Building2,
    Bell,
    Settings,
    Hexagon,
    Menu,
} from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const ICON_MAP: Record<string, React.ReactNode> = {
    "Dashboard": <LayoutGrid className="w-5 h-5" />,
    "Orquestador IA": <Bot className="w-5 h-5" />,
    "Analítica": <PieChart className="w-5 h-5" />,
    "Habitaciones": <BedDouble className="w-5 h-5" />,
    "Inventario": <Package className="w-5 h-5" />,
    "Tareas": <ClipboardList className="w-5 h-5" />,
    "Empleados": <Users className="w-5 h-5" />,
    "Departamentos": <Building2 className="w-5 h-5" />,
    "Notificaciones": <Bell className="w-5 h-5" />,
    "Ajustes": <Settings className="w-5 h-5" />,
};

export default function MobileSidebar() {
    const pathname = usePathname();
    const [open, setOpen] = React.useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden mr-2">
                    <Menu className="w-6 h-6 text-slate-700" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
                <SheetHeader className="h-16 flex items-center px-6 gap-3 border-b border-sidebar-border/50 flex-row text-left">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-sm">
                        <Hexagon className="w-5 h-5 fill-current" />
                    </div>
                    <div className="flex flex-col">
                        <SheetTitle className="text-sm font-bold leading-none tracking-tight">Nexus</SheetTitle>
                        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Hotelero Pro</span>
                    </div>
                </SheetHeader>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar h-[calc(100%-8rem)]">
                    <div className="px-3 mb-2">
                        <h3 className="text-xs font-semibold text-muted-foreground/70 uppercase tracking-wider">
                            Plataforma
                        </h3>
                    </div>

                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    "group flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 outline-none",
                                    isActive
                                        ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                                        : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                                )}
                            >
                                <span className={cn(
                                    "transition-colors duration-200",
                                    isActive ? "text-sidebar-primary" : "text-muted-foreground group-hover:text-sidebar-foreground"
                                )}>
                                    {ICON_MAP[item.name] || <LayoutGrid className="w-5 h-5" />}
                                </span>
                                <span className="flex-1 truncate">{item.name}</span>

                                {/* Badges / Indicators */}
                                {item.status === 'active' && (
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm" />
                                )}
                                {item.badge && (
                                    <span className="px-1.5 py-0.5 rounded-md bg-destructive/10 text-destructive text-[10px] font-bold border border-destructive/20">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        )
                    })}
                </nav>

                {/* Footer / User */}
                <div className="absolute bottom-0 w-full p-4 border-t border-sidebar-border/50 bg-sidebar">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/30 hover:bg-sidebar-accent transition-colors cursor-pointer border border-sidebar-border/50 group">
                        <div className="w-9 h-9 rounded-full bg-sidebar-primary/10 flex items-center justify-center text-sidebar-primary font-bold text-xs ring-2 ring-background">
                            AD
                        </div>
                        <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-semibold truncate group-hover:text-sidebar-foreground transition-colors">Admin User</span>
                            <span className="text-[10px] text-muted-foreground truncate">Gerente General</span>
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
