/**
 * @file src/modules/core/pages/DashboardOverview.tsx
 * @description Dashboard Overview Page showcasing Module 1 System Architecture
 */

import React, { useState } from 'react';
import { Card } from '../../../presentation/components/UI/Card';
import { Button } from '../../../presentation/components/UI/Button';
import { Badge } from '../../../presentation/components/UI/Badge';
import { geminiService } from '../../../infrastructure/api/gemini';
import {
  Layers,
  ShieldAlert,
  Cpu,
  CheckCircle2,
  Sparkles,
  Server,
  Code2,
  Lock,
  Zap,
} from 'lucide-react';

export const DashboardOverview: React.FC = () => {
  const [prompt, setPrompt] = useState('Analyze the clean architecture benefits of this modular system.');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRunAi = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse(null);

    const res = await geminiService.generateText(prompt);
    if (res.success) {
      setResponse(res.data);
    } else {
      const errorMsg = 'error' in res ? res.error.message : 'Unknown error';
      setResponse(`Error executing Gemini prompt: ${errorMsg}`);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      {/* Module Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 text-slate-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <Badge variant="info">
              MODULE 1: ARCHITECTURE CORE
            </Badge>
            <span className="text-xs text-emerald-400 font-mono">OWASP Compliant</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Clean Architecture Foundation
          </h1>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            Strict separation of concerns with domain abstraction, resilient infrastructure clients, and modular presentation components.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center min-w-[110px]">
            <p className="text-[10px] uppercase font-mono text-slate-400">Scalability</p>
            <p className="text-base font-bold text-white">9.8/10</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center min-w-[110px]">
            <p className="text-[10px] uppercase font-mono text-slate-400">Security</p>
            <p className="text-base font-bold text-emerald-400">Grade A+</p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card id="card-metric-layers">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-400">
              Architecture Layers
            </span>
            <Layers className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold text-white">4 Decoupled</p>
          <p className="text-xs text-slate-400 mt-1">Domain, Infra, Presentation, Modules</p>
        </Card>

        <Card id="card-metric-client">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-400">
              HTTP Resilience
            </span>
            <Zap className="h-4 w-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-white">Exponential Backoff</p>
          <p className="text-xs text-slate-400 mt-1">Automatic retries & timeout guards</p>
        </Card>

        <Card id="card-metric-ai">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-400">
              AI Service Bridge
            </span>
            <Cpu className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold text-white">Gemini API</p>
          <p className="text-xs text-slate-400 mt-1">Lazy SDK client initialization</p>
        </Card>

        <Card id="card-metric-security">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-400">
              Security Boundary
            </span>
            <Lock className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-emerald-400">Isolated Secrets</p>
          <p className="text-xs text-slate-400 mt-1">Server-side execution boundary</p>
        </Card>
      </div>

      {/* Code Preview Block & Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          id="card-architecture-breakdown"
          header={
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm text-white flex items-center gap-2">
                <Code2 className="h-4 w-4 text-indigo-400" />
                Layer Decomposition
              </h2>
              <Badge variant="neutral">Hexagonal Ports</Badge>
            </div>
          }
        >
          <ul className="space-y-3">
            <li className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-xs text-white">
                  1. Core Domain Layer (<code className="text-[11px] font-mono text-indigo-300">src/core/</code>)
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Contains pure TypeScript domain interfaces, entities, value objects, and Result wrappers.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-xs text-white">
                  2. Infrastructure Layer (<code className="text-[11px] font-mono text-indigo-300">src/infrastructure/</code>)
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Handles network fetchers, local storage adapters, and external SDK services (Gemini AI).
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-xs text-white">
                  3. Presentation Layer (<code className="text-[11px] font-mono text-indigo-300">src/presentation/</code>)
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Houses atomic UI components (Button, Card, Badge) and responsive layout shells.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-xs text-white">
                  4. Feature Modules Layer (<code className="text-[11px] font-mono text-indigo-300">src/modules/</code>)
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Self-contained feature modules isolated for independent iteration and lazy loading.
                </p>
              </div>
            </li>
          </ul>
        </Card>

        {/* Gemini Infrastructure Verification Panel */}
        <Card
          id="card-ai-tester"
          header={
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                AI Console Test Bench
              </h2>
              <Badge variant="info">Gemini 2.5</Badge>
            </div>
          }
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="ai-prompt-input" className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                Execute System Prompt
              </label>
              <textarea
                id="ai-prompt-input"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-800 bg-[#011627] text-slate-200 font-mono focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
                placeholder="Enter prompt to verify infrastructure client..."
              />
            </div>

            <Button
              id="btn-run-ai-test"
              onClick={handleRunAi}
              isLoading={loading}
              icon={<Sparkles className="h-4 w-4" />}
              className="w-full"
            >
              Verify Infrastructure Bridge
            </Button>

            {response && (
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#011627]">
                <div className="px-4 py-2 bg-slate-900/80 flex items-center justify-between border-b border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400">output/response.log</span>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-rose-500/80"></div>
                    <div className="w-2 h-2 rounded-full bg-amber-500/80"></div>
                    <div className="w-2 h-2 rounded-full bg-emerald-500/80"></div>
                  </div>
                </div>
                <div className="p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-slate-300">
                  {response}
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
