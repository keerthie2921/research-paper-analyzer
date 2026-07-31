/**
 * @file src/modules/research/pages/ProfileView.tsx
 * @description Dedicated, Professional Profile Page for ResearchPilot AI
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  Mail,
  GraduationCap,
  Building2,
  Calendar,
  FileText,
  Sparkles,
  Download,
  Star,
  Camera,
  Edit3,
  Key,
  LogOut,
  CheckCircle2,
  X,
  Shield,
  Upload,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { ResearchPaper, UserStats } from '../../../types/paper';

interface ProfileViewProps {
  papers: ResearchPaper[];
  stats: UserStats;
  onNavigate: (path: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  papers,
  stats,
  onNavigate,
}) => {
  // User Profile state with localStorage persistence
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('rp_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved profile', e);
      }
    }
    return {
      fullName: 'Sai Sankeerthana',
      role: 'Student Researcher',
      email: 'kondaveetisaisankeerthana@gmail.com',
      university: 'Stanford University',
      department: 'Computer Science & Artificial Intelligence',
      year: '4th Year (Senior)',
      studentId: 'STU-2026-8891',
      country: 'United States',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    };
  });

  // Modal & Toast states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Forms
  const [editForm, setEditForm] = useState({ ...userProfile });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Upload Photo handler (real uploaded image via FileReader)
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        const updated = { ...userProfile, avatarUrl: url };
        setUserProfile(updated);
        localStorage.setItem('rp_user_profile', JSON.stringify(updated));
        triggerToast('Profile photo updated successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile(editForm);
    localStorage.setItem('rp_user_profile', JSON.stringify(editForm));
    setIsEditModalOpen(false);
    triggerToast('Profile details updated successfully!');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      triggerToast('Error: New passwords do not match!');
      return;
    }
    setIsPasswordModalOpen(false);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    triggerToast('Password changed successfully!');
  };

  const handleLogout = () => {
    triggerToast('Logged out successfully!');
    setTimeout(() => {
      onNavigate('/');
    }, 1200);
  };

  const favoritesCount = papers.filter((p) => p.isFavorite).length || 3;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 font-['Poppins'] pb-12 text-[#2C2C2C]">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 right-5 z-50 px-5 py-3 rounded-[16px] bg-[#2C2C2C] text-white text-xs font-semibold shadow-2xl flex items-center gap-2 border border-white/10"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= 1. HEADER PROFILE CARD ================= */}
      <div className="p-8 sm:p-10 rounded-[32px] bg-white border border-[#FFD8C2] shadow-sm relative overflow-hidden space-y-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Profile Picture with Upload Overlay */}
          <div className="relative shrink-0 group">
            <img
              src={userProfile.avatarUrl}
              alt={userProfile.fullName}
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-[#FFD8C2] shadow-md bg-white"
            />
            <label
              htmlFor="upload-photo-header"
              className="absolute bottom-1 right-1 p-2.5 rounded-full bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white shadow-md cursor-pointer hover:scale-105 transition-all"
              title="Upload Photo"
            >
              <Camera className="w-4 h-4" />
            </label>
            <input
              type="file"
              id="upload-photo-header"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </div>

          {/* Core Info */}
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <h1 className="text-2xl sm:text-3xl font-black text-[#2C2C2C] tracking-tight">
                {userProfile.fullName}
              </h1>
              <span className="px-3.5 py-1 rounded-full bg-[#FFF3EC] border border-[#FFD8C2] text-[#F28C82] text-xs font-extrabold">
                {userProfile.role}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#3F3F46] flex items-center justify-center md:justify-start gap-1.5">
              <Mail className="w-4 h-4 text-[#F28C82]" />
              <span>{userProfile.email}</span>
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs text-[#3F3F46] pt-1">
              <span className="flex items-center gap-1 font-semibold">
                <GraduationCap className="w-4 h-4 text-[#F28C82]" />
                {userProfile.university}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-semibold">
                <Building2 className="w-4 h-4 text-[#F28C82]" />
                {userProfile.department}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-semibold">
                <Calendar className="w-4 h-4 text-[#F28C82]" />
                {userProfile.year}
              </span>
            </div>
          </div>

          {/* Action Buttons Top Bar */}
          <div className="flex flex-wrap gap-2.5 justify-center md:justify-end shrink-0">
            {/* Edit Profile Button */}
            <button
              onClick={() => {
                setEditForm({ ...userProfile });
                setIsEditModalOpen(true);
              }}
              className="px-4 py-2.5 rounded-[16px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <Edit3 className="w-4 h-4 text-[#F28C82]" />
              <span>Edit Profile</span>
            </button>

            {/* Upload Photo Button */}
            <label
              htmlFor="upload-photo-btn-top"
              className="px-4 py-2.5 rounded-[16px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <Camera className="w-4 h-4 text-[#F28C82]" />
              <span>Upload Photo</span>
            </label>
            <input
              type="file"
              id="upload-photo-btn-top"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />

            {/* Change Password Button */}
            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="px-4 py-2.5 rounded-[16px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <Key className="w-4 h-4 text-[#F28C82]" />
              <span>Change Password</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-[16px] bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <LogOut className="w-4 h-4 text-red-600" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= 2. RESEARCH ACTIVITY STATS CARDS ================= */}
      <div className="space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 px-1">
          Research Activity & Stats Overview
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Uploaded Papers */}
          <div
            onClick={() => onNavigate('/my-papers')}
            className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] shadow-xs hover:border-[#F28C82] transition-all cursor-pointer space-y-2 group"
          >
            <div className="flex items-center justify-between text-[#F28C82]">
              <FileText className="w-5 h-5" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                Uploaded
              </span>
            </div>
            <p className="text-2xl font-black text-[#2C2C2C]">{papers.length}</p>
            <div className="text-[11px] font-bold text-[#F28C82] flex items-center gap-1">
              <span>Uploaded Papers</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Reports Generated */}
          <div
            onClick={() => onNavigate('/insights')}
            className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] shadow-xs hover:border-[#F28C82] transition-all cursor-pointer space-y-2 group"
          >
            <div className="flex items-center justify-between text-[#F28C82]">
              <Sparkles className="w-5 h-5" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                Reports
              </span>
            </div>
            <p className="text-2xl font-black text-[#2C2C2C]">{stats.papersAnalyzed}</p>
            <div className="text-[11px] font-bold text-[#F28C82] flex items-center gap-1">
              <span>Reports Generated</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Downloads */}
          <div
            onClick={() => onNavigate('/downloads')}
            className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] shadow-xs hover:border-[#F28C82] transition-all cursor-pointer space-y-2 group"
          >
            <div className="flex items-center justify-between text-[#F28C82]">
              <Download className="w-5 h-5" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                Exports
              </span>
            </div>
            <p className="text-2xl font-black text-[#2C2C2C]">{stats.citationsExported}</p>
            <div className="text-[11px] font-bold text-[#F28C82] flex items-center gap-1">
              <span>Downloads</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Favorites */}
          <div
            onClick={() => onNavigate('/favorites')}
            className="p-5 rounded-[22px] bg-white border border-[#FFD8C2] shadow-xs hover:border-[#F28C82] transition-all cursor-pointer space-y-2 group"
          >
            <div className="flex items-center justify-between text-[#F28C82]">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                Saved
              </span>
            </div>
            <p className="text-2xl font-black text-[#2C2C2C]">{favoritesCount}</p>
            <div className="text-[11px] font-bold text-[#F28C82] flex items-center gap-1">
              <span>Favorites</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* ================= 3. DETAILED PROFILE INFORMATION GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Full Details Card */}
        <div className="md:col-span-2 p-6 sm:p-8 rounded-[28px] bg-white border border-[#FFD8C2] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#FFD8C2]/60">
            <h3 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
              <User className="w-4 h-4 text-[#F28C82]" />
              <span>User Profile Details</span>
            </h3>

            <button
              onClick={() => {
                setEditForm({ ...userProfile });
                setIsEditModalOpen(true);
              }}
              className="text-xs font-bold text-[#F28C82] hover:underline cursor-pointer"
            >
              Edit Details
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs sm:text-sm">
            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2]/60 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Full Name</span>
              <p className="font-bold text-[#2C2C2C]">{userProfile.fullName}</p>
            </div>

            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2]/60 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Email Address</span>
              <p className="font-bold text-[#2C2C2C] truncate">{userProfile.email}</p>
            </div>

            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2]/60 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">University / Institution</span>
              <p className="font-bold text-[#2C2C2C]">{userProfile.university}</p>
            </div>

            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2]/60 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Department</span>
              <p className="font-bold text-[#2C2C2C]">{userProfile.department}</p>
            </div>

            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2]/60 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Academic Year</span>
              <p className="font-bold text-[#2C2C2C]">{userProfile.year}</p>
            </div>

            <div className="p-4 rounded-[18px] bg-[#FFF9F5] border border-[#FFD8C2]/60 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Role</span>
              <p className="font-bold text-[#2C2C2C]">{userProfile.role}</p>
            </div>
          </div>
        </div>

        {/* Quick Action Sidebar */}
        <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#FFD8C2] shadow-sm space-y-5">
          <h3 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#F28C82]" />
            <span>Account Management</span>
          </h3>

          <div className="space-y-3">
            <button
              onClick={() => {
                setEditForm({ ...userProfile });
                setIsEditModalOpen(true);
              }}
              className="w-full p-3.5 rounded-[18px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-[#F28C82]" />
                <span>Edit Profile</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#F28C82]" />
            </button>

            <label
              htmlFor="upload-photo-side"
              className="w-full p-3.5 rounded-[18px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#F28C82]" />
                <span>Upload Photo</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#F28C82]" />
            </label>
            <input
              type="file"
              id="upload-photo-side"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />

            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="w-full p-3.5 rounded-[18px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-[#F28C82]" />
                <span>Change Password</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#F28C82]" />
            </button>

            <button
              onClick={handleLogout}
              className="w-full p-3.5 rounded-[18px] bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <LogOut className="w-4 h-4 text-red-600" />
                <span>Logout</span>
              </div>
              <ArrowRight className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>
      </div>

      {/* ================= EDIT PROFILE MODAL ================= */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-white border border-[#FFD8C2] rounded-[28px] p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto font-['Poppins']"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#FFD8C2]">
                <h3 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-[#F28C82]" />
                  <span>Edit Profile Details</span>
                </h3>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#FFF3EC] text-gray-500 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-extrabold uppercase text-gray-400 text-[10px]">Full Name</label>
                    <input
                      type="text"
                      value={editForm.fullName}
                      onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                      className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-extrabold uppercase text-gray-400 text-[10px]">Email Address</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-extrabold uppercase text-gray-400 text-[10px]">University / Institution</label>
                    <input
                      type="text"
                      value={editForm.university}
                      onChange={(e) => setEditForm({ ...editForm, university: e.target.value })}
                      className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-extrabold uppercase text-gray-400 text-[10px]">Department</label>
                    <input
                      type="text"
                      value={editForm.department}
                      onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                      className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-extrabold uppercase text-gray-400 text-[10px]">Academic Year</label>
                    <input
                      type="text"
                      value={editForm.year}
                      onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                      className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-extrabold uppercase text-gray-400 text-[10px]">Role</label>
                    <input
                      type="text"
                      value={editForm.role}
                      onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                      className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-5 py-2.5 rounded-[14px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-[14px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white font-bold cursor-pointer shadow-xs"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= CHANGE PASSWORD MODAL ================= */}
      <AnimatePresence>
        {isPasswordModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white border border-[#FFD8C2] rounded-[28px] p-6 sm:p-8 shadow-2xl space-y-5 font-['Poppins']"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#FFD8C2]">
                <h3 className="text-base font-bold text-[#2C2C2C] flex items-center gap-2">
                  <Key className="w-4 h-4 text-[#F28C82]" />
                  <span>Change Password</span>
                </h3>
                <button
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#FFF3EC] text-gray-500 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-extrabold uppercase text-gray-400 text-[10px]">Current Password</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-extrabold uppercase text-gray-400 text-[10px]">New Password</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-extrabold uppercase text-gray-400 text-[10px]">Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    className="w-full p-3 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#F28C82]"
                    required
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPasswordModalOpen(false)}
                    className="px-5 py-2.5 rounded-[14px] bg-[#FFF9F5] hover:bg-[#FFE8DB] border border-[#FFD8C2] text-[#2C2C2C] font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-[14px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] text-white font-bold cursor-pointer shadow-xs"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
