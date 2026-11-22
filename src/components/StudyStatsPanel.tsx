'use client';

import React, { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Flame, Layers, Pencil, Play, Target } from 'lucide-react';
import { DailyActivity, UserProgress } from '../types/toeic';
import { addDays, daysUntil, parseDateKey, toDateKey } from '../lib/dates';

interface StudyStatsPanelProps {
  userProgress: UserProgress;
  onOpenTimer: () => void;
  onSetGoal: (minutes: number) => void;
  onSetExamDate: (dateKey: string) => void;
}

const WEEKS = 15;
const GOAL_OPTIONS = [30, 45, 60, 90, 120];
const WEEKDAY_LABELS = ['T2', '', 'T4', '', 'T6', '', 'CN'];
const HEAT_COLORS = ['bg-slate-100', 'bg-emerald-200', 'bg-emerald-300', 'bg-emerald-500', 'bg-emerald-700'];

// A single "effort" number per day, used for the heatmap colour.
const effortOf = (a?: DailyActivity): number =>
  a ? a.minutes + a.answered * 1.5 + a.vocab * 0.5 + a.daysDone * 20 : 0;

const levelOf = (effort: number): number => {
  if (effort <= 0) return 0;
  if (effort < 15) return 1;
  if (effort < 40) return 2;
  if (effort < 75) return 3;
  return 4;
};

const RING_R = 42;
const RING_C = 2 * Math.PI * RING_R;

