import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Bot,
  MessageSquare,
  Download,
  Zap,
  HardDrive,
  Award,
  TrendingUp,
  Clock,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { UserStats } from '../../../../types/paper';

interface AnalyticsOverviewProps {
  stats: UserStats;
  totalPapersCount: number;
  favoriteCount: number;
  ieeeCount: number;
}

export const AnalyticsOverview: React.FC<AnalyticsOverviewProps> = ({
  stats,
  totalPapersCount,
  favoriteCount,
  ieeeCount,
}) => {
  const ieeeCompliancePercent = totalPapersCount > 0 ? Math.round((ieeeCount / totalPapersCount) * 100) : 33;

  const statCards = [
    {
      id: 'papers',
      label: 'Papers Analyzed',
      value: totalPapersCount || stats.papersAnalyzed,
      subtext: '+12% from last week',
      icon: FileText,
      badge: 'Active Corpus',
      bgColor: 'bg-[#FFF3EC]',
      borderColor: 'border-[#FFD8C2]',
      textColor: 'text-[#F28C82]',
    },
    {
      id: 'time_saved',
      label: 'Research Time Saved',
      value: '18.5 hrs',
      subtext: '4.2 hrs saved / paper',
      icon: Clock,
      badge: 'Efficiency Gain',
      bgColor: 'bg-[#F0FDF4]',
      borderColor: 'border-emerald-200',
      textColor: 'text-emerald-600',
    },
    {
      id: 'queries',
      label: 'AI Research Queries',
      value: stats.aiQueriesExecuted,
      subtext: '99.4% precision rate',
      icon: MessageSquare,
      badge: 'Gemini Q&A',
      bgColor: 'bg-[#EFF6FF]',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-600',
    },
    {
      id: 'ieee_rate',
      label: 'IEEE Format Compliance',
      value: `${ieeeCompliancePercent}%`,
      subtext: `${ieeeCount} papers verified`,
      icon: Award,
      badge: 'Double-Column',
      bgColor: 'bg-[#FAF5FF]',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 Primary Key Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-6 rounded-[22px] bg-white border ${card.borderColor} shadow-[0_4px_25px_rgba(242,140,130,0.05)] hover:shadow-[0_8px_30px_rgba(242,140,130,0.12)] transition-all duration-300 font-sans flex flex-col justify-between`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-[16px] ${card.bgColor} ${card.textColor} flex items-center justify-center shrink-0 border ${card.borderColor}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${card.bgColor} ${card.textColor} border ${card.borderColor}`}>
                  {card.badge}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                  {card.label}
                </p>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-['Poppins'] text-[#2C2C2C]">
                    {card.value}
                  </h3>
                </div>
                <p className="text-xs font-medium text-emerald-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {card.subtext}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Secondary Progress Bar Gauge Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {/* Token Budget */}
        <div className="p-5 rounded-[20px] bg-white border border-[#FFD8C2] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#2C2C2C] flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#F28C82]" />
              AI Tokens Budget
            </span>
            <span className="text-xs font-semibold text-[#F28C82]">
              {(stats.tokensProcessed / 1000).toFixed(1)}k / 1.5M
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#FFF9F5] border border-[#FFD8C2] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#F28C82] to-[#E07A70] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (stats.tokensProcessed / 1500000) * 100)}%` }}
            />
          </div>
          <p className="text-[11px] text-gray-400 mt-2">
            Remaining quota refuels on 1st of next month
          </p>
        </div>

        {/* Storage Allocation */}
        <div className="p-5 rounded-[20px] bg-white border border-[#FFD8C2] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#2C2C2C] flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-[#F28C82]" />
              Cloud Storage Usage
            </span>
            <span className="text-xs font-semibold text-gray-600">2.4 GB / 10.0 GB</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#FFF9F5] border border-[#FFD8C2] overflow-hidden">
            <div
              className="h-full bg-[#FFBFA3] rounded-full transition-all duration-500"
              style={{ width: '24%' }}
            />
          </div>
          <p className="text-[11px] text-gray-400 mt-2">
            PDF & DOCX vector indexed files
          </p>
        </div>

        {/* Starred Favorites */}
        <div className="p-5 rounded-[20px] bg-white border border-[#FFD8C2] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#2C2C2C] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#F28C82]" />
              Bookmarked Papers
            </span>
            <span className="text-xs font-semibold text-[#F28C82]">{favoriteCount} Bookmarked</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#FFF9F5] border border-[#FFD8C2] overflow-hidden">
            <div
              className="h-full bg-[#F28C82] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (favoriteCount / Math.max(totalPapersCount, 1)) * 100)}%` }}
            />
          </div>
          <p className="text-[11px] text-gray-400 mt-2">
            Quick access research collection
          </p>
        </div>
      </div>
    </div>
  );
};
