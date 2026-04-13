import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', glow = false, ...props }, ref) => {
    const variants = {
      primary: 'cyan-gradient text-itu-bg font-bold hover:opacity-90',
      secondary: 'bg-itu-card text-itu-cyan border border-itu-cyan/30 hover:border-itu-cyan',
      outline: 'bg-transparent border border-itu-cyan text-itu-cyan hover:bg-itu-cyan/10',
      ghost: 'bg-transparent text-itu-cyan-light hover:bg-itu-cyan/5',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          glow && 'shadow-[0_0_12px_rgba(0,255,255,0.4)]',
          className
        )}
        {...props}
      />
    );
  }
);
