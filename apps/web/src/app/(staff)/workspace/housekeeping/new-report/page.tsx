'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import {
    Minus,
    Plus,
    CheckCircle2,
    Loader2,
    Bed,
    Bath,
    MessageSquare,
    Hash,
    Sparkles
} from 'lucide-react';

interface StaffUser {
    id: string;
    name: string;
}

export default function HousekeepingReport() {
    const router = useRouter();
    const [user, setUser] = useState<StaffUser | null>(null);

    const [room, setRoom] = useState('');
    const [linen, setLinen] = useState(0);
    const [towels, setTowels] = useState(0);
    const [observations, setObservations] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const stored = sessionStorage.getItem('staff_user');
        if (!stored) {
            router.push('/login/staff');
            return;
        }
        setUser(JSON.parse(stored));
    }, [router]);

    const handleSubmit = async () => {
        if (!room || !user) return;
        setLoading(true);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/staff/housekeeping`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    staffId: user.id,
                    roomNumber: room,
                    linenOutCount: linen,
                    towelsOutCount: towels,
                    observations: observations || undefined,
                }),
            });

            if (response.ok) {
                setSuccess(true);
                setTimeout(() => {
                    setSuccess(false);
                    setRoom('');
                    setLinen(0);
                    setTowels(0);
                    setObservations('');
                }, 2000);
            } else {
                alert('❌ Error al enviar reporte');
            }
        } catch (e) {
            alert('❌ Error de conexión');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    // Success State
    if (success) {
        return (
            <div className="min-h-[calc(100vh-140px)] bg-white flex flex-col items-center justify-center p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mb-6 animate-bounce shadow-xl shadow-emerald-500/30">
                    <CheckCircle2 className="h-12 w-12 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">¡Reporte Enviado!</h2>
                <p className="text-slate-500">Habitación {room} registrada correctamente</p>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-140px)] bg-slate-50">
            {/* Form Header */}
            <div className="bg-white px-4 py-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
                        <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">Nuevo Reporte</h1>
                        <p className="text-sm text-slate-500">Registra la limpieza de habitación</p>
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-4">
                {/* Room Number */}
                <Card className="border-0 bg-white shadow-sm overflow-hidden">
                    <CardContent className="p-0">
                        <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-4 py-3 flex items-center gap-2">
                            <Hash className="h-5 w-5 text-white/70" />
                            <span className="font-semibold text-white">Número de Habitación</span>
                        </div>
                        <div className="p-4">
                            <Input
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                className="h-20 text-5xl font-bold text-center border-2 border-slate-200 focus:border-teal-500 rounded-xl"
                                placeholder="###"
                                value={room}
                                onChange={(e) => setRoom(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Counters Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {/* Linen Counter */}
                    <Card className="border-0 bg-white shadow-sm overflow-hidden">
                        <CardContent className="p-0">
                            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-3 py-2 flex items-center gap-2">
                                <Bed className="h-4 w-4 text-white/80" />
                                <span className="font-medium text-white text-sm">Sábanas</span>
                            </div>
                            <div className="p-4 text-center">
                                <p className="text-5xl font-black text-blue-600 mb-4">{linen}</p>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        className="flex-1 h-14 border-2 border-slate-200 hover:bg-slate-100 rounded-xl"
                                        onClick={() => setLinen(Math.max(0, linen - 1))}
                                    >
                                        <Minus className="h-6 w-6 text-slate-600" />
                                    </Button>
                                    <Button
                                        className="flex-1 h-14 bg-blue-500 hover:bg-blue-600 rounded-xl shadow-md shadow-blue-500/30"
                                        onClick={() => setLinen(linen + 1)}
                                    >
                                        <Plus className="h-6 w-6" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Towels Counter */}
                    <Card className="border-0 bg-white shadow-sm overflow-hidden">
                        <CardContent className="p-0">
                            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-3 py-2 flex items-center gap-2">
                                <Bath className="h-4 w-4 text-white/80" />
                                <span className="font-medium text-white text-sm">Toallas</span>
                            </div>
                            <div className="p-4 text-center">
                                <p className="text-5xl font-black text-emerald-600 mb-4">{towels}</p>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        className="flex-1 h-14 border-2 border-slate-200 hover:bg-slate-100 rounded-xl"
                                        onClick={() => setTowels(Math.max(0, towels - 1))}
                                    >
                                        <Minus className="h-6 w-6 text-slate-600" />
                                    </Button>
                                    <Button
                                        className="flex-1 h-14 bg-emerald-500 hover:bg-emerald-600 rounded-xl shadow-md shadow-emerald-500/30"
                                        onClick={() => setTowels(towels + 1)}
                                    >
                                        <Plus className="h-6 w-6" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Observations */}
                <Card className="border-0 bg-white shadow-sm overflow-hidden">
                    <CardContent className="p-0">
                        <div className="bg-gradient-to-r from-slate-500 to-slate-600 px-4 py-3 flex items-center gap-2">
                            <MessageSquare className="h-5 w-5 text-white/70" />
                            <span className="font-semibold text-white">Observaciones</span>
                            <span className="text-white/50 text-sm">(opcional)</span>
                        </div>
                        <div className="p-4">
                            <Textarea
                                className="min-h-[100px] border-2 border-slate-200 focus:border-teal-500 rounded-xl resize-none"
                                placeholder="Ej: Manchas en alfombra, falta de toallas extras..."
                                value={observations}
                                onChange={(e) => setObservations(e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Summary & Submit */}
                <div className="pt-2 pb-4">
                    {/* Quick Summary */}
                    {room && (
                        <div className="bg-slate-100 rounded-xl p-3 mb-4 flex items-center justify-between">
                            <span className="text-slate-600">Habitación <strong className="text-slate-800">{room}</strong></span>
                            <div className="flex gap-4 text-sm">
                                <span className="text-blue-600 font-medium">{linen} sábanas</span>
                                <span className="text-emerald-600 font-medium">{towels} toallas</span>
                            </div>
                        </div>
                    )}

                    <Button
                        className="w-full h-16 text-xl font-bold bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 rounded-2xl shadow-xl shadow-teal-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                        onClick={handleSubmit}
                        disabled={!room || loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="h-6 w-6 mr-2 animate-spin" />
                                Enviando...
                            </>
                        ) : (
                            <>
                                <CheckCircle2 className="h-6 w-6 mr-2" />
                                Registrar Limpieza
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}
