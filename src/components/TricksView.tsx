'use client';

import React, { useEffect, useState } from 'react';
import { 
  Lightbulb, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  ArrowRight, 
  ShieldAlert, 
  Award,
  ChevronDown,
  ChevronUp,
  BookCheck,
  RotateCcw,
} from 'lucide-react';
import { ToeicPart, UserProgress } from '../types/toeic';
import { TOEIC_TRICKS } from '../data/tricksData';
import { TRICK_PASS_RATE, TrickProgress, trickLearned, trickPracticeIds, trickProgress } from '../data/trickPractice';

interface TricksViewProps {
  userProgress: UserProgress;
  onPracticeTrick: (questionIds: string[]) => void;
  onToggleRead: (trickId: string) => void;
  selectedTrickId?: string;
}

export const TRICK_STATUS: Record<TrickProgress['status'], { label: string; cls: string }> = {
  new: { label: 'Chưa học', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
  read: { label: 'Đã học', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  practicing: { label: 'Đang luyện', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  mastered: { label: 'Nắm vững', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
};

export const TricksView: React.FC<TricksViewProps> = ({
  userProgress,
  onPracticeTrick,
  onToggleRead,
  selectedTrickId,
}) => {
  const progressById = Object.fromEntries(TOEIC_TRICKS.map(t => [t.id, trickProgress(t, userProgress)]));
  const learnedCount = TOEIC_TRICKS.filter(t => trickLearned(progressById[t.id])).length;
  const masteredCount = TOEIC_TRICKS.filter(t => progressById[t.id].status === 'mastered').length;
  // Opened from a roadmap day ("Đọc mẹo"): show that trick's part, open it and scroll to it,
  // so the learner lands on the trick instead of searching a list of 24.
  const linkedTrick = TOEIC_TRICKS.find(t => t.id === selectedTrickId);
  const [selectedPart, setSelectedPart] = useState<ToeicPart | 'all'>(linkedTrick?.part ?? 'all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [expandedTrickId, setExpandedTrickId] = useState<string | null>(linkedTrick?.id ?? null);

  useEffect(() => {
    if (!linkedTrick) return;
    setSelectedPart(linkedTrick.part);
    setSearchTerm('');
    setExpandedTrickId(linkedTrick.id);
    const timer = setTimeout(() => {
      document.getElementById(`trick-${linkedTrick.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
    return () => clearTimeout(timer);
  }, [linkedTrick]);

  const filteredTricks = TOEIC_TRICKS.filter((trick) => {
    const matchesPart = selectedPart === 'all' || trick.part === selectedPart;
    const matchesSearch = 
      trick.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trick.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trick.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesPart && matchesSearch;
  });

  const partTabs: { id: ToeicPart | 'all'; label: string }[] = [
    { id: 'all', label: 'Tất Cả Mẹo' },
    { id: 'part1', label: 'Part 1 (Tranh)' },
    { id: 'part2', label: 'Part 2 (Hỏi - Đáp)' },
    { id: 'part3', label: 'Part 3 (Hội thoại)' },
    { id: 'part4', label: 'Part 4 (Bài nói)' },
    { id: 'part5', label: 'Part 5 (Ngữ pháp)' },
    { id: 'part6', label: 'Part 6 (Điền đoạn)' },
    { id: 'part7', label: 'Part 7 (Đọc hiểu)' },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-100 text-amber-800 rounded-md">
              {TOEIC_TRICKS.length} mẹo cho cả 7 Part
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Mẹo Làm Bài &amp; Nhận Diện Bẫy</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Đọc mẹo, bấm “Đã hiểu mẹo này”, rồi luyện bộ câu áp dụng. Đúng từ {Math.round(TRICK_PASS_RATE * 100)}% cả bộ là nắm vững.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
              Đã học {learnedCount}/{TOEIC_TRICKS.length}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              Nắm vững {masteredCount}/{TOEIC_TRICKS.length}
            </span>
            <span className="w-32 h-2 rounded-full bg-slate-100 overflow-hidden">
              <span
                className="block h-full bg-emerald-500 rounded-full"
                style={{ width: `${(learnedCount / TOEIC_TRICKS.length) * 100}%` }}
              />
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm mẹo, quy tắc..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm"
          />
        </div>
      </div>

      {/* Part Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {partTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedPart(tab.id)}
            className={`px-4 py-2 text-xs font-bold whitespace-nowrap rounded-xl transition-all ${
              selectedPart === tab.id
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tricks Cards Grid */}
      <div className="space-y-4">
        {filteredTricks.map((trick) => {
          const isExpanded = expandedTrickId === trick.id;
          const tp = progressById[trick.id];
          const status = TRICK_STATUS[tp.status];
          const practiceIds = trickPracticeIds(trick);
          const tested = userProgress.testedQuestions ?? {};
          const wrongIds = practiceIds.filter(id => tested[id] && !tested[id].isCorrect);

          return (
            <div
              key={trick.id}
              id={`trick-${trick.id}`}
              className={`scroll-mt-32 bg-white rounded-3xl border transition-all overflow-hidden ${
                isExpanded ? 'border-indigo-400 shadow-md ring-2 ring-indigo-500/10' : 'border-slate-200 shadow-sm hover:border-slate-300'
              }`}
            >
              {/* Card Summary Header */}
              <div 
                onClick={() => setExpandedTrickId(isExpanded ? null : trick.id)}
                className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-md bg-indigo-100 text-indigo-700">
                      {trick.part.toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-slate-100 text-slate-600">
                      {trick.frequency}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${status.cls}`}>
                      {status.label}
                      {tp.answered > 0 && ` · đúng ${tp.correct}/${tp.total}`}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                    {trick.title}
                  </h3>

                  <p className="text-xs font-semibold text-indigo-600">
                    ⚡ {trick.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="text-xs font-bold text-slate-400 hover:text-indigo-600 hidden sm:inline">
                    {isExpanded ? 'Thu gọn' : 'Xem chi tiết & ví dụ'}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 space-y-6 bg-slate-50/40">
                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {trick.summary}
                  </p>

                  {/* Rules and Bad Habits */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Rules */}
                    <div className="p-4 rounded-2xl bg-white border border-slate-200">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5 mb-2.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Quy Tắc Vàng Cần Áp Dụng:</span>
                      </h4>
                      <ul className="space-y-2">
                        {trick.detailedRules.map((rule, idx) => (
                          <li key={idx} className="text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bad Habits */}
                    <div className="p-4 rounded-2xl bg-white border border-slate-200">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5 mb-2.5">
                        <ShieldAlert className="w-4 h-4" />
                        <span>Sai Lầm Chí Tử Cần Bỏ Ngay:</span>
                      </h4>
                      <ul className="space-y-2">
                        {trick.badHabitsToAvoid.map((habit, idx) => (
                          <li key={idx} className="text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                            <span>{habit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Real Exam Example */}
                  <div className="p-5 rounded-2xl bg-white border border-indigo-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-indigo-600 text-white rounded">
                        VÍ DỤ ĐỀ THI THẬT ETS
                      </span>
                      <span className="text-xs font-bold text-slate-800">{trick.realExamExample.question}</span>
                    </div>

                    <div className="space-y-2 mb-3">
                      {trick.realExamExample.options.map((opt) => (
                        <div 
                          key={opt.id}
                          className={`p-2.5 rounded-xl text-xs flex items-start justify-between gap-3 ${
                            opt.isCorrect 
                              ? 'bg-emerald-50 border border-emerald-200 text-emerald-950 font-semibold' 
                              : 'bg-slate-50 text-slate-600'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              opt.isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                            }`}>
                              {opt.id}
                            </span>
                            <span>{opt.text}</span>
                          </div>
                          {opt.note && (
                            <span className="text-[11px] font-normal italic text-slate-500">
                              {opt.note}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl text-xs text-indigo-900 leading-relaxed">
                      <strong>Phân tích giải nhanh:</strong> {trick.realExamExample.solutionAnalysis}
                    </div>
                  </div>

                  {/* Mark as learned, then apply it */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-slate-600">
                        Bộ áp dụng: <strong>{tp.total} câu</strong> cùng dạng, lấy từ đề Full Test và ngân hàng câu hỏi.{' '}
                        {tp.answered > 0 ? (
                          <span>
                            Đã làm {tp.answered}/{tp.total}, đúng <strong className="text-emerald-700">{tp.correct}</strong>.
                          </span>
                        ) : (
                          <span>Chưa làm câu nào.</span>
                        )}
                      </p>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${status.cls}`}>{status.label}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${(tp.correct / tp.total) * 100}%` }}
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                      <button
                        onClick={() => onToggleRead(trick.id)}
                        className={`flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl border transition-all ${
                          tp.read
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
                        }`}
                      >
                        <BookCheck className="w-4 h-4" />
                        {tp.read ? 'Đã hiểu mẹo này ✓' : 'Đánh dấu: đã hiểu mẹo này'}
                      </button>
                      {wrongIds.length > 0 && (
                        <button
                          onClick={() => onPracticeTrick(wrongIds)}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl border border-rose-200 text-rose-700 bg-white hover:bg-rose-50"
                        >
                          <RotateCcw className="w-4 h-4" /> Làm lại {wrongIds.length} câu sai
                        </button>
                      )}
                      <button
                        onClick={() => onPracticeTrick(practiceIds)}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
                      >
                        <Zap className="w-4 h-4 fill-white" />
                        {tp.answered > 0 ? `Luyện lại ${tp.total} câu áp dụng` : `Luyện ${tp.total} câu áp dụng`}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
