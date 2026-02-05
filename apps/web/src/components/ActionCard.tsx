"use client";

import React from "react";
import { LucideIcon, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ActionCardProps {
    title: string;
    subtitle?: string;
    icon: LucideIcon;
    iconColor?: string;
    iconBg?: string;
    onClick?: () => void;
    href?: string;
}

export function ActionCard({
    title,
    subtitle,
    icon: Icon,
    iconColor = "text-slate-600",
    iconBg = "bg-slate-100",
    onClick,
    href,
}: ActionCardProps) {
    const Component = href ? "a" : "button";
    const props = href ? { href } : { onClick, type: "button" as const };

    return (
        <Card
            className="group p-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 transition-colors cursor-pointer"
        >
            <Component {...props} className="flex items-center gap-3 w-full text-left">
                <div className={`p-2.5 rounded-lg ${iconBg} ${iconColor}`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">{title}</p>
                    {subtitle && (
                        <p className="text-sm text-slate-500 truncate">{subtitle}</p>
                    )}
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </Component>
        </Card>
    );
}
