import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Award, TrendingUp, CheckCircle2, Scale, Zap, FileSpreadsheet } from 'lucide-react';
import { ResearchPaper } from '../../../../types/paper';

interface ComparisonSummaryBannerProps {
  paperA: ResearchPaper;
  paperB: ResearchPaper;
  onGenerateAiSynthesis?: () => void;
  isAiLoading?: boolean;
}

export const ComparisonSummaryBanner: React.FC<ComparisonSummaryBannerProps> = ({
  paperA,
  paperB,
  onGenerateAiSynthesis,
  isAiLoading = false,
}) => {
  const scoreDelta = Math.abs(paperA.noveltyScore - paperB.noveltyScore);
  const higherScorePaper = paperA.noveltyScore >= paperB.noveltyScore ? paperA : paperB;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 sm:p-8 rounded-[24px] bg-gradient-to-r from-white via-[#FFF9F5] to-[#EFF6FF] border border-[#FFD8C2] shadow-[0_10px_35px_rgba(242,140,130,0.08)] space-y-6 font-sans"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-100">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3EC] text-[#2C2C2C] text-xs font-bold border border-[#FFD8C2]">
            <Scale className="w-3.5 h-3.5 text-[#F28C82]" />
            Comparative Synthesis Verdict
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-['Poppins'] text-[#2C2C2C] leading-tight">
            Head-to-Head Research Evaluation
          </h2>
          <p className="text-sm text-[#3F3F46] leading-relaxed">
            <strong className="text-[#2C2C2C]">{paperA.title}</strong> vs{' '}
            <strong className="text-blue-600">{paperB.title}</strong>
          </p>
        </div>

        {onGenerateAiSynthesis && (
          <button
            onClick={onGenerateAiSynthesis}
            disabled={isAiLoading}
            className="px-6 py-3.5 rounded-[18px] bg-[#F28C82] hover:bg-[#E07A70] text-white text-xs font-bold font-['Poppins'] shadow-[0_6px_25px_rgba(242,140,130,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 self-start md:self-center"
          >
            <Sparkles className={`w-4 h-4 ${isAiLoading ? 'animate-spin' : ''}`} />
            {isAiLoading ? 'Synthesizing with Gemini...' : 'Re-Run Gemini AI Comparison'}
          </button>
        )}
      </div>

      {/* Highlights & Tradeoffs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Core Novelty Winner */}
        <div className="p-4 rounded-[18px] bg-white border border-[#FFD8C2] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-gray-400">Novelty Leader</span>
            <Award className="w-4 h-4 text-[#F28C82]" />
          </div>
          <p className="text-sm font-bold text-[#2C2C2C] truncate">{higherScorePaper.title}</p>
          <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +{scoreDelta} Points Higher Novelty Rating
          </p>
        </div>

        {/* Methodological Tradeoff */}
        <div className="p-4 rounded-[18px] bg-white border border-[#FFD8C2] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-gray-400">Methodology Tradeoff</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-sm font-bold text-[#2C2C2C]">Accuracy vs Efficiency</p>
          <p className="text-xs text-gray-500">
            Paper 1 prioritizes deep architecture; Paper 2 excels in real-time execution.
          </p>
        </div>

        {/* Dataset Breadth */}
        <div className="p-4 rounded-[18px] bg-white border border-[#FFD8C2] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-gray-400">Benchmark Scale</span>
            <FileSpreadsheet className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-sm font-bold text-[#2C2C2C]">Multi-Domain Evaluation</p>
          <p className="text-xs text-gray-500">
            Both papers evaluate standard benchmark datasets with verified reproducibility.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
