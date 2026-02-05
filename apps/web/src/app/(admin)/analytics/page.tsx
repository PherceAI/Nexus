"use client";

import React, { useState } from 'react';
import PageLayout from '@/components/PageLayout';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Select from "@/components/ui-legacy/Select";
import { Button } from "@/components/ui/button";
import PieChart from "@/components/ui-legacy/PieChart";
import HorizontalBarChart from "@/components/ui-legacy/HorizontalBarChart";
import {
    ArrowDownTrayIcon,
    ChartPieIcon,
    BedIcon,
    BoxIcon,
    ClipboardListIcon,
    UsersIcon,
    ArrowsUpDownIcon,
} from '@/components/Icons';
import { cn } from '@/lib/utils';

// --- Reusable Component for each Report Module ---
interface ReportModuleCardProps {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode; // For filters
    visualization: React.ReactNode;
}

const ReportModuleCard: React.FC<ReportModuleCardProps> = ({ title, icon, children, visualization }) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-fade-in">
        <Card className="lg:col-span-1">
            <CardHeader className="flex items-center gap-3">
                {icon}
                <h3 className="text-base font-semibold text-slate-800">Configuración del Reporte</h3>
            </CardHeader>
            <CardContent className="space-y-4">
                {children}
                <Button className="w-full mt-2">
                    <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                    Generar Reporte
                </Button>
            </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <h3 className="text-base font-semibold text-slate-800">Visualización de Datos: {title}</h3>
            </CardHeader>
            <CardContent>
                {visualization}
            </CardContent>
        </Card>
    </div>
);


// --- Placeholder Data for Charts ---
const roomStatusData = [
    { name: 'Disponible', value: 45 },
    { name: 'Ocupada', value: 25 },
    { name: 'En Limpieza', value: 10 },
    { name: 'Sucia', value: 5 },
    { name: 'Mantenimiento', value: 2 },
];
const inventoryValueByDeptData = [
    { name: 'Amenities', value: 4500 },
    { name: 'Ropa de Cama', value: 8200 },
    { name: 'Suministros F&B', value: 6100 },
    { name: 'Limpieza', value: 3500 },
    { name: 'Mantenimiento', value: 1800 },
];
const tasksByEmployeeData = [
    { name: 'Ana Garcia', value: 12 },
    { name: 'Carlos Ruiz', value: 9 },
    { name: 'Laura Martinez', value: 8 },
    { name: 'Pedro Sanchez', value: 5 },
];
const employeesByDeptData = [
    { name: 'Housekeeping', value: 25 },
    { name: 'Recepción', value: 8 },
    { name: 'Cocina', value: 12 },
    { name: 'Mantenimiento', value: 5 },
    { name: 'Administración', value: 6 },
];

const TABS = [
    { id: 'general', name: 'General', icon: ChartPieIcon },
    { id: 'rooms', name: 'Habitaciones', icon: BedIcon },
    { id: 'inventory', name: 'Inventario', icon: BoxIcon },
    { id: 'tasks', name: 'Tareas', icon: ClipboardListIcon },
    { id: 'employees', name: 'Empleados', icon: UsersIcon },
    { id: 'cross', name: 'Análisis Cruzado', icon: ArrowsUpDownIcon },
];

