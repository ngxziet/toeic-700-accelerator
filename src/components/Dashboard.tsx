'use client';

import React from 'react';
import { 
  Flame, 
  Target, 
  ArrowRight, 
  Lightbulb, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Layers, 
  TrendingUp, 
  Zap, 
  Award,
  Clock,
  Sparkles
} from 'lucide-react';
import { UserProgress } from '../types/toeic';
import { ROADMAP_DAYS } from '../data/roadmapData';
import { TOEIC_TRICKS } from '../data/tricksData';

interface DashboardProps {
  userProgress: UserProgress;
  onNavigate: (tab: string) => void;
  onSelectDay: (day: number) => void;
  onOpenTimer: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  userProgress,
  onNavigate,
  onSelectDay,
  onOpenTimer,
}) => {
  // Find current day based on completed days
  const completedCount = userProgress.completedDays.length;
  const currentDayNumber = completedCount + 1 <= 40 ? completedCount + 1 : 40;
  const todayLesson = ROADMAP_DAYS.find(d => d.day === currentDayNumber) || ROADMAP_DAYS[0];

  const latestScore = userProgress.testScores[0] || {
    totalScore: 650,
    listeningScore: 335,
    readingScore: 315
  };

  const highSuccessTricks = TOEIC_TRICKS.filter(t => t.successRate >= 95);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-10 shadow-xl border border-indigo-700/30">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-60 h-60 rounded-full bg-sky-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold mb-4 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>Phương pháp Pareto 80/20: Học đúng các dạng câu ra nhiều nhất</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-3">
            Bứt Phá Điểm Số <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">TOEIC 600 - 700+</span> Trong 40 Ngày
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Thiết kế riêng cho người đã có nền tảng: Bỏ qua lý thuyết vỡ lòng, đi thẳng vào các câu hỏi tần suất cao nhất, mẹo giải bẫy thực chiến tỉ lệ trúng &gt;90% chuẩn format ETS &amp; Study4.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                onSelectDay(todayLesson.day);
                onNavigate('roadmap');
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02]"
            >
              <span>Vào Học Ngày {todayLesson.day} ({todayLesson.durationMinutes}p)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenTimer}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/20 transition-all"
            >
              <Clock className="w-4 h-4 text-sky-300" />
              <span>Bật Phòng Tập Trung 1-1.5h</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Estimated Score */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ước Lượng Hiện Tại</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{latestScore.totalScore}</span>
            <span className="text-xs font-bold text-emerald-600">Aim: 700+</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Listening: {latestScore.listeningScore}</span>
            <span>Reading: {latestScore.readingScore}</span>
          </div>
        </div>

        {/* Study Streak */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Chuỗi Học Tập</span>
            <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
              <Flame className="w-4 h-4 fill-orange-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{userProgress.streak}</span>
            <span className="text-xs font-bold text-orange-600">Ngày liên tiếp</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">Kỷ luật 1 - 1.5h mỗi ngày</p>
        </div>

        {/* Roadmap Progress */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tiến Độ Lộ Trình</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{completedCount}/40</span>
            <span className="text-xs font-bold text-indigo-600">{Math.round((completedCount / 40) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
            <div 
              className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
              style={{ width: `${Math.max(5, (completedCount / 40) * 100)}%` }} 
            />
          </div>
        </div>

        {/* Error Notebook */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Sổ Tay Câu Sai</span>
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{userProgress.errorNotebook.length}</span>
            <span className="text-xs font-bold text-rose-600">Câu cần phục thù</span>
          </div>
          <button 
            onClick={() => onNavigate('notebook')}
            className="mt-2 text-[11px] font-bold text-rose-600 hover:text-rose-700 underline text-left"
          >
            Làm lại câu sai ngay →
          </button>
        </div>
      </div>

      {/* Today's Mission & Action Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-700 rounded-md">
                NHIỆM VỤ HÔM NAY • DAY {todayLesson.day}
              </span>
              <span className="text-xs font-medium text-slate-500">
                Thời lượng gợi ý: {todayLesson.durationMinutes} phút
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">{todayLesson.title}</h2>
          </div>

          <button
            onClick={() => {
              onSelectDay(todayLesson.day);
              onNavigate('roadmap');
            }}
            className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
          >
            <span>Bắt Đầu Buổi Học</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Step Actions for Today */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs mb-2">
              <span className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-[11px]">1</span>
              <span>MẸO THỰC CHIẾN</span>
            </div>
            <p className="font-semibold text-xs text-slate-800 mb-1">{todayLesson.keyTrickTitle}</p>
            <p className="text-[11px] text-slate-500">{todayLesson.focusSummary}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-sky-700 font-bold text-xs mb-2">
              <span className="w-5 h-5 rounded-full bg-sky-100 flex items-center justify-center text-[11px]">2</span>
              <span>BỘ CÂU HỎI TRỌNG TÂM</span>
            </div>
            <p className="font-semibold text-xs text-slate-800 mb-1">
              {todayLesson.practiceQuestionCount} câu hỏi chuẩn ETS
            </p>
            <p className="text-[11px] text-slate-500">
              Tập trung các bẫy điểm 650-700 hay lừa nhất.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-amber-700 font-bold text-xs mb-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[11px]">3</span>
              <span>TỪ VỰNG &amp; COLLOCATION</span>
            </div>
            <p className="font-semibold text-xs text-slate-800 mb-1">
              {todayLesson.vocabCount} cụm từ tần suất cao
            </p>
            <p className="text-[11px] text-slate-500">
              Có audio phát âm và ngữ cảnh đề thi thật.
            </p>
          </div>
        </div>
      </div>

      {/* 4 Phases Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Chiến Lược 4 Giai Đoạn (40 Ngày)</h3>
            <p className="text-xs text-slate-500">Từ nền tảng sẵn có đến phản xạ 700+ TOEIC</p>
          </div>
          <button
            onClick={() => onNavigate('roadmap')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            <span>Xem chi tiết</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Phase 1 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-indigo-600 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Giai Đoạn 1 • Day 1-10</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-2">High-Frequency Core</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Ăn trọn điểm Part 1, Part 2 và 15 dạng ngữ pháp Part 5 chiếm 75% đề thi.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mục tiêu: Đạt mốc 550-600</span>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-sky-500 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-sky-600 tracking-wider">Giai Đoạn 2 • Day 11-25</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-2">Listening &amp; Speed Reading</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Kỹ thuật bắt Paraphrase Part 3, 4 và Skimming/Scanning Part 7 không cần dịch cả bài.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-sky-600">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Mục tiêu: Đạt mốc 600-650</span>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-amber-500 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-amber-600 tracking-wider">Giai Đoạn 3 • Day 26-34</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-2">700+ Barrier Breakers</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Chinh phục đoạn đôi, đoạn ba (Cross-reference), câu hỏi ngụ ý và các bẫy khó nhằn.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-amber-600">
              <Award className="w-3.5 h-3.5" />
              <span>Mục tiêu: Vượt ngưỡng 650+</span>
            </div>
          </div>

          {/* Phase 4 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-rose-500 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-rose-600 tracking-wider">Giai Đoạn 4 • Day 35-40</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-2">Full Simulation &amp; Pacing</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Luyện đề Full Test 120 phút format ETS / Study4, kỷ luật thời gian 54 phút cho Part 7.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-rose-600">
              <Zap className="w-3.5 h-3.5" />
              <span>Mục tiêu: Vững vàng 700+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured High-Success Tricks Sneak Peek */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <Zap className="w-4 h-4 fill-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">Bộ Mẹo Thực Chiến Tỉ Lệ Đúng &gt;95%</h3>
              <p className="text-xs text-slate-600">Những quy luật bất thành văn của ETS giúp bạn tiết kiệm 50% thời gian</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('tricks')}
            className="text-xs font-bold text-amber-700 hover:text-amber-800 underline"
          >
            Xem tất cả mẹo →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highSuccessTricks.slice(0, 2).map((trick) => (
            <div 
              key={trick.id}
              onClick={() => onNavigate('tricks')}
              className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl border border-amber-200/60 shadow-sm cursor-pointer hover:border-amber-400 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-100 text-amber-800">
                  {trick.part.toUpperCase()}
                </span>
                <span className="text-xs font-black text-emerald-600 flex items-center gap-1">
                  ✓ {trick.successRate}% Success
                </span>
              </div>
              <h5 className="font-bold text-sm text-slate-900 mb-1">{trick.title}</h5>
              <p className="text-xs text-slate-600 line-clamp-2">{trick.tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
