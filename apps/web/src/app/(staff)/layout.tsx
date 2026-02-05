'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
    LogOut,
    Home,
    BedDouble,
    Shirt,
    ClipboardList,
    User,
    ChevronRight
} from 'lucide-react';

interface StaffUser {
    id: string;
    name: string;
    role: string;
    workspaces: string[];
}

export default function StaffLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [user, setUser] = useState<StaffUser | null>(null);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const stored = sessionStorage.getItem('staff_user');
        if (stored) {
            setUser(JSON.parse(stored));
        }
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem('staff_user');
        router.push('/login/staff');
    };

    const getWorkspaceColor = () => {
        if (pathname.includes('housekeeping')) return 'teal';
        if (pathname.includes('laundry')) return 'sky';
        return 'slate';
    };

    const color = getWorkspaceColor();

    const colorClasses = {
        teal: {
            bg: 'bg-gradient-to-r from-teal-500 to-emerald-500',
            text: 'text-teal-600',
            light: 'bg-teal-50',
        },
        sky: {
            bg: 'bg-gradient-to-r from-sky-500 to-blue-500',
            text: 'text-sky-600',
            light: 'bg-sky-50',
        },
        slate: {
            bg: 'bg-gradient-to-r from-slate-600 to-slate-700',
            text: 'text-slate-600',
            light: 'bg-slate-50',
        },
    };

    const currentColor = colorClasses[color];

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header */}
            <header className={`${currentColor.bg} text-white px-4 py-4 sticky top-0 z-50`}>
                <div className="max-w-lg mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
                            {pathname.includes('housekeeping') && <BedDouble className="h-5 w-5" />}
                            {pathname.includes('laundry') && <Shirt className="h-5 w-5" />}
                            {!pathname.includes('housekeeping') && !pathname.includes('laundry') && <Home className="h-5 w-5" />}
                        </div>
                        <div>
                            <h1 className="font-bold text-lg leading-tight">
                                {pathname.includes('housekeeping') && 'Housekeeping'}
                                {pathname.includes('laundry') && 'Lavandería'}
                                {!pathname.includes('housekeeping') && !pathname.includes('laundry') && 'Mi Espacio'}
                            </h1>
                            {user && (
                                <p className="text-white/70 text-sm">{user.name}</p>
                            )}
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-white/80 hover:text-white hover:bg-white/20"
                        onClick={handleLogout}
                    >
                        <LogOut className="h-5 w-5" />
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 w-full max-w-lg mx-auto">
                {children}
            </main>

            {/* Bottom Navigation */}
            <nav className="sticky bottom-0 bg-white border-t border-slate-200 px-4 py-2">
                <div className="max-w-lg mx-auto flex justify-around">
                    <Link href="/workspace" className="flex-1">
                        <Button
                            variant="ghost"
                            className={`w-full h-14 flex flex-col gap-1 ${pathname === '/workspace' ? currentColor.text : 'text-slate-400'
                                }`}
                        >
                            <Home className="h-5 w-5" />
                            <span className="text-xs font-medium">Inicio</span>
                        </Button>
                    </Link>

                    {user?.workspaces?.includes('HOUSEKEEPING') && (
                        <Link href="/workspace/housekeeping/new-report" className="flex-1">
                            <Button
                                variant="ghost"
                                className={`w-full h-14 flex flex-col gap-1 ${pathname.includes('housekeeping') ? 'text-teal-600' : 'text-slate-400'
                                    }`}
                            >
                                <BedDouble className="h-5 w-5" />
                                <span className="text-xs font-medium">Limpieza</span>
                            </Button>
                        </Link>
                    )}

                    {user?.workspaces?.includes('LAUNDRY') && (
                        <Link href="/workspace/laundry/new-cycle" className="flex-1">
                            <Button
                                variant="ghost"
                                className={`w-full h-14 flex flex-col gap-1 ${pathname.includes('laundry') ? 'text-sky-600' : 'text-slate-400'
                                    }`}
                            >
                                <Shirt className="h-5 w-5" />
                                <span className="text-xs font-medium">Lavandería</span>
                            </Button>
                        </Link>
                    )}

                    <Link href="/workspace/tasks" className="flex-1">
                        <Button
                            variant="ghost"
                            className={`w-full h-14 flex flex-col gap-1 ${pathname.includes('tasks') ? currentColor.text : 'text-slate-400'
                                }`}
                        >
                            <ClipboardList className="h-5 w-5" />
                            <span className="text-xs font-medium">Tareas</span>
                        </Button>
                    </Link>
                </div>
            </nav>
        </div>
    );
}
