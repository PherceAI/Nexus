
import React from 'react';
import Card from './Card';
import { cn } from '@/lib/utils';

export const Table: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
    <div className="overflow-x-auto">
      <table className="min-w-full leading-normal text-left">
        {children}
      </table>
    </div>
  </div>
);

export const TableHead: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <thead className="bg-slate-50 border-b border-slate-100">
    <tr>{children}</tr>
  </thead>
);

export const TableHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <th className={cn('px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest', className)}>
    {children}
  </th>
);

export const TableBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <tbody className="divide-y divide-slate-50">{children}</tbody>
);

export const TableRow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <tr className={cn('hover:bg-slate-50/50 transition-colors duration-200 group', className)}>
    {children}
  </tr>
);

interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode;
}

export const TableCell: React.FC<TableCellProps> = ({ children, className, ...props }) => (
  <td className={cn('px-6 py-4 text-sm text-slate-700 group-hover:text-slate-900 transition-colors', className)} {...props}>
    {children}
  </td>
);





