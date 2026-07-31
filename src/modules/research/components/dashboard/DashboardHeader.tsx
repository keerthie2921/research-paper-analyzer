import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Upload, Search, BarChart2, Clock, Star, Layers, FileText } from 'lucide-react';

interface DashboardHeaderProps {
  onNavigate: (path: string) => void;
  onUploadClick: () => void;
  activeTab: 'overview' | 'analytics' | 'recent' | 'favorites' | 'history';
  onTabChange: (tab: 'overview' | 'analytics' | 'recent' | 'favorites' | 'history') => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onNavigate,
  onUploadClick,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="space-y-6 font-sans">
      {/* Top Welcome Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[24px] bg-gradient-to-r from-white via-[#FFF9F5] to-[#FFF3EC] border border-[#FFD8C2] p-6 sm:p-8 shadow-[0_10px_35px_rgba(242,140,130,0.08)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3EC] text-[#2C2C2C] text-xs font-bold border border-[#FFD8C2]">
            <Sparkles className="w-3.5 h-3.5 text-[#F28C82]" />
            Academic Research Intelligence Platform
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-['Poppins'] text-[#2C2C2C] tracking-tight leading-tight">
            ResearchPilot AI Dashboard
          </h1>
          <p className="text-sm text-[#3F3F46] leading-relaxed">
            Upload IEEE PDFs, DOCX, or research papers for instant 12-dimension synthesis, methodology breakdowns, viva questions, and interactive AI Q&A.
          </p>
        </div>

        {/* Quick Upload CTA */}
        <div className="flex items-center gap-3 shrink-0 self-stretch md:self-auto">
          <button
            onClick={onUploadClick}
            className="w-full md:w-auto px-6 py-3.5 rounded-[18px] bg-[#F28C82] hover:bg-[#E07A70] text-white font-bold text-sm font-['Poppins'] shadow-[0_6px_25px_rgba(242,140,130,0.35)] transition-all flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Upload Research Paper
          </button>
        </div>
      </motion.div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 border-b border-gray-100 scrollbar-none">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onTabChange('overview')}
            className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-[#F28C82] text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-[#FFF9F5] border border-gray-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Overview & Stats
          </button>

          <button
            onClick={() => onTabChange('analytics')}
            className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-[#F28C82] text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-[#FFF9F5] border border-gray-200'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            Upload Analytics
          </button>

          <button
            onClick={() => onTabChange('recent')}
            className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'recent'
                ? 'bg-[#F28C82] text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-[#FFF9F5] border border-gray-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Recent Papers
          </button>

          <button
            onClick={() => onTabChange('favorites')}
            className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'favorites'
                ? 'bg-[#F28C82] text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-[#FFF9F5] border border-gray-200'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            Bookmarked
          </button>

          <button
            onClick={() => onTabChange('history')}
            className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'history'
                ? 'bg-[#F28C82] text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-[#FFF9F5] border border-gray-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Audit History
          </button>
        </div>
      </div>
    </div>
  );
};
