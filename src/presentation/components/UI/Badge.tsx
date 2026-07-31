/**
 * @file src/presentation/components/UI/Badge.tsx
 * @description Status & Tag Badge supporting single-line truncation rule
 */

import React from 'react';

export interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  id?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  icon,
  className = '',
  id,
}) => {
  const variantStyles = {
    success:
      'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-mono',
    warning:
      'bg-amber-500/10 text-amber-400 border-amber-500/20 font-mono',
    error:
      'bg-rose-500/10 text-rose-400 border-rose-500/20 font-mono',
    info:
      'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 font-mono',
    neutral:
      'bg-slate-800/80 text-slate-300 border-slate-700/60 font-mono',
  };

  return (
    <span
      id={id || `badge-${Math.random().toString(36).substr(2, 9)}`}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap select-none ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
    </span>
  );
};
