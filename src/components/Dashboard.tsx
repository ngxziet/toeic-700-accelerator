'use client';

import React from 'react';
import { Flame, ArrowRight, AlertCircle, CheckCircle2, TrendingUp, Clock, RotateCcw, Trophy, CalendarDays, Target } from 'lucide-react';
import { UserProgress } from '../types/toeic';
import { ROADMAP_DAYS, ROADMAP_PHASES, lessonProgress, nextLessonDay } from '../data/roadmapData';
import { DaySteps, buildDaySteps, nextDayStep } from './DaySteps';
import { StudyStatsPanel } from './StudyStatsPanel';
import { LearningOverview } from './LearningOverview';
import { toDateKey } from '../lib/dates';

interface DashboardProps {
  userProgress: UserProgress;
  onNavigate: (tab: string) => void;
  onSelectDay: (day: number) => void;
  onOpenTimer: () => void;
  onStartDrill: (questionIds: string[]) => void;
  onViewTrick: (trickId: string) => void;
  onStudyWords: (ids: string[], label: string) => void;
  onStartFullTest: (testId: string) => void;
  onOpenGrammar: (topicId: string) => void;
  onMarkDayDone: (day: number) => void;
  onResetProgress?: () => void;
  onSetGoal: (minutes: number) => void;
  onSetExamDate: (dateKey: string) => void;
}

const TOTAL_DAYS = ROADMAP_DAYS.length;

