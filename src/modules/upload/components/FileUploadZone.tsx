import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, FileText, CheckCircle2, AlertCircle, Sparkles, FileCode, Check } from 'lucide-react';
import { uploadApi, DocumentValidationResult } from '../services/uploadApi';

interface FileUploadZoneProps {
  onFileSelected: (file: File, validation: DocumentValidationResult) => void;
  isProcessing?: boolean;
}

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  onFileSelected,
  isProcessing = false,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isProcessing) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const processFile = async (file: File) => {
    setValidationError(null);
    setIsValidating(true);

    try {
      const validation = await uploadApi.validateDocument(file);
      setIsValidating(false);

      if (!validation.is_valid) {
        setValidationError(validation.error_message || 'Selected file is invalid.');
        return;
      }

      onFileSelected(file, validation);
    } catch (err: any) {
      setIsValidating(false);
      setValidationError('Failed to validate paper. Please ensure it is a PDF or DOCX file.');
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (isProcessing) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      await processFile(droppedFile);
    }
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      await processFile(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto font-sans">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        accept=".pdf,.docx,.doc"
        className="hidden"
        id="research-paper-file-input"
      />

      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        whileHover={{ scale: isProcessing ? 1 : 1.01 }}
        onClick={() => !isProcessing && fileInputRef.current?.click()}
        className={`relative cursor-pointer rounded-[24px] p-8 sm:p-10 text-center transition-all duration-300 border-2 ${
          isDragging
            ? 'border-[#F28C82] bg-[#FFF3EC] shadow-[0_12px_40px_rgba(242,140,130,0.18)] scale-[1.01]'
            : 'border-dashed border-[#FFD8C2] bg-white hover:border-[#F28C82] hover:bg-[#FFF9F5] shadow-[0_4px_25px_rgba(242,140,130,0.06)]'
        } ${isProcessing ? 'opacity-70 pointer-events-none' : ''}`}
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          {/* Animated Icon Header */}
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[20px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shadow-inner">
              {isValidating ? (
                <Sparkles className="w-8 h-8 animate-spin text-[#F28C82]" />
              ) : (
                <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-[#F28C82]" />
              )}
            </div>
            <div className="absolute -top-1 -right-1 bg-white p-1 rounded-full shadow-md border border-[#FFD8C2]">
              <Sparkles className="w-4 h-4 text-[#F28C82]" />
            </div>
          </div>

          {/* Heading and Action Text */}
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold font-['Poppins'] text-[#2C2C2C]">
              {isDragging ? 'Drop research paper here' : 'Upload Research Paper'}
            </h3>
            <p className="text-sm text-[#3F3F46]/80 max-w-md mx-auto">
              Drag & drop your manuscript or click to browse files for instant AI parsing and structural analysis.
            </p>
          </div>

          {/* Format Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF3EC] text-[#2C2C2C] border border-[#FFD8C2]">
              <FileText className="w-3.5 h-3.5 text-[#F28C82]" />
              PDF Documents
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF3EC] text-[#2C2C2C] border border-[#FFD8C2]">
              <FileCode className="w-3.5 h-3.5 text-[#F28C82]" />
              DOCX Manuscripts
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF3EC] text-[#2C2C2C] border border-[#FFD8C2]">
              <Check className="w-3.5 h-3.5 text-[#F28C82]" />
              IEEE Double-Column
            </span>
          </div>

          <p className="text-xs text-gray-400">Maximum file size: 50 MB</p>
        </div>
      </motion.div>

      {/* Validation Error Toast */}
      <AnimatePresence>
        {validationError && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-[16px] bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3 shadow-sm"
          >
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-red-800">Invalid File Selected</p>
              <p className="text-xs text-red-600 mt-0.5">{validationError}</p>
            </div>
            <button
              onClick={() => setValidationError(null)}
              className="text-xs text-red-400 hover:text-red-700 font-semibold"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
