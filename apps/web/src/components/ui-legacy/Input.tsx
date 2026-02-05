
import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input: React.FC<InputProps> = ({ label, id, className, ...props }) => {
  const baseClasses = "block w-full px-4 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400";

  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">{label}</label>}
      <input id={id} className={cn(baseClasses, className)} {...props} />
    </div>
  );
};

export default Input;





