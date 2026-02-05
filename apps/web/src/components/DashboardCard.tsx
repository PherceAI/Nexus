
import React from 'react';
import { cn } from '@/lib/utils';
import { Card } from "@/components/ui/card";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, color = 'bg-primary' }) => {
  return (
    <Card className="p-6 flex items-center gap-5 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 group border-slate-200">
      <div className={cn("flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-2xl shadow-sm relative overflow-hidden", color)}>
        {/* Shine effect */}
        <div className="absolute inset-0 bg-white/20 skew-x-12 -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
        <div className="relative z-10">
          {icon}
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider truncate mb-1">{title}</p>
        <p className="text-2xl font-black text-slate-900 tracking-tight">{value}</p>
      </div>
    </Card>
  );
};

export default DashboardCard;





