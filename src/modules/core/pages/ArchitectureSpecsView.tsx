/**
 * @file src/modules/core/pages/ArchitectureSpecsView.tsx
 * @description Clean Architecture Specifications and Standard Compliance
 */

import React from 'react';
import { Card } from '../../../presentation/components/UI/Card';
import { Badge } from '../../../presentation/components/UI/Badge';
import { Terminal, Shield, Check, Lock, Server } from 'lucide-react';

export const ArchitectureSpecsView: React.FC = () => {
  const specs = [
    { title: 'Clean Separation of Concerns', detail: 'Domain logic is completely decoupled from UI frameworks and HTTP clients.' },
    { title: 'Resilient HTTP Abstraction', detail: 'Exponential backoff, configurable timeout guards, and strict error result wrappers.' },
    { title: 'Anti-Slop UI System', detail: 'Mathematical corner radius nesting, high-contrast WCAG compliant typography, single-line badge tags.' },
    { title: 'Lazy Initialization', detail: 'SDK and API client instantiation deferred to actual usage to guarantee non-crashing server startup.' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Clean Architecture Specification
          </h1>
          <p className="text-xs text-slate-400">
            Enterprise standards, folder hierarchy, security boundaries, and scalability guidelines.
          </p>
        </div>
        <Badge variant="neutral" icon={<Terminal className="h-3.5 w-3.5" />}>
          Standards Verified
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {specs.map((item, idx) => (
          <Card key={idx} id={`card-spec-${idx}`} hoverable>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shrink-0">
                <Check className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <h2 className="font-semibold text-sm text-white">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-400">{item.detail}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
