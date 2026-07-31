/**
 * @file src/modules/research/pages/MyPapersView.tsx
 * @description Redesigned Modern My Papers Page with Search, Filter, Sort, Grid/List view, Cards, Delete, Download, Share, Pagination, & Empty States.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ResearchPaper } from '../../../types/paper';
import {
  BookOpen,
  Search,
  Upload,
  LayoutGrid,
  List,
  Filter,
  ArrowUpDown,
  Star,
  Sparkles,
  Download,
  Share2,
  Trash2,
  FileText,
  Calendar,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  AlertTriangle,
  RotateCcw,
  MessageSquare
} from 'lucide-react';

interface MyPapersViewProps {
  papers: ResearchPaper[];
  activePaper: ResearchPaper | null;
  onSelectPaper: (paper: ResearchPaper) => void;
  onNavigate: (path: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onDeletePaper?: (paperId: string) => void;
}

export const MyPapersView: React.FC<MyPapersViewProps> = ({
  papers,
  activePaper,
  onSelectPaper,
  onNavigate,
  searchQuery,
  onSearchChange,
}) => {
  // Local state for interactive paper updates (favorites, local deletions)
  const [localPapers, setLocalPapers] = useState<ResearchPaper[]>(papers);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [fileTypeFilter, setFileTypeFilter] = useState<string>('All');
  const [favoriteOnlyFilter, setFavoriteOnlyFilter] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title' | 'year'>('newest');

  // Loading Skeleton simulation on filter switch
  const [isLoading, setIsLoading] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Modals & Feedback
  const [paperToDelete, setPaperToDelete] = useState<ResearchPaper | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedPaperId, setCopiedPaperId] = useState<string | null>(null);

  // Keep local state in sync when parent papers change
  useEffect(() => {
    setLocalPapers(papers);
  }, [papers]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle favorite
  const handleToggleFavorite = (paperId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalPapers((prev) =>
      prev.map((p) => {
        if (p.id === paperId) {
          const updated = !p.isFavorite;
          triggerToast(updated ? 'Starred paper added to Favorites' : 'Removed from Favorites');
          return { ...p, isFavorite: updated };
        }
        return p;
      })
    );
  };

  // Delete Paper Action
  const confirmDeletePaper = () => {
    if (!paperToDelete) return;
    const deletedId = paperToDelete.id;
    setLocalPapers((prev) => prev.filter((p) => p.id !== deletedId));
    triggerToast(`"${paperToDelete.title}" removed from collection.`);
    setPaperToDelete(null);
  };

  // Download Action
  const handleDownloadPaper = (paper: ResearchPaper, e: React.MouseEvent) => {
    e.stopPropagation();
    const content = `==================================================
RESEARCHPILOT AI SUMMARY & CITATIONS
==================================================
Title: ${paper.title}
Authors: ${paper.authors.join(', ')}
Year: ${paper.year} | DOI: ${paper.doi || 'N/A'}
File Type: ${paper.fileType} | Uploaded: ${paper.uploadDate}

EXECUTIVE SUMMARY:
${paper.executiveSummary}

METHODOLOGY:
${paper.methodology}

CITATIONS:
[APA 7th] ${paper.citations.apa}
[IEEE] ${paper.citations.ieee}
[BIBTEX]
${paper.citations.bibtex}
==================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${paper.title.replace(/[^a-zA-Z0-9]/g, '_')}_Summary.txt`;
    link.click();
    URL.revokeObjectURL(url);
    triggerToast(`Downloaded summary for "${paper.title.substring(0, 30)}..."`);
  };

  // Share Action
  const handleSharePaper = (paper: ResearchPaper, e: React.MouseEvent) => {
    e.stopPropagation();
    const shareText = `Check out this research paper on ResearchPilot AI: "${paper.title}" by ${paper.authors.join(', ')}`;
    navigator.clipboard.writeText(shareText);
    setCopiedPaperId(paper.id);
    triggerToast('Paper citation details copied to clipboard!');
    setTimeout(() => setCopiedPaperId(null), 2000);
  };

  // Filter & Sort Logic
  const filteredAndSortedPapers = useMemo(() => {
    return localPapers
      .filter((p) => {
        // Search query
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = p.title.toLowerCase().includes(q);
          const matchesAuthor = p.authors.some((a) => a.toLowerCase().includes(q));
          const matchesKeyword = p.keywords.some((k) => k.toLowerCase().includes(q));
          if (!matchesTitle && !matchesAuthor && !matchesKeyword) return false;
        }

        // File type filter
        if (fileTypeFilter !== 'All' && p.fileType !== fileTypeFilter) {
          return false;
        }

        // Favorites filter
        if (favoriteOnlyFilter && !p.isFavorite) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime() || b.year - a.year;
        }
        if (sortBy === 'oldest') {
          return new Date(a.uploadDate).getTime() - new Date(b.uploadDate).getTime() || a.year - b.year;
        }
        if (sortBy === 'title') {
          return a.title.localeCompare(b.title);
        }
        if (sortBy === 'year') {
          return b.year - a.year;
        }
        return 0;
      });
  }, [localPapers, searchQuery, fileTypeFilter, favoriteOnlyFilter, sortBy]);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 250);
    return () => clearTimeout(timer);
  }, [searchQuery, fileTypeFilter, favoriteOnlyFilter, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredAndSortedPapers.length / itemsPerPage) || 1;
  const paginatedPapers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedPapers.slice(start, start + itemsPerPage);
  }, [filteredAndSortedPapers, currentPage, itemsPerPage]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 font-['Poppins'] pb-12 text-[#2C2C2C]">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 right-5 z-50 px-5 py-3 rounded-[16px] bg-[#2C2C2C] text-white text-xs font-semibold shadow-2xl flex items-center gap-2 border border-white/10"
          >
            <span className="text-[#F28C82]">✨</span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {paperToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md p-6 rounded-[28px] bg-white border border-[#FFD8C2] shadow-2xl space-y-5"
            >
              <div className="flex items-center gap-3 text-red-500">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#2C2C2C]">Delete Research Paper?</h3>
                  <p className="text-xs text-gray-500">This action cannot be undone.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2]/60 text-xs font-semibold text-[#2C2C2C]">
                "{paperToDelete.title}"
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setPaperToDelete(null)}
                  className="px-4 py-2.5 rounded-[14px] bg-gray-100 hover:bg-gray-200 text-[#2C2C2C] text-xs font-bold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeletePaper}
                  className="px-5 py-2.5 rounded-[14px] bg-red-500 hover:bg-red-600 text-white text-xs font-bold cursor-pointer shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Paper</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= 1. PAGE HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#FFD8C2]/60 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3EC] text-[#F28C82] text-xs font-bold mb-2 border border-[#FFD8C2]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Research Repository</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#2C2C2C] tracking-tight">
            My Papers Collection
          </h1>
          <p className="text-xs sm:text-sm text-[#3F3F46] font-medium mt-1">
            Manage, filter, search, and analyze your saved academic research papers.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('/upload')}
          className="px-6 py-3.5 rounded-[18px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] hover:from-[#E07A70] hover:to-[#D1695F] text-white text-xs font-bold shadow-[0_8px_25px_rgba(242,140,130,0.3)] transition-all flex items-center gap-2 cursor-pointer self-start sm:self-center"
        >
          <Upload className="w-4 h-4" />
          <span>Upload New Paper</span>
        </motion.button>
      </div>

      {/* ================= 2. SEARCH, FILTER & SORT BAR ================= */}
      <div className="p-5 rounded-[28px] bg-white border border-[#FFD8C2] shadow-sm space-y-4">
        {/* Top Row: Search Input + Grid/List Toggle */}
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by title, author, or keywords..."
              className="w-full pl-11 pr-10 py-3 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs font-medium text-[#2C2C2C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F28C82] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* View Mode Toggle (Grid / List) */}
          <div className="flex items-center gap-1 p-1 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] self-end md:self-auto shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 rounded-[12px] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white shadow-sm'
                  : 'text-gray-500 hover:text-[#2C2C2C]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Grid</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-[12px] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white shadow-sm'
                  : 'text-gray-500 hover:text-[#2C2C2C]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Filters & Sort Dropdowns */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
          <div className="flex flex-wrap items-center gap-2">
            {/* File Type Filter */}
            <div className="flex items-center gap-1.5 bg-[#FFF9F5] border border-[#FFD8C2] rounded-[14px] px-3 py-1.5">
              <Filter className="w-3.5 h-3.5 text-[#F28C82]" />
              <span className="text-[11px] font-bold text-gray-400">Type:</span>
              <select
                value={fileTypeFilter}
                onChange={(e) => setFileTypeFilter(e.target.value)}
                className="bg-transparent text-xs font-bold text-[#2C2C2C] focus:outline-none cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="PDF">PDF Only</option>
                <option value="DOCX">DOCX Only</option>
                <option value="IEEE">IEEE ArXiv</option>
              </select>
            </div>

            {/* Favorite Filter Toggle */}
            <button
              onClick={() => setFavoriteOnlyFilter(!favoriteOnlyFilter)}
              className={`px-3.5 py-1.5 rounded-[14px] border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                favoriteOnlyFilter
                  ? 'bg-amber-50 border-amber-300 text-amber-600 shadow-sm'
                  : 'bg-[#FFF9F5] border-[#FFD8C2] text-gray-600 hover:text-[#2C2C2C]'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${favoriteOnlyFilter ? 'fill-current text-amber-500' : 'text-gray-400'}`} />
              <span>Starred Only</span>
            </button>
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-1.5 bg-[#FFF9F5] border border-[#FFD8C2] rounded-[14px] px-3 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#F28C82]" />
            <span className="text-[11px] font-bold text-gray-400">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-xs font-bold text-[#2C2C2C] focus:outline-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A - Z)</option>
              <option value="year">Publication Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* ================= 3. PAPERS DISPLAY (SKELETON OR CARDS) ================= */}
      {isLoading ? (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="p-6 rounded-[24px] bg-white border border-[#FFD8C2] animate-pulse space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-20 h-5 bg-gray-200 rounded-full" />
                <div className="w-16 h-5 bg-gray-200 rounded-full" />
              </div>
              <div className="h-6 bg-gray-200 rounded-lg w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
              <div className="h-16 bg-gray-100 rounded-xl w-full" />
              <div className="flex justify-between pt-2">
                <div className="w-24 h-8 bg-gray-200 rounded-xl" />
                <div className="w-20 h-8 bg-gray-200 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredAndSortedPapers.length === 0 ? (
        /* EMPTY STATE */
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-12 rounded-[32px] bg-white border border-[#FFD8C2] text-center space-y-5 max-w-xl mx-auto shadow-sm"
        >
          <div className="w-16 h-16 rounded-full bg-[#FFF3EC] border border-[#FFD8C2] text-[#F28C82] flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#2C2C2C]">No Research Papers Found</h3>
            <p className="text-xs text-[#3F3F46]">
              {searchQuery || fileTypeFilter !== 'All' || favoriteOnlyFilter
                ? 'No papers match your search query or selected filter criteria.'
                : 'Your paper library is currently empty.'}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            {(searchQuery || fileTypeFilter !== 'All' || favoriteOnlyFilter) && (
              <button
                onClick={() => {
                  onSearchChange('');
                  setFileTypeFilter('All');
                  setFavoriteOnlyFilter(false);
                }}
                className="px-4 py-2.5 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs font-bold text-[#2C2C2C] hover:bg-[#FFE8DB] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#F28C82]" />
                <span>Reset Filters</span>
              </button>
            )}

            <button
              onClick={() => onNavigate('/upload')}
              className="px-5 py-2.5 rounded-[14px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white text-xs font-bold cursor-pointer transition-all shadow-sm flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Paper</span>
            </button>
          </div>
        </motion.div>
      ) : (
        /* GRID VS LIST VIEW */
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {paginatedPapers.map((paper) => {
            const isSelected = activePaper?.id === paper.id;

            return (
              <motion.div
                key={paper.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  onSelectPaper(paper);
                  onNavigate('/analysis');
                }}
                className={`rounded-[24px] bg-white border transition-all cursor-pointer p-6 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-[0_10px_30px_rgba(242,140,130,0.1)] relative group ${
                  isSelected ? 'border-[#F28C82] ring-2 ring-[#F28C82]/30' : 'border-[#FFD8C2]'
                }`}
              >
                {/* Header Row: File Type + Date + Star Favorite */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3EC] text-[#F28C82] text-[10px] font-bold border border-[#FFD8C2]">
                        {paper.fileType}
                      </span>
                      {isSelected && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-extrabold border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Active</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleToggleFavorite(paper.id, e)}
                        className={`p-1.5 rounded-[10px] border transition-all cursor-pointer ${
                          paper.isFavorite
                            ? 'bg-amber-50 border-amber-200 text-amber-500'
                            : 'bg-[#FFF9F5] border-transparent text-gray-300 hover:text-amber-500 hover:border-[#FFD8C2]'
                        }`}
                        title={paper.isFavorite ? 'Unstar' : 'Star Paper'}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPaperToDelete(paper);
                        }}
                        className="p-1.5 rounded-[10px] border border-transparent text-gray-300 hover:text-red-500 hover:bg-red-50 hover:border-red-200 transition-all cursor-pointer"
                        title="Delete Paper"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Title & Authors */}
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#2C2C2C] group-hover:text-[#F28C82] transition-colors leading-snug line-clamp-2">
                      {paper.title}
                    </h3>
                    <p className="text-xs text-[#3F3F46]/80 truncate">
                      {paper.authors.join(', ')}
                    </p>
                  </div>

                  {/* Upload Date & Year */}
                  <div className="flex items-center gap-3 text-[11px] text-gray-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#F28C82]" />
                      <span>{paper.year}</span>
                    </span>
                    <span>•</span>
                    <span>Uploaded: {paper.uploadDate || '2026-07-20'}</span>
                  </div>

                  {/* Executive Summary Snippet */}
                  <p className="text-xs text-[#3F3F46]/90 line-clamp-2 bg-[#FFF9F5] p-3 rounded-[16px] border border-[#FFD8C2]/40 leading-relaxed">
                    {paper.executiveSummary}
                  </p>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {/* Share */}
                    <button
                      onClick={(e) => handleSharePaper(paper, e)}
                      className="p-2 rounded-[12px] bg-[#FFF9F5] hover:bg-[#FFE8DB] text-[#2C2C2C] border border-[#FFD8C2] text-xs font-bold transition-colors cursor-pointer"
                      title="Share / Copy Link"
                    >
                      {copiedPaperId === paper.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5 text-[#F28C82]" />
                      )}
                    </button>

                    {/* Download */}
                    <button
                      onClick={(e) => handleDownloadPaper(paper, e)}
                      className="p-2 rounded-[12px] bg-[#FFF9F5] hover:bg-[#FFE8DB] text-[#2C2C2C] border border-[#FFD8C2] text-xs font-bold transition-colors cursor-pointer"
                      title="Download Summary & Citations"
                    >
                      <Download className="w-3.5 h-3.5 text-[#F28C82]" />
                    </button>

                    {/* Ask AI */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPaper(paper);
                        onNavigate('/chat');
                      }}
                      className="p-2 rounded-[12px] bg-[#FFF9F5] hover:bg-[#FFE8DB] text-[#2C2C2C] border border-[#FFD8C2] text-xs font-bold transition-colors cursor-pointer hidden sm:flex items-center gap-1"
                      title="Ask AI"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#F28C82]" />
                    </button>
                  </div>

                  {/* Primary Analyze Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPaper(paper);
                      onNavigate('/analysis');
                    }}
                    className="px-4 py-2 rounded-[14px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] hover:from-[#E07A70] hover:to-[#D1695F] text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Analyze</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ================= 4. PAGINATION CONTROLS ================= */}
      {filteredAndSortedPapers.length > itemsPerPage && (
        <div className="flex items-center justify-between pt-4 border-t border-[#FFD8C2]/60">
          <p className="text-xs text-[#3F3F46] font-medium">
            Showing{' '}
            <span className="font-bold text-[#2C2C2C]">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{' '}
            to{' '}
            <span className="font-bold text-[#2C2C2C]">
              {Math.min(currentPage * itemsPerPage, filteredAndSortedPapers.length)}
            </span>{' '}
            of <span className="font-bold text-[#2C2C2C]">{filteredAndSortedPapers.length}</span> papers
          </p>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-[12px] bg-white border border-[#FFD8C2] text-xs font-bold text-[#2C2C2C] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FFF3EC] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-[12px] text-xs font-bold transition-all cursor-pointer ${
                  currentPage === page
                    ? 'bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white shadow-sm'
                    : 'bg-white border border-[#FFD8C2] text-[#2C2C2C] hover:bg-[#FFF3EC]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-[12px] bg-white border border-[#FFD8C2] text-xs font-bold text-[#2C2C2C] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FFF3EC] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
