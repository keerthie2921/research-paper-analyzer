import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Sparkles,
  ArrowRight,
  Star,
  Search,
  CheckCircle2,
  BookOpen,
  MessageSquare,
  Award,
  Filter
} from 'lucide-react';
import { ResearchPaper } from '../../../../types/paper';

interface RecentPapersWidgetProps {
  papers: ResearchPaper[];
  onPaperSelect: (paper: ResearchPaper) => void;
  onNavigate: (path: string) => void;
  onToggleFavorite?: (paperId: string) => void;
}

export const RecentPapersWidget: React.FC<RecentPapersWidgetProps> = ({
  papers,
  onPaperSelect,
  onNavigate,
  onToggleFavorite,
}) => {
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.authors.some((a) => a.toLowerCase().includes(searchTerm.toLowerCase())) ||
      paper.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));

    if (filterType === 'ALL') return matchesSearch;
    if (filterType === 'IEEE') return matchesSearch && (paper.fileType === 'IEEE' || paper.title.toLowerCase().includes('ieee'));
    if (filterType === 'PDF') return matchesSearch && paper.fileType === 'PDF';
    if (filterType === 'DOCX') return matchesSearch && paper.fileType === 'DOCX';
    return matchesSearch;
  });

  return (
    <div className="w-full rounded-[24px] bg-white border border-[#FFD8C2] p-6 sm:p-8 shadow-[0_8px_30px_rgba(242,140,130,0.06)] font-sans">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-[12px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <h3 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C]">
              Recent Research Corpus ({papers.length})
            </h3>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Access, search, and manage your uploaded research papers and AI synthesis.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search paper title, author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#F28C82]"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-1 bg-[#FFF9F5] p-1 rounded-[14px] border border-[#FFD8C2]">
            {['ALL', 'PDF', 'IEEE', 'DOCX'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-2.5 py-1 rounded-[10px] text-xs font-semibold transition-all ${
                  filterType === type
                    ? 'bg-[#F28C82] text-white shadow-sm'
                    : 'text-gray-500 hover:text-[#2C2C2C]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Papers List */}
      <div className="space-y-3">
        {filteredPapers.length === 0 ? (
          <div className="text-center py-10 bg-[#FFF9F5] rounded-[20px] border border-dashed border-[#FFD8C2]">
            <BookOpen className="w-10 h-10 text-[#F28C82] mx-auto mb-2 opacity-60" />
            <p className="text-sm font-bold text-[#2C2C2C]">No matching research papers found</p>
            <p className="text-xs text-gray-500 mt-1">Try adjusting your search term or format filter.</p>
          </div>
        ) : (
          filteredPapers.map((paper) => (
            <motion.div
              key={paper.id}
              whileHover={{ scale: 1.005 }}
              className="p-4 sm:p-5 rounded-[20px] bg-[#FFF9F5] hover:bg-[#FFF3EC] border border-[#FFD8C2] transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              {/* Left Column: Title, Authors, Badges */}
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#F28C82] text-white">
                    {paper.fileType}
                  </span>
                  {paper.fileType === 'IEEE' && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFF3EC] text-[#2C2C2C] border border-[#FFD8C2] flex items-center gap-1">
                      <Award className="w-3 h-3 text-[#F28C82]" />
                      IEEE Verified
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {paper.status}
                  </span>
                  <span className="text-xs font-bold text-[#F28C82]">
                    Novelty: {paper.noveltyScore}/100
                  </span>
                </div>

                <h4
                  onClick={() => {
                    onPaperSelect(paper);
                    onNavigate('/insights');
                  }}
                  className="text-base font-bold font-['Poppins'] text-[#2C2C2C] hover:text-[#F28C82] cursor-pointer truncate leading-snug"
                >
                  {paper.title}
                </h4>

                <p className="text-xs text-gray-500 truncate">
                  <span className="font-medium text-[#3F3F46]">{paper.authors.join(', ')}</span>
                  <span className="mx-1.5">•</span>
                  <span>{paper.venue} ({paper.year})</span>
                </p>
              </div>

              {/* Right Column: Actions */}
              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                {onToggleFavorite && (
                  <button
                    onClick={() => onToggleFavorite(paper.id)}
                    className={`p-2 rounded-[12px] border transition-all ${
                      paper.isFavorite
                        ? 'bg-amber-50 border-amber-300 text-amber-500'
                        : 'bg-white border-gray-200 text-gray-400 hover:text-amber-500'
                    }`}
                    title="Bookmark Paper"
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                )}

                <button
                  onClick={() => {
                    onPaperSelect(paper);
                    onNavigate('/ask-ai');
                  }}
                  className="px-3 py-2 rounded-[12px] bg-white hover:bg-[#FFE8DB] border border-[#FFD8C2] text-xs font-semibold text-[#2C2C2C] transition-all flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#F28C82]" />
                  Ask AI
                </button>

                <button
                  onClick={() => {
                    onPaperSelect(paper);
                    onNavigate('/insights');
                  }}
                  className="px-3.5 py-2 rounded-[12px] bg-[#F28C82] hover:bg-[#E07A70] text-white text-xs font-bold font-['Poppins'] transition-all flex items-center gap-1 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Synthesis
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
