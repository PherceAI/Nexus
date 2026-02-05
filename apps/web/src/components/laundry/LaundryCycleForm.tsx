"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Minus,
    Plus,
    Loader2,
    WashingMachine,
    Droplet,
    Scale,
    Shirt,
} from 'lucide-react';

interface LaundryCycleFormProps {
    onSubmit: (data: any) => Promise<void>;
}

const MACHINES = [
    { id: 'lavadora_1', name: 'Lavadora 1', capacity: '20kg', type: 'washer' },
    { id: 'lavadora_2', name: 'Lavadora 2', capacity: '20kg', type: 'washer' },
    { id: 'lavadora_3', name: 'Lavadora 3', capacity: '35kg', type: 'washer' },
    { id: 'secadora_1', name: 'Secadora 1', capacity: '25kg', type: 'dryer' },
    { id: 'secadora_2', name: 'Secadora 2', capacity: '25kg', type: 'dryer' },
];

const CYCLES = [
    { id: 'blanco_60', name: 'Blancos 60°', duration: '60 min', temp: 'hot' },
    { id: 'color_40', name: 'Color 40°', duration: '40 min', temp: 'warm' },
    { id: 'delicado_30', name: 'Delicado 30°', duration: '30 min', temp: 'cold' },
    { id: 'rapido_15', name: 'Rápido', duration: '15 min', temp: 'warm' },
];

// Mapping IDs to DTO property names
const ITEM_TYPES = [
    { id: 'sheetsLarge', label: 'Sábanas King', icon: '🛏️' },
    { id: 'sheetsSmall', label: 'Sábanas Twin', icon: '🛌' },
    { id: 'towelsLarge', label: 'Toallas Baño', icon: '🛁' },
    { id: 'towelsSmall', label: 'Toallas Mano', icon: '🧴' },
    { id: 'dube', label: 'Duvet', icon: '🥋' },
    { id: 'pillowcases', label: 'Fundas', icon: '👔' },
    { id: 'others', label: 'Otros', icon: '🧺' },
];

