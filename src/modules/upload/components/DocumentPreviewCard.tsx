import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  CheckCircle,
  BookOpen,
  User,
  Layers,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Check,
  Award,
  List
} from 'lucide-react';
import { DocumentPreviewData } from '../services/uploadApi';

interface DocumentPreviewCardProps {
  preview: DocumentPreviewData;
  onConfirm: () => void;
  onReset: () => void;
}

export const DocumentPreviewCard: React.FC<DocumentPreviewCardProps> = ({
  preview,
  onConfirm,
  onReset,
}) => {
  const { metadata, filename, file_type, file_size_formatted, outline_sections } = preview;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto rounded-[24px] bg-white border border-[#FFD8C2] shadow-[0_12px_40px_rgba(242,140,130,0.12)] overflow-hidden font-sans"
    >
      {/* Header Bar */}
      <div className="bg-[#FFF9F5] p-6 sm:p-8 border-b border-[#FFD8C2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-[16px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0 border border-[#FFD8C2]">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F28C82] text-white">
                {file_type}
              </span>
              {metadata.is_ieee_format && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF3EC] text-[#2C2C2C] border border-[#FFD8C2] flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#F28C82]" />
                  IEEE Verified
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C] mt-1.5 leading-snug">
              {metadata.title || filename}
            </h3>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
              <span>{filename}</span>
              <span>•</span>
              <span>{file_size_formatted}</span>
              <span>•</span>
              <span>{metadata.page_count} Pages</span>
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="px-3.5 py-1.5 rounded-[12px] text-xs font-semibold text-gray-500 hover:text-[#2C2C2C] hover:bg-white border border-transparent hover:border-gray-200 transition-all flex items-center gap-1.5 self-end sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Upload Different File
        </button>
      </div>

      {/* Card Content Grid */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Authors */}
        {metadata.authors && metadata.authors.length > 0 && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1.5 flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-[#F28C82]" />
              Extracted Authors
            </span>
            <div className="flex flex-wrap gap-2">
              {metadata.authors.map((author, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-gray-50 text-[#2C2C2C] border border-gray-200"
                >
                  {author}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Abstract */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1.5 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-[#F28C82]" />
            Abstract Preview
          </span>
          <p className="text-sm text-[#3F3F46] leading-relaxed bg-[#FFF9F5] p-4 rounded-[16px] border border-[#FFD8C2]/60 max-h-40 overflow-y-auto">
            {metadata.abstract || preview.preview_snippet}
          </p>
        </div>

        {/* Outline / Table of Contents */}
        {outline_sections && outline_sections.length > 0 && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2 flex items-center gap-1">
              <List className="w-3.5 h-3.5 text-[#F28C82]" />
              Detected Section Outline ({outline_sections.length})
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {outline_sections.slice(0, 6).map((section, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-[12px] bg-gray-50 text-xs font-medium text-[#2C2C2C] flex items-center gap-2 border border-gray-100"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F28C82]" />
                  <span className="truncate">{section}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA Bar */}
        <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            Ready for Literature Review & Synthesis
          </div>

          <button
            onClick={onConfirm}
            className="w-full sm:w-auto px-6 py-3 rounded-[16px] bg-[#F28C82] hover:bg-[#E07A70] text-white font-bold text-sm font-['Poppins'] shadow-[0_4px_20px_rgba(242,140,130,0.35)] transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Proceed to AI Research Studio
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
