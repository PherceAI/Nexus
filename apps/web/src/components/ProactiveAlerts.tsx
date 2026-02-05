
import React from 'react';
import { Button } from "@/components/ui/button";
import { WrenchScrewdriverIcon, BoxIcon, UsersIcon } from './Icons';
import { cn } from '@/lib/utils';

type AlertLevel = 'CRITICAL' | 'WARNING';

interface Alert {
  level: AlertLevel;
  title: string;
  description: string;
  icon: React.FC<any>;
  action: string;
}

const ALERTS: Alert[] = [
  { level: 'CRITICAL', title: 'Falla Predicha: A/C', description: 'Probabilidad del 85% de falla en Hab. 708 en 48h.', icon: WrenchScrewdriverIcon, action: 'Reparar' },
  { level: 'WARNING', title: 'Stock: Amenities', description: 'Stock al 15%. Grupo VIP entrante requiere 20 unidades.', icon: BoxIcon, action: 'Pedir' },
  { level: 'WARNING', title: 'Personal Insuficiente', description: 'Turno mañana 20% bajo el requisito de ocupación.', icon: UsersIcon, action: 'Ver' }
];

const LEVEL_VISUALS: Record<AlertLevel, { bg: string; text: string; border: string; iconBg: string; iconText: string; }> = {
  CRITICAL: { bg: 'bg-red-50', text: 'text-red-900', border: 'border-red-100', iconBg: 'bg-white', iconText: 'text-red-600' },
  WARNING: { bg: 'bg-amber-50', text: 'text-amber-900', border: 'border-amber-100', iconBg: 'bg-white', iconText: 'text-amber-600' },
};

const ProactiveAlerts: React.FC = () => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl h-full flex flex-col shadow-sm">
      <header className="p-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
        <h3 className="font-bold text-slate-900 text-sm uppercase tracking-tight">Insights Predictivos</h3>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {ALERTS.map((alert, index) => {
          const visuals = LEVEL_VISUALS[alert.level];
          const Icon = alert.icon;
          return (
            <div key={index} className={cn("p-4 rounded-xl border animate-fade-in", visuals.bg, visuals.border)}>
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg shadow-sm", visuals.iconBg)}>
                  <Icon className={cn("w-5 h-5", visuals.iconText)} />
                </div>
                <div className="flex-1">
                  <h4 className={cn("font-black text-xs uppercase tracking-wider", visuals.text)}>{alert.level}</h4>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{alert.title}</p>
                  <p className="text-slate-600 text-[11px] mt-1 leading-snug">{alert.description}</p>
                </div>
              </div>
              <div className="mt-3 text-right">
                <Button variant="secondary" size="sm" className="bg-white hover:bg-slate-50 border-slate-200 py-1 px-3 text-[10px] uppercase font-black">
                  {alert.action}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProactiveAlerts;





