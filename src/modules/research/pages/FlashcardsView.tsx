/**
 * @file src/modules/research/pages/FlashcardsView.tsx
 * @description Interactive AI-generated research flashcards for students
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, RotateCw, ChevronLeft, ChevronRight, CheckCircle, Sparkles } from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';

interface FlashcardsViewProps {
  paper: ResearchPaper | null;
  papers: ResearchPaper[];
}

interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ paper, papers }) => {
  const activePaper = paper || papers[0];

  const cards: Flashcard[] = activePaper
    ? [
        {
          id: '1',
          front: 'What is the main problem addressed in this paper?',
          back: activePaper.researchProblem,
          category: 'Problem Statement',
        },
        {
          id: '2',
          front: 'What is the core proposed solution or method?',
          back: activePaper.proposedSolution,
          category: 'Methodology',
        },
        {
          id: '3',
          front: 'What are the key experimental results or scores?',
          back: activePaper.results,
          category: 'Results',
        },
        {
          id: '4',
          front: 'What limitations or constraints were noted by the authors?',
          back: activePaper.limitations,
          category: 'Limitations',
        },
      ]
    : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const handleNext = () => {
    setFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE8DB] text-[#2C2C2C] text-[13px] font-semibold">
          <Brain className="h-4 w-4 text-[#F28C82]" />
          <span>AI Study Mode</span>
        </div>
        <h1 className="text-[32px] font-bold text-[#2C2C2C] tracking-tight">
          Research Flashcards
        </h1>
        <p className="text-[15px] text-[#3F3F46]">
          AI-generated revision cards from <span className="font-bold text-[#2C2C2C]">"{activePaper?.title}"</span>.
        </p>
      </div>

      {cards.length > 0 ? (
        <div className="space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-[14px] font-semibold text-[#3F3F46]">
            <span>Card {currentIndex + 1} of {cards.length}</span>
            <span className="px-3 py-1 rounded-full bg-[#FFD8C2] text-[#2C2C2C]">
              {cards[currentIndex].category}
            </span>
          </div>

          {/* Flashcard Area */}
          <div
            onClick={() => setFlipped(!flipped)}
            className="perspective-1000 cursor-pointer min-h-[280px] flex items-center justify-center p-8 rounded-[24px] bg-[#FFFFFF] border border-[#FFD8C2] shadow-[0_4px_25px_rgba(242,140,130,0.08)] relative hover:scale-[1.01] transition-all"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={flipped ? 'back' : 'front'}
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-center space-y-4 max-w-xl"
              >
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#F28C82]">
                  {flipped ? 'Answer / Explanation' : 'Question (Click card to flip)'}
                </span>

                <h3 className="text-[22px] font-bold text-[#2C2C2C] leading-snug">
                  {flipped ? cards[currentIndex].back : cards[currentIndex].front}
                </h3>

                <div className="pt-4 flex items-center justify-center gap-2 text-[13px] text-[#3F3F46]/70">
                  <RotateCw className="h-4 w-4 text-[#F28C82]" />
                  <span>Click anywhere to flip</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              className="px-5 py-3 rounded-[18px] bg-[#FFFFFF] border border-[#FFD8C2] hover:bg-[#FFE8DB] text-[#2C2C2C] font-semibold text-[15px] flex items-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5 text-[#F28C82]" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => setFlipped(!flipped)}
              className="px-6 py-3 rounded-[18px] bg-[#FFD8C2] hover:bg-[#FFBFA3] text-[#2C2C2C] font-semibold text-[15px] shadow-sm transition-all cursor-pointer"
            >
              Flip Card
            </button>

            <button
              onClick={handleNext}
              className="px-5 py-3 rounded-[18px] bg-[#F28C82] hover:bg-[#e07a70] text-white font-semibold text-[15px] flex items-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="p-10 text-center space-y-3 rounded-[20px] bg-[#FFFFFF] border border-[#FFD8C2]">
          <p className="text-[15px] text-[#3F3F46]">No paper selected for flashcard generation.</p>
        </div>
      )}
    </div>
  );
};
