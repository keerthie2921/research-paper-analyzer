/**
 * @file src/modules/research/pages/ExportsView.tsx
 * @description Advanced Export Module for PDF, DOCX, Markdown, PowerPoint, and JSON with Frontend/Backend Architectural Explanations
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Download,
  FileText,
  FileCode,
  FileSpreadsheet,
  Presentation,
  CheckCircle2,
  Copy,
  Check,
  Server,
  Code2,
  Sparkles,
  Layers,
  Award,
  Zap,
  Info
} from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';
import {
  exportToPDF,
  exportToDOCX,
  exportToMarkdown,
  exportToPPTX,
  exportToJSON
} from '../services/exportService';

interface ExportsViewProps {
  papers: ResearchPaper[];
  activePaper: ResearchPaper | null;
}

export const ExportsView: React.FC<ExportsViewProps> = ({
  papers,
  activePaper,
}) => {
  const [selectedPaperId, setSelectedPaperId] = useState<string>(
    activePaper?.id || papers[0]?.id || ''
  );
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'exporter' | 'architecture'>('exporter');

  if (papers.length === 0) {
    return (
      <div className="p-12 text-center space-y-5 max-w-lg mx-auto rounded-[32px] bg-white border border-[#FFD8C2] shadow-sm my-12 font-['Poppins']">
        <div className="w-16 h-16 rounded-full bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center mx-auto border border-[#FFD8C2]">
          <Download className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-black text-[#2C2C2C]">No Downloads Available</h2>
          <p className="text-xs text-[#3F3F46]">
            Upload a research paper first to export reports, summaries, presentations, and raw data.
          </p>
        </div>
      </div>
    );
  }

  const selectedPaper = papers.find((p) => p.id === selectedPaperId) || papers[0];

  const handleDownload = async (format: 'pdf' | 'docx' | 'md' | 'pptx' | 'json') => {
    if (!selectedPaper) return;

    try {
      if (format === 'pdf') {
        exportToPDF(selectedPaper);
        setDownloadSuccess(`${selectedPaper.id}_Research_Report.pdf`);
      } else if (format === 'docx') {
        await exportToDOCX(selectedPaper);
        setDownloadSuccess(`${selectedPaper.id}_Research_Report.docx`);
      } else if (format === 'md') {
        exportToMarkdown(selectedPaper);
        setDownloadSuccess(`${selectedPaper.id}_Research_Summary.md`);
      } else if (format === 'pptx') {
        exportToPPTX(selectedPaper);
        setDownloadSuccess(`${selectedPaper.id}_Research_Presentation.pptx`);
      } else if (format === 'json') {
        exportToJSON(selectedPaper, `${selectedPaper.id}_Data_Backup.json`);
        setDownloadSuccess(`${selectedPaper.id}_Data_Backup.json`);
      }
    } catch (err) {
      console.error('Export generation error:', err);
    }

    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  const combinedBibtex = papers.map((p) => p.citations?.bibtex || p.citations?.apa).join('\n\n');

  const handleCopyCitations = () => {
    navigator.clipboard.writeText(combinedBibtex);
    setCopiedFormat('citations');
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto font-sans pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3EC] text-[#2C2C2C] text-xs font-bold mb-2 border border-[#FFD8C2]">
            <Download className="h-3.5 w-3.5 text-[#F28C82]" />
            <span>Multi-Format Research Exporter</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-['Poppins'] text-[#2C2C2C] tracking-tight">
            Export & Downloads Hub
          </h1>
          <p className="text-sm text-[#3F3F46] mt-1">
            Export academic papers, 12-dimension synthesis reports, presentations, and raw JSON data across 5 formats.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-[#FFF9F5] p-1.5 rounded-[18px] border border-[#FFD8C2]">
          <button
            onClick={() => setActiveTab('exporter')}
            className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'exporter'
                ? 'bg-[#F28C82] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#2C2C2C]'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            Format Exporter
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'architecture'
                ? 'bg-[#F28C82] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#2C2C2C]'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            Backend & Frontend Docs
          </button>
        </div>
      </div>

      {/* Download Success Banner */}
      {downloadSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-[20px] bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2 shadow-sm"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>Successfully generated and downloaded "{downloadSuccess}"!</span>
        </motion.div>
      )}

      {/* PAPER SELECTOR BAR */}
      <div className="p-6 rounded-[24px] bg-white border border-[#FFD8C2] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1">
            Target Research Paper
          </label>
          <select
            value={selectedPaperId}
            onChange={(e) => setSelectedPaperId(e.target.value)}
            className="p-3.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] text-sm font-bold text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#F28C82] cursor-pointer min-w-[300px]"
          >
            {papers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.year})
              </option>
            ))}
          </select>
        </div>

        {selectedPaper && (
          <div className="text-xs text-gray-500 space-y-1">
            <p className="font-semibold text-[#2C2C2C]">{selectedPaper.title}</p>
            <p>
              Authors: {selectedPaper.authors.join(', ')} • Score:{' '}
              <span className="font-bold text-[#F28C82]">{selectedPaper.noveltyScore}/100</span>
            </p>
          </div>
        )}
      </div>

      {/* EXPORTER TAB CONTENT */}
      {activeTab === 'exporter' && (
        <div className="space-y-8">
          {/* 5 Export Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. PDF Export */}
            <div className="p-6 rounded-[24px] bg-white border border-[#FFD8C2] shadow-[0_8px_30px_rgba(242,140,130,0.06)] flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-[16px] bg-[#FFF3EC] text-[#F28C82] flex items-center justify-center font-bold border border-[#FFD8C2]">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-[#2C2C2C]">
                    PDF Synthesis Report
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Formatted multi-page academic PDF report complete with title headers, novelty score, executive summary, methodology, and citations.
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDownload('pdf')}
                className="w-full py-3 rounded-[16px] bg-[#F28C82] hover:bg-[#E07A70] text-white text-xs font-bold font-['Poppins'] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>

            {/* 2. DOCX Export */}
            <div className="p-6 rounded-[24px] bg-white border border-blue-200 shadow-[0_8px_30px_rgba(242,140,130,0.06)] flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-[16px] bg-[#EFF6FF] text-blue-600 flex items-center justify-center font-bold border border-blue-200">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-[#2C2C2C]">
                    Word Document (.docx)
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Editable Microsoft Word document with structured headings, callout boxes, and formatted IEEE/APA references.
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDownload('docx')}
                className="w-full py-3 rounded-[16px] bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-['Poppins'] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download DOCX
              </button>
            </div>

            {/* 3. Markdown Export */}
            <div className="p-6 rounded-[24px] bg-white border border-purple-200 shadow-[0_8px_30px_rgba(242,140,130,0.06)] flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-[16px] bg-purple-50 text-purple-600 flex items-center justify-center font-bold border border-purple-200">
                  <FileCode className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-[#2C2C2C]">
                    Markdown Report (.md)
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Clean Markdown format tailored for GitHub repositories, Notion workspaces, Obsidian notes, or Static Site Generators.
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDownload('md')}
                className="w-full py-3 rounded-[16px] bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold font-['Poppins'] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Markdown
              </button>
            </div>

            {/* 4. PowerPoint (PPTX) Export */}
            <div className="p-6 rounded-[24px] bg-white border border-amber-200 shadow-[0_8px_30px_rgba(242,140,130,0.06)] flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-[16px] bg-amber-50 text-amber-600 flex items-center justify-center font-bold border border-amber-200">
                  <Presentation className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-[#2C2C2C]">
                    PowerPoint Deck (.pptx)
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Auto-generated 4-slide academic presentation deck covering Title, Executive Summary, Methodology, and Empirical Results.
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDownload('pptx')}
                className="w-full py-3 rounded-[16px] bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold font-['Poppins'] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Presentation
              </button>
            </div>

            {/* 5. JSON Raw Data Backup */}
            <div className="p-6 rounded-[24px] bg-white border border-emerald-200 shadow-[0_8px_30px_rgba(242,140,130,0.06)] flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-[16px] bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold border border-emerald-200">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-[#2C2C2C]">
                    Full JSON Data Schema
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Complete raw JSON payload containing 12-dimension synthesis, novelty scores, flashcards, chat history, and citations.
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDownload('json')}
                className="w-full py-3 rounded-[16px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-['Poppins'] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download JSON Backup
              </button>
            </div>

            {/* Full Account Backup Box */}
            <div className="p-6 rounded-[24px] bg-gradient-to-br from-[#FFF3EC] to-white border border-[#FFD8C2] shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#2C2C2C]">
                  <Sparkles className="w-5 h-5 text-[#F28C82]" />
                  <h3 className="text-base font-bold font-['Poppins']">Full Corpus JSON Backup</h3>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Backup all ({papers.length}) research papers, notes, citations, and Gemini chat histories in one master JSON archive.
                </p>
              </div>
              <button
                onClick={() => exportToJSON(papers, 'ResearchPilot_All_Papers_Backup.json')}
                className="w-full py-3 rounded-[16px] bg-[#2C2C2C] hover:bg-black text-white text-xs font-bold font-['Poppins'] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download All Papers ({papers.length})
              </button>
            </div>
          </div>

          {/* Citations Preview Box */}
          <div className="p-6 sm:p-8 rounded-[24px] bg-white border border-[#FFD8C2] shadow-[0_8px_30px_rgba(242,140,130,0.06)] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold font-['Poppins'] text-[#2C2C2C]">
                  Bulk Citation Bundle (BibTeX / APA)
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Formatted bibliography entries for all uploaded research articles.
                </p>
              </div>

              <button
                onClick={handleCopyCitations}
                className="px-4 py-2 rounded-[14px] bg-[#FFF3EC] hover:bg-[#FFD8C2] text-[#2C2C2C] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-[#FFD8C2]"
              >
                {copiedFormat === 'citations' ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span className="text-emerald-600">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#F28C82]" />
                    <span>Copy All Citations</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 rounded-[16px] bg-[#FFF9F5] text-xs text-[#3F3F46] font-mono overflow-x-auto max-h-56 border border-[#FFD8C2]/60 whitespace-pre-wrap leading-relaxed">
              {combinedBibtex}
            </pre>
          </div>
        </div>
      )}

      {/* ARCHITECTURE EXPLANATION TAB CONTENT */}
      {activeTab === 'architecture' && (
        <div className="space-y-8">
          <div className="p-6 sm:p-8 rounded-[24px] bg-gradient-to-r from-white via-[#FFF9F5] to-[#EFF6FF] border border-[#FFD8C2] shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Server className="w-6 h-6 text-[#F28C82]" />
              <h2 className="text-xl font-bold font-['Poppins'] text-[#2C2C2C]">
                Full-Stack Export Architecture Overview
              </h2>
            </div>
            <p className="text-sm text-[#3F3F46] leading-relaxed">
              ResearchPilot AI employs a hybrid dual-layer export architecture combining **Client-Side Assembly** for zero-latency instant document generation and **FastAPI Asynchronous Endpoints** for server-side processing, validation, and database archiving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* FRONTEND ARCHITECTURE */}
            <div className="p-6 rounded-[24px] bg-white border border-[#FFD8C2] space-y-4 shadow-sm">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                <Code2 className="w-5 h-5 text-[#F28C82]" />
                <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                  1. Frontend Architecture
                </h3>
              </div>

              <div className="space-y-3 text-xs text-[#3F3F46] leading-relaxed">
                <div className="p-3.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2]">
                  <strong className="text-[#2C2C2C] block mb-1">jsPDF Binary Engine:</strong>
                  Constructs multi-page vector PDF reports with custom canvas headers, margins, typography scaling, and automatic page break pagination.
                </div>

                <div className="p-3.5 rounded-[16px] bg-[#EFF6FF] border border-blue-200">
                  <strong className="text-[#2C2C2C] block mb-1">docx Library Assembly:</strong>
                  Compiles Word OpenXML objects (`Document`, `Paragraph`, `HeadingLevel`, `Table`) directly into binary `.docx` Blobs for Microsoft Word.
                </div>

                <div className="p-3.5 rounded-[16px] bg-amber-50 border border-amber-200">
                  <strong className="text-[#2C2C2C] block mb-1">PptxGenJS Presentation Engine:</strong>
                  Maps paper metadata to a 16:9 4-slide academic slide master with structured layout blocks and custom color themes.
                </div>

                <div className="p-3.5 rounded-[16px] bg-purple-50 border border-purple-200">
                  <strong className="text-[#2C2C2C] block mb-1">Client Blob Download Trigger:</strong>
                  Creates temporary object URLs (`URL.createObjectURL(blob)`) to trigger native browser file downloads without sending payloads over external networks.
                </div>
              </div>
            </div>

            {/* BACKEND ARCHITECTURE */}
            <div className="p-6 rounded-[24px] bg-white border border-[#FFD8C2] space-y-4 shadow-sm">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                <Server className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-bold font-['Poppins'] text-[#2C2C2C]">
                  2. Backend FastAPI Architecture
                </h3>
              </div>

              <div className="space-y-3 text-xs text-[#3F3F46] leading-relaxed">
                <div className="p-3.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2]">
                  <strong className="text-[#2C2C2C] block mb-1">REST API Endpoint:</strong>
                  <code>POST /api/v1/export/{"{export_format}"}</code> accepts structured <code>ExportRequest</code> Pydantic models with field validation.
                </div>

                <div className="p-3.5 rounded-[16px] bg-[#EFF6FF] border border-blue-200">
                  <strong className="text-[#2C2C2C] block mb-1">Streaming Response Headers:</strong>
                  Sets custom `Content-Disposition: attachment; filename="..."` headers with explicit MIME types (`application/pdf`, `text/markdown`, `application/json`).
                </div>

                <div className="p-3.5 rounded-[16px] bg-emerald-50 border border-emerald-200">
                  <strong className="text-[#2C2C2C] block mb-1">MongoDB Audit Logging:</strong>
                  Logs user download activity, document IDs, export formats, and execution timestamps to MongoDB for research history audits.
                </div>

                <div className="p-3.5 rounded-[16px] bg-purple-50 border border-purple-200">
                  <strong className="text-[#2C2C2C] block mb-1">Structured JSON Schema:</strong>
                  Pydantic models enforce type consistency across paper IDs, executive summaries, 12-dimension synthesis vectors, and citations.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
