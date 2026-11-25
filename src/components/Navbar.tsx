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
  Sparkles,
  UserCircle2,
  SpellCheck
} from 'lucide-react';
import type { CloudState } from '../lib/cloudSync';
import { UserProgress } from '../types/toeic';
import { toDateKey } from '../lib/dates';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  userProgress: UserProgress;
  onOpenTimer: () => void;
  onOpenAccount: () => void;
  cloud: CloudState;
}

const SYNC_DOT: Record<string, string> = {
  synced: 'bg-emerald-500',
  syncing: 'bg-sky-500 animate-pulse',
  offline: 'bg-slate-400',
  error: 'bg-rose-500',
  loading: 'bg-slate-300',
};
const SYNC_LABEL: Record<string, string> = {
  synced: 'Đã đồng bộ',
  syncing: 'Đang đồng bộ...',
  offline: 'Offline — sẽ đồng bộ khi có mạng',
  error: 'Lỗi đồng bộ — bấm để xem',
  loading: 'Đang tải...',
};

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  userProgress,
  onOpenTimer,
  onOpenAccount,
  cloud,
}) => {
  const wrongCount = userProgress.errorNotebook?.length || 0;
  const studiedToday = userProgress.lastActiveDate === toDateKey();
  // `short` is the label under the icon in the phone / tablet tab grid, where all seven
  // tabs must fit side by side without scrolling.
  const navItems = [
    { id: 'dashboard', label: 'Hôm Nay', short: 'Hôm nay', icon: Target },
    { id: 'roadmap', label: 'Lộ Trình', short: 'Lộ trình', icon: BookOpen },
    { id: 'practice', label: 'Phòng Thi', short: 'Phòng thi', icon: FileText },
    { id: 'vocab', label: 'Từ Vựng', short: 'Từ vựng', icon: Layers },
    { id: 'grammar', label: 'Ngữ Pháp', short: 'Ngữ pháp', icon: SpellCheck },
    { id: 'tricks', label: 'Mẹo', short: 'Mẹo', icon: Lightbulb },
    { id: 'notebook', label: 'Sổ Câu Sai', short: 'Câu sai', icon: AlertCircle, badge: wrongCount > 0 ? wrongCount : undefined },
  ];

  return (
    <header className="sticky top-0 z-40 pt-safe bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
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
                <span className="px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold bg-indigo-100 text-indigo-700 rounded border border-indigo-200">
                  700+
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-slate-500 font-medium">Lộ trình 40 ngày đến 700+</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  title={item.label}
                  aria-label={item.label}
                  className={`relative flex items-center gap-1.5 px-3 py-2 text-xs whitespace-nowrap font-semibold rounded-lg transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-rose-500 text-white rounded-full">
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
              title={studiedToday ? 'Chuỗi ngày học liên tục — đã học hôm nay' : 'Chuỗi ngày học liên tục — học hôm nay để giữ chuỗi!'}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold border ${
                userProgress.streak > 0
                  ? 'bg-orange-50 border-orange-200 text-orange-700'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              <Flame className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                userProgress.streak > 0 ? 'text-orange-500 fill-orange-500' : 'text-slate-400'
              } ${userProgress.streak > 0 && !studiedToday ? 'animate-pulse' : ''}`} />
              <span>{userProgress.streak}d</span>
            </div>

            {/* Account / sync button */}
            {cloud.user ? (
              <button
                onClick={onOpenAccount}
                title={`${cloud.user.email} • ${SYNC_LABEL[cloud.status] || ''}`}
                aria-label="Tài khoản"
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-tr from-indigo-600 to-sky-500 text-white text-xs sm:text-sm font-black flex items-center justify-center shrink-0"
              >
                {cloud.user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cloud.user.avatarUrl} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                ) : (
                  cloud.user.name.charAt(0).toUpperCase()
                )}
                <span className={`absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${SYNC_DOT[cloud.status] || 'bg-slate-300'}`} />
              </button>
            ) : (
              <button
                onClick={onOpenAccount}
                title="Đăng nhập để học trên mọi thiết bị"
                className="flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] sm:text-xs font-bold transition-all"
              >
                <UserCircle2 className="w-4 h-4" />
                <span className="hidden sm:inline">Đăng nhập</span>
              </button>
            )}

            {/* Pomodoro Focus Button */}
            <button
              onClick={onOpenTimer}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-[11px] sm:text-xs font-semibold rounded-lg shadow-sm transition-all"
            >
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400" />
              <span className="hidden xs:inline">Học 60m</span>
            </button>
          </div>
        </div>
      </div>

      {/* Phone / tablet tabs: all seven visible at once, icon above a short label */}
      <nav className="xl:hidden grid grid-cols-7 border-t border-slate-200 bg-white/95 px-1 sm:px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 sm:py-2 transition-colors ${
                isActive ? 'text-indigo-700' : 'text-slate-500 active:text-slate-800'
              }`}
            >
              <span
                className={`relative flex items-center justify-center w-9 h-7 sm:w-11 rounded-full transition-colors ${
                  isActive ? 'bg-indigo-100' : ''
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.4 : 2} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1 right-0 min-w-[16px] h-4 px-1 text-[9px] leading-4 font-bold bg-rose-500 text-white rounded-full text-center">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </span>
              <span className={`text-[10px] sm:text-[11px] leading-tight whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.short}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
