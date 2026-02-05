
import React, { useState, useEffect, useRef } from 'react';
import { 
    EyeIcon, 
    ArrowTrendingUpIcon, 
    LightningBoltIcon, 
    BellIcon,
    CpuChipIcon,
    CircleStackIcon,
} from './Icons';
import { cn } from '@/lib/utils';

type LogType = 'MONITOR' | 'ANALYZE' | 'ACTION' | 'PREDICT' | 'ALERT' | 'SYSTEM';

interface LogEntry {
  type: LogType;
  message: string;
}

const LOG_POOL: LogEntry[] = [
  { type: 'MONITOR', message: 'Hab. 304 a "Sucia" post-checkout.' },
  { type: 'SYSTEM', message: 'API Housekeeping... OK.' },
  { type: 'ANALYZE', message: 'Inventario: Kit Amenities al 72%.' },
  { type: 'PREDICT', message: 'Pico de check-ins 2 PM - 4 PM.' },
  { type: 'MONITOR', message: 'VIP "Juan Pérez" confirmado.' },
  { type: 'ACTION', message: 'Limpieza prioritaria Suite 1001.' },
  { type: 'ANALYZE', message: 'Cruzando horarios con tareas.' },
  { type: 'ALERT', message: 'A/C Hab. 708: Consumo anormal.' },
  { type: 'ACTION', message: 'Tarea Mantenimiento Hab. 708.' },
  { type: 'MONITOR', message: 'Restaurante: 5 nuevas reservas.' },
  { type: 'PREDICT', message: 'Demanda de insumos aumentada.' },
  { type: 'SYSTEM', message: 'Sync Central de Reservas... OK.' },
  { type: 'ANALYZE', message: 'Sentimiento huéspedes: 92% Positivo.' },
  { type: 'MONITOR', message: 'Eventos: Lista "Tech" actualizada.' },
];

const LOG_VISUALS: Record<LogType, { icon: React.FC<any>; color: string }> = {
  MONITOR: { icon: EyeIcon, color: 'text-sky-600' },
  ANALYZE: { icon: CpuChipIcon, color: 'text-purple-600' },
  ACTION: { icon: LightningBoltIcon, color: 'text-emerald-600' },
  PREDICT: { icon: ArrowTrendingUpIcon, color: 'text-amber-600' },
  ALERT: { icon: BellIcon, color: 'text-red-600' },
  SYSTEM: { icon: CircleStackIcon, color: 'text-slate-600' },
};

const NexusLiveFeed: React.FC = () => {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const feedEndRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const initialLogs = LOG_POOL.slice(0, 5).reverse();
        setLogs(initialLogs);
        const interval = setInterval(() => {
            if (!document.hidden && !isPaused) {
                setLogs(prev => [LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)], ...prev].slice(0, 50));
            }
        }, 2500);
        return () => clearInterval(interval);
    }, [isPaused]);

    return (
        <div className="bg-white border border-slate-200 rounded-2xl h-full flex flex-col shadow-sm">
            <header className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 uppercase tracking-tight">
                    <CircleStackIcon className="w-4 h-4 text-slate-400" />
                    Nexus Live Monitoring
                </h3>
                <button
                    onClick={() => setIsPaused(!isPaused)}
                    className={cn(
                        "px-2 py-0.5 text-[10px] font-black uppercase tracking-widest rounded-full transition-colors",
                        isPaused ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                    )}
                >
                    {isPaused ? 'Pausado' : 'Online'}
                </button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-[11px]">
                {logs.map((log, index) => {
                    const visual = LOG_VISUALS[log.type];
                    const Icon = visual.icon;
                    return (
                        <div key={index} className="flex items-start gap-2 animate-fade-in border-b border-slate-50 pb-2 last:border-0">
                            <Icon className={cn("w-3.5 h-3.5 mt-0.5 flex-shrink-0", visual.color)} />
                            <p className="text-slate-800 flex-1 leading-relaxed">
                                <span className={cn("font-black mr-2", visual.color)}>{log.type}</span>
                                {log.message}
                            </p>
                            <span className="text-slate-400 font-bold">{new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                    );
                }).reverse()}
                <div ref={feedEndRef}></div>
            </div>
        </div>
    );
};

export default NexusLiveFeed;





