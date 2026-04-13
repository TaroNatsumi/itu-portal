import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  glow?: boolean;
  headerAction?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  title, 
  subtitle, 
  glow = false, 
  headerAction,
  className,
  ...props 
}) => {
  return (
    <div 
      className={cn(
        'glass-card p-6 flex flex-col gap-4 transition-all duration-300 hover:border-itu-cyan/40',
        glow && 'shadow-[0_0_15px_rgba(0,255,255,0.1)]',
        className
      )}
      {...props}
    >
      {(title || headerAction) && (
        <div className="flex justify-between items-start mb-2">
          <div>
            {title && <h3 className="text-lg font-bold text-itu-cyan-light tracking-tight">{title}</h3>}
            {subtitle && <p className="text-xs text-itu-cyan/60 mt-1">{subtitle}</p>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
};
