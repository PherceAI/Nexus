'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    BedDouble,
    Shirt,
    Clock,
    CheckCircle2,
    Calendar,
    Filter,
    Sparkles
} from 'lucide-react';

interface Task {
    id: string;
    type: 'HOUSEKEEPING' | 'LAUNDRY';
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
    time: string;
    status: 'pending' | 'completed';
    date: string;
}

// Mock data
const ALL_TASKS: Task[] = [
    { id: '1', type: 'HOUSEKEEPING', title: 'Habitación 305', description: 'Limpieza profunda - Check-out VIP', priority: 'high', time: '09:00', status: 'pending', date: '2026-01-28' },
    { id: '2', type: 'HOUSEKEEPING', title: 'Habitación 412', description: 'Check-out regular', priority: 'medium', time: '10:30', status: 'pending', date: '2026-01-28' },
    { id: '3', type: 'LAUNDRY', title: 'Carga urgente - Sábanas', description: 'Piso 3 - 45 piezas', priority: 'high', time: '11:00', status: 'pending', date: '2026-01-28' },
    { id: '4', type: 'HOUSEKEEPING', title: 'Habitación 201', description: 'Limpieza estándar', priority: 'low', time: '14:00', status: 'pending', date: '2026-01-28' },
    { id: '5', type: 'HOUSEKEEPING', title: 'Habitación 102', description: 'Check-out', priority: 'medium', time: '08:00', status: 'completed', date: '2026-01-28' },
    { id: '6', type: 'LAUNDRY', title: 'Toallas VIP', description: 'Suite presidencial', priority: 'high', time: '07:30', status: 'completed', date: '2026-01-28' },
];

export default function TasksPage() {
    const [activeTab, setActiveTab] = useState('pending');
    const [tasks, setTasks] = useState<Task[]>(ALL_TASKS);

    const pendingTasks = tasks.filter(t => t.status === 'pending');
    const completedTasks = tasks.filter(t => t.status === 'completed');

    const handleComplete = (taskId: string) => {
        setTasks(prev => prev.map(task =>
            task.id === taskId ? { ...task, status: 'completed' as const } : task
        ));
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'border-l-red-500 bg-red-50/50';
            case 'medium': return 'border-l-amber-400 bg-amber-50/30';
            default: return 'border-l-slate-300';
        }
    };

    const getPriorityBadge = (priority: string) => {
        switch (priority) {
            case 'high': return <span className="px-2 py-0.5 text-xs font-medium bg-red-100 text-red-700 rounded-full">Urgente</span>;
            case 'medium': return <span className="px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">Normal</span>;
            default: return <span className="px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-600 rounded-full">Baja</span>;
        }
    };

    const TaskCard = ({ task, showComplete = true }: { task: Task; showComplete?: boolean }) => (
        <Card
            className={`border-0 bg-white shadow-sm overflow-hidden border-l-4 ${getPriorityColor(task.priority)} transition-all`}
        >
            <CardContent className="p-4">
                <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${task.type === 'HOUSEKEEPING'
                            ? 'bg-teal-100 text-teal-600'
                            : 'bg-sky-100 text-sky-600'
                        }`}>
                        {task.type === 'HOUSEKEEPING'
                            ? <BedDouble className="h-5 w-5" />
                            : <Shirt className="h-5 w-5" />
                        }
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-slate-800 truncate">{task.title}</h4>
                            {getPriorityBadge(task.priority)}
                        </div>
                        <p className="text-sm text-slate-500 mb-2">{task.description}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                            <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {task.time}
                            </span>
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                Hoy
                            </span>
                        </div>
                    </div>

                    {showComplete && task.status === 'pending' && (
                        <Button
                            size="sm"
                            className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 flex-shrink-0"
                            onClick={() => handleComplete(task.id)}
                        >
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Listo
                        </Button>
                    )}

                    {task.status === 'completed' && (
                        <div className="flex items-center gap-1 text-emerald-500">
                            <CheckCircle2 className="h-5 w-5" />
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );

    return (
        <div className="min-h-[calc(100vh-140px)] bg-slate-50">
            {/* Header Section */}
            <div className="bg-white p-4 border-b border-slate-100">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Mis Tareas</h2>
                        <p className="text-sm text-slate-500">
                            {pendingTasks.length} pendientes • {completedTasks.length} completadas
                        </p>
                    </div>
                    <Button variant="outline" size="sm" className="border-slate-200">
                        <Filter className="h-4 w-4 mr-2" />
                        Filtrar
                    </Button>
                </div>

                {/* Stats Summary */}
                <div className="flex gap-2">
                    <div className="flex-1 bg-amber-50 rounded-xl p-3 text-center">
                        <p className="text-2xl font-bold text-amber-600">{pendingTasks.filter(t => t.priority === 'high').length}</p>
                        <p className="text-xs text-amber-600/70 font-medium">Urgentes</p>
                    </div>
                    <div className="flex-1 bg-slate-100 rounded-xl p-3 text-center">
                        <p className="text-2xl font-bold text-slate-600">{pendingTasks.filter(t => t.priority !== 'high').length}</p>
                        <p className="text-xs text-slate-500 font-medium">Normales</p>
                    </div>
                    <div className="flex-1 bg-emerald-50 rounded-xl p-3 text-center">
                        <p className="text-2xl font-bold text-emerald-600">{completedTasks.length}</p>
                        <p className="text-xs text-emerald-600/70 font-medium">Listas</p>
                    </div>
                </div>
            </div>

            {/* Manual Tabs Implementation */}
            <div className="p-4">
                <div className="w-full flex items-center bg-white border border-slate-200 p-1 rounded-xl mb-4">
                    <button
                        onClick={() => setActiveTab('pending')}
                        className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-all ${activeTab === 'pending'
                            ? 'bg-slate-900 text-white shadow-md'
                            : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                            }`}
                    >
                        Pendientes ({pendingTasks.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('completed')}
                        className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-all ${activeTab === 'completed'
                            ? 'bg-slate-900 text-white shadow-md'
                            : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                            }`}
                    >
                        Completadas ({completedTasks.length})
                    </button>
                </div>

                {/* Content Area */}
                <div className="space-y-3">
                    {activeTab === 'pending' ? (
                        pendingTasks.length === 0 ? (
                            <Card className="border-0 bg-white shadow-sm">
                                <CardContent className="p-8 text-center">
                                    <Sparkles className="h-12 w-12 text-emerald-400 mx-auto mb-3" />
                                    <p className="font-semibold text-slate-700">¡Excelente trabajo!</p>
                                    <p className="text-sm text-slate-500 mt-1">No tienes tareas pendientes</p>
                                </CardContent>
                            </Card>
                        ) : (
                            pendingTasks.map(task => (
                                <TaskCard key={task.id} task={task} />
                            ))
                        )
                    ) : (
                        completedTasks.length === 0 ? (
                            <Card className="border-0 bg-white shadow-sm">
                                <CardContent className="p-8 text-center">
                                    <Clock className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                                    <p className="font-medium text-slate-600">Sin tareas completadas hoy</p>
                                </CardContent>
                            </Card>
                        ) : (
                            completedTasks.map(task => (
                                <TaskCard key={task.id} task={task} showComplete={false} />
                            ))
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
