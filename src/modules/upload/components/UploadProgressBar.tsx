import React from 'react';
import { motion } from 'motion/react';
import { FileText, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';

interface UploadProgressBarProps {
  filename: string;
  progressPercent: number;
  statusText?: string;
  fileSizeFormatted?: string;
}

export const UploadProgressBar: React.FC<UploadProgressBarProps> = ({
  filename,
  progressPercent,
  statusText = 'Uploading & Analyzing Document...',
  fileSizeFormatted,
}) => {
  const steps = [
    { label: 'Validating Format', targetPercent: 25 },
    { label: 'Extracting Full Text', targetPercent: 60 },
    { label: 'Parsing IEEE Layout', targetPercent: 85 },
    { label: 'Indexing Intelligence', targetPercent: 100 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto rounded-[24px] bg-white p-6 sm:p-8 border border-[#FFD8C2] shadow-[0_8px_30px_rgba(242,140,130,0.08)]"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-y-0 gap-3">
          <div className="w-10 h-10 rounded-[14px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-[#2C2C2C] text-base truncate max-w-xs sm:max-w-md">
              {filename}
            </h4>
            {fileSizeFormatted && (
              <span className="text-xs text-gray-500">{fileSizeFormatted}</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Loader2 className="w-4 h-4 text-[#F28C82] animate-spin" />
          <span className="text-sm font-bold font-['Poppins'] text-[#F28C82]">
            {progressPercent}%
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden p-0.5 border border-gray-200">
        <motion.div
          className="bg-gradient-to-r from-[#F28C82] to-[#E07A70] h-full rounded-full transition-all duration-300"
          initial={{ width: '0%' }}
          animate={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Status Line */}
      <div className="flex items-center justify-between mt-3 text-xs text-[#3F3F46]">
        <span className="flex items-center gap-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#F28C82]" />
          {statusText}
        </span>
        <span className="text-gray-400">Processing with Gemini Intelligence</span>
      </div>

      {/* Step Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6 pt-4 border-t border-gray-100">
        {steps.map((step, idx) => {
          const isComplete = progressPercent >= step.targetPercent;
          return (
            <div key={idx} className="flex items-center gap-1.5 text-xs">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isComplete
                    ? 'bg-[#F28C82] text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {isComplete ? <CheckCircle2 className="w-3 h-3" /> : idx + 1}
              </div>
              <span
                className={
                  isComplete ? 'text-[#2C2C2C] font-semibold' : 'text-gray-400'
                }
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
