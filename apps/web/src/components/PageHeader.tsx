"use client";

import React from "react";

interface PageHeaderProps {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    actions?: React.ReactNode;
}

export function PageHeader({ title, description, icon, actions }: PageHeaderProps) {
    return (
        <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
                {icon && (
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        {icon}
                    </div>
                )}
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
                    {description && (
                        <p className="text-sm text-slate-500 mt-0.5">{description}</p>
                    )}
                </div>
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
    );
}
