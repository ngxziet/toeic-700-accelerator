'use client';

import React from 'react';
import { 
  Flame, 
  Target, 
  BookOpen, 
  Lightbulb, 
  FileText, 
  AlertCircle, 
  Layers, 
  Clock, 
  Sparkles 
} from 'lucide-react';
import { UserProgress } from '../types/toeic';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  userProgress: UserProgress;
  onOpenTimer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  userProgress,
  onOpenTimer,
}) => {
  const wrongCount = userProgress.errorNotebook?.length || 0;

  const navItems = [
    { id: 'dashboard', label: 'Tổng Quan', icon: Target },
    { id: 'roadmap', label: 'Lộ Trình', icon: BookOpen },
    { id: 'tricks', label: 'Mẹo Bẫy', icon: Lightbulb },
    { id: 'practice', label: 'Phòng Thi', icon: FileText },
    { id: 'notebook', label: 'Sổ Câu Sai', icon: AlertCircle, badge: wrongCount > 0 ? wrongCount : undefined },
    { id: 'vocab', label: 'Flashcard', icon: Layers },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
          {/* Brand Logo */}
          <div 
            onClick={() => setCurrentTab('dashboard')}
            className="flex items-center gap-2 cursor-pointer group shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-black text-base sm:text-xl tracking-tight bg-gradient-to-r from-indigo-600 via-indigo-700 to-sky-600 bg-clip-text text-transparent">
                  TOEIC VIBE
                </span>
                <span className="px-1.5 py-0.2 text-[9px] sm:text-[10px] font-bold bg-indigo-100 text-indigo-700 rounded border border-indigo-200">
                  700+
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-slate-500 font-medium">80/20 High Frequency &amp; Battle Tricks</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold bg-rose-500 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Widgets */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Streak Counter */}
            <div 
              title="Chuỗi ngày học liên tục"
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 bg-orange-50 border border-orange-200 text-orange-700 rounded-lg text-[11px] sm:text-xs font-bold"
            >
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 fill-orange-500 animate-pulse" />
              <span>{userProgress.streak}d</span>
            </div>

            {/* Pomodoro Focus Button */}
            <button
              onClick={onOpenTimer}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-[11px] sm:text-xs font-semibold rounded-lg shadow-sm transition-all"
            >
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400" />
              <span>Học 60m</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Nav Scroller with Momentum Scrolling */}
      <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto px-3 py-2 bg-slate-50/95 border-t border-slate-200 scrollbar-none touch-pan-x">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium whitespace-nowrap rounded-xl transition-all shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200/90 active:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-white text-indigo-700' : 'bg-rose-500 text-white'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};
