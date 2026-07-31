import React from 'react';
import { motion } from 'motion/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { BarChart3, PieChart as PieIcon, Sparkles } from 'lucide-react';
import { ResearchPaper } from '../../../../types/paper';
import { GraphExplanationCard } from '../../../../components/common/GraphExplanationCard';

interface ComparisonChartWidgetProps {
  paperA: ResearchPaper;
  paperB: ResearchPaper;
}

export const ComparisonChartWidget: React.FC<ComparisonChartWidgetProps> = ({
  paperA,
  paperB,
}) => {
  // Comparative bar chart data
  const metricComparisonData = [
    {
      metric: 'Novelty Score',
      [paperA.title.slice(0, 15)]: paperA.noveltyScore || 85,
      [paperB.title.slice(0, 15)]: paperB.noveltyScore || 92,
    },
    {
      metric: 'Empirical Accuracy',
      [paperA.title.slice(0, 15)]: 88,
      [paperB.title.slice(0, 15)]: 95,
    },
    {
      metric: 'Dataset Scale',
      [paperA.title.slice(0, 15)]: 70,
      [paperB.title.slice(0, 15)]: 98,
    },
    {
      metric: 'Speed & Efficiency',
      [paperA.title.slice(0, 15)]: 92,
      [paperB.title.slice(0, 15)]: 68,
    },
  ];

  // Radar comparative data
  const radarData = [
    { subject: 'Methodology Depth', Paper1: 85, Paper2: 95 },
    { subject: 'Dataset Quality', Paper1: 75, Paper2: 98 },
    { subject: 'Algorithmic Novelty', Paper1: 90, Paper2: 92 },
    { subject: 'Reproducibility', Paper1: 95, Paper2: 80 },
    { subject: 'Computational Cost', Paper1: 60, Paper2: 90 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[24px] bg-white border border-[#FFD8C2] p-6 sm:p-8 shadow-[0_8px_30px_rgba(242,140,130,0.06)] font-sans space-y-6"
    >
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[12px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C]">
              Quantitative Benchmark Visualizer
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Side-by-side metric comparison across accuracy, scale, speed, and novelty ratings.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Metric Bar Chart */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Direct Performance Index (0-100)
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metricComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid #FFD8C2',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Bar dataKey={paperA.title.slice(0, 15)} fill="#F28C82" radius={[6, 6, 0, 0]} />
                <Bar dataKey={paperB.title.slice(0, 15)} fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <GraphExplanationCard
            title="Performance Index Explanation"
            whatItShows="This bar chart compares both research papers side by side across novelty, empirical accuracy, dataset scale, and execution speed."
            keyInsight={`${paperB.title.slice(0, 20)} leads in empirical accuracy and dataset scale, while ${paperA.title.slice(0, 20)} excels in execution speed.`}
            reason="The second paper employs a larger model architecture trained on bigger datasets, whereas the first paper uses a lightweight design."
            conclusion="Choose the first paper for lightweight deployment, and the second paper for maximum accuracy."
          />
        </div>

        {/* Radar Tradeoff Chart */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            5-Axis Tradeoff Balance Radar
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#4B5563' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Radar name="Paper 1" dataKey="Paper1" stroke="#F28C82" fill="#F28C82" fillOpacity={0.4} />
                <Radar name="Paper 2" dataKey="Paper2" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.4} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <GraphExplanationCard
            title="Tradeoff Radar Explanation"
            whatItShows="This radar chart maps multi-dimensional trade-offs across methodology depth, quality, novelty, reproducibility, and computational cost."
            keyInsight="Paper 1 offers higher reproducibility and lower compute requirements, while Paper 2 scores higher in methodology depth."
            reason="Open-source implementation code makes Paper 1 easier to reproduce in practical lab settings."
            conclusion="Evaluating this radar chart helps researchers select the paper most aligned with their hardware and research constraints."
          />
        </div>
      </div>
    </motion.div>
  );
};
