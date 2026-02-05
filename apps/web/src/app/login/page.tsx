import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Users, ArrowRight, Hotel } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Acceso Seguro',
    description: 'Seleccione su tipo de acceso para ingresar a Nexus Dashboard.',
};

export default function LoginSelector() {

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col">
            {/* Header */}
            <header className="p-6">
                <div className="flex items-center justify-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center">
                        <Hotel className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold text-slate-800">Nexus</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center px-4 pb-8">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Bienvenido</h1>
                    <p className="text-slate-500">Selecciona tu tipo de acceso</p>
                </div>

                <div className="w-full max-w-sm space-y-4">
                    {/* Management Access */}
                    <Link href="/login/admin" className="block">
                        <Card className="bg-slate-900 hover:bg-slate-800 transition-colors cursor-pointer group overflow-hidden">
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                    <Shield className="h-6 w-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-lg font-bold text-white">Gerencia</h2>
                                    <p className="text-slate-400 text-sm">Acceso administrativo</p>
                                </div>
                                <ArrowRight className="h-5 w-5 text-white/50 group-hover:text-white transition-colors" />
                            </CardContent>
                        </Card>
                    </Link>

                    {/* Staff Access */}
                    <Link href="/login/staff" className="block">
                        <Card className="bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 transition-colors cursor-pointer group overflow-hidden border-l-4 border-l-teal-500">
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                                    <Users className="h-6 w-6 text-teal-600" />
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-lg font-bold text-slate-800">Trabajadores</h2>
                                    <p className="text-slate-500 text-sm">Acceso con PIN</p>
                                </div>
                                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-teal-500 transition-colors" />
                            </CardContent>
                        </Card>
                    </Link>
                </div>

                {/* Decorative Elements */}
                <div className="mt-12 flex items-center gap-2 text-slate-400">
                    <div className="w-8 h-px bg-slate-300" />
                    <span className="text-xs uppercase tracking-wide">Sistema Hotelero</span>
                    <div className="w-8 h-px bg-slate-300" />
                </div>
            </main>

            {/* Footer */}
            <footer className="p-6 text-center">
                <p className="text-xs text-slate-400">
                    Nexus Dashboard 2.0 • © 2026
                </p>
            </footer>
        </div>
    );
}
