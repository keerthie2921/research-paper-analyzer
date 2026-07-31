import React from 'react';
import { motion } from 'motion/react';
import { Star, Sparkles, ArrowRight, BookOpen, MessageSquare, Award } from 'lucide-react';
import { ResearchPaper } from '../../../../types/paper';

interface FavoritesWidgetProps {
  papers: ResearchPaper[];
  onPaperSelect: (paper: ResearchPaper) => void;
  onNavigate: (path: string) => void;
  onToggleFavorite?: (paperId: string) => void;
}

export const FavoritesWidget: React.FC<FavoritesWidgetProps> = ({
  papers,
  onPaperSelect,
  onNavigate,
  onToggleFavorite,
}) => {
  const favoritePapers = papers.filter((p) => p.isFavorite);

  return (
    <div className="w-full rounded-[24px] bg-white border border-[#FFD8C2] p-6 sm:p-8 shadow-[0_8px_30px_rgba(242,140,130,0.06)] font-sans">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[12px] bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-200">
            <Star className="w-4 h-4 fill-current" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C]">
              Bookmarked Favorites ({favoritePapers.length})
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Quick access to your prioritized research articles and key citations.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('/favorites')}
          className="text-xs font-bold text-[#F28C82] hover:underline flex items-center gap-1"
        >
          View All Favorites
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {favoritePapers.length === 0 ? (
        <div className="text-center py-10 bg-[#FFF9F5] rounded-[20px] border border-dashed border-[#FFD8C2] p-6">
          <Star className="w-10 h-10 text-amber-300 mx-auto mb-2 opacity-80" />
          <p className="text-sm font-bold text-[#2C2C2C]">No bookmarked papers yet</p>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            Click the star icon on any research paper card to add it to your favorites for instant access.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {favoritePapers.map((paper) => (
            <motion.div
              key={paper.id}
              whileHover={{ y: -2 }}
              className="p-5 rounded-[20px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#F28C82] text-white">
                      {paper.fileType}
                    </span>
                    {paper.fileType === 'IEEE' && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFF3EC] text-[#2C2C2C] border border-[#FFD8C2]">
                        IEEE
                      </span>
                    )}
                  </div>
                  {onToggleFavorite && (
                    <button
                      onClick={() => onToggleFavorite(paper.id)}
                      className="text-amber-500 hover:text-gray-300"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  )}
                </div>

                <h4
                  onClick={() => {
                    onPaperSelect(paper);
                    onNavigate('/insights');
                  }}
                  className="text-sm font-bold font-['Poppins'] text-[#2C2C2C] hover:text-[#F28C82] cursor-pointer line-clamp-2 leading-snug"
                >
                  {paper.title}
                </h4>
                <p className="text-xs text-gray-500 truncate">{paper.authors.join(', ')}</p>
              </div>

              <div className="pt-2 border-t border-[#FFD8C2]/60 flex items-center justify-between text-xs">
                <span className="font-bold text-[#F28C82]">Score: {paper.noveltyScore}/100</span>
                <button
                  onClick={() => {
                    onPaperSelect(paper);
                    onNavigate('/insights');
                  }}
                  className="px-3 py-1.5 rounded-[10px] bg-[#F28C82] text-white font-semibold flex items-center gap-1 hover:bg-[#E07A70]"
                >
                  <Sparkles className="w-3 h-3" />
                  Review
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
