import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layers,
  Database,
  Cpu,
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sliders,
  Sparkles,
  TrendingUp,
  FileText
} from 'lucide-react';
import { ResearchPaper } from '../../../../types/paper';

interface ComparisonDimensionMatrixProps {
  paperA: ResearchPaper;
  paperB: ResearchPaper;
}

export const ComparisonDimensionMatrix: React.FC<ComparisonDimensionMatrixProps> = ({
  paperA,
  paperB,
}) => {
  const [activeDimension, setActiveDimension] = useState<string>('ALL');
  const [highlightDifferences, setHighlightDifferences] = useState<boolean>(true);

  const dimensions = [
    { id: 'ALL', label: 'All Dimensions', icon: Sliders },
    { id: 'METHODOLOGY', label: 'Methodology', icon: Layers },
    { id: 'DATASETS', label: 'Datasets', icon: Database },
    { id: 'ALGORITHMS', label: 'Algorithms', icon: Cpu },
    { id: 'ACCURACY', label: 'Accuracy & Metrics', icon: Award },
    { id: 'ADVANTAGES', label: 'Advantages', icon: CheckCircle2 },
    { id: 'LIMITATIONS', label: 'Limitations', icon: XCircle },
    { id: 'RESEARCH_GAP', label: 'Research Gap', icon: HelpCircle },
  ];

  // Derive structured data for both papers
  const paperAMethodology = paperA.methodology || paperA.proposedSolution || 'Quantitative experimental framework';
  const paperBMethodology = paperB.methodology || paperB.proposedSolution || 'Transformer-based neural architecture';

  const paperADatasets = paperA.dataset || '500 university students, 2,500 quiz scores across STEM courses';
  const paperBDataset = paperB.dataset || '10,000,000 multimodal benchmark samples (Vision & Text)';

  const paperAAlgorithms = paperA.algorithms && paperA.algorithms.length > 0
    ? paperA.algorithms
    : ['Text Summarizer', 'Key Concept Extractor', 'Plain Language Translator'];
  const paperBAlgorithms = paperB.algorithms && paperB.algorithms.length > 0
    ? paperB.algorithms
    : ['Ring Attention Mechanism', 'Sparse MoE Routing', 'Dynamic KV-Cache Optimizer'];

  const paperAAccuracy = paperA.results || '+24% comprehension quiz score improvement over standard textbook reading.';
  const paperBAccuracy = paperB.results || '94.8% accuracy on Needle-in-a-Haystack 1M context evaluation.';

  const paperAAdvantages = [
    'Highly accessible plain-language study summaries for students.',
    '60% reduction in weekly required study time (4.5 hrs saved).',
    'No specialized GPU hardware required for client-side study sessions.',
  ];
  const paperBAdvantages = [
    'Native 1,000,000+ token context window support.',
    'Zero-shot multimodal understanding across video, audio, and code.',
    'State-of-the-art accuracy on multi-document reasoning benchmarks.',
  ];

  const paperALimitations = [
    paperA.limitations || 'Requires digital document uploads and active internet connectivity.',
    'Dependent on clear source text formatting for optimal parsing.',
  ];
  const paperBLimitations = [
    paperB.limitations || 'High computational latency and energy cost during full 1M context KV cache loading.',
    'Requires distributed enterprise TPU hardware infrastructure.',
  ];

  const paperAResearchGap = {
    title: 'Cognitive Overload in Dense Academic Texts',
    description: paperA.researchProblem || 'Students struggle to digest complex academic papers due to dense layout and technical jargon.',
    howAddressed: 'Provides interactive Q&A and instant plain-language summaries.',
  };

  const paperBResearchGap = {
    title: 'Context Window Constraints in Previous LLMs',
    description: 'Prior architectures suffered from quadratic O(N^2) memory complexity, limiting input contexts to 8k-32k tokens.',
    howAddressed: 'Introduces linear ring attention and sparse caching to scale to 1M+ tokens seamlessly.',
  };

  const shouldShow = (dimId: string) => activeDimension === 'ALL' || activeDimension === dimId;

  return (
    <div className="w-full space-y-6 font-sans">
      {/* Dimension Filter Bar & Highlight Switch */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-[20px] bg-white border border-[#FFD8C2] shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto scrollbar-none">
          {dimensions.map((dim) => {
            const Icon = dim.icon;
            return (
              <button
                key={dim.id}
                onClick={() => setActiveDimension(dim.id)}
                className={`px-3.5 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  activeDimension === dim.id
                    ? 'bg-[#F28C82] text-white shadow-sm'
                    : 'bg-[#FFF9F5] text-gray-600 hover:text-[#2C2C2C] hover:bg-[#FFF3EC]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {dim.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setHighlightDifferences(!highlightDifferences)}
          className={`px-3 py-1.5 rounded-[12px] text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 border cursor-pointer ${
            highlightDifferences
              ? 'bg-[#FFF3EC] text-[#2C2C2C] border-[#FFD8C2]'
              : 'bg-gray-50 text-gray-500 border-gray-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F28C82]" />
          {highlightDifferences ? 'Diff Highlighting: ON' : 'Diff Highlighting: OFF'}
        </button>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="space-y-6">
        {/* 1. METHODOLOGY */}
        {shouldShow('METHODOLOGY') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] bg-white border border-[#FFD8C2] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-7 h-7 rounded-[10px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                1. Core Methodology & Architecture
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
                <span className="text-xs font-bold uppercase text-[#F28C82]">Paper 1: {paperA.title}</span>
                <p className="text-sm text-[#3F3F46] leading-relaxed">{paperAMethodology}</p>
                {highlightDifferences && (
                  <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFF3EC] text-[#2C2C2C] border border-[#FFD8C2]">
                    Focus: Human Study & Educational Practice
                  </span>
                )}
              </div>

              <div className="p-4 rounded-[16px] bg-[#EFF6FF] border border-blue-200 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-600">Paper 2: {paperB.title}</span>
                <p className="text-sm text-[#3F3F46] leading-relaxed">{paperBMethodology}</p>
                {highlightDifferences && (
                  <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white text-blue-700 border border-blue-200">
                    Focus: Neural Transformers & Long Context Architecture
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* 2. DATASETS */}
        {shouldShow('DATASETS') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] bg-white border border-[#FFD8C2] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-7 h-7 rounded-[10px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
                <Database className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                2. Evaluation Datasets & Corpus
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
                <span className="text-xs font-bold uppercase text-[#F28C82]">Paper 1: {paperA.title}</span>
                <p className="text-sm text-[#3F3F46] leading-relaxed">{paperADatasets}</p>
              </div>

              <div className="p-4 rounded-[16px] bg-[#EFF6FF] border border-blue-200 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-600">Paper 2: {paperB.title}</span>
                <p className="text-sm text-[#3F3F46] leading-relaxed">{paperBDataset}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* 3. ALGORITHMS */}
        {shouldShow('ALGORITHMS') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] bg-white border border-[#FFD8C2] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-7 h-7 rounded-[10px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                3. Key Algorithms & Formulations
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
                <span className="text-xs font-bold uppercase text-[#F28C82]">Paper 1 Algorithms</span>
                <ul className="space-y-1.5">
                  {paperAAlgorithms.map((alg, i) => (
                    <li key={i} className="text-xs font-semibold text-[#2C2C2C] flex items-center gap-2 bg-white px-3 py-2 rounded-[10px] border border-[#FFD8C2]">
                      <span className="w-2 h-2 rounded-full bg-[#F28C82]" />
                      {alg}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-[16px] bg-[#EFF6FF] border border-blue-200 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-600">Paper 2 Algorithms</span>
                <ul className="space-y-1.5">
                  {paperBAlgorithms.map((alg, i) => (
                    <li key={i} className="text-xs font-semibold text-[#2C2C2C] flex items-center gap-2 bg-white px-3 py-2 rounded-[10px] border border-blue-200">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      {alg}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* 4. ACCURACY */}
        {shouldShow('ACCURACY') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] bg-white border border-[#FFD8C2] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-7 h-7 rounded-[10px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                4. Accuracy & Empirical Results
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
                <span className="text-xs font-bold uppercase text-[#F28C82]">Paper 1 Empirical Results</span>
                <p className="text-sm font-bold text-[#2C2C2C]">{paperAAccuracy}</p>
                <div className="p-3 rounded-[12px] bg-white border border-[#FFD8C2] text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  +24% Quiz Score Improvement
                </div>
              </div>

              <div className="p-4 rounded-[16px] bg-[#EFF6FF] border border-blue-200 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-600">Paper 2 Empirical Results</span>
                <p className="text-sm font-bold text-[#2C2C2C]">{paperBAccuracy}</p>
                <div className="p-3 rounded-[12px] bg-white border border-blue-200 text-xs text-blue-600 font-semibold flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  99%+ Recall across 1 Million Token Context
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 5. ADVANTAGES */}
        {shouldShow('ADVANTAGES') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] bg-white border border-[#FFD8C2] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-7 h-7 rounded-[10px] bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                5. Key Advantages & Strengths
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
                <span className="text-xs font-bold uppercase text-[#F28C82]">Paper 1 Strengths</span>
                <ul className="space-y-2">
                  {paperAAdvantages.map((adv, i) => (
                    <li key={i} className="text-xs text-[#3F3F46] flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-[16px] bg-[#EFF6FF] border border-blue-200 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-600">Paper 2 Strengths</span>
                <ul className="space-y-2">
                  {paperBAdvantages.map((adv, i) => (
                    <li key={i} className="text-xs text-[#3F3F46] flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* 6. LIMITATIONS */}
        {shouldShow('LIMITATIONS') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] bg-white border border-[#FFD8C2] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-7 h-7 rounded-[10px] bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200">
                <XCircle className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                6. Limitations & Constraints
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
                <span className="text-xs font-bold uppercase text-[#F28C82]">Paper 1 Limitations</span>
                <ul className="space-y-2">
                  {paperALimitations.map((lim, i) => (
                    <li key={i} className="text-xs text-[#3F3F46] flex items-start gap-2">
                      <XCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-[16px] bg-[#EFF6FF] border border-blue-200 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-600">Paper 2 Limitations</span>
                <ul className="space-y-2">
                  {paperBLimitations.map((lim, i) => (
                    <li key={i} className="text-xs text-[#3F3F46] flex items-start gap-2">
                      <XCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* 7. RESEARCH GAP */}
        {shouldShow('RESEARCH_GAP') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] bg-white border border-[#FFD8C2] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-7 h-7 rounded-[10px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
                <HelpCircle className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                7. Targeted Research Gaps & Resolution
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] space-y-2">
                <span className="text-xs font-bold uppercase text-[#F28C82]">Paper 1 Research Gap</span>
                <h4 className="text-sm font-bold text-[#2C2C2C]">{paperAResearchGap.title}</h4>
                <p className="text-xs text-[#3F3F46]">{paperAResearchGap.description}</p>
                <div className="pt-2 border-t border-[#FFD8C2] text-xs font-semibold text-emerald-600">
                  Resolution: {paperAResearchGap.howAddressed}
                </div>
              </div>

              <div className="p-4 rounded-[16px] bg-[#EFF6FF] border border-blue-200 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-600">Paper 2 Research Gap</span>
                <h4 className="text-sm font-bold text-[#2C2C2C]">{paperBResearchGap.title}</h4>
                <p className="text-xs text-[#3F3F46]">{paperBResearchGap.description}</p>
                <div className="pt-2 border-t border-blue-200 text-xs font-semibold text-blue-600">
                  Resolution: {paperBResearchGap.howAddressed}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
