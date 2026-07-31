/**
 * @file src/presentation/components/UI/Button.tsx
 * @description Atomic Button component adhering to Anti-Slop typography and accessibility rules
 */

import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  children,
  className = '',
  disabled,
  id,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all focus:outline-hidden focus:ring-2 focus:ring-stone-900/20 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer whitespace-nowrap select-none';

  const variantStyles = {
    primary:
      'bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 active:bg-indigo-700',
    secondary:
      'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700/60',
    outline:
      'border border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white',
    ghost:
      'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200',
    danger:
      'bg-rose-600 text-white shadow-lg shadow-rose-500/20 hover:bg-rose-500',
  };

  const sizeStyles = {
    sm: 'h-8 px-3 text-xs rounded-md gap-1.5',
    md: 'h-10 px-4 text-sm rounded-lg gap-2',
    lg: 'h-12 px-6 text-base rounded-lg gap-2.5',
  };

  return (
    <button
      id={id || `btn-${Math.random().toString(36).substr(2, 9)}`}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin text-current" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      <span>{children}</span>
    </button>
  );
};
