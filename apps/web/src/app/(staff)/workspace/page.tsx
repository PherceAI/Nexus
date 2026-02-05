'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    BedDouble,
    Shirt,
    Clock,
    CheckCircle2,
    AlertCircle,
    ChevronRight,
    Sparkles,
    TrendingUp
} from 'lucide-react';

interface StaffUser {
    id: string;
    name: string;
    role: string;
    workspaces: string[];
}

// Mock data for pending tasks - In production, fetch from API
const MOCK_TASKS = [
    { id: '1', type: 'HOUSEKEEPING', title: 'Habitación 305', description: 'Limpieza profunda', priority: 'high', time: '09:00' },
    { id: '2', type: 'HOUSEKEEPING', title: 'Habitación 412', description: 'Check-out', priority: 'medium', time: '10:30' },
    { id: '3', type: 'LAUNDRY', title: 'Carga de sábanas', description: 'Piso 3 - 45 piezas', priority: 'medium', time: '11:00' },
];

// Mock stats
const MOCK_STATS = {
    completedToday: 8,
    pendingToday: 3,
    weeklyTotal: 42,
};

export default function WorkspaceHome() {
    const router = useRouter();
    const [user, setUser] = useState<StaffUser | null>(null);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const stored = sessionStorage.getItem('staff_user');
        if (!stored) {
            router.push('/login/staff');
            return;
        }
        setUser(JSON.parse(stored));
    }, [router]);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    if (!user) return null;

    const greeting = () => {
        const hour = currentTime.getHours();
        if (hour < 12) return 'Buenos días';
        if (hour < 18) return 'Buenas tardes';
        return 'Buenas noches';
    };

    const userTasks = MOCK_TASKS.filter(task =>
        user.workspaces.includes(task.type)
    );

    return (
        <div className="min-h-[calc(100vh-140px)] bg-slate-50 p-4 pb-6">
            {/* Welcome Section */}
            <div className="mb-6">
                <p className="text-slate-500 text-sm">{greeting()}</p>
                <h2 className="text-2xl font-bold text-slate-900">{user.name?.split(' ')[0]}</h2>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
                <Card className="bg-emerald-50 border border-emerald-200">
                    <CardContent className="p-4 text-center">
                        <CheckCircle2 className="h-5 w-5 mx-auto mb-1 text-emerald-600" />
                        <p className="text-2xl font-bold text-emerald-700">{MOCK_STATS.completedToday}</p>
                        <p className="text-xs text-emerald-600">Hoy</p>
                    </CardContent>
                </Card>

                <Card className="bg-amber-50 border border-amber-200">
                    <CardContent className="p-4 text-center">
                        <Clock className="h-5 w-5 mx-auto mb-1 text-amber-600" />
                        <p className="text-2xl font-bold text-amber-700">{MOCK_STATS.pendingToday}</p>
                        <p className="text-xs text-amber-600">Pendientes</p>
                    </CardContent>
                </Card>

                <Card className="bg-slate-100 border border-slate-200">
                    <CardContent className="p-4 text-center">
                        <TrendingUp className="h-5 w-5 mx-auto mb-1 text-slate-600" />
                        <p className="text-2xl font-bold text-slate-700">{MOCK_STATS.weeklyTotal}</p>
                        <p className="text-xs text-slate-500">Semana</p>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="mb-6">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Acciones Rápidas</h3>
                <div className="grid grid-cols-2 gap-3">
                    {user.workspaces.includes('HOUSEKEEPING') && (
                        <Card
                            className="cursor-pointer hover:bg-slate-50 transition-colors bg-white border border-slate-200"
                            onClick={() => router.push('/workspace/housekeeping/new-report')}
                        >
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="w-11 h-11 rounded-lg bg-teal-100 flex items-center justify-center">
                                    <BedDouble className="h-5 w-5 text-teal-600" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-slate-800">Limpieza</p>
                                    <p className="text-xs text-slate-500">Nuevo reporte</p>
                                </div>
                                <ChevronRight className="h-5 w-5 text-slate-400" />
                            </CardContent>
                        </Card>
                    )}

                    {user.workspaces.includes('LAUNDRY') && (
                        <Card
                            className="cursor-pointer hover:bg-slate-50 transition-colors bg-white border border-slate-200"
                            onClick={() => router.push('/workspace/laundry/new-cycle')}
                        >
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="w-11 h-11 rounded-lg bg-sky-100 flex items-center justify-center">
                                    <Shirt className="h-5 w-5 text-sky-600" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-slate-800">Lavandería</p>
                                    <p className="text-xs text-slate-500">Nuevo ciclo</p>
                                </div>
                                <ChevronRight className="h-5 w-5 text-slate-400" />
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            {/* Pending Tasks */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Tareas Pendientes</h3>
                    <Button variant="ghost" size="sm" className="text-teal-600 hover:text-teal-700 -mr-2">
                        Ver todas
                        <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                </div>

                {userTasks.length === 0 ? (
                    <Card className="border-0 bg-white shadow-sm">
                        <CardContent className="p-8 text-center">
                            <Sparkles className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                            <p className="font-medium text-slate-600">¡Sin tareas pendientes!</p>
                            <p className="text-sm text-slate-400 mt-1">Todas las tareas están completas</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {userTasks.map((task) => (
                            <Card
                                key={task.id}
                                className={`border-0 bg-white shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-all ${task.priority === 'high' ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-amber-400'
                                    }`}
                            >
                                <CardContent className="p-4 flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${task.type === 'HOUSEKEEPING'
                                        ? 'bg-teal-100 text-teal-600'
                                        : 'bg-sky-100 text-sky-600'
                                        }`}>
                                        {task.type === 'HOUSEKEEPING'
                                            ? <BedDouble className="h-5 w-5" />
                                            : <Shirt className="h-5 w-5" />
                                        }
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-slate-800 truncate">{task.title}</p>
                                        <p className="text-sm text-slate-500 truncate">{task.description}</p>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-sm font-medium text-slate-700">{task.time}</p>
                                        {task.priority === 'high' && (
                                            <div className="flex items-center gap-1 text-red-500 text-xs">
                                                <AlertCircle className="h-3 w-3" />
                                                <span>Urgente</span>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