const AnalyticsPage: React.FC = () => {
    const today = new Date().toISOString().split('T')[0];
    const [activeTab, setActiveTab] = useState('general');

    const renderContent = () => {
        switch (activeTab) {
            case 'rooms':
                return (
                    <ReportModuleCard
                        title="Estado de Habitaciones"
                        icon={<BedIcon className="w-5 h-5 text-primary" />}
                        visualization={<PieChart data={roomStatusData} />}
                    >
                        <Select label="Tipo de Habitación" id="roomType"><option>Todos</option><option>Premium</option><option>Ejecutiva</option><option>Estandar</option></Select>
                        <Select label="Estado Actual" id="roomStatus"><option>Todos</option><option>Disponible</option><option>Ocupada</option><option>Sucia</option></Select>
                        <Input label="Rango de Fechas" type="date" id="roomDate" defaultValue={today} />
                    </ReportModuleCard>
                );
            case 'inventory':
                return (
                    <ReportModuleCard
                        title="Valor de Inventario por Departamento"
                        icon={<BoxIcon className="w-5 h-5 text-primary" />}
                        visualization={<HorizontalBarChart data={inventoryValueByDeptData} formatter={(v) => `$${v.toLocaleString()}`} color="bg-chart-purple" />}
                    >
                        <Select label="Departamento" id="invDept"><option>Todos</option><option>Amenities</option><option>Ropa de Cama</option><option>Suministros F&B</option></Select>
                        <Select label="Estado de Stock" id="stockStatus"><option>Todos</option><option>Bueno</option><option>Bajo</option><option>Crítico</option></Select>
                        <Input label="Buscar Producto" id="invSearch" placeholder="Ej: Toallas" />
                    </ReportModuleCard>
                );
            case 'tasks':
                return (
                    <ReportModuleCard
                        title="Tareas por Empleado (Últimos 7 días)"
                        icon={<ClipboardListIcon className="w-5 h-5 text-primary" />}
                        visualization={<HorizontalBarChart data={tasksByEmployeeData} formatter={(v) => `${v} tareas`} color="bg-chart-blue-1" />}
                    >
                        <Select label="Responsable" id="taskEmployee"><option>Todos</option><option>Ana Garcia</option><option>Carlos Ruiz</option></Select>
                        <Select label="Prioridad" id="taskPrio"><option>Todas</option><option>Alta</option><option>Media</option><option>Baja</option></Select>
                        <Select label="Estado" id="taskStatus"><option>Todos</option><option>Pendiente</option><option>Completado</option></Select>
                    </ReportModuleCard>
                );
            case 'employees':
                return (
                    <ReportModuleCard
                        title="Distribución de Empleados por Departamento"
                        icon={<UsersIcon className="w-5 h-5 text-primary" />}
                        visualization={<PieChart data={employeesByDeptData} colors={['#3b82f6', '#8b5cf6', '#14b8a6', '#f59e0b', '#ef4444']} />}
                    >
                        <Select label="Departamento" id="empDept"><option>Todos</option><option>Housekeeping</option><option>Recepción</option></Select>
                        <Select label="Estado" id="empStatus"><option>Todos</option><option>Disponible</option><option>Ocupado</option><option>Ausente</option></Select>
                        <Input label="Buscar por Nombre" id="empSearch" placeholder="Ej: Juan Pérez" />
                    </ReportModuleCard>
                );
            case 'cross':
                return (
                    <Card className="animate-fade-in">
                        <CardHeader className="flex items-center gap-3">
                            <ArrowsUpDownIcon className="w-5 h-5 text-primary" />
                            <h3 className="text-base font-semibold text-slate-800">Generador de Reportes Cruzados</h3>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-slate-500">
                                Combine diferentes fuentes de datos para obtener insights más profundos. Seleccione sus fuentes y filtros para empezar.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Select label="Fuente de Datos Primaria" id="primaryData">
                                    <option>Empleados</option>
                                    <option>Tareas</option>
                                    <option>Habitaciones</option>
                                    <option>Inventario</option>
                                </Select>
                                <Select label="Fuente de Datos Secundaria" id="secondaryData">
                                    <option>Tareas</option>
                                    <option>Habitaciones</option>
                                    <option>Inventario</option>
                                    <option>Transacciones</option>
                                </Select>
                            </div>
                            <div className="border-t border-slate-200/80 pt-4">
                                <h4 className="font-semibold text-slate-700 mb-2">Filtros Adicionales</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input label="Rango de Fechas" type="date" id="crossDate" defaultValue={today} />
                                    <Select label="Departamento" id="crossDept"><option>Todos</option></Select>
                                </div>
                            </div>
                            <Button className="w-full mt-2">
                                <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                                Generar Reporte Cruzado
                            </Button>
                        </CardContent>
                        <div className="p-6 border-t border-slate-200/80">
                            <h3 className="text-base font-semibold text-slate-800 mb-4">Resultado del Análisis</h3>
                            <div className="text-center text-slate-500 py-10 bg-slate-50 rounded-lg">
                                <p>Seleccione las fuentes de datos para generar un reporte cruzado.</p>
                            </div>
                        </div>
                    </Card>
                );
            default: // 'general'
                return (
                    <div className="space-y-6 animate-fade-in">
                        <Card>
                            <CardHeader className="flex items-center gap-3">
                                <ChartPieIcon className="w-5 h-5 text-primary" />
                                <h3 className="text-base font-semibold text-slate-800">Reporte General</h3>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                                <Select label="Tipo de Reporte" id="reportType">
                                    <option>Resumen Financiero</option>
                                    <option>Resumen de Ocupación</option>
                                    <option>Desempeño Operativo</option>
                                </Select>
                                <Input label="Rango de Fechas" type="date" id="generalDate" defaultValue={today} />
                                <Button className="w-full">
                                    <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                                    Generar Reporte
                                </Button>
                            </CardContent>
                        </Card>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader><h3 className="text-base font-semibold text-slate-800">Ocupación Mensual (Estimada)</h3></CardHeader>
                                <CardContent><HorizontalBarChart data={[
                                    { name: "Enero", value: 85 }, { name: "Febrero", value: 92 }, { name: "Marzo", value: 78 }
                                ]} formatter={(v) => `${v}%`} color="bg-chart-teal" /></CardContent>
                            </Card>
                            <Card>
                                <CardHeader><h3 className="text-base font-semibold text-slate-800">Ingresos por Tipo de Habitación</h3></CardHeader>
                                <CardContent><PieChart data={[
                                    { name: "Premium", value: 12500 }, { name: "Ejecutiva", value: 9800 }, { name: "Estandar", value: 7200 }
                                ]} /></CardContent>
                            </Card>
                        </div>
                    </div>
                );
        }
    };

    return (
        <PageLayout>
            <div className="mb-6">
                <div className="border-b border-slate-200">
                    <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                        {TABS.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        'group inline-flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors',
                                        activeTab === tab.id
                                            ? 'border-primary text-primary'
                                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                    )}
                                >
                                    <Icon className={cn(
                                        'w-5 h-5',
                                        activeTab === tab.id ? 'text-primary' : 'text-slate-400 group-hover:text-slate-500'
                                    )} />
                                    {tab.name}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </div>

            <div>
                {renderContent()}
            </div>
        </PageLayout>
    );
};

export default AnalyticsPage;






