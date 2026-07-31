/**
 * @file src/modules/research/pages/FavoritesView.tsx
 * @description Student-friendly Favorites View with Apple/Notion card styling & EmptyStateCard
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, ArrowRight, Calendar, BookOpen, Sparkles, FileText } from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';
import { EmptyStateCard } from '../../../components/common/EmptyStateCard';

interface FavoritesViewProps {
  papers: ResearchPaper[];
  onSelectPaper: (paper: ResearchPaper) => void;
  onNavigate: (path: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  papers,
  onSelectPaper,
  onNavigate,
}) => {
  // Filter starred or favorite papers
  const favoritePapers = papers.filter((p) => p.isFavorite || p.noveltyScore >= 90);

  return (
    <div className="space-y-8 max-w-6xl mx-auto font-['Poppins'] text-[#2C2C2C] pb-12">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3EC] border border-[#FFD8C2] text-xs font-bold text-[#F28C82]">
          <Star className="w-3.5 h-3.5 fill-[#F28C82]" />
          <span>Curated Starred Collection</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#2C2C2C] tracking-tight">
          Saved & Favorite Papers
        </h1>
        <p className="text-xs sm:text-sm text-[#3F3F46]">
          Quick access to your starred articles, high-novelty studies, and core research references.
        </p>
      </div>

      {/* Papers Grid or Empty State */}
      {favoritePapers.length === 0 ? (
        <EmptyStateCard
          title="No Favorite Papers Saved"
          description="Click the star icon on any research paper card in your library or dashboard to add it to your quick-access favorites list."
          icon={Star}
          actionText="Browse My Papers"
          onAction={() => onNavigate('/my-papers')}
          secondaryActionText="Upload New Paper"
          onSecondaryAction={() => onNavigate('/upload')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {favoritePapers.map((paper) => (
            <motion.div
              key={paper.id}
              whileHover={{ y: -3 }}
              onClick={() => {
                onSelectPaper(paper);
                onNavigate('/analysis');
              }}
              className="rounded-[28px] bg-white border border-[#FFD8C2] p-6 shadow-xs hover:border-[#F28C82] hover:shadow-md transition-all cursor-pointer space-y-4 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-[#FFF3EC] border border-[#FFD8C2] text-[#F28C82] flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-[#F28C82] text-[#F28C82]" />
                    <span>Starred Paper</span>
                  </span>
                  <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#F28C82]" />
                    <span>{paper.year}</span>
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-[#2C2C2C] group-hover:text-[#F28C82] transition-colors line-clamp-2 leading-snug">
                  {paper.title}
                </h3>

                <p className="text-xs text-[#3F3F46] font-medium line-clamp-1">
                  Authors: <strong className="text-[#2C2C2C]">{paper.authors.join(', ')}</strong>
                </p>

                <p className="text-xs text-[#3F3F46] line-clamp-2 bg-[#FFF9F5] p-3.5 rounded-[18px] border border-[#FFD8C2]/60 font-medium">
                  {paper.executiveSummary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#FFD8C2]/60 flex items-center justify-between gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPaper(paper);
                    onNavigate('/chat');
                  }}
                  className="px-3.5 py-2 rounded-[14px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#F28C82]" />
                  <span>Ask AI</span>
                </button>

                <div className="flex items-center text-[#F28C82] text-xs font-extrabold gap-1 group-hover:translate-x-1 transition-transform">
                  <span>View Analysis</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
