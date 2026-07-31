/**
 * @file src/modules/research/pages/CompareView.tsx
 * @description Advanced Paper Comparison Module comparing Methodology, Datasets, Algorithms, Accuracy, Advantages, Limitations, & Research Gaps
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Scale, Download, Sparkles, PlusCircle } from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';
import { ComparisonSelector } from '../components/compare/ComparisonSelector';
import { ComparisonSummaryBanner } from '../components/compare/ComparisonSummaryBanner';
import { ComparisonDimensionMatrix } from '../components/compare/ComparisonDimensionMatrix';
import { ComparisonChartWidget } from '../components/compare/ComparisonChartWidget';
import { ComparisonExportModal } from '../components/compare/ComparisonExportModal';

interface CompareViewProps {
  papers: ResearchPaper[];
  onNavigate: (path: string) => void;
  onPaperUpload?: (paper: ResearchPaper) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  papers,
  onNavigate,
  onPaperUpload = () => {},
}) => {
  const [paperAId, setPaperAId] = useState<string>(papers[0]?.id || '');
  const [paperBId, setPaperBId] = useState<string>(papers[1]?.id || papers[0]?.id || '');
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);

  if (papers.length < 2) {
    return (
      <div className="p-12 text-center space-y-5 max-w-lg mx-auto rounded-[32px] bg-white border border-[#FFD8C2] shadow-sm my-12 font-['Poppins']">
        <div className="w-16 h-16 rounded-full bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center mx-auto border border-[#FFD8C2]">
          <Scale className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-black text-[#2C2C2C]">At Least 2 Papers Required</h2>
          <p className="text-xs text-[#3F3F46]">
            Upload at least two research papers to perform side-by-side methodology, dataset, and algorithm comparison.
          </p>
        </div>
        <div className="pt-2">
          <button
            onClick={() => onNavigate('/upload')}
            className="px-5 py-2.5 rounded-[16px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white text-xs font-bold shadow-sm transition-all hover:opacity-95 cursor-pointer"
          >
            Upload Second Paper
          </button>
        </div>
      </div>
    );
  }

  const paperA = papers.find((p) => p.id === paperAId) || papers[0];
  const paperB = papers.find((p) => p.id === paperBId) || papers[1] || papers[0];

  const handleSwap = () => {
    const temp = paperAId;
    setPaperAId(paperBId);
    setPaperBId(temp);
  };

  const handleAiSynthesis = () => {
    setIsAiLoading(true);
    setTimeout(() => {
      setIsAiLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-8 w-full font-sans pb-12">
      {/* Top Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE8DB] text-[#2C2C2C] text-xs font-bold mb-2 border border-[#FFD8C2]">
            <Scale className="h-3.5 w-3.5 text-[#F28C82]" />
            <span>Dual Paper Comparison Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-['Poppins'] text-[#2C2C2C] tracking-tight">
            Research Paper Comparison
          </h1>
          <p className="text-sm text-[#3F3F46] mt-1">
            Analyze differences across Methodology, Datasets, Algorithms, Accuracy, Advantages, Limitations, and Research Gaps.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {paperA && paperB && (
            <button
              onClick={() => setIsExportOpen(true)}
              className="px-4 py-3 rounded-[16px] bg-white hover:bg-[#FFF3EC] border border-[#FFD8C2] text-xs font-bold text-[#2C2C2C] transition-all flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Download className="w-4 h-4 text-[#F28C82]" />
              Export Report
            </button>
          )}

          <button
            onClick={() => onNavigate('/upload')}
            className="px-5 py-3 rounded-[16px] bg-[#F28C82] hover:bg-[#E07A70] text-white text-xs font-bold font-['Poppins'] shadow-[0_6px_25px_rgba(242,140,130,0.3)] transition-all flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Upload New Paper
          </button>
        </div>
      </div>

      {/* Dual Selector Component */}
      <ComparisonSelector
        papers={papers}
        paperA={paperA || null}
        paperB={paperB || null}
        onSelectPaperA={(p) => setPaperAId(p.id)}
        onSelectPaperB={(p) => setPaperBId(p.id)}
        onSwapPapers={handleSwap}
        onPaperUpload={onPaperUpload}
      />

      {/* Synthesis Verdict Banner */}
      {paperA && paperB && (
        <ComparisonSummaryBanner
          paperA={paperA}
          paperB={paperB}
          onGenerateAiSynthesis={handleAiSynthesis}
          isAiLoading={isAiLoading}
        />
      )}

      {/* 7-Dimension Comparative Matrix */}
      {paperA && paperB && (
        <ComparisonDimensionMatrix
          paperA={paperA}
          paperB={paperB}
        />
      )}

      {/* Recharts Quantitative Visualizer */}
      {paperA && paperB && (
        <ComparisonChartWidget
          paperA={paperA}
          paperB={paperB}
        />
      )}

      {/* Export Modal */}
      {paperA && paperB && (
        <ComparisonExportModal
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          paperA={paperA}
          paperB={paperB}
        />
      )}
    </div>
  );
};
