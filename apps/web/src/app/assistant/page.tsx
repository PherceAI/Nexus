"use client";

import React from 'react';
import { Card } from "@/components/ui/card";
import {
    TrendingUpIcon,
    ClockIcon,
    UserGroupIcon,
    ClipboardDocumentCheckIcon
} from '@/components/Icons';
import ChatOrquestador from '@/components/ChatOrquestador';
import NexusLiveFeed from '@/components/NexusLiveFeed';
import ProactiveAlerts from '@/components/ProactiveAlerts';
import PageLayout from '@/components/PageLayout';

// --- Reusable Components ---
const StatCard: React.FC<{ icon: React.ReactNode; value: string; label: string; }> = ({ icon, value, label }) => (
    <Card className="flex items-center gap-4 p-4">
        {icon}
        <div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
        </div>
    </Card>
);

const GeminiAssistantPage: React.FC = () => {
    return (
        <PageLayout>
            <div className="space-y-6">
                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        icon={<div className="p-3 bg-green-100 rounded-full"><TrendingUpIcon className="w-6 h-6 text-green-700" /></div>}
                        value="94.2%"
                        label="Eficiencia Operacional"
                    />
                    <StatCard
                        icon={<div className="p-3 bg-sky-100 rounded-full"><UserGroupIcon className="w-6 h-6 text-sky-700" /></div>}
                        value="87%"
                        label="Satisfacción de Huéspedes (Pred.)"
                    />
                    <StatCard
                        icon={<div className="p-3 bg-purple-100 rounded-full"><ClockIcon className="w-6 h-6 text-purple-700" /></div>}
                        value="1.2s"
                        label="Tiempo de Resp. Prom."
                    />
                    <StatCard
                        icon={<div className="p-3 bg-yellow-100 rounded-full"><ClipboardDocumentCheckIcon className="w-6 h-6 text-yellow-700" /></div>}
                        value="23"
                        label="Automatizaciones Activas"
                    />
                </div>

                {/* Main Grid Layout - Calculated height to fill viewport minus headers/padding */}
                <div
                    className="grid grid-cols-12 gap-6"
                    style={{ height: 'calc(100vh - 250px)' }}
                >
                    {/* Live Feed */}
                    <div className="col-span-12 lg:col-span-5 xl:col-span-6">
                        <NexusLiveFeed />
                    </div>

                    {/* Chat & Alerts */}
                    <div className="col-span-12 lg:col-span-7 xl:col-span-6 flex flex-col gap-6">
                        <div className="flex-grow min-h-0">
                            <ProactiveAlerts />
                        </div>
                        <div className="flex-shrink-0">
                            <ChatOrquestador />
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
};

export default GeminiAssistantPage;





