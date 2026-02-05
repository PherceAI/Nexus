'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    WashingMachine,
    Droplet,
    Scale,
    TrendingUp,
    RefreshCw,
    Search,
    Calendar,
    Loader2,
    AlertCircle,
} from 'lucide-react';

interface LaundryCycle {
    id: string;
    machineId: string;
    cycleType: string;
    soapUsedMl: number;
    loadWeightKg: number;
    itemsWashed: Record<string, number> | null;
    createdAt: string;
    staffId: string;
    staffName: string | null;
}

interface Analytics {
    totals: {
        cycles: number;
        soapMl: number;
        weightKg: number;
    };
    byMachine: Array<{
        machineId: string;
        cycles: number;
        soapMl: number;
        weightKg: number;
    }>;
    byDay: Array<{
        date: string;
        cycles: number;
        soapMl: number;
        weightKg: number;
    }>;
}

interface Machine {
    id: string;
    name: string;
    capacity: string;
    type: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const MACHINE_NAMES: Record<string, string> = {
    lavadora_1: 'Lavadora 1',
    lavadora_2: 'Lavadora 2',
    lavadora_3: 'Lavadora 3',
    secadora_1: 'Secadora 1',
    secadora_2: 'Secadora 2',
};

const CYCLE_NAMES: Record<string, string> = {
    blanco_60: 'Blancos 60°',
    color_40: 'Color 40°',
    delicado_30: 'Delicado 30°',
    rapido_15: 'Rápido',
};

export default function LaundryDashboard() {
    const [cycles, setCycles] = useState<LaundryCycle[]>([]);
    const [analytics, setAnalytics] = useState<Analytics | null>(null);
    const [machines, setMachines] = useState<Machine[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filters
    const [machineFilter, setMachineFilter] = useState<string>('all');
    const [dateFrom, setDateFrom] = useState<string>('');
    const [dateTo, setDateTo] = useState<string>('');

    const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
            // Build query params
            const params = new URLSearchParams();
            if (machineFilter && machineFilter !== 'all') {
                params.append('machineId', machineFilter);
            }
            if (dateFrom) params.append('dateFrom', dateFrom);
            if (dateTo) params.append('dateTo', dateTo);

            const [cyclesRes, analyticsRes, machinesRes] = await Promise.all([
                fetch(`${API_URL}/laundry/cycles?${params.toString()}`),
                fetch(`${API_URL}/laundry/analytics?${params.toString()}`),
                fetch(`${API_URL}/laundry/machines`),
            ]);

            if (!cyclesRes.ok || !analyticsRes.ok || !machinesRes.ok) {
                throw new Error('Error al cargar datos');
            }

            const cyclesData = await cyclesRes.json();
            const analyticsData = await analyticsRes.json();
            const machinesData = await machinesRes.json();

            setCycles(cyclesData.data || []);
            setAnalytics(analyticsData);
            setMachines(machinesData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleFilter = () => {
        fetchData();
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getTotalItems = (items: Record<string, number> | null) => {
        if (!items) return 0;
        return Object.values(items).reduce((sum, val) => sum + val, 0);
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                        <WashingMachine className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Lavandería</h1>
                        <p className="text-slate-500">Dashboard de operaciones</p>
                    </div>
                </div>
                <Button onClick={fetchData} variant="outline" className="gap-2">
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    Actualizar
                </Button>
            </div>

            {/* Error State */}
            {error && (
                <Card className="border-red-200 bg-red-50">
                    <CardContent className="p-4 flex items-center gap-3">
                        <AlertCircle className="h-5 w-5 text-red-500" />
                        <span className="text-red-700">{error}</span>
                        <Button variant="outline" size="sm" onClick={fetchData}>
                            Reintentar
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* Metrics Cards */}
            {analytics && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-sky-600 font-medium">Total Ciclos</p>
                                    <p className="text-3xl font-bold text-sky-700">{analytics.totals.cycles}</p>
                                </div>
                                <div className="w-12 h-12 bg-sky-500/20 rounded-full flex items-center justify-center">
                                    <TrendingUp className="h-6 w-6 text-sky-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-cyan-50 to-teal-50 border-cyan-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-cyan-600 font-medium">Jabón Total</p>
                                    <p className="text-3xl font-bold text-cyan-700">
                                        {(analytics.totals.soapMl / 1000).toFixed(1)}L
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center">
                                    <Droplet className="h-6 w-6 text-cyan-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-slate-50 to-gray-100 border-slate-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-600 font-medium">Peso Total</p>
                                    <p className="text-3xl font-bold text-slate-700">
                                        {analytics.totals.weightKg.toFixed(1)}kg
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-slate-500/20 rounded-full flex items-center justify-center">
                                    <Scale className="h-6 w-6 text-slate-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Filters */}
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Search className="h-5 w-5" />
                        Filtros
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4 items-end">
                        <div className="space-y-1">
                            <label className="text-sm text-slate-600">Máquina</label>
                            <Select value={machineFilter} onValueChange={setMachineFilter}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Todas" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Todas</SelectItem>
                                    {machines.map(m => (
                                        <SelectItem key={m.id} value={m.id}>
                                            {m.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm text-slate-600">Desde</label>
                            <Input
                                type="date"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                                className="w-[160px]"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm text-slate-600">Hasta</label>
                            <Input
                                type="date"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                                className="w-[160px]"
                            />
                        </div>

                        <Button onClick={handleFilter} className="bg-sky-500 hover:bg-sky-600">
                            <Search className="h-4 w-4 mr-2" />
                            Buscar
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Cycles Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Historial de Ciclos</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="py-12 text-center">
                            <Loader2 className="h-8 w-8 animate-spin mx-auto text-sky-500" />
                            <p className="text-slate-500 mt-2">Cargando datos...</p>
                        </div>
                    ) : cycles.length === 0 ? (
                        <div className="py-12 text-center text-slate-500">
                            <WashingMachine className="h-12 w-12 mx-auto mb-4 opacity-30" />
                            <p>No hay ciclos registrados</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-slate-200">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Fecha</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Operador</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Máquina</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Ciclo</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-slate-600">Jabón</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-slate-600">Peso</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-slate-600">Prendas</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cycles.map((cycle) => (
                                        <tr key={cycle.id} className="border-b border-slate-100 hover:bg-slate-50">
                                            <td className="py-3 px-4 text-sm text-slate-700">
                                                {formatDate(cycle.createdAt)}
                                            </td>
                                            <td className="py-3 px-4 text-sm text-slate-700">
                                                {cycle.staffName || 'N/A'}
                                            </td>
                                            <td className="py-3 px-4">
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-700">
                                                    {MACHINE_NAMES[cycle.machineId] || cycle.machineId}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-slate-700">
                                                {CYCLE_NAMES[cycle.cycleType] || cycle.cycleType}
                                            </td>
                                            <td className="py-3 px-4 text-sm text-right text-cyan-600 font-medium">
                                                {cycle.soapUsedMl}ml
                                            </td>
                                            <td className="py-3 px-4 text-sm text-right text-slate-600">
                                                {cycle.loadWeightKg}kg
                                            </td>
                                            <td className="py-3 px-4 text-sm text-right text-slate-600">
                                                {getTotalItems(cycle.itemsWashed)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Usage by Machine */}
            {analytics && analytics.byMachine.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Uso por Máquina</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {analytics.byMachine.map((machine) => (
                                <div
                                    key={machine.machineId}
                                    className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 bg-sky-500/10 rounded-lg flex items-center justify-center">
                                            <WashingMachine className="h-5 w-5 text-sky-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-800">
                                                {MACHINE_NAMES[machine.machineId] || machine.machineId}
                                            </p>
                                            <p className="text-xs text-slate-500">{machine.cycles} ciclos</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div className="bg-white p-2 rounded-lg">
                                            <p className="text-slate-500 text-xs">Jabón</p>
                                            <p className="font-semibold text-cyan-600">{(Number(machine.soapMl) / 1000).toFixed(1)}L</p>
                                        </div>
                                        <div className="bg-white p-2 rounded-lg">
                                            <p className="text-slate-500 text-xs">Peso</p>
                                            <p className="font-semibold text-slate-700">{Number(machine.weightKg).toFixed(1)}kg</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