export const StudyStatsPanel: React.FC<StudyStatsPanelProps> = ({
  userProgress,
  onOpenTimer,
  onSetGoal,
  onSetExamDate,
}) => {
  const [editingExam, setEditingExam] = useState(false);
  const activity = userProgress.dailyActivity;
  const todayKey = toDateKey();
  const today = activity[todayKey];
  const goal = userProgress.dailyGoalMinutes;
  const todayMinutes = today?.minutes ?? 0;
  const goalRatio = Math.min(1, todayMinutes / Math.max(1, goal));
  const todayAccuracy = today && today.answered > 0 ? Math.round((today.correct / today.answered) * 100) : null;

  // Last 7 days summary
  const week = useMemo(() => {
    let minutes = 0, answered = 0, correct = 0, activeDays = 0;
    for (let i = 0; i < 7; i++) {
      const a = activity[toDateKey(addDays(new Date(), -i))];
      if (!a) continue;
      minutes += a.minutes;
      answered += a.answered;
      correct += a.correct;
      if (effortOf(a) > 0) activeDays++;
    }
    return { minutes, answered, accuracy: answered > 0 ? Math.round((correct / answered) * 100) : null, activeDays };
  }, [activity]);

  // Heatmap grid: columns = weeks (oldest → newest), rows = Mon..Sun
  const grid = useMemo(() => {
    const now = new Date();
    const mondayOffset = (now.getDay() + 6) % 7; // 0 = Monday
    const start = addDays(now, -mondayOffset - (WEEKS - 1) * 7);
    const cols: { key: string; level: number; future: boolean; label: string }[][] = [];
    for (let w = 0; w < WEEKS; w++) {
      const col = [];
      for (let d = 0; d < 7; d++) {
        const date = addDays(start, w * 7 + d);
        const key = toDateKey(date);
        const a = activity[key];
        col.push({
          key,
          level: levelOf(effortOf(a)),
          future: key > todayKey,
          label: a
            ? `${date.toLocaleDateString('vi-VN')}: ${a.minutes} phút, ${a.answered} câu, ${a.vocab} từ`
            : `${date.toLocaleDateString('vi-VN')}: chưa học`,
        });
      }
      cols.push(col);
    }
    return cols;
  }, [activity, todayKey]);

  const examDays = userProgress.examDate ? daysUntil(userProgress.examDate) : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 sm:gap-4">
      {/* Today's goal */}
      <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-600" />
            Mục Tiêu Hôm Nay
          </h3>
          <label className="flex items-center gap-1 text-[11px] text-slate-500">
            <span className="sr-only">Mục tiêu mỗi ngày</span>
            <select
              value={goal}
              onChange={(e) => onSetGoal(Number(e.target.value))}
              className="bg-slate-50 border border-slate-200 rounded-lg px-1.5 py-1 text-[11px] font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              {(GOAL_OPTIONS.includes(goal) ? GOAL_OPTIONS : [...GOAL_OPTIONS, goal].sort((a, b) => a - b)).map(m => (
                <option key={m} value={m}>{m} phút/ngày</option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r={RING_R} fill="none" stroke="#ecfdf5" strokeWidth="10" />
              <circle
                cx="50" cy="50" r={RING_R} fill="none"
                stroke={goalRatio >= 1 ? '#059669' : '#10b981'}
                strokeWidth="10" strokeLinecap="round"
                strokeDasharray={RING_C}
                strokeDashoffset={RING_C * (1 - goalRatio)}
                className="transition-[stroke-dashoffset] duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {goalRatio >= 1 ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              ) : (
                <>
                  <span className="text-xl sm:text-2xl font-black text-slate-900 tabular-nums">{todayMinutes}</span>
                  <span className="text-[10px] font-semibold text-slate-500">/ {goal} phút</span>
                </>
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[10px] text-slate-500 font-semibold">Câu đã làm</p>
                <p className="text-sm font-black text-slate-900">
                  {today?.answered ?? 0}
                  {todayAccuracy !== null && <span className="ml-1 text-[10px] font-bold text-emerald-600">{todayAccuracy}%</span>}
                </p>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[10px] text-slate-500 font-semibold">Từ đã ôn</p>
                <p className="text-sm font-black text-slate-900">{today?.vocab ?? 0}</p>
              </div>
            </div>
            <button
              onClick={onOpenTimer}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs font-bold transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              {goalRatio >= 1 ? 'Đã đạt mục tiêu — học thêm' : 'Bấm giờ học ngay'}
            </button>
          </div>
        </div>

        {/* Exam countdown */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          {editingExam || !userProgress.examDate ? (
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-indigo-600 shrink-0" />
              <label className="text-xs font-semibold text-slate-700 shrink-0" htmlFor="exam-date">Ngày thi thật:</label>
              <input
                id="exam-date"
                type="date"
                min={todayKey}
                defaultValue={userProgress.examDate}
                onChange={(e) => {
                  if (e.target.value) {
                    onSetExamDate(e.target.value);
                    setEditingExam(false);
                  }
                }}
                className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <CalendarDays className="w-4 h-4 text-indigo-600 shrink-0" />
                <p className="text-xs text-slate-700 truncate">
                  {examDays !== null && examDays > 0 && (
                    <>Còn <span className="font-black text-indigo-700 text-sm">{examDays}</span> ngày đến ngày thi ({parseDateKey(userProgress.examDate).toLocaleDateString('vi-VN')})</>
                  )}
                  {examDays === 0 && <span className="font-bold text-rose-600">Hôm nay thi! Chúc bạn đạt 700+ 🍀</span>}
                  {examDays !== null && examDays < 0 && <span className="text-slate-500">Kỳ thi đã qua — đặt ngày thi mới?</span>}
                </p>
              </div>
              <button
                onClick={() => setEditingExam(true)}
                aria-label="Đổi ngày thi"
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Activity heatmap + weekly summary */}
      <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-500" />
            Nhật Ký Học Tập
          </h3>
          <span className="text-[11px] text-slate-500">{WEEKS} tuần gần nhất</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
            <p className="text-[10px] text-indigo-700 font-semibold flex items-center gap-1"><Clock className="w-3 h-3" />7 ngày qua</p>
            <p className="text-sm sm:text-base font-black text-slate-900">{week.minutes} <span className="text-[10px] font-semibold text-slate-500">phút</span></p>
          </div>
          <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100">
            <p className="text-[10px] text-sky-700 font-semibold flex items-center gap-1"><Layers className="w-3 h-3" />Câu hỏi</p>
            <p className="text-sm sm:text-base font-black text-slate-900">
              {week.answered}
              {week.accuracy !== null && <span className="ml-1 text-[10px] font-bold text-emerald-600">{week.accuracy}%</span>}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-orange-50/70 border border-orange-100">
            <p className="text-[10px] text-orange-700 font-semibold flex items-center gap-1"><Flame className="w-3 h-3" />Ngày học</p>
            <p className="text-sm sm:text-base font-black text-slate-900">{week.activeDays}<span className="text-[10px] font-semibold text-slate-500">/7</span></p>
          </div>
        </div>

        <div className="overflow-x-auto scrollbar-none">
          <div className="flex gap-[3px] w-max mx-auto">
            <div className="flex flex-col gap-[3px] mr-1">
              {WEEKDAY_LABELS.map((l, i) => (
                <span key={i} className="h-3 sm:h-3.5 text-[9px] leading-3 sm:leading-[14px] text-slate-400 w-4">{l}</span>
              ))}
            </div>
            {grid.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-[3px]">
                {col.map(cell => (
                  <div
                    key={cell.key}
                    title={cell.future ? undefined : cell.label}
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-[3px] ${
                      cell.future ? 'bg-transparent' : HEAT_COLORS[cell.level]
                    } ${cell.key === todayKey ? 'ring-2 ring-indigo-500 ring-offset-1' : ''}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-1 mt-3 text-[10px] text-slate-400">
          <span>Ít</span>
          {HEAT_COLORS.map(c => <span key={c} className={`w-2.5 h-2.5 rounded-[2px] ${c}`} />)}
          <span>Nhiều</span>
        </div>
      </div>
    </div>
  );
};
