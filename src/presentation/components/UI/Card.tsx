/**
 * @file src/presentation/components/UI/Card.tsx
 * @description Clean Container Card with mathematical corner radius consistency
 */

import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  header,
  footer,
  hoverable = false,
  className = '',
  id,
  ...props
}) => {
  return (
    <div
      id={id || `card-${Math.random().toString(36).substr(2, 9)}`}
      className={`rounded-xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur-xs transition-all duration-200 ${
        hoverable ? 'hover:-translate-y-0.5 hover:border-slate-700 hover:bg-slate-900/80 shadow-lg shadow-indigo-500/5' : ''
      } ${className}`}
      {...props}
    >
      {header && (
        <div className="mb-4 pb-3 border-b border-slate-800/80">
          {header}
        </div>
      )}
      <div className="text-slate-300">{children}</div>
      {footer && (
        <div className="mt-4 pt-3 border-t border-slate-800/80">
          {footer}
        </div>
      )}
    </div>
  );
};
