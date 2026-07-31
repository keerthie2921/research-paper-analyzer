/**
 * @file src/modules/research/pages/SettingsView.tsx
 * @description Student-friendly Settings view with Deployment & CI/CD Configuration Inspector
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Globe,
  Server,
  Database,
  Key,
  GitBranch,
  Copy,
  Terminal,
  ShieldCheck,
  Cpu
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [citationStyle, setCitationStyle] = useState('apa');
  const [summaryFormat, setSummaryFormat] = useState('bullet');
  const [saved, setSaved] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const vercelJsonCode = `{
  "version": 2,
  "builds": [{ "src": "package.json", "use": "@vercel/static-build" }],
  "routes": [
    { "src": "/api/v1/(.*)", "dest": "https://researchpilot-backend.onrender.com/api/v1/$1" },
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}`;

  const renderYamlCode = `services:
  - type: web
    name: researchpilot-backend
    env: python
    buildCommand: "pip install -r backend/requirements.txt"
    startCommand: "cd backend && uvicorn app.main:app --host 0.0.0.0 --port $PORT"
    envVars:
      - key: MONGODB_URL
        sync: false
      - key: GEMINI_API_KEY
        sync: false`;

  const githubWorkflowCode = `name: ResearchPilot CI/CD Pipeline
on:
  push:
    branches: [ main ]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci && npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-args: '--prod'`;

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans pb-12">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C2C2C] tracking-tight font-['Poppins']">
          Settings & Production Deployment
        </h1>
        <p className="text-sm text-[#3F3F46]">
          Customize AI preferences, view production environment variables, and inspect Vercel / Render / MongoDB CI/CD deployment code.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-[18px] bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-sm font-semibold flex items-center gap-2">
          <Check className="h-5 w-5 text-emerald-600" />
          <span>Preferences saved successfully!</span>
        </div>
      )}

      {/* Preferences Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Preferred Citation Style */}
        <div className="p-6 rounded-[22px] bg-[#FFFFFF] border border-[#FFD8C2] space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-[#2C2C2C] font-['Poppins']">
            Preferred Citation Style
          </h2>
          <p className="text-xs text-[#3F3F46]">
            Select your default citation style for paper downloads and copy actions.
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { id: 'apa', label: 'APA Style' },
              { id: 'mla', label: 'MLA Style' },
              { id: 'ieee', label: 'IEEE Style' },
              { id: 'bibtex', label: 'BibTeX' },
            ].map((style) => (
              <button
                key={style.id}
                onClick={() => setCitationStyle(style.id)}
                className={`p-3 rounded-[14px] text-xs font-bold border transition-all cursor-pointer ${
                  citationStyle === style.id
                    ? 'bg-[#F28C82] text-white border-[#F28C82] shadow-sm'
                    : 'bg-[#FFF9F5] border-[#FFD8C2] text-[#3F3F46] hover:bg-[#FFE8DB]'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
        </div>

        {/* AI Summary Format */}
        <div className="p-6 rounded-[22px] bg-[#FFFFFF] border border-[#FFD8C2] space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-[#2C2C2C] font-['Poppins']">
            AI Summary Format
          </h2>
          <p className="text-xs text-[#3F3F46]">
            Choose how you like paper insights formatted when processing uploaded PDFs.
          </p>

          <div className="grid grid-cols-1 gap-2.5">
            <button
              onClick={() => setSummaryFormat('bullet')}
              className={`p-3.5 rounded-[14px] text-left border transition-all cursor-pointer ${
                summaryFormat === 'bullet'
                  ? 'bg-[#F28C82] text-white border-[#F28C82]'
                  : 'bg-[#FFF9F5] border-[#FFD8C2] text-[#3F3F46]'
              }`}
            >
              <div className="text-xs font-bold mb-0.5">Bullet Point Breakdown</div>
              <p className={`text-[11px] ${summaryFormat === 'bullet' ? 'text-white/90' : 'text-[#3F3F46]/80'}`}>
                Easy-to-read bullet points highlighting key findings and takeaways.
              </p>
            </button>

            <button
              onClick={() => setSummaryFormat('paragraph')}
              className={`p-3.5 rounded-[14px] text-left border transition-all cursor-pointer ${
                summaryFormat === 'paragraph'
                  ? 'bg-[#F28C82] text-white border-[#F28C82]'
                  : 'bg-[#FFF9F5] border-[#FFD8C2] text-[#3F3F46]'
              }`}
            >
              <div className="text-xs font-bold mb-0.5">Paragraph Synthesis Narrative</div>
              <p className={`text-[11px] ${summaryFormat === 'paragraph' ? 'text-white/90' : 'text-[#3F3F46]/80'}`}>
                A short, clear narrative overview summarizing the study context.
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* PRODUCTION DEPLOYMENT & CI/CD DASHBOARD */}
      <div className="p-6 sm:p-8 rounded-[24px] bg-white border border-[#FFD8C2] shadow-[0_8px_30px_rgba(242,140,130,0.06)] space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#F28C82]" />
            <h2 className="text-lg font-bold font-['Poppins'] text-[#2C2C2C]">
              Cloud Deployment Architecture & CI/CD Stack
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Production Ready
          </span>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Vercel */}
          <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
            <div className="flex items-center justify-between">
              <Globe className="w-4 h-4 text-[#F28C82]" />
              <span className="text-[10px] font-bold uppercase text-gray-400">Frontend</span>
            </div>
            <h3 className="text-sm font-bold text-[#2C2C2C]">Vercel Edge SPA</h3>
            <p className="text-xs text-gray-500">
              Serves React Vite SPA assets across global CDN with instant route rewrites.
            </p>
          </div>

          {/* Render */}
          <div className="p-4 rounded-[18px] bg-[#EFF6FF] border border-blue-200 space-y-2">
            <div className="flex items-center justify-between">
              <Server className="w-4 h-4 text-blue-600" />
              <span className="text-[10px] font-bold uppercase text-gray-400">Backend</span>
            </div>
            <h3 className="text-sm font-bold text-[#2C2C2C]">Render FastAPI</h3>
            <p className="text-xs text-gray-500">
              Python 3.10 Uvicorn ASGI server with automatic zero-downtime container builds.
            </p>
          </div>

          {/* MongoDB Atlas */}
          <div className="p-4 rounded-[18px] bg-emerald-50 border border-emerald-200 space-y-2">
            <div className="flex items-center justify-between">
              <Database className="w-4 h-4 text-emerald-600" />
              <span className="text-[10px] font-bold uppercase text-gray-400">Database</span>
            </div>
            <h3 className="text-sm font-bold text-[#2C2C2C]">MongoDB Atlas</h3>
            <p className="text-xs text-gray-500">
              Fully managed cloud NoSQL cluster storing papers, vectors, and chat history.
            </p>
          </div>

          {/* GitHub Actions */}
          <div className="p-4 rounded-[18px] bg-purple-50 border border-purple-200 space-y-2">
            <div className="flex items-center justify-between">
              <GitBranch className="w-4 h-4 text-purple-600" />
              <span className="text-[10px] font-bold uppercase text-gray-400">CI/CD</span>
            </div>
            <h3 className="text-sm font-bold text-[#2C2C2C]">GitHub Actions</h3>
            <p className="text-xs text-gray-500">
              Automated lint, build, test, and production deployment pipeline on push to `main`.
            </p>
          </div>
        </div>

        {/* Configuration Inspectors */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Generated Deployment Specs
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* vercel.json */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2C2C2C] flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-[#F28C82]" />
                  vercel.json
                </span>
                <button
                  onClick={() => handleCopy(vercelJsonCode, 'vercel')}
                  className="text-[11px] text-[#F28C82] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  {copiedKey === 'vercel' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="p-3 rounded-[14px] bg-[#FFF9F5] text-[11px] text-[#3F3F46] font-mono border border-[#FFD8C2] overflow-x-auto h-32 leading-tight">
                {vercelJsonCode}
              </pre>
            </div>

            {/* render.yaml */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2C2C2C] flex items-center gap-1">
                  <Server className="w-3.5 h-3.5 text-blue-600" />
                  render.yaml
                </span>
                <button
                  onClick={() => handleCopy(renderYamlCode, 'render')}
                  className="text-[11px] text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  {copiedKey === 'render' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="p-3 rounded-[14px] bg-[#EFF6FF] text-[11px] text-[#3F3F46] font-mono border border-blue-200 overflow-x-auto h-32 leading-tight">
                {renderYamlCode}
              </pre>
            </div>

            {/* deploy.yml */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2C2C2C] flex items-center gap-1">
                  <GitBranch className="w-3.5 h-3.5 text-purple-600" />
                  .github/workflows/deploy.yml
                </span>
                <button
                  onClick={() => handleCopy(githubWorkflowCode, 'github')}
                  className="text-[11px] text-purple-600 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  {copiedKey === 'github' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="p-3 rounded-[14px] bg-purple-50 text-[11px] text-[#3F3F46] font-mono border border-purple-200 overflow-x-auto h-32 leading-tight">
                {githubWorkflowCode}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-start">
        <button
          onClick={handleSave}
          className="px-6 py-3.5 rounded-[18px] bg-[#F28C82] hover:bg-[#e07a70] text-white text-xs font-bold font-['Poppins'] shadow-md transition-all cursor-pointer"
        >
          Save All Preferences
        </button>
      </div>
    </div>
  );
};
