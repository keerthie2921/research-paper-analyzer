/**
 * @file src/App.tsx
 * @description Master Router & Research Context State Manager for ResearchPilot AI
 */

import React, { useState } from 'react';
import { MainLayout } from './presentation/components/Layout/MainLayout';
import { LoginPage, UserRole } from './modules/auth/pages/LoginPage';
import { DashboardView } from './modules/research/pages/DashboardView';
import { UploadView } from './modules/research/pages/UploadView';
import { MyPapersView } from './modules/research/pages/MyPapersView';
import { AnalysisView } from './modules/research/pages/AnalysisView';
import { ChatView } from './modules/research/pages/ChatView';
import { CompareView } from './modules/research/pages/CompareView';
import { FlashcardsView } from './modules/research/pages/FlashcardsView';
import { NotesView } from './modules/research/pages/NotesView';
import { VisualizationsView } from './modules/research/pages/VisualizationsView';
import { HistoryView } from './modules/research/pages/HistoryView';
import { FavoritesView } from './modules/research/pages/FavoritesView';
import { ExportsView } from './modules/research/pages/ExportsView';
import { SettingsView } from './modules/research/pages/SettingsView';
import { ProfileView } from './modules/research/pages/ProfileView';
import { MOCK_PAPERS, INITIAL_USER_STATS } from './data/mockPapers';
import { ResearchPaper, ChatMessage } from './types/paper';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ email: string; role: UserRole; name?: string } | null>(null);
  const [activePath, setActivePath] = useState('/');
  const [papers, setPapers] = useState<ResearchPaper[]>([]);
  const [activePaper, setActivePaper] = useState<ResearchPaper | null>(null);
  const [stats, setStats] = useState({
    papersAnalyzed: 0,
    citationsExported: 0,
    aiQueriesExecuted: 0,
    averageNoveltyScore: 0,
    tokensProcessed: 0,
    accuracyRate: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');

  const handleLoginSuccess = (userData: { email: string; role: UserRole; name?: string }) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    setActivePath('/');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActivePath('/');
  };

  const handlePaperUpload = (newPaper: ResearchPaper) => {
    setPapers((prev) => [newPaper, ...prev]);
    setActivePaper(newPaper);
    setStats((prev) => ({
      ...prev,
      papersAnalyzed: prev.papersAnalyzed + 1,
      tokensProcessed: prev.tokensProcessed + 12500,
    }));
  };

  const handleSendMessage = (paperId: string, text: string) => {
    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const paper = papers.find((p) => p.id === paperId);
    let answerText = `Great question about **${paper?.title || 'the paper'}**! `;
    const qLower = text.toLowerCase();

    if (qLower.includes('main idea') || qLower.includes('summary') || qLower.includes('sentence')) {
      answerText += `In simple terms, ${paper?.executiveSummary || 'this paper explains how new study methods improve learning and comprehension.'}`;
    } else if (qLower.includes('result') || qLower.includes('score') || qLower.includes('test')) {
      answerText += `The study found that ${paper?.results || 'students using these study tools improved test scores significantly.'}`;
    } else if (qLower.includes('limitation') || qLower.includes('drawback')) {
      answerText += `The main limitation noted in the paper is: ${paper?.limitations || 'it requires an internet connection and digital access.'}`;
    } else {
      answerText += `Here is what the paper says: ${paper?.proposedSolution || paper?.executiveSummary}.`;
    }

    const assistantMsg: ChatMessage = {
      id: `msg-a-${Date.now()}`,
      sender: 'assistant',
      text: answerText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations: [
        {
          page: 2,
          section: 'Summary Section',
          excerpt: paper?.executiveSummary.slice(0, 100) + '...' || 'Key takeaway.',
        },
      ],
    };

    setPapers((prev) =>
      prev.map((p) => {
        if (p.id === paperId) {
          return {
            ...p,
            chatHistory: [...p.chatHistory, userMsg, assistantMsg],
          };
        }
        return p;
      })
    );

    if (activePaper && activePaper.id === paperId) {
      setActivePaper((prev) =>
        prev
          ? {
              ...prev,
              chatHistory: [...prev.chatHistory, userMsg, assistantMsg],
            }
          : null
      );
    }

    setStats((prev) => ({
      ...prev,
      aiQueriesExecuted: prev.aiQueriesExecuted + 1,
    }));
  };

  const renderActiveRoute = () => {
    switch (activePath) {
      case '/':
      case '/home':
      case '/dashboard':
        return (
          <DashboardView
            papers={papers}
            stats={stats}
            onPaperSelect={(p) => setActivePaper(p)}
            onNavigate={(path) => setActivePath(path)}
            onPaperUpload={handlePaperUpload}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        );
      case '/upload':
        return (
          <UploadView
            onPaperUpload={handlePaperUpload}
            onPaperSelect={(p) => setActivePaper(p)}
            onNavigate={(path) => setActivePath(path)}
            samplePapers={papers.slice(0, 3)}
          />
        );
      case '/my-papers':
        return (
          <MyPapersView
            papers={papers}
            activePaper={activePaper}
            onSelectPaper={(p) => setActivePaper(p)}
            onNavigate={(path) => setActivePath(path)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        );
      case '/insights':
      case '/analysis':
        return (
          <AnalysisView
            paper={activePaper}
            allPapers={papers}
            onSelectPaper={(p) => setActivePaper(p)}
            onNavigate={(path) => setActivePath(path)}
          />
        );
      case '/ask-ai':
      case '/chat':
        return (
          <ChatView
            paper={activePaper}
            onSendMessage={handleSendMessage}
            onNavigate={(path) => setActivePath(path)}
          />
        );
      case '/compare':
        return (
          <CompareView
            papers={papers}
            onNavigate={(path) => setActivePath(path)}
            onPaperUpload={handlePaperUpload}
          />
        );
      case '/flashcards':
        return <FlashcardsView paper={activePaper} papers={papers} />;
      case '/quiz':
        return <FlashcardsView paper={activePaper} papers={papers} />;
      case '/notes':
        return <NotesView paper={activePaper} />;
      case '/analytics':
      case '/charts':
      case '/visualizations':
        return <VisualizationsView papers={papers} activePaper={activePaper} />;
      case '/history':
        return <HistoryView papers={papers} onNavigate={(path) => setActivePath(path)} />;
      case '/bookmarks':
      case '/favorites':
        return (
          <FavoritesView
            papers={papers}
            onSelectPaper={(p) => setActivePaper(p)}
            onNavigate={(path) => setActivePath(path)}
          />
        );
      case '/downloads':
      case '/exports':
        return <ExportsView papers={papers} activePaper={activePaper} />;
      case '/settings':
        return <SettingsView />;
      case '/profile':
        return (
          <ProfileView
            papers={papers}
            stats={stats}
            onNavigate={(path) => setActivePath(path)}
          />
        );
      default:
        return (
          <DashboardView
            papers={papers}
            stats={stats}
            onPaperSelect={(p) => setActivePaper(p)}
            onNavigate={(path) => setActivePath(path)}
            onPaperUpload={handlePaperUpload}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        );
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <MainLayout
      activePath={activePath}
      onNavigate={(path) => setActivePath(path)}
      onLogout={handleLogout}
      activePaper={activePaper}
      papers={papers}
      onSelectPaper={(p) => setActivePaper(p)}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      {renderActiveRoute()}
    </MainLayout>
  );
}
