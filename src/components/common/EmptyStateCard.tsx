/**
 * @file src/components/common/EmptyStateCard.tsx
 * @description Apple & Notion inspired Reusable Empty State Card with icon, title, description, and action buttons.
 */

import React from 'react';
import { motion } from 'motion/react';
import { SearchX, FileQuestion, FolderOpen, ArrowRight, RotateCcw } from 'lucide-react';

interface EmptyStateCardProps {
  title: string;
  description: string;
  icon?: React.ElementType;
  actionText?: string;
  onAction?: () => void;
  secondaryActionText?: string;
  onSecondaryAction?: () => void;
}

export const EmptyStateCard: React.FC<EmptyStateCardProps> = ({
  title,
  description,
  icon: IconComponent = FolderOpen,
  actionText,
  onAction,
  secondaryActionText,
  onSecondaryAction,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-8 sm:p-12 rounded-[32px] bg-white border border-[#FFD8C2] text-center space-y-4 max-w-lg mx-auto my-8 shadow-2xs font-['Poppins'] text-[#2C2C2C]"
    >
      <div className="w-16 h-16 rounded-[22px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center mx-auto border border-[#FFD8C2] shadow-xs">
        <IconComponent className="w-8 h-8" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-lg font-bold text-[#2C2C2C]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed max-w-md mx-auto">
          {description}
        </p>
      </div>

      {(actionText || secondaryActionText) && (
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {secondaryActionText && onSecondaryAction && (
            <button
              onClick={onSecondaryAction}
              className="px-5 py-2.5 rounded-[16px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#F28C82]" />
              <span>{secondaryActionText}</span>
            </button>
          )}

          {actionText && onAction && (
            <button
              onClick={onAction}
              className="px-5 py-2.5 rounded-[16px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white text-xs font-bold shadow-xs hover:opacity-95 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>{actionText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
};
