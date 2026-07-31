/**
 * @file src/modules/research/pages/UploadView.tsx
 * @description Student-friendly paper upload page in Peach & Cream theme
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Upload,
  FileText,
  BookOpen,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';
import { processUploadedFile } from '../../../utils/paperParser';

interface UploadViewProps {
  onPaperUpload: (paper: ResearchPaper) => void;
  onPaperSelect: (paper: ResearchPaper) => void;
  onNavigate: (path: string) => void;
  samplePapers: ResearchPaper[];
}

export const UploadView: React.FC<UploadViewProps> = ({
  onPaperUpload,
  onPaperSelect,
  onNavigate,
  samplePapers,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [selectedFileName, setSelectedFileName] = useState('');

  const uploadSteps = [
    'Extracting Text & Equations',
    'Generating Executive Summary',
    'Analyzing Figures & Tables',
    'Building Interactive Flashcards',
    'Generating Practice Quiz',
    'Analysis Completed'
  ];

  const handleFileChange = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    setSelectedFileName(file.name);
    setIsProcessing(true);
    setProcessingStep(0);

    const stepInterval = setInterval(() => {
      setProcessingStep((prev) => {
        if (prev < uploadSteps.length - 1) return prev + 1;
        clearInterval(stepInterval);
        return prev;
      });
    }, 400);

    try {
      const parsedPaper = await processUploadedFile(file);
      setTimeout(() => {
        clearInterval(stepInterval);
        onPaperUpload(parsedPaper);
        onPaperSelect(parsedPaper);
        setIsProcessing(false);
        onNavigate('/analysis');
      }, 2500);
    } catch (err) {
      console.error(err);
      clearInterval(stepInterval);
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-[30px] font-bold text-[#2C2C2C] tracking-tight">
          Upload Research Paper
        </h1>
        <p className="text-[15px] text-[#3F3F46] max-w-xl mx-auto">
          Upload any PDF or DOCX research paper to get simple summaries, key takeaways, and answers to your questions.
        </p>
      </div>

      {/* Upload Box */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFileChange(e.dataTransfer.files);
        }}
        className={`relative rounded-[18px] border-2 border-dashed p-10 md:p-14 text-center transition-all ${
          isDragging
            ? 'border-[#F28C82] bg-[#FFE8DB]'
            : 'border-[#FFD8C2] bg-[#FFFFFF] shadow-[0_4px_20px_rgba(242,140,130,0.04)]'
        }`}
      >
        <input
          type="file"
          id="upload-page-file-input"
          accept=".pdf,.docx,.tex,.txt"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files)}
        />

        {isProcessing ? (
          <div className="space-y-6 py-6 max-w-md mx-auto text-left">
            <div className="w-14 h-14 mx-auto rounded-[18px] bg-[#FFE8DB] flex items-center justify-center text-2xl animate-pulse">
              ⚡
            </div>
            <div className="text-center">
              <h3 className="text-[18px] font-bold text-[#2C2C2C] mb-1">
                Analyzing "{selectedFileName}"
              </h3>
              <p className="text-xs text-[#F28C82] font-semibold">
                {uploadSteps[processingStep]}...
              </p>
            </div>

            {/* Multi-step progress bar */}
            <div className="w-full bg-[#FFE8DB] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#F28C82] to-[#E07A70] h-full transition-all duration-300 rounded-full"
                style={{ width: `${((processingStep + 1) / uploadSteps.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2 pt-2">
              {uploadSteps.map((step, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs">
                  {idx < processingStep ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : idx === processingStep ? (
                    <div className="w-4 h-4 rounded-full border-2 border-[#F28C82] border-t-transparent animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                  )}
                  <span className={idx <= processingStep ? 'font-bold text-[#2C2C2C]' : 'text-gray-400'}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="w-16 h-16 mx-auto rounded-[18px] bg-[#FFD8C2] text-[#2C2C2C] flex items-center justify-center text-3xl shadow-sm">
              📄
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#2C2C2C] mb-1">
                Drop your paper here or click to browse
              </h3>
              <p className="text-[15px] text-[#3F3F46]/80">
                Supports PDF or DOCX files up to 50MB
              </p>
            </div>
            <label
              htmlFor="upload-page-file-input"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[18px] bg-[#F28C82] hover:bg-[#e07a70] text-white text-[16px] font-semibold cursor-pointer shadow-md shadow-[#F28C82]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Upload className="h-4 w-4" />
              <span>Choose File from Computer</span>
            </label>
          </div>
        )}
      </div>

      {/* Sample Papers Section - rendered only when user or sample papers exist */}
      {samplePapers && samplePapers.length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="text-[18px] font-bold text-[#2C2C2C]">
            Choose a paper to analyze
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {samplePapers.map((paper) => (
              <div
                key={paper.id}
                onClick={() => {
                  onPaperSelect(paper);
                  onNavigate('/analysis');
                }}
                className="group p-5 rounded-[18px] bg-[#FFFFFF] border border-[#FFD8C2]/80 hover:bg-[#FFE8DB]/50 transition-all cursor-pointer space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFD8C2] text-[#2C2C2C]">
                    {paper.fileType}
                  </span>
                  <span className="text-[13px] text-[#3F3F46]/70">
                    {paper.year}
                  </span>
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#2C2C2C] line-clamp-2">
                    {paper.title}
                  </h3>
                  <p className="text-[15px] text-[#3F3F46]/80 mt-1 truncate">
                    {paper.authors.join(', ')}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#FFD8C2]/40 flex items-center justify-between text-[15px] text-[#F28C82] font-semibold">
                  <span>Read Insights</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
