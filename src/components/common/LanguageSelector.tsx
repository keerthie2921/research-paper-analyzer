/**
 * @file src/components/common/LanguageSelector.tsx
 * @description Modern, searchable dropdown language selector supporting 12 Indic/Global languages with native scripts.
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, Check, Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES, LanguageOption } from '../../utils/paperTranslator';

interface LanguageSelectorProps {
  selectedLanguageCode: string;
  onSelectLanguage: (code: string) => void;
  isFallback?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selectedLanguageCode,
  onSelectLanguage,
  isFallback = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedLang =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedLanguageCode) ||
    SUPPORTED_LANGUAGES[0];

  // Filter languages by query (matches English name or native name)
  const filteredLanguages = SUPPORTED_LANGUAGES.filter(
    (lang) =>
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block w-full sm:w-auto font-['Poppins']" ref={containerRef}>
      {/* Selector Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full sm:w-auto px-4 py-2.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] hover:bg-[#FFE8DB] transition-all flex items-center justify-between sm:justify-start gap-3 text-xs font-bold text-[#2C2C2C] shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F28C82]"
      >
        <div className="flex items-center gap-2">
          <span className="text-base">{selectedLang.flag}</span>
          <div className="text-left leading-tight">
            <span className="block font-black text-[#2C2C2C]">{selectedLang.nativeName}</span>
            {selectedLang.code !== 'en' && (
              <span className="block text-[10px] text-[#3F3F46]/70 font-medium">
                {selectedLang.name}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 text-[#F28C82]">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFF3EC] border border-[#FFD8C2]">
            {selectedLang.code.toUpperCase()}
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 sm:right-0 left-0 sm:left-auto mt-2 w-full sm:w-72 z-50 p-3 rounded-[22px] bg-white border border-[#FFD8C2] shadow-xl space-y-2"
          >
            {/* Header & Search Bar */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search language (e.g. తెలుగు, Hindi)..."
                className="w-full pl-8 pr-3 py-2 rounded-[12px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs font-medium text-[#2C2C2C] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F28C82]"
                autoFocus
              />
            </div>

            {/* Language Options List */}
            <div className="max-h-60 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {filteredLanguages.length === 0 ? (
                <div className="p-4 text-center text-xs text-gray-400 font-medium">
                  No matching language found
                </div>
              ) : (
                filteredLanguages.map((lang) => {
                  const isSelected = lang.code === selectedLanguageCode;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        onSelectLanguage(lang.code);
                        setIsOpen(false);
                        setSearchQuery('');
                      }}
                      className={`w-full p-2.5 rounded-[14px] text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#F28C82] text-white shadow-xs'
                          : 'bg-white text-[#2C2C2C] hover:bg-[#FFF3EC]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">{lang.flag}</span>
                        <div className="text-left">
                          <span className="block leading-tight font-black">
                            {lang.nativeName}
                          </span>
                          <span
                            className={`block text-[10px] ${
                              isSelected ? 'text-white/80' : 'text-gray-400'
                            }`}
                          >
                            {lang.name}
                          </span>
                        </div>
                      </div>

                      {isSelected && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })
              )}
            </div>

            {/* Indicator Notice */}
            <div className="p-2 pt-2 border-t border-[#FFD8C2]/60 text-[10px] text-gray-400 flex items-center gap-1.5 justify-center">
              <Globe className="w-3 h-3 text-[#F28C82]" />
              <span>12 Languages Supported with Native Scripts</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