export function LaundryCycleForm({ onSubmit }: LaundryCycleFormProps) {
    const [loading, setLoading] = useState(false);
    const [machine, setMachine] = useState('');
    const [cycle, setCycle] = useState('');
    const [soap, setSoap] = useState('');
    const [weight, setWeight] = useState('');
    const [items, setItems] = useState<Record<string, number>>({});

    const updateItem = (id: string, delta: number) => {
        setItems(prev => {
            const current = prev[id] || 0;
            const next = Math.max(0, current + delta);
            if (next === 0) {
                const { [id]: _, ...rest } = prev;
                return rest;
            }
            return { ...prev, [id]: next };
        });
    };

    const totalItems = Object.values(items).reduce((sum, val) => sum + val, 0);

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!machine || !cycle || !soap) return;

        setLoading(true);
        try {
            await onSubmit({
                machineId: machine,
                cycleType: cycle,
                soapUsedMl: Number(soap),
                loadWeightKg: Number(weight) || 0,
                itemsWashed: items
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="bg-white px-4 py-5 border-b border-slate-200 rounded-lg shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-sky-100 rounded-lg flex items-center justify-center">
                        <WashingMachine className="h-5 w-5 text-sky-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">Nuevo Ciclo</h1>
                        <p className="text-sm text-slate-500">Registra un nuevo ciclo de lavado</p>
                    </div>
                </div>
            </div>

            {/* Machine & Cycle Selection */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="bg-white border border-slate-200 overflow-hidden">
                    <CardContent className="p-0">
                        <div className="bg-sky-50 border-b border-sky-100 px-3 py-2">
                            <span className="font-medium text-sky-700 text-sm">Máquina</span>
                        </div>
                        <div className="p-3">
                            <Select onValueChange={setMachine} value={machine}>
                                <SelectTrigger className="h-12 border-2 border-slate-200 rounded-xl">
                                    <SelectValue placeholder="Seleccionar" />
                                </SelectTrigger>
                                <SelectContent>
                                    {MACHINES.map(m => (
                                        <SelectItem key={m.id} value={m.id}>
                                            {m.name} ({m.capacity})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white border border-slate-200 overflow-hidden">
                    <CardContent className="p-0">
                        <div className="bg-blue-50 border-b border-blue-100 px-3 py-2">
                            <span className="font-medium text-blue-700 text-sm">Ciclo</span>
                        </div>
                        <div className="p-3">
                            <Select onValueChange={setCycle} value={cycle}>
                                <SelectTrigger className="h-12 border-2 border-slate-200 rounded-xl">
                                    <SelectValue placeholder="Seleccionar" />
                                </SelectTrigger>
                                <SelectContent>
                                    {CYCLES.map(c => (
                                        <SelectItem key={c.id} value={c.id}>
                                            {c.name} ({c.duration})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Soap & Weight */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="bg-white border border-slate-200 overflow-hidden">
                    <CardContent className="p-0">
                        <div className="bg-cyan-50 border-b border-cyan-100 px-3 py-2 flex items-center gap-2">
                            <Droplet className="h-4 w-4 text-cyan-600" />
                            <span className="font-medium text-cyan-700 text-sm">Jabón (ml)</span>
                        </div>
                        <div className="p-3">
                            <Input
                                type="number"
                                inputMode="numeric"
                                className="h-14 text-2xl font-bold text-center border-2 border-slate-200 rounded-xl"
                                placeholder="0"
                                value={soap}
                                onChange={(e) => setSoap(e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white border border-slate-200 overflow-hidden">
                    <CardContent className="p-0">
                        <div className="bg-slate-100 border-b border-slate-200 px-3 py-2 flex items-center gap-2">
                            <Scale className="h-4 w-4 text-slate-600" />
                            <span className="font-medium text-slate-700 text-sm">Peso (kg)</span>
                        </div>
                        <div className="p-3">
                            <Input
                                type="number"
                                inputMode="decimal"
                                step="0.1"
                                className="h-14 text-2xl font-bold text-center border-2 border-slate-200 rounded-xl"
                                placeholder="0.0"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Items Counter */}
            <Card className="bg-white border border-slate-200 overflow-hidden">
                <CardContent className="p-0">
                    <div className="bg-slate-800 px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Shirt className="h-5 w-5 text-slate-300" />
                            <span className="font-semibold text-white">Prendas Lavadas</span>
                        </div>
                        {totalItems > 0 && (
                            <span className="bg-white/20 px-2 py-0.5 rounded-full text-white text-sm font-medium">
                                {totalItems} prendas
                            </span>
                        )}
                    </div>
                    <div className="p-3 space-y-2">
                        {ITEM_TYPES.map(item => (
                            <div
                                key={item.id}
                                className={`flex items-center justify-between p-3 rounded-xl transition-colors ${items[item.id] ? 'bg-sky-50' : 'bg-slate-50'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">{item.icon}</span>
                                    <span className={`font-medium ${items[item.id] ? 'text-slate-800' : 'text-slate-600'}`}>
                                        {item.label}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        type="button"
                                        className="h-10 w-10 rounded-lg border-slate-300"
                                        onClick={() => updateItem(item.id, -1)}
                                        disabled={!items[item.id]}
                                    >
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                    <span className={`w-8 text-center text-xl font-bold ${items[item.id] ? 'text-sky-600' : 'text-slate-300'
                                        }`}>
                                        {items[item.id] || 0}
                                    </span>
                                    <Button
                                        size="icon"
                                        type="button"
                                        className="h-10 w-10 rounded-lg bg-sky-500 hover:bg-sky-600"
                                        onClick={() => updateItem(item.id, 1)}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Button
                onClick={(e) => handleSubmit(e)}
                size="lg"
                className="w-full h-14 text-lg font-semibold bg-sky-500 hover:bg-sky-600 rounded-xl"
                disabled={loading || !machine || !cycle || !soap}
            >
                {loading ? (
                    <>
                        <Loader2 className="h-6 w-6 mr-2 animate-spin" />
                        Iniciando...
                    </>
                ) : (
                    <>
                        <WashingMachine className="h-6 w-6 mr-2" />
                        Iniciar Ciclo
                    </>
                )}
            </Button>
        </div>
    );
}
