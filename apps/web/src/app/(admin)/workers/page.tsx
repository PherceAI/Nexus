'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Plus, Trash2 } from 'lucide-react';

interface Worker {
    id: string;
    name: string;
    pinCode: string;
    workspaces: string[] | null;
}

export default function WorkersPage() {
    const [workers, setWorkers] = useState<Worker[]>([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);

    // New worker form
    const [name, setName] = useState('');
    const [pin, setPin] = useState('');
    const [workspaces, setWorkspaces] = useState<string[]>([]);

    const WORKSPACES = ['HOUSEKEEPING', 'LAUNDRY'];

    const fetchWorkers = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/workers`);
            if (res.ok) {
                const data = await res.json();
                setWorkers(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWorkers();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/workers`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, pinCode: pin, workspaces }),
            });
            if (res.ok) {
                setOpen(false);
                setName('');
                setPin('');
                setWorkspaces([]);
                fetchWorkers();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('¿Eliminar trabajador?')) return;
        try {
            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/workers/${id}`, { method: 'DELETE' });
            fetchWorkers();
        } catch (e) {
            console.error(e);
        }
    };

    const toggleWorkspace = (ws: string) => {
        setWorkspaces(prev =>
            prev.includes(ws) ? prev.filter(w => w !== ws) : [...prev, ws]
        );
    };

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Trabajadores</h1>
                    <p className="text-sm text-slate-500 mt-1">Gestione el acceso del personal</p>
                </div>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-slate-900 hover:bg-slate-800 text-white shadow-sm">
                            <Plus className="mr-2 h-4 w-4" /> Nuevo Trabajador
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Registrar Nuevo Trabajador</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Nombre Completo</Label>
                                <Input value={name} onChange={e => setName(e.target.value)} required />
                            </div>
                            <div className="space-y-2">
                                <Label>PIN (4 dígitos)</Label>
                                <Input
                                    value={pin}
                                    onChange={e => setPin(e.target.value)}
                                    maxLength={4}
                                    minLength={4}
                                    pattern="\d{4}"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Espacios Asignados</Label>
                                <div className="flex flex-col gap-2 mt-2">
                                    {WORKSPACES.map(ws => (
                                        <div key={ws} className="flex items-center space-x-2">
                                            <Checkbox
                                                id={ws}
                                                checked={workspaces.includes(ws)}
                                                onCheckedChange={() => toggleWorkspace(ws)}
                                            />
                                            <label htmlFor={ws} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                {ws}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <Button type="submit" className="w-full mt-4">Guardar</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="border rounded-lg bg-white overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50">
                        <TableRow>
                            <TableHead className="font-semibold text-slate-900">Nombre</TableHead>
                            <TableHead className="font-semibold text-slate-900">PIN</TableHead>
                            <TableHead className="font-semibold text-slate-900">Espacios</TableHead>
                            <TableHead className="text-right font-semibold text-slate-900">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {workers.map((worker) => (
                            <TableRow key={worker.id} className="hover:bg-slate-50/50">
                                <TableCell className="font-medium text-slate-900">{worker.name}</TableCell>
                                <TableCell className="font-mono text-slate-600">{worker.pinCode}</TableCell>
                                <TableCell>
                                    <div className="flex gap-2">
                                        {(worker.workspaces || []).map(ws => (
                                            <span key={ws} className="px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-medium text-slate-700 border border-slate-200">
                                                {ws}
                                            </span>
                                        ))}
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" onClick={() => handleDelete(worker.id)} className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {workers.length === 0 && !loading && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center h-32 text-slate-500">
                                    No hay trabajadores registrados.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
