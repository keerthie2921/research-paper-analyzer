/**
 * @file src/modules/auth/pages/LoginPage.tsx
 * @description Modern, Minimal & Clean Login Page for ResearchPilot AI
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  User,
  BookOpen
} from 'lucide-react';

export type UserRole = 'Student' | 'Researcher' | 'Faculty' | 'Software Employee';

interface LoginPageProps {
  onLoginSuccess: (userData: {
    email: string;
    role: UserRole;
    name?: string;
  }) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('Student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [forgotPasswordSent, setForgotPasswordSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const roleOptions: { id: UserRole; emoji: string; label: string }[] = [
    { id: 'Student', emoji: '🎓', label: 'Student' },
    { id: 'Researcher', emoji: '🔬', label: 'Researcher' },
    { id: 'Faculty', emoji: '👨‍🏫', label: 'Faculty' },
    { id: 'Software Employee', emoji: '💻', label: 'Software Employee' },
  ];

  const passwordRequirements = [
    { label: 'At least 8 characters', satisfied: password.length >= 8 },
    { label: 'One uppercase letter', satisfied: /[A-Z]/.test(password) },
    { label: 'One lowercase letter', satisfied: /[a-z]/.test(password) },
    { label: 'One number', satisfied: /[0-9]/.test(password) },
    { label: 'One special character', satisfied: /[^A-Za-z0-9]/.test(password) },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        email,
        role: selectedRole,
        name: isRegisterMode ? fullName : email.split('@')[0],
      });
    }, 500);
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        email: 'sai.sankeerthana@gmail.com',
        role: selectedRole,
        name: 'Sai Sankeerthana',
      });
    }, 500);
  };

  const handleForgotPassword = () => {
    if (!email) {
      setErrorMessage('Please enter your email address first.');
      return;
    }
    setForgotPasswordSent(true);
    setTimeout(() => setForgotPasswordSent(false), 4000);
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF9F5] text-[#2C2C2C] font-['Poppins'] flex items-center justify-center p-4 sm:p-6 lg:p-10 relative overflow-hidden">
      {/* Soft Ambient Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#F28C82]/12 via-[#FFD8C2]/20 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#FFE8DB]/25 via-[#FFD8C2]/15 to-transparent blur-3xl pointer-events-none" />

      {/* Main Container Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-full max-w-4xl rounded-[32px] bg-white border border-[#FFD8C2] shadow-[0_20px_50px_rgba(242,140,130,0.08)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden relative z-10"
      >
        {/* ================= LEFT HERO SECTION (SIMPLE) ================= */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#FFF3EC] via-[#FFE8DB]/50 to-[#FFD8C2]/20 p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#FFD8C2]/60">
          
          <div className="space-y-6">
            {/* Logo & Title */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-[18px] bg-gradient-to-tr from-[#F28C82] to-[#E07A70] text-white flex items-center justify-center shadow-md shrink-0">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-[#2C2C2C]">
                  ResearchPilot <span className="text-[#F28C82]">AI</span>
                </h1>
                <p className="text-[11px] font-bold text-[#F28C82] tracking-wide uppercase">
                  Your Intelligent Research Assistant
                </p>
              </div>
            </div>

            {/* Subtitle & Description */}
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#2C2C2C]">
                AI-Powered Research Paper Analysis
              </h2>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-normal">
                Upload PDF, DOCX or IEEE papers and understand them with simple AI explanations, summaries and insights.
              </p>
            </div>
          </div>

          {/* Minimal Academic Visual Illustration */}
          <div className="my-8 flex items-center justify-center">
            <div className="w-32 h-32 rounded-[28px] bg-white border border-[#FFD8C2] shadow-lg flex flex-col items-center justify-center space-y-2 p-4 text-[#F28C82]">
              <BookOpen className="w-10 h-10 text-[#F28C82]" />
              <span className="text-[11px] font-bold text-[#2C2C2C] text-center leading-tight">
                Academic Paper Reader
              </span>
            </div>
          </div>

          <div className="text-[11px] font-semibold text-gray-400">
            ResearchPilot AI • Simple Academic Learning
          </div>
        </div>

        {/* ================= RIGHT LOGIN SECTION ================= */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
          
          {/* Header */}
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-[#2C2C2C] tracking-tight">
              Welcome to ResearchPilot AI
            </h2>
            <p className="text-xs text-[#3F3F46]">
              Sign in to continue your research journey.
            </p>
          </div>

          {/* Messages */}
          <AnimatePresence>
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="p-3 rounded-[16px] bg-red-50 border border-red-200 text-red-600 text-xs font-semibold"
              >
                {errorMessage}
              </motion.div>
            )}

            {forgotPasswordSent && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="p-3 rounded-[16px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2"
              >
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Password reset link sent to {email}!</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* ROLE SELECTION */}
            <div className="space-y-2">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 block">
                Select Role
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {roleOptions.map((role) => {
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      type="button"
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className={`p-2.5 rounded-[16px] border transition-all flex items-center justify-between gap-1 cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFF3EC] border-[#F28C82] text-[#2C2C2C] ring-2 ring-[#F28C82]/30 font-bold shadow-2xs'
                          : 'bg-[#FFF9F5]/80 border-[#FFD8C2]/60 text-gray-600 hover:bg-[#FFF3EC]/60 hover:text-[#2C2C2C] font-semibold'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-base shrink-0">{role.emoji}</span>
                        <span className="text-[11px] truncate">{role.label}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#F28C82] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FORM INPUTS */}
            <div className="space-y-3">
              {/* Full Name if register mode */}
              {isRegisterMode && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#2C2C2C]">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required={isRegisterMode}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs font-medium text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#F28C82]"
                    />
                  </div>
                </div>
              )}

              {/* Email Address */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#2C2C2C]">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs font-medium text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#F28C82]"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#2C2C2C]">Password</label>
                  {!isRegisterMode && (
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-[11px] font-bold text-[#F28C82] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-[16px] bg-[#FFF9F5] border border-[#FFD8C2] text-xs font-medium text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#F28C82]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Live Password Requirements (Only shown when user starts typing) */}
                <AnimatePresence>
                  {password.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-2.5 rounded-[14px] bg-[#FFF9F5] border border-[#FFD8C2]/60 text-[11px] space-y-1.5 overflow-hidden"
                    >
                      <p className="font-bold text-[#2C2C2C]">Password requirements:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10px]">
                        {passwordRequirements.map((req, idx) => (
                          <div
                            key={idx}
                            className={`flex items-center gap-1.5 transition-colors ${
                              req.satisfied ? 'text-emerald-700 font-semibold' : 'text-gray-400 font-normal'
                            }`}
                          >
                            {req.satisfied ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0 ml-1 mr-1" />
                            )}
                            <span>{req.label}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center justify-between text-xs text-[#3F3F46]">
              <label className="flex items-center gap-2 cursor-pointer font-medium select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#FFD8C2] text-[#F28C82] focus:ring-[#F28C82] accent-[#F28C82] cursor-pointer"
                />
                <span>Remember me</span>
              </label>
            </div>

            {/* Primary Action Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-[18px] bg-gradient-to-r from-[#F28C82] to-[#E07A70] hover:from-[#E07A70] hover:to-[#D1695F] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isRegisterMode ? 'Create Account' : 'Sign In'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          {/* OR Divider */}
          <div className="relative my-1">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#FFD8C2]/60" />
            </div>
            <div className="relative flex justify-center text-[10px] font-extrabold uppercase tracking-wider">
              <span className="bg-white px-3 text-gray-400">OR</span>
            </div>
          </div>

          {/* Continue with Google */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full py-2.5 rounded-[18px] bg-white border border-[#FFD8C2] hover:bg-[#FFF3EC] text-[#2C2C2C] text-xs font-bold transition-all flex items-center justify-center gap-3 cursor-pointer shadow-2xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </motion.button>

          {/* Create Account / Sign In Toggle */}
          <div className="text-center text-xs text-[#3F3F46]">
            {isRegisterMode ? (
              <>
                <span>Already have an account? </span>
                <button
                  type="button"
                  onClick={() => setIsRegisterMode(false)}
                  className="text-[#F28C82] font-bold hover:underline cursor-pointer"
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                <span>Don't have an account? </span>
                <button
                  type="button"
                  onClick={() => setIsRegisterMode(true)}
                  className="text-[#F28C82] font-bold hover:underline cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
