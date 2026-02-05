"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export enum LaundryPhase {
    WASHED = 'WASHED',
    FOLDED = 'FOLDED',
    IRONED = 'IRONED',
}

interface LaundryChecklistProps {
    cycle: any;
    onUpdatePhase: (phase: LaundryPhase) => Promise<void>;
    onComplete: () => Promise<void>;
}

export function LaundryChecklist({ cycle, onUpdatePhase, onComplete }: LaundryChecklistProps) {
    const steps = [
        {
            key: LaundryPhase.WASHED,
            label: "Lavado",
            done: !!cycle.calcWashedAt,
            time: cycle.calcWashedAt,
        },
        {
            key: LaundryPhase.FOLDED,
            label: "Doblado",
            done: !!cycle.calcFoldedAt,
            time: cycle.calcFoldedAt,
        },
        {
            key: LaundryPhase.IRONED,
            label: "Planchado",
            done: !!cycle.calcIronedAt,
            time: cycle.calcIronedAt,
        },
    ];

    const allDone = steps.every((s) => s.done);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Estado del Ciclo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    {steps.map((step, i) => (
                        <div
                            key={step.key}
                            className={cn(
                                "flex items-center justify-between p-3 border rounded-lg",
                                step.done ? "bg-green-50 border-green-200" : "bg-muted/50"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                {step.done ? (
                                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                                ) : (
                                    <Circle className="h-6 w-6 text-muted-foreground" />
                                )}
                                <div>
                                    <p className={cn("font-medium", step.done && "text-green-800")}>
                                        {step.label}
                                    </p>
                                    {step.done && (
                                        <p className="text-xs text-green-600">
                                            {new Date(step.time).toLocaleTimeString()}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {!step.done && (
                                <Button
                                    size="sm"
                                    onClick={() => onUpdatePhase(step.key)}
                                    disabled={i > 0 && !steps[i - 1].done} // Enforce order
                                >
                                    Marcar
                                </Button>
                            )}
                        </div>
                    ))}
                </div>

                {allDone && cycle.status !== 'COMPLETED' && (
                    <Button onClick={onComplete} className="w-full" size="lg" variant="default">
                        Finalizar Ciclo Completo
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
