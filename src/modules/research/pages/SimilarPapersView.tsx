/**
 * @file src/modules/research/pages/SimilarPapersView.tsx
 * @description Student-friendly Similar Papers View in Peach & Cream theme
 */

import React from 'react';
import { ResearchPaper } from '../../../types/paper';

interface SimilarPapersViewProps {
  paper: ResearchPaper | null;
  allPapers: ResearchPaper[];
  onSelectPaper: (p: ResearchPaper) => void;
  onNavigate: (path: string) => void;
}

export const SimilarPapersView: React.FC<SimilarPapersViewProps> = ({
  paper,
  onNavigate,
}) => {
  if (!paper) {
    return (
      <div className="p-12 text-center space-y-4 max-w-md mx-auto rounded-[18px] bg-[#FFFFFF] border border-[#FFD8C2]">
        <div className="text-4xl">📚</div>
        <h2 className="text-[18px] font-bold text-[#2C2C2C]">No Paper Selected</h2>
        <p className="text-[15px] text-[#3F3F46]">Select a paper to explore similar articles.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-[30px] font-bold text-[#2C2C2C] tracking-tight">
          📚 Similar Papers to "{paper.title}"
        </h1>
        <p className="text-[15px] text-[#3F3F46]">
          Discover related articles and studies on similar topics.
        </p>
      </div>

      {/* Main Similar Papers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {paper.similarPapers.map((sim) => (
          <div
            key={sim.id}
            className="p-6 rounded-[18px] bg-[#FFFFFF] border border-[#FFD8C2]/80 space-y-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold px-3 py-1 rounded-full bg-[#FFD8C2] text-[#2C2C2C]">
                {sim.similarityScore}% Match
              </span>
              <span className="text-[13px] text-[#3F3F46]/70">{sim.year}</span>
            </div>

            <div>
              <h3 className="text-[18px] font-bold text-[#2C2C2C] mb-1">{sim.title}</h3>
              <p className="text-[15px] text-[#3F3F46]/80">Authors: {sim.authors.join(', ')}</p>
            </div>

            <div className="p-3.5 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2]/60 text-[14px] text-[#3F3F46] space-y-1">
              <div className="font-semibold text-[#2C2C2C]">
                Key Difference:
              </div>
              <p>{sim.keyDifference}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
