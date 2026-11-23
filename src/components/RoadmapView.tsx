'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Lightbulb,
  Trophy,
  Volume2,
} from 'lucide-react';
import { fireConfetti } from '../lib/confetti';
import { DailyLesson, UserProgress } from '../types/toeic';
import { ROADMAP_DAYS, ROADMAP_PHASES, lessonProgress, nextLessonDay } from '../data/roadmapData';
import { VOCAB_BY_ID } from '../data/vocabData';
import { AudioService } from '../lib/audioService';
import { DaySteps } from './DaySteps';

interface RoadmapViewProps {
  userProgress: UserProgress;
  selectedDayNumber: number;
  onSelectDay: (day: number) => void;
  onMarkDayDone: (day: number) => void;
  onStartDrill: (questionIds: string[]) => void;
  onViewTrick: (trickId: string) => void;
  onStudyWords: (ids: string[], label: string) => void;
  onStartFullTest: (testId: string) => void;
  onOpenGrammar: (topicId: string) => void;
  onOpenTimer: () => void;
}

const SKILL_LABEL: Record<DailyLesson['targetSkill'], string> = {
  Listening: 'Nghe',
  Reading: 'Đọc',
  Both: 'Nghe + Đọc',
};

const SKILL_DOT: Record<DailyLesson['targetSkill'], string> = {
  Listening: 'bg-sky-500',
  Reading: 'bg-violet-500',
  Both: 'bg-amber-500',
};

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  userProgress,
  selectedDayNumber,
  onSelectDay,
  onMarkDayDone,
  onStartDrill,
  onViewTrick,
  onStudyWords,
  onStartFullTest,
  onOpenGrammar,
  onOpenTimer,
}) => {
  const completed = new Set(userProgress.completedDays ?? []);
  const currentDay = nextLessonDay(userProgress.completedDays);
  const allFinished = completed.size >= ROADMAP_DAYS.length;

  const activeDay: DailyLesson = ROADMAP_DAYS.find(d => d.day === selectedDayNumber) || ROADMAP_DAYS[0];
  const activeIndex = ROADMAP_DAYS.indexOf(activeDay);
  const activePhase = ROADMAP_PHASES.find(p => p.phase === activeDay.phase)!;
  const isDayCompleted = completed.has(activeDay.day);
  const progress = lessonProgress(activeDay, userProgress);

  // Phone: show only the selected day's phase in the map unless the learner expands it.
  const [showAllPhases, setShowAllPhases] = useState(false);
  const [showAllWords, setShowAllWords] = useState(false);
  useEffect(() => setShowAllWords(false), [activeDay.day]);

  const dayWords = activeDay.vocabIds.map(id => VOCAB_BY_ID[id]).filter(Boolean);
  const visibleWords = showAllWords ? dayWords : dayWords.slice(0, 5);

  const selectDay = (day: number) => {
    onSelectDay(day);
    // On phones the detail card sits under the map; bring it into view.
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      requestAnimationFrame(() => document.getElementById('roadmap-day')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  };

  const handleCompleteDay = () => {
    if (isDayCompleted) return;
    onMarkDayDone(activeDay.day);
    fireConfetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    const next = nextLessonDay([...Array.from(completed), activeDay.day]);
    if (next !== activeDay.day) onSelectDay(next);
  };

  const dayStatus = (day: number) =>
    completed.has(day) ? 'Đã xong' : day === currentDay ? 'Đang học' : 'Chưa học';

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      {/* Overview: where am I in the 40 days */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="px-2.5 py-0.5 text-[10px] sm:text-xs font-bold bg-indigo-100 text-indigo-700 rounded-md">
                LỘ TRÌNH 40 NGÀY
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-medium">60–90 phút mỗi ngày · mục tiêu 600–700+</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900">
              {allFinished ? 'Bạn đã hoàn thành cả 40 ngày 🎉' : `Đang học Ngày ${currentDay} · ${ROADMAP_PHASES.find(p => currentDay >= p.from && currentDay <= p.to)?.name}`}
            </h1>
          </div>
          {!allFinished && selectedDayNumber !== currentDay && (
            <button
              onClick={() => selectDay(currentDay)}
              className="self-start sm:self-auto shrink-0 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              Về Ngày {currentDay} →
            </button>
          )}
        </div>
        <div>
          <div className="flex justify-between text-[11px] font-semibold text-slate-500 mb-1">
            <span>Đã xong {completed.size}/40 ngày</span>
            <span>{Math.round((completed.size / 40) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
              style={{ width: `${(completed.size / 40) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Day map: 40 compact chips grouped by phase */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4">
          {ROADMAP_PHASES.map(phase => {
            const days = ROADMAP_DAYS.filter(d => d.phase === phase.phase);
            const doneInPhase = days.filter(d => completed.has(d.day)).length;
            const hiddenOnPhone = !showAllPhases && phase.phase !== activeDay.phase;
            return (
              <section key={phase.phase} className={hiddenOnPhone ? 'hidden lg:block' : ''}>
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <h3 className="text-xs font-extrabold text-slate-900">
                    Phase {phase.phase} · {phase.name}
                    <span className="ml-1.5 font-semibold text-slate-400">Ngày {phase.from}–{phase.to}</span>
                  </h3>
                  <span className={`text-[11px] font-bold ${doneInPhase === days.length ? 'text-emerald-600' : 'text-slate-500'}`}>
                    {doneInPhase}/{days.length}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug mb-2">{phase.goal}</p>
                <div className="grid grid-cols-8 lg:grid-cols-6 xl:grid-cols-8 gap-1.5">
                  {days.map(lesson => {
                    const isSelected = lesson.day === activeDay.day;
                    const isDone = completed.has(lesson.day);
                    const isCurrent = lesson.day === currentDay && !allFinished;
                    return (
                      <button
                        key={lesson.day}
                        onClick={() => selectDay(lesson.day)}
                        title={`Ngày ${lesson.day}: ${lesson.title}`}
                        aria-label={`Ngày ${lesson.day} — ${dayStatus(lesson.day)}: ${lesson.title}`}
                        aria-current={isSelected ? 'true' : undefined}
                        className={`relative aspect-square rounded-xl text-xs font-black flex items-center justify-center transition-all active:scale-95 ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-md'
                            : isDone
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : isCurrent
                            ? 'bg-white text-indigo-700 ring-2 ring-indigo-500 hover:bg-indigo-50'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {lesson.fullTest ? <Trophy className="w-3.5 h-3.5" /> : lesson.day}
                        {isDone && !isSelected && (
                          <CheckCircle2 className="absolute -top-1 -right-1 w-3.5 h-3.5 text-emerald-600 bg-white rounded-full" />
                        )}
                        <span className={`absolute bottom-1 w-1 h-1 rounded-full ${isSelected ? 'bg-white/80' : SKILL_DOT[lesson.targetSkill]}`} />
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <button
            onClick={() => setShowAllPhases(v => !v)}
            className="lg:hidden w-full py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl"
          >
            {showAllPhases ? 'Chỉ hiện giai đoạn đang xem' : 'Xem cả 40 ngày'}
          </button>

          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 border-t border-slate-100 text-[10px] text-slate-500">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-sky-500" />Nghe</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-violet-500" />Đọc</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Tổng hợp</span>
            <span className="flex items-center gap-1"><Trophy className="w-3 h-3" />Thi full test</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded ring-2 ring-indigo-500" />Đang học</span>
          </div>
        </div>

        {/* Selected day */}
        <div id="roadmap-day" className="lg:col-span-8 scroll-mt-20 bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-5">
          <div className="flex items-start gap-2">
            <button
              onClick={() => activeIndex > 0 && onSelectDay(ROADMAP_DAYS[activeIndex - 1].day)}
              disabled={activeIndex === 0}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 shrink-0"
              aria-label="Ngày trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                <span className="px-2 py-0.5 text-[11px] font-black bg-indigo-600 text-white rounded-md">NGÀY {activeDay.day}/40</span>
                <span className="px-2 py-0.5 text-[11px] font-bold bg-slate-100 text-slate-700 rounded-md">
                  Phase {activeDay.phase} · {activePhase.name}
                </span>
                <span className="px-2 py-0.5 text-[11px] font-bold bg-sky-50 text-sky-700 rounded-md">{SKILL_LABEL[activeDay.targetSkill]}</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <Clock className="w-3 h-3" />~{activeDay.durationMinutes} phút
                </span>
                <span
                  className={`px-2 py-0.5 text-[11px] font-bold rounded-md ${
                    isDayCompleted ? 'bg-emerald-100 text-emerald-700' : activeDay.day === currentDay ? 'bg-amber-100 text-amber-800' : 'bg-slate-50 text-slate-500'
                  }`}
                >
                  {dayStatus(activeDay.day)}
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-slate-900 leading-snug">{activeDay.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{activeDay.focusSummary}</p>
            </div>
            <button
              onClick={() => activeIndex < ROADMAP_DAYS.length - 1 && onSelectDay(ROADMAP_DAYS[activeIndex + 1].day)}
              disabled={activeIndex === ROADMAP_DAYS.length - 1}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 shrink-0"
              aria-label="Ngày sau"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <DaySteps
            lesson={activeDay}
            progress={progress}
            onViewTrick={onViewTrick}
            onStartDrill={onStartDrill}
            onStudyWords={onStudyWords}
            onStartFullTest={onStartFullTest}
            onOpenGrammar={onOpenGrammar}
          />

          {/* How to study today (tips, not a second checklist) */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
            <h3 className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-1.5">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              Cách học hôm nay
            </h3>
            <ul className="space-y-1 text-xs text-slate-700 leading-relaxed list-disc pl-5 marker:text-amber-500">
              {activeDay.missionList.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>

          {/* Words of the day */}
          {dayWords.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  Từ vựng Ngày {activeDay.day}
                </h3>
                <span className="text-[11px] font-semibold text-emerald-700">
                  Đã thuộc {progress.wordsDone}/{dayWords.length}
                </span>
              </div>
              <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
                {visibleWords.map(w => {
                  const mastered = userProgress.masteredVocabIds?.includes(w.id);
                  return (
                    <li key={w.id} className="flex items-start gap-2.5 px-3 py-2.5 bg-white">
                      <button
                        onClick={() => AudioService.speak(w.word, { rate: 0.9 })}
                        className="mt-0.5 p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 shrink-0"
                        title={`Nghe "${w.word}"`}
                        aria-label={`Nghe phát âm ${w.word}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline flex-wrap gap-x-2">
                          <span className={`font-bold text-sm ${mastered ? 'text-emerald-700' : 'text-slate-900'}`}>
                            {w.word}{mastered && ' ✓'}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">{w.phonetic}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-snug">{w.meaning}</p>
                        {w.grammar?.[0] && <p className="text-[11px] text-amber-800 mt-0.5 leading-snug">▸ {w.grammar[0]}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
              {dayWords.length > 5 && (
                <button
                  onClick={() => setShowAllWords(v => !v)}
                  className="w-full py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl"
                >
                  {showAllWords ? 'Thu gọn' : `Xem đủ ${dayWords.length} từ`}
                </button>
              )}
            </div>
          )}

          {/* Finish */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t border-slate-100">
            <button
              onClick={onOpenTimer}
              className="order-2 sm:order-1 text-xs font-semibold text-slate-600 hover:text-indigo-700 flex items-center justify-center gap-1.5 py-2"
            >
              <Clock className="w-4 h-4" />
              Hẹn giờ tập trung {activeDay.durationMinutes} phút
            </button>
            <button
              onClick={handleCompleteDay}
              disabled={isDayCompleted}
              className={`order-1 sm:order-2 px-5 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                isDayCompleted
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                  : progress.allDone
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                  : 'bg-white border border-slate-300 text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isDayCompleted ? `Đã xong Ngày ${activeDay.day}` : `Xong Ngày ${activeDay.day}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