export const Dashboard: React.FC<DashboardProps> = ({
  userProgress,
  onNavigate,
  onSelectDay,
  onOpenTimer,
  onStartDrill,
  onViewTrick,
  onStudyWords,
  onStartFullTest,
  onOpenGrammar,
  onMarkDayDone,
  onResetProgress,
  onSetGoal,
  onSetExamDate,
}) => {
  const completedDays = new Set(userProgress.completedDays ?? []);
  const completedCount = completedDays.size;
  const currentDayNumber = nextLessonDay(userProgress.completedDays);
  const todayLesson = ROADMAP_DAYS.find(d => d.day === currentDayNumber) || ROADMAP_DAYS[0];
  const todayProgress = lessonProgress(todayLesson, userProgress);
  const phase = ROADMAP_PHASES.find(p => todayLesson.day >= p.from && todayLesson.day <= p.to);

  const stepProps = {
    lesson: todayLesson,
    progress: todayProgress,
    onViewTrick,
    onStartDrill,
    onStudyWords,
    onStartFullTest,
    onOpenGrammar,
  };
  const steps = buildDaySteps(stepProps);
  const next = nextDayStep(steps);
  const tracked = steps.filter(s => s.tracked);
  const doneCount = tracked.filter(s => s.done).length;
  const dayFinished = completedDays.has(todayLesson.day);

  const latestScore = userProgress.testScores?.[0] ?? null;
  const previousScore = userProgress.testScores?.[1] ?? null;
  const scoreDelta = latestScore && previousScore ? latestScore.totalScore - previousScore.totalScore : null;
  const studiedToday = userProgress.lastActiveDate === toDateKey();
  const answers = Object.values(userProgress.testedQuestions ?? {});
  const correctAnswers = answers.filter(a => a.isCorrect).length;
  const wrongCount = userProgress.errorNotebook?.length || 0;

  const tiles = [
    {
      label: 'Điểm thi thử',
      value: latestScore ? String(latestScore.totalScore) : '—',
      note: latestScore
        ? `Nghe ${latestScore.listeningScore} · Đọc ${latestScore.readingScore}${scoreDelta ? ` · ${scoreDelta > 0 ? '▲' : '▼'}${Math.abs(scoreDelta)}` : ''}`
        : 'Chưa thi lần nào',
      icon: TrendingUp,
      tone: 'text-emerald-600 bg-emerald-50',
      onClick: () => onNavigate('practice'),
    },
    {
      label: 'Chuỗi học',
      value: `${userProgress.streak || 0} ngày`,
      note: userProgress.streak === 0 ? 'Học hôm nay để bắt đầu' : studiedToday ? 'Đã học hôm nay' : 'Học hôm nay để giữ chuỗi',
      icon: Flame,
      tone: 'text-orange-600 bg-orange-50',
      onClick: onOpenTimer,
    },
    {
      label: 'Câu đã làm',
      value: String(answers.length),
      note: answers.length > 0 ? `Đúng ${Math.round((correctAnswers / answers.length) * 100)}% (${correctAnswers} câu)` : 'Chưa làm câu nào',
      icon: Target,
      tone: 'text-indigo-600 bg-indigo-50',
      onClick: () => onNavigate('practice'),
    },
    {
      label: 'Sổ câu sai',
      value: String(wrongCount),
      note: wrongCount > 0 ? 'Bấm để làm lại' : 'Chưa có câu sai',
      icon: AlertCircle,
      tone: 'text-rose-600 bg-rose-50',
      onClick: () => onNavigate('notebook'),
    },
  ];

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      {/* Today at a glance: where you are and the one thing to do next */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 text-white p-5 sm:p-7 shadow-lg">
        <div className="absolute -top-16 -right-10 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-indigo-200 flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4" />
              Ngày {todayLesson.day}/{TOTAL_DAYS}
              {phase && <span className="text-indigo-300">· Giai đoạn {phase.phase}: {phase.name}</span>}
            </p>
            <h1 className="mt-1.5 text-lg sm:text-2xl font-extrabold leading-snug">{todayLesson.title}</h1>
            <p className="mt-1.5 text-xs sm:text-sm text-indigo-100/90">
              {dayFinished
                ? 'Bạn đã xong ngày này. Có thể ôn lại hoặc mở lộ trình để xem ngày tiếp theo.'
                : next
                ? `Đã xong ${doneCount}/${tracked.length} bước · khoảng ${todayLesson.durationMinutes} phút mỗi ngày`
                : 'Đã xong mọi bước — bấm "Xong Ngày" để sang ngày tiếp theo.'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            {next ? (
              <button
                onClick={next.onClick}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-800 font-bold text-sm shadow-md hover:bg-indigo-50 active:scale-[0.98] transition-all"
              >
                Tiếp tục: {next.title}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              !dayFinished && (
                <button
                  onClick={() => onMarkDayDone(todayLesson.day)}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-md active:scale-[0.98] transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" /> Xong Ngày {todayLesson.day}
                </button>
              )
            )}
            <button
              onClick={onOpenTimer}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold text-sm transition-all"
            >
              <Clock className="w-4 h-4 text-sky-300" /> Hẹn giờ tập trung
            </button>
          </div>
        </div>
        <div className="relative mt-5">
          <div className="flex justify-between text-[11px] text-indigo-200 mb-1">
            <span>Lộ trình 40 ngày</span>
            <span>
              {completedCount}/{TOTAL_DAYS} ngày
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-sky-300 to-emerald-300 transition-all" style={{ width: `${(completedCount / TOTAL_DAYS) * 100}%` }} />
          </div>
        </div>
      </section>

      {/* The day's steps */}
      <section id="today-plan" className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Các bước hôm nay</h2>
          <button onClick={() => onSelectDay(todayLesson.day)} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            Chi tiết ngày <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <DaySteps {...stepProps} />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <p className="text-[11px] text-slate-500 pt-2 sm:pt-3">
            Bấm vào từng bước để mở đúng chỗ cần học. Xong hết thì bấm “Xong Ngày {todayLesson.day}”.
          </p>
          <button
            onClick={() => onMarkDayDone(todayLesson.day)}
            disabled={dayFinished}
            className={`sm:mt-3 shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              dayFinished
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                : todayProgress.allDone
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {dayFinished ? `Đã xong Ngày ${todayLesson.day}` : `Xong Ngày ${todayLesson.day}`}
          </button>
        </div>
      </section>

      {/* Key numbers — each opens the place to improve it */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {tiles.map(tile => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.label}
              onClick={tile.onClick}
              className="text-left bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-md active:scale-[0.99] transition-all"
            >
              <span className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{tile.label}</span>
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${tile.tone}`}>
                  <Icon className="w-4 h-4" />
                </span>
              </span>
              <span className="block mt-2 text-2xl font-black text-slate-900">{tile.value}</span>
              <span className="block mt-1 text-[11px] text-slate-500 truncate">{tile.note}</span>
            </button>
          );
        })}
      </section>

      {/* What has been learned so far: tricks, grammar, words, accuracy per part */}
      <LearningOverview userProgress={userProgress} onNavigate={onNavigate} onViewTrick={onViewTrick} onOpenGrammar={onOpenGrammar} />

      {/* Daily goal, exam countdown & activity heatmap */}
      <StudyStatsPanel userProgress={userProgress} onOpenTimer={onOpenTimer} onSetGoal={onSetGoal} onSetExamDate={onSetExamDate} />

      {/* The four phases, from the same data as the roadmap */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">4 giai đoạn của lộ trình</h3>
          <button onClick={() => onNavigate('roadmap')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            Xem lộ trình <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ROADMAP_PHASES.map(p => {
            const total = p.to - p.from + 1;
            const done = ROADMAP_DAYS.filter(d => d.day >= p.from && d.day <= p.to && completedDays.has(d.day)).length;
            const current = phase?.phase === p.phase;
            return (
              <button
                key={p.phase}
                onClick={() => onSelectDay(current ? todayLesson.day : p.from)}
                className={`text-left p-4 rounded-2xl border transition-all hover:shadow-md ${
                  current ? 'bg-indigo-50 border-indigo-300 ring-1 ring-indigo-200' : 'bg-white border-slate-200 hover:border-indigo-200'
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wide ${current ? 'text-indigo-700' : 'text-slate-500'}`}>
                    Giai đoạn {p.phase} · Ngày {p.from}–{p.to}
                  </span>
                  {done === total ? (
                    <Trophy className="w-4 h-4 text-amber-500" />
                  ) : current ? (
                    <span className="text-[10px] font-bold text-indigo-700 bg-white px-1.5 py-0.5 rounded">Đang học</span>
                  ) : null}
                </span>
                <span className="block mt-1 font-bold text-sm text-slate-900">{p.name}</span>
                <span className="block mt-1 text-xs text-slate-500 leading-snug line-clamp-2">{p.goal}</span>
                <span className="mt-3 flex items-center gap-2">
                  <span className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <span className="block h-full rounded-full bg-indigo-500" style={{ width: `${(done / total) * 100}%` }} />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {done}/{total}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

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
            <span>Đặt lại tiến độ học tập về ban đầu</span>
          </button>
        </div>
      )}
    </div>
  );
};
