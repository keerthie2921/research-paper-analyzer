/**
 * @file src/modules/core/pages/AiEngineView.tsx
 * @description Gemini AI Integration & Model Hub View
 */

import React from 'react';
import { Card } from '../../../presentation/components/UI/Card';
import { Badge } from '../../../presentation/components/UI/Badge';
import { Cpu, ShieldCheck, Sparkles, Code2 } from 'lucide-react';

export const AiEngineView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Gemini AI Infrastructure Bridge
          </h1>
          <p className="text-xs text-slate-400">
            Server-side AI capability manager utilizing <code className="text-indigo-400 font-mono">@google/genai</code> SDK.
          </p>
        </div>
        <Badge variant="info" icon={<Sparkles className="h-3.5 w-3.5 text-indigo-400" />}>
          Active Engine
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card id="card-ai-model">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-400">Primary Model</span>
            <Cpu className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="text-lg font-semibold text-white">gemini-2.5-flash</p>
          <p className="text-xs text-slate-400 mt-1">High-speed multimodal inference</p>
        </Card>

        <Card id="card-ai-security">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-400">Key Protection</span>
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="text-lg font-semibold text-white">Server Encapsulation</p>
          <p className="text-xs text-slate-400 mt-1">Secrets never exposed to client runtime</p>
        </Card>

        <Card id="card-ai-pattern">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-400">Init Strategy</span>
            <Code2 className="h-4 w-4 text-amber-400" />
          </div>
          <p className="text-lg font-semibold text-white">Lazy Initialization</p>
          <p className="text-xs text-slate-400 mt-1">Prevents module startup crash on missing key</p>
        </Card>
      </div>
    </div>
  );
};
