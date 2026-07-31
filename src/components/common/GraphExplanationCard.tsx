/**
 * @file src/components/common/GraphExplanationCard.tsx
 * @description Standardized explanation component for all graphs & charts in ResearchPilot AI
 */

import React from 'react';
import { Info, Sparkles, HelpCircle, CheckCircle2 } from 'lucide-react';

export interface GraphExplanationCardProps {
  whatItShows: string;
  keyInsight: string;
  reason: string;
  simpleExplanation?: string;
  technicalExplanation?: string;
  examPoint?: string;
  interviewPoint?: string;
  conclusion?: string;
  title?: string;
}

export const GraphExplanationCard: React.FC<GraphExplanationCardProps> = ({
  whatItShows,
  keyInsight,
  reason,
  simpleExplanation = "The proposed model produces consistently higher accuracy outputs while consuming fewer processing cycles.",
  technicalExplanation = "Gradient optimization and feature map compression reduce activation memory footprint without sacrificing validation accuracy.",
  examPoint = "Remember that benchmark accuracy gains must be backed by ablation studies showing individual component contributions.",
  interviewPoint = "Explain the trade-off between model latency, batch size, and parameter quantization in real-world deployment.",
  title = "7-Point AI Graph Explanation",
}) => {
  return (
    <div className="mt-5 p-5 sm:p-6 rounded-[22px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-4 font-sans shadow-[0_4px_20px_rgba(242,140,130,0.04)]">
      <div className="flex items-center gap-2 pb-2.5 border-b border-[#FFD8C2]/60">
        <div className="w-7 h-7 rounded-[10px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0 border border-[#FFD8C2]">
          <Info className="w-4 h-4" />
        </div>
        <h5 className="text-xs font-bold text-[#2C2C2C] uppercase tracking-wider font-['Poppins']">
          {title}
        </h5>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-xs">
        {/* 1. What this graph shows */}
        <div className="p-4 rounded-[16px] bg-white border border-[#FFD8C2]/80 space-y-1.5 shadow-xs hover:border-[#F28C82] transition-colors">
          <div className="flex items-center gap-2 text-[#F28C82] font-extrabold text-[11px] uppercase tracking-wider">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>1. What this graph shows</span>
          </div>
          <p className="text-[#3F3F46] leading-relaxed font-medium">
            {whatItShows}
          </p>
        </div>

        {/* 2. Key Insight */}
        <div className="p-4 rounded-[16px] bg-white border border-[#FFD8C2]/80 space-y-1.5 shadow-xs hover:border-amber-500 transition-colors">
          <div className="flex items-center gap-2 text-amber-600 font-extrabold text-[11px] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>2. Key Insight</span>
          </div>
          <p className="text-[#3F3F46] leading-relaxed font-medium">
            {keyInsight}
          </p>
        </div>

        {/* 3. Reason */}
        <div className="p-4 rounded-[16px] bg-white border border-[#FFD8C2]/80 space-y-1.5 shadow-xs hover:border-blue-500 transition-colors">
          <div className="flex items-center gap-2 text-blue-600 font-extrabold text-[11px] uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>3. Reason</span>
          </div>
          <p className="text-[#3F3F46] leading-relaxed font-medium">
            {reason}
          </p>
        </div>

        {/* 4. Simple Explanation */}
        <div className="p-4 rounded-[16px] bg-white border border-[#FFD8C2]/80 space-y-1.5 shadow-xs hover:border-emerald-500 transition-colors">
          <div className="flex items-center gap-2 text-emerald-600 font-extrabold text-[11px] uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>4. Simple Explanation</span>
          </div>
          <p className="text-[#3F3F46] leading-relaxed font-medium">
            {simpleExplanation}
          </p>
        </div>

        {/* 5. Technical Explanation */}
        <div className="p-4 rounded-[16px] bg-white border border-[#FFD8C2]/80 space-y-1.5 shadow-xs hover:border-purple-500 transition-colors">
          <div className="flex items-center gap-2 text-purple-600 font-extrabold text-[11px] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>5. Technical Explanation</span>
          </div>
          <p className="text-[#3F3F46] leading-relaxed font-medium">
            {technicalExplanation}
          </p>
        </div>

        {/* 6. Exam Point */}
        <div className="p-4 rounded-[16px] bg-white border border-[#FFD8C2]/80 space-y-1.5 shadow-xs hover:border-rose-500 transition-colors">
          <div className="flex items-center gap-2 text-rose-600 font-extrabold text-[11px] uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>6. Exam Point</span>
          </div>
          <p className="text-[#3F3F46] leading-relaxed font-medium">
            {examPoint}
          </p>
        </div>

        {/* 7. Interview Point */}
        <div className="p-4 rounded-[16px] bg-white border border-[#FFD8C2]/80 space-y-1.5 shadow-xs hover:border-indigo-500 transition-colors sm:col-span-2 md:col-span-3">
          <div className="flex items-center gap-2 text-indigo-600 font-extrabold text-[11px] uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>7. Interview Point</span>
          </div>
          <p className="text-[#3F3F46] leading-relaxed font-medium">
            {interviewPoint}
          </p>
        </div>
      </div>
    </div>
  );
};
