/**
 * @file src/modules/research/pages/HistoryView.tsx
 * @description Activity and Analysis History View for ResearchPilot AI
 */

import React from 'react';
import { Clock, FileText, MessageSquare, Download, CheckCircle, ArrowRight } from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';

interface HistoryViewProps {
  papers: ResearchPaper[];
  onNavigate: (path: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ papers, onNavigate }) => {
  const historyEvents = [
    {
      id: '1',
      title: 'Analyzed Research Paper',
      subtitle: papers[0]?.title || 'Attention Is All You Need',
      type: 'analysis',
      time: '10 minutes ago',
      icon: <FileText className="h-5 w-5 text-[#F28C82]" />,
    },
    {
      id: '2',
      title: 'Asked AI Question',
      subtitle: '"Can you explain the main idea in 2 simple sentences?"',
      type: 'chat',
      time: '1 hour ago',
      icon: <MessageSquare className="h-5 w-5 text-[#F28C82]" />,
    },
    {
      id: '3',
      title: 'Downloaded Citations Report',
      subtitle: 'APA & BibTeX format exported',
      type: 'export',
      time: '3 hours ago',
      icon: <Download className="h-5 w-5 text-[#F28C82]" />,
    },
    {
      id: '4',
      title: 'Uploaded New PDF Paper',
      subtitle: papers[1]?.title || 'Deep Residual Learning for Image Recognition',
      type: 'upload',
      time: 'Yesterday',
      icon: <CheckCircle className="h-5 w-5 text-[#F28C82]" />,
    },
  ];

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE8DB] text-[#2C2C2C] text-[13px] font-semibold">
          <Clock className="h-4 w-4 text-[#F28C82]" />
          <span>Activity Log</span>
        </div>
        <h1 className="text-[32px] font-bold text-[#2C2C2C] tracking-tight">
          Analysis & Chat History
        </h1>
        <p className="text-[15px] text-[#3F3F46]">
          Timeline of your uploaded files, AI queries, and exported reports.
        </p>
      </div>

      {/* Timeline List */}
      <div className="space-y-4">
        {historyEvents.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#FFD8C2]/80 shadow-[0_4px_25px_rgba(242,140,130,0.06)] flex items-center justify-between gap-4 hover:bg-[#FFE8DB]/30 transition-all"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-[16px] font-bold text-[#2C2C2C]">{item.title}</h3>
                <p className="text-[14px] text-[#3F3F46]/80 truncate">{item.subtitle}</p>
                <span className="text-[12px] text-[#3F3F46]/60 mt-0.5 block">{item.time}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('/insights')}
              className="px-4 py-2 rounded-[14px] bg-[#FFE8DB] hover:bg-[#FFD8C2] text-[#2C2C2C] text-[13px] font-semibold flex items-center gap-1.5 flex-shrink-0 transition-colors"
            >
              <span>View</span>
              <ArrowRight className="h-4 w-4 text-[#F28C82]" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
