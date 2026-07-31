/**
 * @file src/modules/core/pages/ModulesView.tsx
 * @description Core Modules List & Status View
 */

import React from 'react';
import { Card } from '../../../presentation/components/UI/Card';
import { Badge } from '../../../presentation/components/UI/Badge';
import { Layers, CheckCircle2, Clock, Cpu } from 'lucide-react';

export const ModulesView: React.FC = () => {
  const modulesList = [
    {
      id: 'mod-1',
      name: 'Module 1: Architecture Core & Foundation',
      description: 'Clean Architecture setup, domain types, resilient HTTP client, atomic UI design system, and Gemini AI bridge.',
      status: 'active',
      version: '1.0.0',
    },
    {
      id: 'mod-2',
      name: 'Module 2: Feature & Domain Logic (Pending)',
      description: 'Awaiting prompt instructions for domain-specific business features, database models, and interactive workflows.',
      status: 'planned',
      version: '1.1.0',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            System Modules Registry
          </h1>
          <p className="text-xs text-slate-400">
            Modular architecture registry tracking active and upcoming domain modules.
          </p>
        </div>
        <Badge variant="info" icon={<Layers className="h-3.5 w-3.5" />}>
          Modular Core
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {modulesList.map((mod) => (
          <Card key={mod.id} id={`card-module-${mod.id}`} hoverable>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-sm text-white">
                    {mod.name}
                  </h2>
                  <Badge variant={mod.status === 'active' ? 'success' : 'neutral'}>
                    {mod.status === 'active' ? 'Active' : 'Planned'}
                  </Badge>
                </div>
                <p className="text-xs text-slate-400">{mod.description}</p>
              </div>

              <div className="text-xs font-mono text-slate-400 shrink-0">
                v{mod.version}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
