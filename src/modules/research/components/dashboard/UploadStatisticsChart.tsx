import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { BarChart3, PieChart as PieIcon, TrendingUp, Calendar, Layers } from 'lucide-react';
import { GraphExplanationCard } from '../../../../components/common/GraphExplanationCard';

export const UploadStatisticsChart: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'volume' | 'domains' | 'formats'>('volume');

  // Weekly upload activity data
  const uploadVolumeData = [
    { day: 'Mon', pdf: 4, docx: 2, ieee: 1 },
    { day: 'Tue', pdf: 7, docx: 3, ieee: 4 },
    { day: 'Wed', pdf: 5, docx: 4, ieee: 2 },
    { day: 'Thu', pdf: 12, docx: 6, ieee: 8 },
    { day: 'Fri', pdf: 9, docx: 5, ieee: 5 },
    { day: 'Sat', pdf: 6, docx: 2, ieee: 3 },
    { day: 'Sun', pdf: 8, docx: 3, ieee: 4 },
  ];

  // Domain breakdown pie chart data
  const domainData = [
    { name: 'AI & Machine Learning', value: 42, color: '#F28C82' },
    { name: 'Large Language Models', value: 28, color: '#FFBFA3' },
    { name: 'Computer Vision & CVPR', value: 15, color: '#FFD8C2' },
    { name: 'Educational Tech', value: 10, color: '#6EE7B7' },
    { name: 'Quantum & Systems', value: 5, color: '#93C5FD' },
  ];

  // Format comparison bar chart data
  const formatData = [
    { format: 'PDF Standard', count: 18, avgTime: '1.2s', color: '#F28C82' },
    { format: 'IEEE Double-Column', count: 12, avgTime: '1.4s', color: '#FFBFA3' },
    { format: 'DOCX Manuscript', count: 8, avgTime: '0.9s', color: '#FFD8C2' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full rounded-[24px] bg-white border border-[#FFD8C2] p-6 sm:p-8 shadow-[0_8px_30px_rgba(242,140,130,0.06)] font-sans"
    >
      {/* Header with Switcher Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-[12px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h3 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C]">
              Upload & Synthesis Analytics
            </h3>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Real-time tracking of document uploads, format classifications, and domain themes.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-[#FFF9F5] p-1 rounded-[16px] border border-[#FFD8C2]">
          <button
            onClick={() => setActiveTab('volume')}
            className={`px-3 py-1.5 rounded-[12px] text-xs font-semibold transition-all ${
              activeTab === 'volume'
                ? 'bg-[#F28C82] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#2C2C2C]'
            }`}
          >
            Upload Volume
          </button>
          <button
            onClick={() => setActiveTab('domains')}
            className={`px-3 py-1.5 rounded-[12px] text-xs font-semibold transition-all ${
              activeTab === 'domains'
                ? 'bg-[#F28C82] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#2C2C2C]'
            }`}
          >
            Research Domains
          </button>
          <button
            onClick={() => setActiveTab('formats')}
            className={`px-3 py-1.5 rounded-[12px] text-xs font-semibold transition-all ${
              activeTab === 'formats'
                ? 'bg-[#F28C82] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#2C2C2C]'
            }`}
          >
            File Formats
          </button>
        </div>
      </div>

      {/* Chart View Content */}
      <div className="h-72 w-full">
        {activeTab === 'volume' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={uploadVolumeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPdf" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F28C82" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#F28C82" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorIeee" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFBFA3" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#FFBFA3" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid #FFD8C2',
                  boxShadow: '0 8px 25px rgba(242,140,130,0.15)',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Area type="monotone" dataKey="pdf" name="PDF Papers" stroke="#F28C82" fillOpacity={1} fill="url(#colorPdf)" strokeWidth={2} />
              <Area type="monotone" dataKey="ieee" name="IEEE Formatted" stroke="#FFBFA3" fillOpacity={1} fill="url(#colorIeee)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'domains' && (
          <div className="h-full flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="w-full sm:w-1/2 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={domainData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {domainData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '12px',
                      border: '1px solid #FFD8C2',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full sm:w-1/2 space-y-2">
              {domainData.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="font-semibold text-[#2C2C2C]">{d.name}</span>
                  </div>
                  <span className="font-bold text-gray-500">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'formats' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={formatData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="format" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid #FFD8C2',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="count" name="Documents Processed" fill="#F28C82" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Graph Explanation Cards */}
      {activeTab === 'volume' && (
        <GraphExplanationCard
          title="Upload Volume Graph Explanation"
          whatItShows="This chart tracks daily research paper uploads for PDF and IEEE document formats over the past week."
          keyInsight="Thursday had the highest activity with 12 PDF papers and 8 IEEE papers processed."
          reason="Students process more documents right before assignment deadlines and weekend research sessions."
          conclusion="Upload volume peaks midweek, demonstrating steady engagement throughout academic working days."
        />
      )}

      {activeTab === 'domains' && (
        <GraphExplanationCard
          title="Research Domains Graph Explanation"
          whatItShows="This pie chart illustrates the percentage breakdown of papers across research fields in your library."
          keyInsight="AI & Machine Learning is the dominant category, representing 42% of all analyzed papers."
          reason="Most current academic coursework focuses on modern artificial intelligence and large language models."
          conclusion="Your paper collection is strongly focused on cutting-edge computer science and AI research."
        />
      )}

      {activeTab === 'formats' && (
        <GraphExplanationCard
          title="File Formats Graph Explanation"
          whatItShows="This bar chart compares document processing volume and parsing efficiency across file types."
          keyInsight="Standard PDF papers make up the largest share with 18 processed documents."
          reason="PDF is the universal publication standard across arXiv and major research conferences."
          conclusion="The system efficiently parses all document formats with sub-second extraction times."
        />
      )}
    </motion.div>
  );
};
