
import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: React.ElementType;
}

const Card: React.FC<CardProps> = ({ children, className, as: Component = 'div', ...props }) => {
  return (
    <Component 
      className={cn(
        'glass rounded-3xl transition-all duration-300 hover:border-slate-300 hover:shadow-xl bg-white', 
        className
      )} 
      {...props}
    >
      {children}
    </Component>
  );
};

export const CardHeader: React.FC<CardProps> = ({ children, className }) => (
  <div className={cn('px-6 py-5 border-b border-slate-100', className)}>
    {children}
  </div>
);

export const CardContent: React.FC<CardProps> = ({ children, className }) => (
  <div className={cn('p-6', className)}>
    {children}
  </div>
);

export const CardFooter: React.FC<CardProps> = ({ children, className }) => (
  <div className={cn('p-6 bg-slate-50 border-t border-slate-100 rounded-b-3xl', className)}>
    {children}
  </div>
);

export default Card;





