import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Download, FileCode, FileText } from 'lucide-react';
import { ResearchPaper } from '../../../../types/paper';

interface ComparisonExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  paperA: ResearchPaper;
  paperB: ResearchPaper;
}

export const ComparisonExportModal: React.FC<ComparisonExportModalProps> = ({
  isOpen,
  onClose,
  paperA,
  paperB,
}) => {
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  if (!isOpen) return null;

  const markdownTable = `
# Comparative Research Paper Analysis

| Dimension | Paper 1: ${paperA.title} | Paper 2: ${paperB.title} |
| :--- | :--- | :--- |
| **Year & Venue** | ${paperA.year} (${paperA.venue}) | ${paperB.year} (${paperB.venue}) |
| **Novelty Score** | ${paperA.noveltyScore}/100 | ${paperB.noveltyScore}/100 |
| **Methodology** | ${paperA.methodology || paperA.proposedSolution} | ${paperB.methodology || paperB.proposedSolution} |
| **Datasets** | ${paperA.dataset || 'Standard Evaluation Set'} | ${paperB.dataset || 'Benchmark Dataset Suite'} |
| **Algorithms** | ${paperA.algorithms?.join(', ') || 'N/A'} | ${paperB.algorithms?.join(', ') || 'N/A'} |
| **Accuracy / Results** | ${paperA.results} | ${paperB.results} |
| **Key Limitation** | ${paperA.limitations} | ${paperB.limitations} |
`;

  const latexTable = `
\\begin{table*}[t]
\\centering
\\caption{Head-to-Head Comparative Matrix}
\\begin{tabular}{p{0.2\\textwidth} p{0.35\\textwidth} p{0.35\\textwidth}}
\\hline
\\textbf{Dimension} & \\textbf{Paper 1: ${paperA.title}} & \\textbf{Paper 2: ${paperB.title}} \\\\
\\hline
Novelty Score & ${paperA.noveltyScore}/100 & ${paperB.noveltyScore}/100 \\\\
Methodology & ${paperA.proposedSolution} & ${paperB.proposedSolution} \\\\
Results & ${paperA.results} & ${paperB.results} \\\\
\\hline
\\end{tabular}
\\end{table*}
`;

  const handleCopy = (text: string, formatName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(formatName);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  const handleDownloadMarkdown = () => {
    const element = document.createElement('a');
    const file = new Blob([markdownTable], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `Paper_Comparison_${paperA.id}_vs_${paperB.id}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-2xl bg-white rounded-[24px] border border-[#FFD8C2] shadow-2xl p-6 sm:p-8 space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-[12px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center shrink-0">
                <Download className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C]">
                Export Comparative Report
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Export Options */}
          <div className="space-y-4">
            {/* Markdown */}
            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-5 h-5 text-[#F28C82] shrink-0" />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#2C2C2C]">Markdown Summary Table</h4>
                  <p className="text-xs text-gray-500 truncate">Formatted for GitHub, Notion, or Obsidian</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleCopy(markdownTable, 'md')}
                  className="px-3 py-1.5 rounded-[10px] bg-white border border-[#FFD8C2] text-xs font-bold text-[#2C2C2C] hover:bg-[#FFF3EC] flex items-center gap-1"
                >
                  {copiedFormat === 'md' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
                  {copiedFormat === 'md' ? 'Copied' : 'Copy'}
                </button>
                <button
                  onClick={handleDownloadMarkdown}
                  className="px-3.5 py-1.5 rounded-[10px] bg-[#F28C82] text-white text-xs font-bold hover:bg-[#E07A70] flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>
            </div>

            {/* LaTeX IEEE */}
            <div className="p-4 rounded-[18px] bg-[#EFF6FF] border border-blue-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <FileCode className="w-5 h-5 text-blue-500 shrink-0" />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#2C2C2C]">IEEE LaTeX Side-by-Side Code</h4>
                  <p className="text-xs text-gray-500 truncate">Ready for Overleaf academic paper submission</p>
                </div>
              </div>
              <button
                onClick={() => handleCopy(latexTable, 'tex')}
                className="px-3.5 py-1.5 rounded-[10px] bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 flex items-center gap-1"
              >
                {copiedFormat === 'tex' ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedFormat === 'tex' ? 'Copied LaTeX' : 'Copy LaTeX'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
