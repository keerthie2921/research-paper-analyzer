import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Upload,
  ArrowRightLeft,
  FileText,
  Sparkles,
  Award,
  CheckCircle2,
  Calendar,
  Layers,
  PlusCircle,
  BarChart2
} from 'lucide-react';
import { ResearchPaper } from '../../../../types/paper';
import { processUploadedFile } from '../../../../utils/paperParser';

interface ComparisonSelectorProps {
  papers: ResearchPaper[];
  paperA: ResearchPaper | null;
  paperB: ResearchPaper | null;
  onSelectPaperA: (paper: ResearchPaper) => void;
  onSelectPaperB: (paper: ResearchPaper) => void;
  onSwapPapers: () => void;
  onPaperUpload: (paper: ResearchPaper) => void;
}

export const ComparisonSelector: React.FC<ComparisonSelectorProps> = ({
  papers,
  paperA,
  paperB,
  onSelectPaperA,
  onSelectPaperB,
  onSwapPapers,
  onPaperUpload,
}) => {
  const fileInputARef = useRef<HTMLInputElement>(null);
  const fileInputBRef = useRef<HTMLInputElement>(null);
  const [uploadingTarget, setUploadingTarget] = useState<'A' | 'B' | null>(null);

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'A' | 'B'
  ) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setUploadingTarget(target);
    try {
      const file = e.target.files[0];
      const newPaper = await processUploadedFile(file);
      onPaperUpload(newPaper);
      if (target === 'A') {
        onSelectPaperA(newPaper);
      } else {
        onSelectPaperB(newPaper);
      }
    } catch (err) {
      console.error('Comparison upload error:', err);
    } finally {
      setUploadingTarget(null);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={fileInputARef}
        accept=".pdf,.docx,.doc"
        className="hidden"
        onChange={(e) => handleFileUpload(e, 'A')}
      />
      <input
        type="file"
        ref={fileInputBRef}
        accept=".pdf,.docx,.doc"
        className="hidden"
        onChange={(e) => handleFileUpload(e, 'B')}
      />

      {/* Main Dual Selector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Paper A Selector Box */}
        <div className="lg:col-span-5 p-6 rounded-[24px] bg-white border border-[#FFD8C2] shadow-[0_8px_30px_rgba(242,140,130,0.06)] flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-[#F28C82] text-white flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Paper 1 (Baseline)
              </span>
              <button
                onClick={() => fileInputARef.current?.click()}
                disabled={uploadingTarget === 'A'}
                className="text-xs font-bold text-[#F28C82] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                {uploadingTarget === 'A' ? 'Processing...' : 'Upload PDF / DOCX'}
              </button>
            </div>

            {/* Paper A Dropdown */}
            <select
              value={paperA?.id || ''}
              onChange={(e) => {
                const found = papers.find((p) => p.id === e.target.value);
                if (found) onSelectPaperA(found);
              }}
              className="w-full p-3.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] text-sm font-bold text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#F28C82] cursor-pointer"
            >
              {papers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.year})
                </option>
              ))}
            </select>
          </div>

          {/* Paper A Meta Card */}
          {paperA ? (
            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2]/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#F28C82] bg-white px-2.5 py-0.5 rounded-full border border-[#FFD8C2]">
                  Score: {paperA.noveltyScore}/100
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  {paperA.fileType} • {paperA.year}
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#2C2C2C] line-clamp-2 leading-snug">
                {paperA.title}
              </h4>
              <p className="text-xs text-gray-500 truncate">
                Authors: {paperA.authors.join(', ')}
              </p>
            </div>
          ) : (
            <div
              onClick={() => fileInputARef.current?.click()}
              className="p-6 rounded-[18px] bg-[#FFF9F5] border-2 border-dashed border-[#FFD8C2] text-center cursor-pointer hover:bg-[#FFF3EC] transition-all"
            >
              <Upload className="w-8 h-8 text-[#F28C82] mx-auto mb-2 opacity-60" />
              <p className="text-xs font-bold text-[#2C2C2C]">Upload Paper 1</p>
              <p className="text-[11px] text-gray-400 mt-0.5">PDF or IEEE double-column document</p>
            </div>
          )}
        </div>

        {/* Swap Action Column */}
        <div className="lg:col-span-2 flex items-center justify-center py-2 lg:py-0">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={onSwapPapers}
            className="w-12 h-12 rounded-full bg-[#FFF3EC] border border-[#FFD8C2] text-[#F28C82] flex items-center justify-center shadow-md hover:bg-[#F28C82] hover:text-white transition-all cursor-pointer"
            title="Swap Paper 1 and Paper 2"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Paper B Selector Box */}
        <div className="lg:col-span-5 p-6 rounded-[24px] bg-white border border-[#FFD8C2] shadow-[0_8px_30px_rgba(242,140,130,0.06)] flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-blue-500 text-white flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Paper 2 (Target)
              </span>
              <button
                onClick={() => fileInputBRef.current?.click()}
                disabled={uploadingTarget === 'B'}
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                {uploadingTarget === 'B' ? 'Processing...' : 'Upload PDF / DOCX'}
              </button>
            </div>

            {/* Paper B Dropdown */}
            <select
              value={paperB?.id || ''}
              onChange={(e) => {
                const found = papers.find((p) => p.id === e.target.value);
                if (found) onSelectPaperB(found);
              }}
              className="w-full p-3.5 rounded-[16px] bg-[#EFF6FF] border border-blue-200 text-sm font-bold text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {papers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.year})
                </option>
              ))}
            </select>
          </div>

          {/* Paper B Meta Card */}
          {paperB ? (
            <div className="p-4 rounded-[18px] bg-[#EFF6FF] border border-blue-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-600 bg-white px-2.5 py-0.5 rounded-full border border-blue-200">
                  Score: {paperB.noveltyScore}/100
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  {paperB.fileType} • {paperB.year}
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#2C2C2C] line-clamp-2 leading-snug">
                {paperB.title}
              </h4>
              <p className="text-xs text-gray-500 truncate">
                Authors: {paperB.authors.join(', ')}
              </p>
            </div>
          ) : (
            <div
              onClick={() => fileInputBRef.current?.click()}
              className="p-6 rounded-[18px] bg-[#EFF6FF] border-2 border-dashed border-blue-300 text-center cursor-pointer hover:bg-blue-100 transition-all"
            >
              <Upload className="w-8 h-8 text-blue-500 mx-auto mb-2 opacity-60" />
              <p className="text-xs font-bold text-[#2C2C2C]">Upload Paper 2</p>
              <p className="text-[11px] text-gray-400 mt-0.5">PDF or IEEE double-column document</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
