/**
 * @file src/modules/research/pages/ChatView.tsx
 * @description Modern, Student-Friendly Ask AI Chat View with Suggested Prompts in Peach & Cream theme
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  Sparkles,
  BookOpen,
  MessageSquare,
  Bot,
  User,
  Quote,
  Globe,
  GraduationCap,
  Layers,
  CheckSquare,
  FileText,
  Target,
  Tv,
  Copy,
  Check,
  RotateCcw,
  Lightbulb,
  ArrowRight,
  ExternalLink,
  Search,
  ChevronRight
} from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';

interface ChatViewProps {
  paper: ResearchPaper | null;
  onSendMessage: (paperId: string, text: string) => void;
  onNavigate: (path: string) => void;
}

interface SuggestedPrompt {
  id: string;
  title: string;
  badge: string;
  prompt: string;
  description: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
}

export const ChatView: React.FC<ChatViewProps> = ({
  paper,
  onSendMessage,
  onNavigate,
}) => {
  const [inputQuery, setInputQuery] = useState('');
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom on new messages
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [paper?.chatHistory]);

  const suggestedPrompts: SuggestedPrompt[] = [
    {
      id: 'explain',
      title: 'Explain this paper',
      badge: 'Quick Summary',
      prompt: 'Can you explain the main concept, core objective, and key findings of this paper in simple plain English?',
      description: 'Break down complex research into easy-to-understand concepts.',
      icon: BookOpen,
      iconBg: 'bg-[#FFF3EC]',
      iconColor: 'text-[#F28C82]',
    },
    {
      id: 'telugu',
      title: 'Explain in Telugu',
      badge: 'Multilingual',
      prompt: 'ఈ పరిశోధనా పత్రాన్ని (Research Paper) తెలుగులో సులభంగా వివరించండి. (Please explain this paper in simple Telugu language with key points).',
      description: 'Get key takeaways and paper summary translated into Telugu.',
      icon: Globe,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      id: 'viva',
      title: 'Generate Viva Questions',
      badge: 'Exam Prep',
      prompt: 'Generate 10 top viva voce / defense exam questions with detailed model answers based on this research paper.',
      description: 'Practice answer defenses for your thesis or lab presentation.',
      icon: GraduationCap,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      id: 'flashcards',
      title: 'Create Flashcards',
      badge: 'Study Tools',
      prompt: 'Extract the top key terms, formulas, and core definitions into study flashcards format.',
      description: 'Convert formulas & definitions into memory recall flashcards.',
      icon: Layers,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
    {
      id: 'quiz',
      title: 'Generate Quiz',
      badge: 'Practice Test',
      prompt: 'Create a 5-question multiple choice practice quiz with answer key and detailed explanations from this paper.',
      description: 'Test your understanding with automated multiple-choice questions.',
      icon: CheckSquare,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      id: 'summarize',
      title: 'Summarize',
      badge: 'Executive Brief',
      prompt: 'Give me a structured executive summary highlighting the Problem, Methodology, and Key Results.',
      description: 'Quick bulleted overview of methodology and key findings.',
      icon: FileText,
      iconBg: 'bg-teal-50',
      iconColor: 'text-teal-600',
    },
    {
      id: 'gap',
      title: 'Research Gap',
      badge: 'Deep Analysis',
      prompt: 'What are the main limitations of this paper, open research gaps, and future scope for further research?',
      description: 'Discover unanswered research questions and paper weaknesses.',
      icon: Target,
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-600',
    },
    {
      id: 'presentation',
      title: 'Presentation',
      badge: 'Slide Deck',
      prompt: 'Create a 6-slide presentation outline for a seminar on this research paper, including talking points and speaker notes.',
      description: 'Draft slide-by-slide outline for academic presentations.',
      icon: Tv,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
    },
  ];

  if (!paper) {
    return (
      <div className="p-12 text-center space-y-5 max-w-lg mx-auto rounded-[32px] bg-white border border-[#FFD8C2] shadow-sm my-12 font-['Poppins']">
        <div className="w-16 h-16 rounded-full bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center mx-auto border border-[#FFD8C2]">
          <MessageSquare className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[#2C2C2C]">No Active Paper Selected</h2>
          <p className="text-xs text-[#3F3F46]">
            Select a paper from your library to start asking AI questions, generating flashcards, or creating exam viva guides.
          </p>
        </div>
        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('/my-papers')}
            className="px-5 py-2.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold hover:bg-[#FFE8DB] transition-colors cursor-pointer"
          >
            Select from Library
          </button>
          <button
            onClick={() => onNavigate('/upload')}
            className="px-5 py-2.5 rounded-[16px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white text-xs font-bold shadow-sm transition-all hover:opacity-95 cursor-pointer"
          >
            Upload Paper
          </button>
        </div>
      </div>
    );
  }

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;
    onSendMessage(paper.id, query);
    setInputQuery('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend();
  };

  const copyToClipboard = (text: string, msgId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(msgId);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const isChatEmpty = !paper.chatHistory || paper.chatHistory.length === 0;

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col h-[calc(100vh-8.5rem)] font-['Poppins'] text-[#2C2C2C]">
      {/* ================= 1. TOP PAPER CONTEXT HEADER ================= */}
      <div className="p-4 sm:p-5 rounded-[24px] bg-white border border-[#FFD8C2] flex items-center justify-between gap-4 shrink-0 shadow-xs mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-[14px] bg-gradient-to-tr from-[#F28C82] to-[#E07A70] text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F28C82] bg-[#FFF3EC] px-2 py-0.5 rounded-full border border-[#FFD8C2]">
                Active Research Context
              </span>
              <span className="text-[10px] font-bold text-gray-400 hidden sm:inline">
                {paper.year} • {paper.fileType}
              </span>
            </div>
            <h2 className="text-sm sm:text-base font-bold text-[#2C2C2C] truncate mt-0.5">
              {paper.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigate('/analysis')}
            className="px-3.5 py-2 rounded-[14px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>View Analysis</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F28C82]" />
          </button>
        </div>
      </div>

      {/* ================= 2. CHAT CONTAINER / SUGGESTED PROMPTS ================= */}
      <div className="flex-1 overflow-y-auto space-y-5 pr-1.5 scroll-smooth">
        {isChatEmpty ? (
          /* ================= WELCOME SUGGESTED PROMPTS GRID (NO BLANK CHAT) ================= */
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-4 space-y-6"
          >
            {/* Banner Header */}
            <div className="p-6 sm:p-8 rounded-[28px] bg-gradient-to-r from-[#FFF3EC] via-[#FFF9F5] to-[#FFE8DB] border border-[#FFD8C2] text-center space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-[18px] bg-white text-[#F28C82] flex items-center justify-center mx-auto shadow-xs border border-[#FFD8C2]">
                <Bot className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-[#2C2C2C]">
                  How can ResearchPilot AI assist you today?
                </h3>
                <p className="text-xs sm:text-sm text-[#3F3F46] max-w-xl mx-auto">
                  Ask any question about <strong className="text-[#2C2C2C]">"{paper.title.slice(0, 45)}..."</strong> or select a prompt shortcut below to get instant AI study insights.
                </p>
              </div>
            </div>

            {/* Suggested Prompt Cards Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F28C82]" />
                  <span>Suggested Prompts & Actions</span>
                </h4>
                <span className="text-[11px] font-semibold text-gray-400">
                  Click any card to start chat
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {suggestedPrompts.map((sp) => {
                  const IconComp = sp.icon;
                  return (
                    <motion.button
                      key={sp.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSend(sp.prompt)}
                      className="p-4 rounded-[22px] bg-white border border-[#FFD8C2] hover:border-[#F28C82] hover:shadow-md transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-9 h-9 rounded-[14px] ${sp.iconBg} ${sp.iconColor} flex items-center justify-center font-bold`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-[#FFF9F5] border border-[#FFD8C2] text-[10px] font-bold text-gray-500">
                          {sp.badge}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-[#2C2C2C] group-hover:text-[#F28C82] transition-colors flex items-center justify-between">
                          <span>{sp.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#F28C82]" />
                        </h5>
                        <p className="text-[11px] text-[#3F3F46] line-clamp-2 leading-relaxed">
                          {sp.description}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================= CHAT HISTORY LOG ================= */
          <div className="space-y-5 py-2">
            {paper.chatHistory.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {/* Assistant Avatar */}
                  {!isUser && (
                    <div className="w-9 h-9 rounded-[14px] bg-gradient-to-tr from-[#F28C82] to-[#E07A70] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs border border-white">
                      <Bot className="w-5 h-5" />
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`max-w-2xl rounded-[24px] p-5 text-xs sm:text-sm leading-relaxed space-y-3 shadow-xs ${
                      isUser
                        ? 'bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white rounded-tr-none'
                        : 'bg-white border border-[#FFD8C2] text-[#2C2C2C] rounded-tl-none'
                    }`}
                  >
                    {/* Message Header */}
                    <div className="flex items-center justify-between gap-4 pb-1 border-b border-black/5">
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isUser ? 'text-white/80' : 'text-[#F28C82]'}`}>
                        {isUser ? 'You' : 'ResearchPilot AI'}
                      </span>
                      <span className={`text-[10px] ${isUser ? 'text-white/70' : 'text-gray-400'}`}>
                        {msg.timestamp}
                      </span>
                    </div>

                    {/* Message Content */}
                    <div className="whitespace-pre-wrap leading-relaxed font-medium">
                      {msg.text}
                    </div>

                    {/* Source Excerpts / Citations */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="pt-2 border-t border-[#FFD8C2]/60 space-y-2">
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#F28C82] flex items-center gap-1">
                          <Quote className="w-3 h-3" />
                          <span>Paper Source Excerpt</span>
                        </div>
                        {msg.citations.map((cite, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-[14px] bg-[#FFF9F5] text-xs text-[#3F3F46] border border-[#FFD8C2]/80 space-y-1"
                          >
                            <span className="font-extrabold text-[#2C2C2C]">
                              {cite.section} (Page {cite.page}):
                            </span>{' '}
                            <span className="italic">"{cite.excerpt}"</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Copy Assistant Message Option */}
                    {!isUser && (
                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => copyToClipboard(msg.text, msg.id)}
                          className="px-2.5 py-1 rounded-[10px] bg-[#FFF9F5] hover:bg-[#FFE8DB] text-gray-500 hover:text-[#2C2C2C] border border-[#FFD8C2] text-[10px] font-bold transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          {copiedMsgId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Text</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* User Avatar */}
                  {isUser && (
                    <div className="w-9 h-9 rounded-[14px] bg-[#FFE8DB] text-[#2C2C2C] flex items-center justify-center font-bold text-sm shrink-0 border border-[#FFD8C2]">
                      <User className="w-5 h-5 text-[#F28C82]" />
                    </div>
                  )}
                </motion.div>
              );
            })}
            <div ref={chatBottomRef} />
          </div>
        )}
      </div>

      {/* ================= 3. SUGGESTED PROMPTS CHIPS BAR (WHEN CHAT HAS MESSAGES) ================= */}
      {!isChatEmpty && (
        <div className="pt-3 pb-1 shrink-0 space-y-1">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 shrink-0 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#F28C82]" />
              Prompts:
            </span>
            {suggestedPrompts.map((sp) => {
              const IconComp = sp.icon;
              return (
                <button
                  key={sp.id}
                  onClick={() => handleSend(sp.prompt)}
                  className="px-3 py-1.5 rounded-[14px] bg-white hover:bg-[#FFF3EC] border border-[#FFD8C2] hover:border-[#F28C82] text-[#2C2C2C] text-xs font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer shadow-2xs flex items-center gap-1.5"
                >
                  <IconComp className="w-3.5 h-3.5 text-[#F28C82]" />
                  <span>{sp.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= 4. MODERN INPUT BOX ================= */}
      <div className="pt-2 shrink-0">
        <form onSubmit={handleFormSubmit} className="relative flex items-center">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder={`Ask AI anything about "${paper.title.slice(0, 35)}..."`}
            className="w-full pl-5 pr-28 py-4 bg-white border border-[#FFD8C2] rounded-[22px] text-xs sm:text-sm text-[#2C2C2C] placeholder-[#3F3F46]/50 focus:outline-none focus:border-[#F28C82] focus:ring-2 focus:ring-[#FFD8C2] shadow-sm font-medium transition-all"
          />
          <div className="absolute right-2.5 flex items-center gap-1.5">
            <button
              type="submit"
              disabled={!inputQuery.trim()}
              className="px-4 py-2.5 rounded-[16px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] hover:from-[#E07A70] hover:to-[#D1695F] disabled:opacity-40 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <span>Ask</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
