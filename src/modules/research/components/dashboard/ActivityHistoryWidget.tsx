import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Upload, MessageSquare, Download, Sparkles, Search, FileText, CheckCircle2 } from 'lucide-react';

interface ActivityItem {
  id: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'upload' | 'chat' | 'export' | 'analysis';
}

interface ActivityHistoryWidgetProps {
  onNavigate: (path: string) => void;
}

export const ActivityHistoryWidget: React.FC<ActivityHistoryWidgetProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');

  const activities: ActivityItem[] = [
    {
      id: 'act-1',
      action: 'Uploaded Document:',
      target: 'Artificial Intelligence in Modern Education (PDF)',
      timestamp: '12 minutes ago',
      type: 'upload',
    },
    {
      id: 'act-2',
      action: 'AI Intelligence Extracted:',
      target: '12-Dimension Synthesis & IEEE Double-Column Verification',
      timestamp: '14 minutes ago',
      type: 'analysis',
    },
    {
      id: 'act-3',
      action: 'Asked Gemini AI:',
      target: '"How does the MoE architecture handle long context recall?"',
      timestamp: '1 hour ago',
      type: 'chat',
    },
    {
      id: 'act-4',
      action: 'Exported Citation Pack:',
      target: 'BibTeX & IEEE citation bundle downloaded for Gemini 1.5 paper',
      timestamp: '3 hours ago',
      type: 'export',
    },
    {
      id: 'act-5',
      action: 'Mastered Viva Defense:',
      target: '5 Hard Viva questions generated & practiced',
      timestamp: 'Yesterday at 4:15 PM',
      type: 'analysis',
    },
  ];

  const filteredActivities = activities.filter(
    (act) =>
      act.action.toLowerCase().includes(search.toLowerCase()) ||
      act.target.toLowerCase().includes(search.toLowerCase())
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'upload':
        return <Upload className="w-4 h-4 text-[#F28C82]" />;
      case 'chat':
        return <MessageSquare className="w-4 h-4 text-blue-500" />;
      case 'export':
        return <Download className="w-4 h-4 text-emerald-500" />;
      default:
        return <Sparkles className="w-4 h-4 text-purple-500" />;
    }
  };

  return (
    <div className="w-full rounded-[24px] bg-white border border-[#FFD8C2] p-6 sm:p-8 shadow-[0_8px_30px_rgba(242,140,130,0.06)] font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[12px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C]">
              Research Activity Audit Log
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              History of paper uploads, AI prompts, citation exports, and flashcard practice.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search history..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-[12px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#F28C82]"
            />
          </div>
          <button
            onClick={() => onNavigate('/history')}
            className="text-xs font-bold text-[#F28C82] hover:underline whitespace-nowrap"
          >
            Full History
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredActivities.map((item) => (
          <div
            key={item.id}
            className="p-3.5 sm:p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2]/60 flex items-start gap-3 transition-all hover:bg-[#FFF3EC]"
          >
            <div className="w-9 h-9 rounded-[12px] bg-white border border-[#FFD8C2] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              {getTypeIcon(item.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#2C2C2C]">{item.action}</span>
                <span className="text-[11px] text-gray-400 shrink-0">{item.timestamp}</span>
              </div>
              <p className="text-xs text-[#3F3F46] font-medium mt-0.5 truncate">{item.target}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
