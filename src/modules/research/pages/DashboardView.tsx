/**
 * @file src/modules/research/pages/DashboardView.tsx
 * @description Redesigned Student Dashboard for ResearchPilot AI with clean Empty State & Student-Friendly Cards
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ResearchPaper, UserStats } from '../../../types/paper';
import { processUploadedFile } from '../../../utils/paperParser';
import { UploadStatisticsChart } from '../components/dashboard/UploadStatisticsChart';
import {
  Upload,
  BookOpen,
  MessageSquareCode,
  GitCompare,
  FileText,
  Sparkles,
  ArrowRight,
  Clock,
  Download,
  Star,
  FileUp,
  Brain,
  HelpCircle,
  Plus
} from 'lucide-react';

interface DashboardViewProps {
  papers: ResearchPaper[];
  stats: UserStats;
  onPaperSelect: (paper: ResearchPaper) => void;
  onNavigate: (path: string) => void;
  onPaperUpload: (paper: ResearchPaper) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  papers,
  stats,
  onPaperSelect,
  onNavigate,
  onPaperUpload,
}) => {
  const [localPapers, setLocalPapers] = useState<ResearchPaper[]>(papers);
  const [isUploading, setIsUploading] = useState(false);
  const [userName, setUserName] = useState<string>('Sai Sankeerthana');

  // Load user name from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem('rp_user_profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        if (parsed.fullName) {
          setUserName(parsed.fullName);
        }
      } catch (e) {
        console.error('Error parsing user profile:', e);
      }
    }
  }, []);

  // Sync state if parent papers array updates
  useEffect(() => {
    setLocalPapers(papers);
  }, [papers]);

  // Determine greeting based on local time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleToggleFavorite = (paperId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalPapers((prev) =>
      prev.map((p) => (p.id === paperId ? { ...p, isFavorite: !p.isFavorite } : p))
    );
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsUploading(true);
    try {
      const file = e.target.files[0];
      const newPaper = await processUploadedFile(file);
      onPaperUpload(newPaper);
      onPaperSelect(newPaper);
      onNavigate('/analysis');
    } catch (err) {
      console.error('File upload error:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const triggerFileUpload = () => {
    document.getElementById('dashboard-file-upload-input')?.click();
  };

  const hasPapers = localPapers.length > 0;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 font-['Poppins'] pb-12 text-[#2C2C2C]">
      {/* Hidden File Input for immediate paper upload */}
      <input
        type="file"
        id="dashboard-file-upload-input"
        accept=".pdf,.docx,.doc,.tex"
        className="hidden"
        onChange={handleFileInputChange}
      />

      {/* ================= 1. TOP GREETING HEADER ================= */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="p-8 sm:p-10 rounded-[32px] bg-gradient-to-r from-[#FFF3EC] via-[#FFE8DB] to-[#FFD8C2]/40 border border-[#FFD8C2] shadow-[0_10px_35px_rgba(242,140,130,0.08)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden"
      >
        {/* Soft Background Accent Glow */}
        <div className="absolute right-[-5%] top-[-20%] w-80 h-80 rounded-full bg-gradient-to-br from-[#F28C82]/15 to-transparent blur-2xl pointer-events-none" />

        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#FFD8C2] text-xs font-bold text-[#F28C82] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ResearchPilot AI Student Hub</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#2C2C2C]">
            {getGreeting()},{' '}
            <span className="bg-gradient-to-r from-[#F28C82] to-[#E07A70] bg-clip-text text-transparent">
              {userName}
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-[#3F3F46] font-medium">
            Ready to analyze another paper? Upload research papers to generate instant student-friendly summaries, key findings, and AI answers.
          </p>
        </div>

        {/* Primary Action Button */}
        <div className="shrink-0 relative z-10 w-full md:w-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={triggerFileUpload}
            disabled={isUploading}
            className="w-full md:w-auto px-7 py-4 rounded-[20px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] hover:from-[#E07A70] hover:to-[#D1695F] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            {isUploading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Parsing PDF Paper...</span>
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                <span>Upload Paper</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* ================= 2. EMPTY STATE (IF NO PAPERS) ================= */}
      {!hasPapers ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="p-10 sm:p-14 rounded-[32px] bg-white border border-[#FFD8C2] shadow-sm text-center space-y-6 max-w-2xl mx-auto my-8"
        >
          <div className="w-20 h-20 rounded-full bg-[#FFF3EC] text-[#F28C82] border border-[#FFD8C2] flex items-center justify-center mx-auto shadow-inner">
            <FileUp className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-[#2C2C2C]">
              No Research Papers Uploaded Yet
            </h2>
            <p className="text-xs sm:text-sm text-[#3F3F46] max-w-md mx-auto leading-relaxed">
              Upload your first PDF, DOCX or IEEE paper to begin AI-powered paper analysis, literature synthesis, and interactive Q&A.
            </p>
          </div>

          <div className="pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={triggerFileUpload}
              disabled={isUploading}
              className="px-8 py-4 rounded-[20px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] hover:from-[#E07A70] hover:to-[#D1695F] text-white text-xs sm:text-sm font-bold shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Paper</span>
            </motion.button>
          </div>
        </motion.div>
      ) : (
        /* ================= 3. POPULATED DASHBOARD CONTENT ================= */
        <div className="space-y-8">
          
          {/* QUICK ACTIONS GRID */}
          <div className="space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 pl-1">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Upload Paper */}
              <motion.button
                whileHover={{ y: -3 }}
                onClick={triggerFileUpload}
                className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] hover:border-[#F28C82] hover:shadow-[0_8px_25px_rgba(242,140,130,0.12)] transition-all text-left flex flex-col justify-between space-y-4 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-[16px] bg-[#FFF3EC] text-[#F28C82] group-hover:bg-[#F28C82] group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-bold text-[#2C2C2C] group-hover:text-[#F28C82] transition-colors">
                      Upload Paper
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#F28C82] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-[11px] text-[#3F3F46]/80 mt-1">
                    Parse & extract insights from PDF or DOCX
                  </p>
                </div>
              </motion.button>

              {/* My Papers */}
              <motion.button
                whileHover={{ y: -3 }}
                onClick={() => onNavigate('/my-papers')}
                className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] hover:border-[#F28C82] hover:shadow-[0_8px_25px_rgba(242,140,130,0.12)] transition-all text-left flex flex-col justify-between space-y-4 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-[16px] bg-[#EFF6FF] text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-bold text-[#2C2C2C] group-hover:text-blue-600 transition-colors">
                      My Papers
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-[11px] text-[#3F3F46]/80 mt-1">
                    Browse and organize your research library
                  </p>
                </div>
              </motion.button>

              {/* Ask AI */}
              <motion.button
                whileHover={{ y: -3 }}
                onClick={() => onNavigate('/chat')}
                className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] hover:border-[#F28C82] hover:shadow-[0_8px_25px_rgba(242,140,130,0.12)] transition-all text-left flex flex-col justify-between space-y-4 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-[16px] bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                  <MessageSquareCode className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-bold text-[#2C2C2C] group-hover:text-amber-600 transition-colors">
                      Ask AI
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-[11px] text-[#3F3F46]/80 mt-1">
                    Ask questions & clarify paper concepts
                  </p>
                </div>
              </motion.button>

              {/* Compare Papers */}
              <motion.button
                whileHover={{ y: -3 }}
                onClick={() => onNavigate('/compare')}
                className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] hover:border-[#F28C82] hover:shadow-[0_8px_25px_rgba(242,140,130,0.12)] transition-all text-left flex flex-col justify-between space-y-4 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-[16px] bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                  <GitCompare className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-bold text-[#2C2C2C] group-hover:text-purple-600 transition-colors">
                      Compare Papers
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-[11px] text-[#3F3F46]/80 mt-1">
                    Side-by-side methodology analysis
                  </p>
                </div>
              </motion.button>
            </div>
          </div>

          {/* RECENT PAPERS GRID */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#F28C82]" />
                <span>Recent Papers ({localPapers.length})</span>
              </h2>
              <button
                onClick={() => onNavigate('/my-papers')}
                className="text-xs font-bold text-[#F28C82] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {localPapers.slice(0, 4).map((paper) => (
                <div
                  key={paper.id}
                  onClick={() => {
                    onPaperSelect(paper);
                    onNavigate('/analysis');
                  }}
                  className="p-5 rounded-[24px] bg-white border border-[#FFD8C2] hover:border-[#F28C82] hover:shadow-[0_6px_20px_rgba(242,140,130,0.1)] transition-all flex flex-col justify-between space-y-4 cursor-pointer group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3EC] text-[#F28C82] text-[10px] font-bold border border-[#FFD8C2]/60">
                        {paper.subjectCategory || 'Computer Science'}
                      </span>
                      <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {paper.year}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#2C2C2C] group-hover:text-[#F28C82] transition-colors line-clamp-2">
                      {paper.title}
                    </h3>

                    <p className="text-xs text-[#3F3F46]/80 line-clamp-1">
                      {paper.authors.join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <button
                      onClick={(e) => handleToggleFavorite(paper.id, e)}
                      className={`p-2 rounded-[12px] border transition-colors cursor-pointer ${
                        paper.isFavorite
                          ? 'bg-amber-50 border-amber-200 text-amber-500'
                          : 'bg-[#FFF9F5] border-[#FFD8C2] text-gray-400 hover:text-amber-500'
                      }`}
                      title={paper.isFavorite ? 'Starred' : 'Star paper'}
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onPaperSelect(paper);
                        onNavigate('/analysis');
                      }}
                      className="px-4 py-2 rounded-[14px] bg-[#FFF3EC] hover:bg-[#F28C82] hover:text-white text-[#F28C82] text-xs font-bold transition-all border border-[#FFD8C2] flex items-center gap-1 cursor-pointer"
                    >
                      <span>Analyze Paper</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* UPLOAD & SYNTHESIS GRAPH WITH EXPLANATION */}
          <UploadStatisticsChart />
        </div>
      )}
    </div>
  );
};
