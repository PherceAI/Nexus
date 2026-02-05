"use client";

import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { CogIcon } from "@/components/Icons";

export default function SettingsPage() {
    return (
        <PageLayout>
            <Card className="p-8 text-center">
                <CogIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                    Configuración del Sistema
                </h2>
                <p className="text-slate-500">
                    Esta sección permite configurar las preferencias de la aplicación.
                    Funcionalidad en desarrollo.
                </p>
            </Card>
        </PageLayout>
    );
}





