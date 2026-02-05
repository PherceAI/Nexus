"use client";

import { useState, useEffect } from "react";
import { useLaundry } from "@/hooks/useLaundry";
import { LaundryCycleForm } from "@/components/laundry/LaundryCycleForm";
import { LaundryChecklist } from "@/components/laundry/LaundryChecklist";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, CheckCircle } from "lucide-react";

export default function LaundryPage() {
    const {
        loading,
        progress,
        activeCycle,
        startCycle,
        updatePhase,
        completeCycle,
        submitDailyReport,
    } = useLaundry();

    const [reportOpen, setReportOpen] = useState(false);
    const [observations, setObservations] = useState("");
    const [dateString, setDateString] = useState<string>("");

    useEffect(() => {
        setDateString(new Date().toLocaleDateString("es-ES", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        }));
    }, []);

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    const handleReportSubmit = async () => {
        await submitDailyReport(observations);
        setReportOpen(false);
    };

    return (
        <div className="container mx-auto max-w-3xl p-6 space-y-8">
            {/* Header & Progress */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Área de Lavandería</h1>
                    <p className="text-muted-foreground min-h-[24px]">
                        {dateString}
                    </p>
                </div>
                <Card className="min-w-[200px]">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Ciclos Completados
                                </p>
                                <p className="text-2xl font-bold">
                                    {progress?.completedCycles || 0} / {progress?.goal || 5}
                                </p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <CheckCircle className="h-6 w-6" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content */}
            {progress?.dailyReportSubmitted ? (
                <Card className="bg-green-50 border-green-200">
                    <CardContent className="pt-6 text-center space-y-4">
                        <CheckCircle className="h-12 w-12 text-green-600 mx-auto" />
                        <h2 className="text-xl font-bold text-green-800">
                            Jornada Finalizada
                        </h2>
                        <p className="text-green-700">
                            Has enviado tu reporte diario. ¡Buen trabajo!
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <>
                    {activeCycle ? (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg text-blue-900">
                                <span className="font-semibold">
                                    Ciclo en Curso: {activeCycle.machineId}
                                </span>
                                <span className="text-sm bg-blue-100 px-2 py-1 rounded">
                                    Iniciado {new Date(activeCycle.createdAt).toLocaleTimeString()}
                                </span>
                            </div>
                            <LaundryChecklist
                                cycle={activeCycle}
                                onUpdatePhase={async (phase) => updatePhase(activeCycle.id, phase)}
                                onComplete={() => completeCycle(activeCycle.id)}
                            />
                        </div>
                    ) : (
                        <LaundryCycleForm onSubmit={startCycle} />
                    )}

                    <div className="pt-8 border-t">
                        <Dialog open={reportOpen} onOpenChange={setReportOpen}>
                            <DialogTrigger asChild>
                                <Button variant="outline" className="w-full">
                                    Finalizar Jornada (Reporte Diario)
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Reporte Diario</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                        <Label>Observaciones / Incidencias</Label>
                                        <Textarea
                                            placeholder="Escribe aquí si hubo algún problema con las máquinas o insumos..."
                                            value={observations}
                                            onChange={(e) => setObservations(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button onClick={handleReportSubmit}>Enviar Reporte</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </>
            )}
        </div>
    );
}
