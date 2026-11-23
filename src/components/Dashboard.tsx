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
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { UserProgress } from '../types/toeic';
import { ROADMAP_DAYS, nextLessonDay } from '../data/roadmapData';
import { TOEIC_TRICKS } from '../data/tricksData';
import { StudyStatsPanel } from './StudyStatsPanel';
import { toDateKey } from '../lib/dates';

interface DashboardProps {
  userProgress: UserProgress;
  onNavigate: (tab: string) => void;
  onSelectDay: (day: number) => void;
  onOpenTimer: () => void;
  onStartDrill: (questionIds: string[]) => void;
  onViewTrick: (trickId: string) => void;
  onStudyWords: (ids: string[], label: string) => void;
  onMarkDayDone: (day: number) => void;
  onResetProgress?: () => void;
  onSetGoal: (minutes: number) => void;
  onSetExamDate: (dateKey: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  userProgress,
  onNavigate,
  onSelectDay,
  onOpenTimer,
  onStartDrill,
  onViewTrick,
  onStudyWords,
  onMarkDayDone,
  onResetProgress,
  onSetGoal,
  onSetExamDate,
}) => {
  // Find current day based on completed days
  const completedCount = userProgress.completedDays?.length || 0;
  const currentDayNumber = nextLessonDay(userProgress.completedDays);
  const todayLesson = ROADMAP_DAYS.find(d => d.day === currentDayNumber) || ROADMAP_DAYS[0];
  const drillDone = todayLesson.drillQuestionIds.filter(id => userProgress.testedQuestions?.[id]).length;
  const wordsDone = todayLesson.vocabIds.filter(id => userProgress.masteredVocabIds?.includes(id)).length;
  const allStepsDone =
    drillDone >= todayLesson.practiceQuestionCount && wordsDone >= todayLesson.vocabCount;

  const latestScore = userProgress.testScores && userProgress.testScores.length > 0
    ? userProgress.testScores[0]
    : null;

  const previousScore = userProgress.testScores.length > 1 ? userProgress.testScores[1] : null;
  const scoreDelta = latestScore && previousScore ? latestScore.totalScore - previousScore.totalScore : null;
  const studiedToday = userProgress.lastActiveDate === toDateKey();

  const highSuccessTricks = TOEIC_TRICKS.filter(t => t.successRate >= 95);

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white p-5 sm:p-10 shadow-xl border border-indigo-700/30">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-60 h-60 rounded-full bg-sky-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="hidden sm:inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-[11px] sm:text-xs font-semibold mb-3 sm:mb-4 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>Phương pháp Pareto 80/20: Học đúng các dạng câu ra nhiều nhất</span>
          </div>

          <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-3">
            Bứt Phá Điểm Số <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">TOEIC 600 - 700+</span> Trong 40 Ngày
          </h1>

          <p className="hidden sm:block text-slate-300 text-xs sm:text-base leading-relaxed mb-5 sm:mb-6">
            Thiết kế riêng cho người đã có nền tảng: Bỏ qua lý thuyết vỡ lòng, đi thẳng vào các câu hỏi tần suất cao nhất, mẹo giải bẫy thực chiến tỉ lệ trúng &gt;90% chuẩn format ETS &amp; Study4.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-3 sm:mt-0">
            <button
              onClick={onOpenTimer}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/20 transition-all"
            >
              <Clock className="w-4 h-4 text-sky-300" />
              <span>Bật Phòng Tập Trung 1-1.5h</span>
            </button>
          </div>
        </div>
      </div>

      {/* Today's plan: the one place a learner needs — three steps, each one click away */}
      <div id="today-plan" className="bg-white rounded-3xl border-2 border-indigo-200 shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="px-2.5 py-0.5 text-[10px] sm:text-xs font-bold bg-indigo-600 text-white rounded-md">
                HÔM NAY · NGÀY {todayLesson.day}/40
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-slate-500">khoảng {todayLesson.durationMinutes} phút</span>
            </div>
            <h2 className="text-base sm:text-xl font-bold text-slate-900 leading-snug">{todayLesson.title}</h2>
          </div>
          <button
            onClick={() => onSelectDay(todayLesson.day)}
            className="self-start shrink-0 text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
          >
            Chi tiết ngày →
          </button>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
          {[
            {
              n: 1,
              title: 'Đọc mẹo',
              detail: todayLesson.keyTrickTitle,
              progress: 'khoảng 5 phút',
              done: false,
              onClick: () => onViewTrick(todayLesson.keyTrickId),
              color: 'indigo',
            },
            {
              n: 2,
              title: `Làm ${todayLesson.practiceQuestionCount} câu luyện`,
              detail: 'Chọn đáp án là biết đúng sai và xem lời giải ngay.',
              progress: `Đã làm ${drillDone}/${todayLesson.practiceQuestionCount} câu`,
              done: drillDone >= todayLesson.practiceQuestionCount && todayLesson.practiceQuestionCount > 0,
              onClick: () => onStartDrill(todayLesson.drillQuestionIds),
              color: 'sky',
            },
            {
              n: 3,
              title: `Học ${todayLesson.vocabCount} từ vựng`,
              detail: 'Thẻ có nghĩa, cấu trúc ngữ pháp, phát âm và câu ví dụ.',
              progress: `Đã thuộc ${wordsDone}/${todayLesson.vocabCount} từ`,
              done: wordsDone >= todayLesson.vocabCount && todayLesson.vocabCount > 0,
              onClick: () => onStudyWords(todayLesson.vocabIds, `Ngày ${todayLesson.day}`),
              color: 'amber',
            },
          ].map(step => (
            <li key={step.n}>
              <button
                onClick={step.onClick}
                className={`w-full h-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all active:scale-[0.99] flex gap-3 ${
                  step.done
                    ? 'bg-emerald-50 border-emerald-200 hover:border-emerald-300'
                    : 'bg-slate-50 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    step.done ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  {step.done ? <CheckCircle2 className="w-4 h-4" /> : step.n}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-sm text-slate-900">{step.title}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </span>
                  <span className="block text-[11px] text-slate-500 leading-snug mt-0.5 line-clamp-2">{step.detail}</span>
                  <span className={`block text-[11px] font-bold mt-1.5 ${step.done ? 'text-emerald-700' : 'text-slate-600'}`}>
                    {step.progress}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
          <p className="text-[11px] text-slate-500">
            Làm lần lượt 1 → 2 → 3, xong thì bấm “Xong Ngày {todayLesson.day}” để sang ngày tiếp theo.
          </p>
          <button
            onClick={() => onMarkDayDone(todayLesson.day)}
            className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              allStepsDone
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Xong Ngày {todayLesson.day}
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Estimated Score */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm card-hover flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">Điểm Thi Thử</span>
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="text-xl sm:text-3xl font-black text-slate-900">
                {latestScore ? latestScore.totalScore : 'Chưa thi'}
              </span>
              {scoreDelta !== null && scoreDelta !== 0 ? (
                <span className={`text-[10px] sm:text-xs font-bold ${scoreDelta > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {scoreDelta > 0 ? '▲' : '▼'} {Math.abs(scoreDelta)}
                </span>
              ) : (
                <span className="text-[10px] sm:text-xs font-bold text-emerald-600">Aim 700+</span>
              )}
            </div>
          </div>
          <div className="mt-2 text-[10px] sm:text-[11px] text-slate-500 flex items-center justify-between">
            {latestScore ? (
              <>
                <span>L: {latestScore.listeningScore}</span>
                <span>R: {latestScore.readingScore}</span>
              </>
            ) : (
              <span 
                onClick={() => onNavigate('practice')}
                className="text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                Vào thi thử ngay →
              </span>
            )}
          </div>
        </div>

        {/* Study Streak */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm card-hover flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">Chuỗi Học</span>
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-orange-500" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="text-xl sm:text-3xl font-black text-slate-900">{userProgress.streak || 0}</span>
              <span className="text-[10px] sm:text-xs font-bold text-orange-600">Ngày</span>
            </div>
          </div>
          <p className="mt-2 text-[10px] sm:text-[11px] text-slate-500 truncate">
            {userProgress.streak === 0
              ? 'Học hôm nay để bắt đầu chuỗi!'
              : studiedToday
              ? '✓ Đã học hôm nay'
              : '⚠ Học hôm nay để giữ chuỗi!'}
          </p>
        </div>

        {/* Roadmap Progress */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm card-hover flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">Lộ Trình</span>
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="text-xl sm:text-3xl font-black text-slate-900">{completedCount}/40</span>
              <span className="text-[10px] sm:text-xs font-bold text-indigo-600">{Math.round((completedCount / 40) * 100)}%</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
            <div 
              className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
              style={{ width: `${Math.max(2, (completedCount / 40) * 100)}%` }} 
            />
          </div>
        </div>

        {/* Error Notebook */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm card-hover flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">Sổ Câu Sai</span>
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="text-xl sm:text-3xl font-black text-slate-900">{userProgress.errorNotebook?.length || 0}</span>
              <span className="text-[10px] sm:text-xs font-bold text-rose-600">Câu sai</span>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('notebook')}
            className="mt-2 text-[10px] sm:text-[11px] font-bold text-rose-600 hover:text-rose-700 underline text-left truncate"
          >
            {userProgress.errorNotebook?.length > 0 ? 'Làm lại câu sai ngay →' : 'Chưa có câu sai'}
          </button>
        </div>
      </div>

      {/* Daily goal, exam countdown & activity heatmap */}
      <StudyStatsPanel
        userProgress={userProgress}
        onOpenTimer={onOpenTimer}
        onSetGoal={onSetGoal}
        onSetExamDate={onSetExamDate}
      />

      {/* 4 Phases Overview */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">Chiến Lược 4 Giai Đoạn (40 Ngày)</h3>
            <p className="text-xs text-slate-500">Từ nền tảng sẵn có đến phản xạ 700+ TOEIC</p>
          </div>
          <button
            onClick={() => onNavigate('roadmap')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            <span>Chi tiết</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Phase 1 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-indigo-600 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Phase 1 • Day 1-10</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-1.5">High-Frequency Core</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Ăn trọn điểm Part 1, Part 2 và 15 dạng ngữ pháp Part 5 chiếm 75% đề thi.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mục tiêu: Đạt mốc 550-600</span>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-sky-500 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-sky-600 tracking-wider">Phase 2 • Day 11-25</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-1.5">Listening &amp; Speed Reading</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Kỹ thuật bắt Paraphrase Part 3, 4 và Skimming/Scanning Part 7.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-sky-600">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Mục tiêu: Đạt mốc 600-650</span>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-amber-500 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-amber-600 tracking-wider">Phase 3 • Day 26-34</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-1.5">700+ Barrier Breakers</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Chinh phục đoạn đôi, đoạn ba (Cross-reference), câu hỏi ngụ ý.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-amber-600">
              <Award className="w-3.5 h-3.5" />
              <span>Mục tiêu: Vượt ngưỡng 650+</span>
            </div>
          </div>

          {/* Phase 4 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="w-1.5 bg-rose-500 absolute left-0 top-0 bottom-0" />
            <span className="text-[10px] font-black uppercase text-rose-600 tracking-wider">Phase 4 • Day 35-40</span>
            <h4 className="font-bold text-sm text-slate-900 mt-1 mb-1.5">Full Simulation &amp; Pacing</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Luyện đề Full Test 120 phút format ETS / Study4, kỷ luật 54p Part 7.
            </p>
            <div className="flex items-center gap-1 text-[11px] font-bold text-rose-600">
              <Zap className="w-3.5 h-3.5" />
              <span>Mục tiêu: Vững vàng 700+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured High-Success Tricks Sneak Peek */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-3xl p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-lg">Bộ Mẹo Thực Chiến Tỉ Lệ Đúng &gt;95%</h3>
              <p className="text-[11px] sm:text-xs text-slate-600">Những quy luật bất thành văn của ETS giúp bạn tiết kiệm 50% thời gian</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('tricks')}
            className="text-xs font-bold text-amber-700 hover:text-amber-800 underline self-start sm:self-auto"
          >
            Tất cả mẹo →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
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
              <h5 className="font-bold text-xs sm:text-sm text-slate-900 mb-1">{trick.title}</h5>
              <p className="text-[11px] sm:text-xs text-slate-600 line-clamp-2">{trick.tagline}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Progress Confirmation if needed */}
      {onResetProgress && (
        <div className="flex justify-center pt-2">
          <button
            onClick={() => {
              if (confirm('Bạn có muốn đặt lại toàn bộ tiến độ học tập về Ngày 1 (0 ngày hoàn thành)?')) {
                onResetProgress();
              }
            }}
            className="text-xs text-slate-400 hover:text-rose-600 flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt Lại Tiến Độ Học Tập Về Ban Đầu</span>
          </button>
        </div>
      )}
    </div>
  );
};
