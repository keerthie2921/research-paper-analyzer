/**
 * @file src/presentation/components/Layout/MainLayout.tsx
 * @description Scrollable Sidebar & Clean Top Navbar Redesign for ResearchPilot AI
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Upload,
  BookOpen,
  FileSearch,
  GitCompare,
  MessageSquareCode,
  BrainCircuit,
  HelpCircle,
  BarChart3,
  Download,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Sun,
  Moon,
  Share2,
  Copy,
  Check,
  User,
  Edit3,
  ChevronDown,
  Brain,
  PanelLeftClose,
  PanelLeftOpen,
  Bookmark,
  History
} from 'lucide-react';
import { ResearchPaper } from '../../../types/paper';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  isLogout?: boolean;
}

interface MainLayoutProps {
  children: React.ReactNode;
  activePath: string;
  onNavigate: (path: string) => void;
  onLogout?: () => void;
  activePaper: ResearchPaper | null;
  papers: ResearchPaper[];
  onSelectPaper: (paper: ResearchPaper) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

/**
 * User Initial Avatar Badge Component.
 * Displays the first letter of the user's name in a clean circular badge.
 * Never displays AI avatars or external stock photos.
 */
const UserInitialsAvatar: React.FC<{ name: string; size?: string }> = ({
  name,
  size = 'w-9 h-9 text-xs',
}) => {
  const initial = name ? name.trim().charAt(0).toUpperCase() : 'S';

  return (
    <div
      className={`${size} rounded-full bg-gradient-to-tr from-[#F28C82] to-[#E07A70] text-white font-black flex items-center justify-center shadow-sm shrink-0 border border-white/40 select-none`}
      title={name}
    >
      {initial}
    </div>
  );
};

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  activePath,
  onNavigate,
  onLogout,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [hasUnreadNotification, setHasUnreadNotification] = useState(true);

  // Top Navbar Share state
  const [shareOpen, setShareOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Top Navbar Profile Dropdown state
  const [profileOpen, setProfileOpen] = useState(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // User profile state loaded from localStorage
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('rp_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      fullName: 'Sai Sankeerthana',
      role: 'Student',
      university: 'Osmania University',
      department: 'Computer Science & Engineering',
    };
  });

  useEffect(() => {
    const handleUpdate = () => {
      const saved = localStorage.getItem('rp_user_profile');
      if (saved) {
        try {
          setUserProfile(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      }
    };
    window.addEventListener('rp_user_profile_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('rp_user_profile_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Exactly 11 Navigation Menu Items in requested order
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, path: '/dashboard' },
    { id: 'upload', label: 'Upload Paper', icon: <Upload className="w-4 h-4" />, path: '/upload' },
    { id: 'my-papers', label: 'My Papers', icon: <BookOpen className="w-4 h-4" />, path: '/my-papers' },
    { id: 'analysis', label: 'Paper Analysis', icon: <FileSearch className="w-4 h-4" />, path: '/analysis' },
    { id: 'compare', label: 'Compare Papers', icon: <GitCompare className="w-4 h-4" />, path: '/compare' },
    { id: 'chat', label: 'Ask AI', icon: <MessageSquareCode className="w-4 h-4" />, path: '/chat' },
    { id: 'flashcards', label: 'Flashcards', icon: <BrainCircuit className="w-4 h-4" />, path: '/flashcards' },
    { id: 'quiz', label: 'Quiz', icon: <HelpCircle className="w-4 h-4" />, path: '/quiz' },
    { id: 'bookmarks', label: 'Bookmarks', icon: <Bookmark className="w-4 h-4" />, path: '/favorites' },
    { id: 'history', label: 'History', icon: <History className="w-4 h-4" />, path: '/history' },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" />, path: '/settings' },
  ];

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    triggerToast('App link copied to clipboard!');
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleClearNotifications = () => {
    setHasUnreadNotification(false);
    triggerToast('All notifications marked as read.');
  };

  return (
    <div className={`min-h-screen font-['Poppins'] bg-[#FFF9F5] text-[#2C2C2C] flex flex-col ${darkMode ? 'dark' : ''}`}>
      
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-5 right-5 z-[100] px-5 py-3 rounded-[16px] bg-[#2C2C2C] text-white text-xs font-semibold shadow-2xl flex items-center gap-2.5 border border-white/10"
          >
            <span className="text-[#F28C82]">✨</span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= TOP NAVBAR ================= */}
      <header className="h-16 bg-white border-b border-[#FFD8C2] sticky top-0 z-40 px-4 sm:px-6 flex items-center justify-between shadow-2xs">
        
        {/* Left Section: Mobile Menu & Branding */}
        <div className="flex items-center gap-3">
          {/* Mobile Sidebar Toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-[#FFF3EC] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {sidebarOpen ? <X className="w-5 h-5 text-[#F28C82]" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex p-2 rounded-xl text-gray-500 hover:text-[#F28C82] hover:bg-[#FFF3EC] transition-colors cursor-pointer"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <PanelLeftOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
          </button>

          {/* Logo & Brand Name */}
          <div
            onClick={() => onNavigate('/dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#F28C82] to-[#E07A70] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-base text-[#2C2C2C] tracking-tight group-hover:text-[#F28C82] transition-colors">
                ResearchPilot <span className="text-[#F28C82]">AI</span>
              </span>
              <span className="hidden sm:block text-[10px] font-bold text-[#F28C82] tracking-wide uppercase leading-none">
                Student Hub
              </span>
            </div>
          </div>
        </div>

        {/* Right Section: Actions & Profile */}
        <div className="flex items-center gap-2.5">
          
          {/* Share Button */}
          <div className="relative">
            <button
              onClick={() => setShareOpen(!shareOpen)}
              className="px-3 py-1.5 rounded-xl bg-[#FFF9F5] border border-[#FFD8C2] hover:bg-[#FFF3EC] text-[#2C2C2C] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#F28C82]" />
              <span className="hidden sm:inline">Share</span>
            </button>

            {/* Share Popover */}
            {shareOpen && (
              <div className="absolute right-0 mt-2 w-64 p-4 rounded-[20px] bg-white border border-[#FFD8C2] shadow-xl z-50 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="text-xs font-bold text-[#2C2C2C]">Share Application</span>
                  <button onClick={() => setShareOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-[#3F3F46]">
                  Share ResearchPilot AI with classmates and research colleagues.
                </p>
                <button
                  onClick={handleCopyShareLink}
                  className="w-full py-2 rounded-xl bg-[#FFF3EC] text-[#F28C82] hover:bg-[#FFE8DB] text-xs font-bold border border-[#FFD8C2] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedShare ? 'Copied Link!' : 'Copy Link'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => {
              setDarkMode(!darkMode);
              triggerToast(darkMode ? 'Switched to Light Mode' : 'Switched to Dark Mode');
            }}
            className="p-2 rounded-xl bg-[#FFF9F5] border border-[#FFD8C2] hover:bg-[#FFF3EC] text-gray-600 hover:text-[#F28C82] transition-colors cursor-pointer"
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-gray-600" />}
          </button>

          {/* Notification Button */}
          <button
            onClick={handleClearNotifications}
            className="p-2 rounded-xl bg-[#FFF9F5] border border-[#FFD8C2] hover:bg-[#FFF3EC] text-gray-600 hover:text-[#F28C82] relative transition-colors cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {hasUnreadNotification && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F28C82] ring-2 ring-white" />
            )}
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="p-1 rounded-full hover:bg-[#FFF3EC] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <UserInitialsAvatar name={userProfile.fullName} size="w-8 h-8 text-xs" />
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
            </button>

            {/* Profile Menu Popover */}
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-64 p-3 rounded-[24px] bg-white border border-[#FFD8C2] shadow-xl z-50 space-y-2">
                <div className="p-3 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2]/60 flex items-center gap-3">
                  <UserInitialsAvatar name={userProfile.fullName} size="w-10 h-10 text-sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#2C2C2C] truncate">{userProfile.fullName}</p>
                    <p className="text-[10px] text-[#F28C82] font-semibold truncate">{userProfile.role || 'Student'}</p>
                  </div>
                </div>

                <div className="space-y-1 pt-1">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigate('/profile');
                    }}
                    className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#2C2C2C] hover:bg-[#FFF3EC] hover:text-[#F28C82] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>View Profile Page</span>
                  </button>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigate('/settings');
                    }}
                    className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#2C2C2C] hover:bg-[#FFF3EC] hover:text-[#F28C82] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Account Settings</span>
                  </button>

                  <div className="border-t border-gray-100 my-1" />

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      if (onLogout) onLogout();
                      else onNavigate('/login');
                    }}
                    className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ================= BODY WRAPPER WITH SIDEBAR ================= */}
      <div className="flex-1 flex overflow-hidden h-[calc(100vh-4rem)]">
        
        {/* ================= LEFT SIDEBAR ================= */}
        {/* Mobile Backdrop Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-xs z-40 lg:hidden"
          />
        )}

        <aside
          className={`
            fixed lg:relative top-16 lg:top-0 bottom-0 left-0 z-40
            ${sidebarCollapsed ? 'lg:w-20' : 'lg:w-64'} w-64
            bg-white border-r border-[#FFD8C2]
            flex flex-col h-[calc(100vh-4rem)]
            transition-all duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            select-none shrink-0
          `}
        >
          {/* Top Section: Navigation Links */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar pb-6">
            
            {/* Nav Menu Header */}
            {!sidebarCollapsed && (
              <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                Main Menu
              </div>
            )}

            {navItems.map((item) => {
              const isActive = activePath === item.path || (activePath === '/' && item.id === 'dashboard');
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.path);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-3 cursor-pointer
                    ${isActive
                      ? 'bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white shadow-xs'
                      : 'text-[#2C2C2C]/80 hover:bg-[#FFF3EC] hover:text-[#F28C82]'
                    }
                    ${sidebarCollapsed ? 'justify-center px-2' : ''}
                  `}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <span className={isActive ? 'text-white' : 'text-gray-500 group-hover:text-[#F28C82]'}>
                    {item.icon}
                  </span>
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>

          {/* Bottom Section: User Badge & Logout */}
          <div className="p-3 border-t border-[#FFD8C2]/60 space-y-2 shrink-0 bg-white">
            {/* Compact User Info */}
            {!sidebarCollapsed && (
              <div
                onClick={() => onNavigate('/profile')}
                className="p-2.5 rounded-2xl bg-[#FFF9F5] border border-[#FFD8C2]/60 flex items-center gap-2.5 hover:bg-[#FFF3EC] transition-colors cursor-pointer"
              >
                <UserInitialsAvatar name={userProfile.fullName} size="w-8 h-8 text-xs" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#2C2C2C] truncate">{userProfile.fullName}</p>
                  <p className="text-[10px] text-[#F28C82] font-semibold truncate">{userProfile.role || 'Student'}</p>
                </div>
              </div>
            )}

            {/* Logout Button */}
            <button
              onClick={() => {
                if (onLogout) onLogout();
                else onNavigate('/login');
              }}
              className={`
                w-full px-3.5 py-2.5 rounded-2xl text-xs font-bold text-red-500 hover:bg-red-50 transition-colors flex items-center gap-3 cursor-pointer
                ${sidebarCollapsed ? 'justify-center px-2' : ''}
              `}
              title="Logout"
            >
              <LogOut className="w-4 h-4 text-red-500" />
              {!sidebarCollapsed && <span>Logout</span>}
            </button>
          </div>
        </aside>

        {/* ================= MAIN CONTENT AREA ================= */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar h-[calc(100vh-4rem)]">
          {children}
        </main>
      </div>
    </div>
  );
};
