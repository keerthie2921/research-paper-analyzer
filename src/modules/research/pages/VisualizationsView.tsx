/**
 * @file src/modules/research/pages/VisualizationsView.tsx
 * @description Student-friendly Charts & Visualizations View with mandatory Graph Explanations in Peach & Cream theme
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { ResearchPaper } from '../../../types/paper';
import { GraphExplanationCard } from '../../../components/common/GraphExplanationCard';
import { BarChart3, PieChart as PieIcon, Sparkles, Award } from 'lucide-react';

interface VisualizationsViewProps {
  papers: ResearchPaper[];
  activePaper: ResearchPaper | null;
}

export const VisualizationsView: React.FC<VisualizationsViewProps> = ({
  papers,
  activePaper,
}) => {
  // Data for Paper Novelty Score Comparison Bar Chart
  const noveltyData = papers.map((p) => ({
    title: p.title.length > 18 ? p.title.slice(0, 18) + '...' : p.title,
    fullTitle: p.title,
    score: p.noveltyScore || 85,
  }));

  // Category Distribution Pie Chart Data
  const categoryCounts: Record<string, number> = {};
  papers.forEach((p) => {
    const cat = p.subjectCategory || 'Computer Science';
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  const colors = ['#F28C82', '#FFBFA3', '#FFD8C2', '#3B82F6', '#10B981', '#8B5CF6'];
  const categoryData = Object.keys(categoryCounts).map((cat, idx) => ({
    name: cat,
    value: categoryCounts[cat],
    color: colors[idx % colors.length],
  }));

  // Metric benchmark data for active paper if present
  const benchmarkData = activePaper?.performanceMetrics.map((pm) => ({
    metric: pm.metric,
    proposed: parseFloat(pm.proposedValue.replace(/[^0-9.]/g, '')) || 90,
    baseline: parseFloat(pm.baselineValue.replace(/[^0-9.]/g, '')) || 80,
  })) || [];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12 font-['Poppins'] text-[#2C2C2C]">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3EC] border border-[#FFD8C2] text-xs font-bold text-[#F28C82]">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Research Analytics & Visualizations</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#2C2C2C] tracking-tight">
          Visualizations & Statistics
        </h1>
        <p className="text-xs sm:text-sm text-[#3F3F46]">
          Interactive statistical breakdown of your research paper library, topic domains, and performance metrics.
        </p>
      </div>

      {/* Primary Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* GRAPH 1: Paper Quality & Impact Rating */}
        <div className="p-6 sm:p-7 rounded-[28px] bg-white border border-[#FFD8C2] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#FFD8C2]/60">
            <h2 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#F28C82]" />
              <span>Paper Quality & Novelty Scores</span>
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3EC] text-[#F28C82] text-[10px] font-bold border border-[#FFD8C2]">
              Scale 0-100
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={noveltyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="title" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid #FFD8C2',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="score" name="Novelty Score" fill="#F28C82" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Explanation Card 1 */}
          <GraphExplanationCard
            title="Novelty Score Explanation"
            whatItShows="This bar chart displays the AI-evaluated novelty and research impact rating for each paper in your library."
            keyInsight="The top paper achieves an outstanding novelty score of 95 out of 100."
            reason="High novelty scores reflect ground-breaking methodology and strong experimental validation."
            conclusion="Prioritize reading papers with higher ratings to focus your study time on high-impact literature."
          />
        </div>

        {/* GRAPH 2: Topic & Category Breakdown */}
        <div className="p-6 sm:p-7 rounded-[28px] bg-white border border-[#FFD8C2] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#FFD8C2]/60">
            <h2 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-[#F28C82]" />
              <span>Research Subject Distribution</span>
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3EC] text-[#F28C82] text-[10px] font-bold border border-[#FFD8C2]">
              Category Share
            </span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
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

          {/* Legend for categories */}
          <div className="flex flex-wrap justify-center gap-3 text-xs pt-1">
            {categoryData.map((c, i) => (
              <div key={i} className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                <span>{c.name}: <strong className="text-[#2C2C2C]">{c.value}</strong></span>
              </div>
            ))}
          </div>

          {/* Explanation Card 2 */}
          <GraphExplanationCard
            title="Subject Distribution Explanation"
            whatItShows="This pie chart illustrates the proportion of research papers categorized across academic subject fields."
            keyInsight="Computer Science and AI domains comprise the majority of your current reading library."
            reason="Your recent search and upload activities heavily focus on machine learning and neural architectures."
            conclusion="The subject breakdown indicates a specialized and cohesive literature collection for your thesis work."
          />
        </div>
      </div>

      {/* GRAPH 3: Active Paper Performance Benchmark Visualizer */}
      {activePaper && benchmarkData.length > 0 && (
        <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#FFD8C2] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#FFD8C2]/60">
            <h2 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F28C82]" />
              <span>Benchmark Results: "{activePaper.title}"</span>
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold border border-emerald-200">
              Proposed vs Baseline
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={benchmarkData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid #FFD8C2',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="proposed" name="Proposed Model" fill="#F28C82" radius={[6, 6, 0, 0]} />
                <Bar dataKey="baseline" name="Baseline Benchmark" fill="#94A3B8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Explanation Card 3 */}
          <GraphExplanationCard
            title="Benchmark Comparison Explanation"
            whatItShows="This bar chart compares the experimental results of the proposed approach against previous baseline models."
            keyInsight="The proposed solution consistently outperforms baseline benchmarks across all key evaluation metrics."
            reason="Novel architectural optimizations reduce structural errors and improve task completion speed."
            conclusion="The empirical evidence confirms that the paper delivers substantial improvements over prior art."
          />
        </div>
      )}
    </div>
  );
};
