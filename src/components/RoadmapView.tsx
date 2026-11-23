'use client';

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  Layers, 
  Lightbulb,
  CheckSquare,
  Square,
  Zap,
  Calendar,
  List,
  Volume2
} from 'lucide-react';
import { fireConfetti } from '../lib/confetti';
import { DailyLesson, UserProgress } from '../types/toeic';
import { ROADMAP_DAYS } from '../data/roadmapData';
import { TOEIC_TRICKS } from '../data/tricksData';
import { VOCAB_BY_ID } from '../data/vocabData';
import { AudioService } from '../lib/audioService';

interface RoadmapViewProps {
  userProgress: UserProgress;
  selectedDayNumber: number;
  onSelectDay: (day: number) => void;
  onMarkDayDone: (day: number) => void;
  onStartDrill: (questionIds: string[]) => void;
  onViewTrick: (trickId: string) => void;
  onStudyWords: (ids: string[], label: string) => void;
  onOpenTimer: () => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  userProgress,
  selectedDayNumber,
  onSelectDay,
  onMarkDayDone,
  onStartDrill,
  onViewTrick,
  onStudyWords,
  onOpenTimer,
}) => {
  const [selectedPhase, setSelectedPhase] = useState<number | 'all'>('all');
  const [taskChecklist, setTaskChecklist] = useState<Record<string, boolean>>({});
  
  // Mobile tab state: 'day-detail' (shows active day card) vs 'day-list' (shows 40 days list)
  const [mobileViewTab, setMobileViewTab] = useState<'day-detail' | 'day-list'>('day-detail');

  const activeDay: DailyLesson = ROADMAP_DAYS.find(d => d.day === selectedDayNumber) || ROADMAP_DAYS[0];
  const isDayCompleted = userProgress.completedDays?.includes(activeDay.day);

  const filteredDays = selectedPhase === 'all' 
    ? ROADMAP_DAYS 
    : ROADMAP_DAYS.filter(d => d.phase === selectedPhase);

  const toggleTask = (taskId: string) => {
    setTaskChecklist(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const handleCompleteDay = (day: number) => {
    onMarkDayDone(day);
    fireConfetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  const matchingTrick = TOEIC_TRICKS.find(t => t.id === activeDay.keyTrickId);

  const [showAllWords, setShowAllWords] = useState(false);
  const dayWords = activeDay.vocabIds.map(id => VOCAB_BY_ID[id]).filter(Boolean);
  const visibleWords = showAllWords ? dayWords : dayWords.slice(0, 6);
  const masteredCount = dayWords.filter(w => userProgress.masteredVocabIds?.includes(w.id)).length;

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-[10px] sm:text-xs font-bold bg-indigo-100 text-indigo-700 rounded-md">
              LỘ TRÌNH 40 NGÀY
            </span>
            <span className="text-[11px] sm:text-xs text-slate-500 font-medium">1 - 1.5 giờ / ngày • Aim 600 - 700+</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            Học Đúng Trọng Tâm 80/20 Từ Cơ Bản Đến Nâng Cao
          </h1>
        </div>

        {/* Phase Filter Tabs (Horizontal scroll on phone) */}
        <div className="flex items-center gap-1 overflow-x-auto p-1 bg-white border border-slate-200 rounded-2xl shadow-sm self-start md:self-auto scrollbar-none">
          <button
            onClick={() => setSelectedPhase('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
              selectedPhase === 'all' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Tất Cả (40 Ngày)
          </button>
          {[1, 2, 3, 4].map(p => (
            <button
              key={p}
              onClick={() => setSelectedPhase(p)}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-xl transition-all ${
                selectedPhase === p ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Phase {p}
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE SEGMENTED CONTROL: Switch between active day card & 40 days list */}
      <div className="lg:hidden flex items-center p-1 bg-slate-200/90 rounded-2xl">
        <button
          onClick={() => setMobileViewTab('day-detail')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            mobileViewTab === 'day-detail' 
              ? 'bg-white text-indigo-700 shadow-sm' 
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Nhiệm Vụ Ngày {activeDay.day}</span>
        </button>
        <button
          onClick={() => setMobileViewTab('day-list')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            mobileViewTab === 'day-list' 
              ? 'bg-white text-indigo-700 shadow-sm' 
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <List className="w-3.5 h-3.5" />
          <span>Đổi Ngày Khác (1-40)</span>
        </button>
      </div>

      {/* Main Grid: Left side Days List, Right side Active Day Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left List of Days (5 cols on desktop, toggled on mobile) */}
        <div className={`lg:col-span-5 space-y-2.5 sm:space-y-3 max-h-[700px] sm:max-h-[800px] overflow-y-auto pr-1 ${
          mobileViewTab === 'day-detail' ? 'hidden lg:block' : 'block'
        }`}>
          <div className="lg:hidden pb-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Chạm vào một ngày để xem bài học:</span>
          </div>

          {filteredDays.map((lesson) => {
            const isSelected = lesson.day === activeDay.day;
            const isCompleted = userProgress.completedDays?.includes(lesson.day);

            return (
              <div
                key={lesson.day}
                onClick={() => {
                  onSelectDay(lesson.day);
                  setMobileViewTab('day-detail');
                }}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer active:scale-[0.99] ${
                  isSelected
                    ? 'bg-indigo-50/90 border-indigo-400 shadow-sm ring-1 ring-indigo-400/20'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center ${
                      isCompleted 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : isSelected 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {lesson.day}
                    </span>
                    <span className="text-[11px] font-bold uppercase text-slate-500">
                      Phase {lesson.phase} • {lesson.targetSkill}
                    </span>
                  </div>

                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Đã xong</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lesson.durationMinutes}p
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-1 mb-1">
                  {lesson.title}
                </h4>

                <p className="text-[11px] text-slate-500 line-clamp-2">
                  {lesson.focusSummary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Active Day Detail Card (7 cols on desktop, default on mobile) */}
        <div className={`lg:col-span-7 lg:sticky lg:top-20 bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-5 sm:space-y-6 ${
          mobileViewTab === 'day-list' ? 'hidden lg:block' : 'block'
        }`}>
          {/* Day Title and Status */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
                <span className="px-2.5 py-0.5 text-xs font-black bg-indigo-600 text-white rounded-lg">
                  DAY {activeDay.day}
                </span>
                <span className="px-2 py-0.5 text-[11px] font-bold bg-slate-100 text-slate-700 rounded-md">
                  Phase {activeDay.phase}
                </span>
                <span className="px-2 py-0.5 text-[11px] font-bold bg-sky-100 text-sky-700 rounded-md">
                  {activeDay.targetSkill}
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-slate-900 leading-tight">
                {activeDay.title}
              </h2>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[11px] text-slate-400 block">Thời lượng</span>
              <span className="text-sm sm:text-base font-bold text-slate-800">{activeDay.durationMinutes}p</span>
            </div>
          </div>

          {/* Key Trick Spotlight */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-amber-800 uppercase tracking-wide">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                Mẹo Trọng Tâm Của Ngày
              </span>
              {matchingTrick && (
                <span className="text-[10px] font-black text-emerald-600 bg-white px-2 py-0.5 rounded-full border border-emerald-200">
                  ✓ {matchingTrick.successRate}% Success
                </span>
              )}
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">{activeDay.keyTrickTitle}</h4>
            <p className="text-xs text-slate-600">{activeDay.focusSummary}</p>
            {matchingTrick && (
              <button
                onClick={() => onViewTrick(matchingTrick.id)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 pt-1"
              >
                <span>Xem quy tắc chi tiết &amp; ví dụ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Action Checklist for Today */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-2.5 sm:mb-3 flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-indigo-600" />
              <span>Checklist 4 Bước Hoàn Thành Trong 60-90 Phút:</span>
            </h4>
            <div className="space-y-2">
              {activeDay.missionList.map((mission, idx) => {
                const taskId = `day-${activeDay.day}-task-${idx}`;
                const isChecked = !!taskChecklist[taskId];

                return (
                  <div
                    key={idx}
                    onClick={() => toggleTask(taskId)}
                    className={`flex items-start gap-2.5 sm:gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                      isChecked 
                        ? 'bg-emerald-50/60 border-emerald-200 text-slate-400 line-through' 
                        : 'bg-slate-50/80 border-slate-200 text-slate-800 hover:bg-slate-100 active:bg-slate-200'
                    }`}
                  >
                    {isChecked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span className="text-xs font-medium leading-relaxed">{mission}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Stats of the Day */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3 p-3.5 sm:p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div>
              <span className="text-[10px] sm:text-[11px] text-slate-500 block">Đề luyện hôm nay</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{activeDay.practiceQuestionCount} câu chuẩn ETS</span>
            </div>
            <div>
              <span className="text-[10px] sm:text-[11px] text-slate-500 block">Từ vựng &amp; Collocation</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{activeDay.vocabCount} cụm điểm nóng</span>
            </div>
          </div>

          {/* Words of the day */}
          {dayWords.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  Từ vựng Ngày {activeDay.day}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-emerald-700">
                    Đã thuộc {masteredCount}/{dayWords.length}
                  </span>
                  <button
                    onClick={() => onStudyWords(activeDay.vocabIds, `Ngày ${activeDay.day}`)}
                    className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-amber-100 text-amber-800 hover:bg-amber-200"
                  >
                    Học bằng thẻ →
                  </button>
                </div>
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
                        {w.grammar?.[0] && (
                          <p className="text-[11px] text-amber-800 mt-0.5 leading-snug">▸ {w.grammar[0]}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
              {dayWords.length > 6 && (
                <button
                  onClick={() => setShowAllWords(v => !v)}
                  className="w-full py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl"
                >
                  {showAllWords ? 'Thu gọn' : `Xem đủ ${dayWords.length} từ của ngày`}
                </button>
              )}
            </div>
          )}

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 pt-1">
            <button
              onClick={() => onStartDrill(activeDay.drillQuestionIds)}
              className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-md transition-all"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Luyện Bộ Câu Hỏi Ngày {activeDay.day}</span>
            </button>

            <button
              onClick={onOpenTimer}
              className="w-full sm:w-auto px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>Bật Focus {activeDay.durationMinutes}p</span>
            </button>

            <button
              onClick={() => handleCompleteDay(activeDay.day)}
              className={`w-full sm:w-auto px-4 py-3 text-xs font-bold rounded-xl border transition-all flex items-center justify-center gap-1.5 ${
                isDayCompleted
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{isDayCompleted ? 'Đã Xong' : 'Xong Ngày Này'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
