/**
 * @file src/modules/core/pages/SettingsView.tsx
 * @description System Preferences and Environment Config View
 */

import React from 'react';
import { Card } from '../../../presentation/components/UI/Card';
import { Badge } from '../../../presentation/components/UI/Badge';
import { Settings, Shield, HardDrive, Key } from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            System & Environment Configuration
          </h1>
          <p className="text-xs text-slate-400">
            Global environment variable status and clean architecture settings.
          </p>
        </div>
        <Badge variant="neutral" icon={<Settings className="h-3.5 w-3.5" />}>
          Configuration
        </Badge>
      </div>

      <Card id="card-env-variables">
        <h2 className="font-semibold text-sm text-white mb-3 flex items-center gap-2">
          <Key className="h-4 w-4 text-indigo-400" />
          Environment Variable Bindings
        </h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono">
            <span className="text-slate-200">GEMINI_API_KEY</span>
            <Badge variant="success">Injected / Secrets Panel</Badge>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono">
            <span className="text-slate-200">APP_URL</span>
            <Badge variant="info">Runtime Cloud URL</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
};
