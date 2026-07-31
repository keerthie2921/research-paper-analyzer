/**
 * @file src/modules/research/pages/NotesView.tsx
 * @description Student Research Notes & AI Summarization Pad
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Plus, Save, Sparkles, Trash2, CheckCircle2 } from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';

interface NotesViewProps {
  paper: ResearchPaper | null;
}

interface NoteItem {
  id: string;
  title: string;
  content: string;
  date: string;
  paperTitle: string;
}

export const NotesView: React.FC<NotesViewProps> = ({ paper }) => {
  const [notes, setNotes] = useState<NoteItem[]>([
    {
      id: 'n-1',
      title: 'Literature Review Notes',
      content: 'Key points to cite for the upcoming term paper: focus on the transformer score improvements and limitations on dataset size.',
      date: 'Today, 10:30 AM',
      paperTitle: paper ? paper.title : 'Attention Is All You Need',
    },
    {
      id: 'n-2',
      title: 'Discussion Ideas',
      content: 'Compare test accuracy across the three main baseline models from section 4.',
      date: 'Yesterday',
      paperTitle: paper ? paper.title : 'Deep Residual Learning for Image Recognition',
    },
  ]);

  const [activeNote, setActiveNote] = useState<NoteItem>(notes[0]);
  const [saveToast, setSaveToast] = useState(false);

  const handleCreateNewNote = () => {
    const newNote: NoteItem = {
      id: `n-${Date.now()}`,
      title: 'Untitled Study Note',
      content: '',
      date: 'Just now',
      paperTitle: paper ? paper.title : 'General Study Note',
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote);
  };

  const handleSaveNote = () => {
    setNotes((prev) =>
      prev.map((n) => (n.id === activeNote.id ? activeNote : n))
    );
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  const handleDeleteNote = (id: string) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    if (filtered.length > 0) setActiveNote(filtered[0]);
  };

  return (
    <div className="space-y-8 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE8DB] text-[#2C2C2C] text-[13px] font-semibold mb-2">
            <FileText className="h-4 w-4 text-[#F28C82]" />
            <span>Personal Workspace</span>
          </div>
          <h1 className="text-[32px] font-bold text-[#2C2C2C] tracking-tight">
            Research Notes
          </h1>
          <p className="text-[15px] text-[#3F3F46]">
            Write and organize thoughts, excerpts, and project citations.
          </p>
        </div>

        <button
          onClick={handleCreateNewNote}
          className="px-5 py-3 rounded-[18px] bg-[#F28C82] hover:bg-[#e07a70] text-white text-[15px] font-semibold shadow-sm transition-all flex items-center gap-2 self-start sm:self-center cursor-pointer hover:scale-[1.02]"
        >
          <Plus className="h-5 w-5" />
          <span>New Note</span>
        </button>
      </div>

      {saveToast && (
        <div className="p-4 rounded-[18px] bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-[15px] font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <span>Note saved successfully!</span>
        </div>
      )}

      {/* Editor Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Notes List Sidebar */}
        <div className="space-y-3">
          <h3 className="text-[14px] font-bold text-[#2C2C2C] px-1 uppercase tracking-wider">
            All Notes ({notes.length})
          </h3>
          {notes.map((n) => (
            <div
              key={n.id}
              onClick={() => setActiveNote(n)}
              className={`p-4 rounded-[18px] border transition-all cursor-pointer space-y-1.5 ${
                activeNote?.id === n.id
                  ? 'bg-[#FFFFFF] border-[#F28C82] shadow-md'
                  : 'bg-[#FFF9F5] border-[#FFD8C2]/80 hover:bg-[#FFE8DB]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold text-[#2C2C2C] truncate max-w-[180px]">
                  {n.title || 'Untitled Note'}
                </span>
                <span className="text-[12px] text-[#3F3F46]/60">{n.date}</span>
              </div>
              <p className="text-[13px] text-[#3F3F46]/80 line-clamp-2">{n.content || 'No content yet...'}</p>
              <div className="text-[11px] font-semibold text-[#F28C82] truncate">
                📌 {n.paperTitle}
              </div>
            </div>
          ))}
        </div>

        {/* Note Editor Area */}
        <div className="md:col-span-2 p-6 rounded-[20px] bg-[#FFFFFF] border border-[#FFD8C2]/80 shadow-[0_4px_25px_rgba(242,140,130,0.06)] space-y-4">
          {activeNote ? (
            <>
              <div className="flex items-center justify-between pb-3 border-b border-[#FFD8C2]/60">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) => setActiveNote({ ...activeNote, title: e.target.value })}
                  placeholder="Note Title..."
                  className="text-[20px] font-bold text-[#2C2C2C] bg-transparent focus:outline-none w-full pr-4"
                />

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={handleSaveNote}
                    className="px-4 py-2 rounded-[14px] bg-[#F28C82] hover:bg-[#e07a70] text-white text-[13px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </button>

                  <button
                    onClick={() => handleDeleteNote(activeNote.id)}
                    className="p-2 rounded-[14px] bg-[#FFF9F5] hover:bg-red-50 text-red-500 border border-red-200 transition-colors cursor-pointer"
                    title="Delete Note"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="text-[13px] text-[#3F3F46]/70 flex items-center gap-2">
                <span>Associated Paper:</span>
                <span className="font-semibold text-[#2C2C2C]">{activeNote.paperTitle}</span>
              </div>

              <textarea
                value={activeNote.content}
                onChange={(e) => setActiveNote({ ...activeNote, content: e.target.value })}
                placeholder="Write your research notes, key takeaways, and thoughts here..."
                rows={12}
                className="w-full p-4 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2]/60 text-[15px] text-[#3F3F46] focus:outline-none focus:border-[#F28C82] leading-relaxed resize-none"
              />
            </>
          ) : (
            <div className="p-8 text-center text-[#3F3F46]">
              Select a note or create a new one to start writing.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
