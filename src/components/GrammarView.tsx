'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { AlertTriangle, ArrowRight, BookOpen, CalendarDays, CheckCircle2, RotateCcw, SpellCheck } from 'lucide-react';
import { UserProgress } from '../types/toeic';
import {
  GRAMMAR_PASS_MARK,
  GRAMMAR_QUESTION_COUNT,
  GRAMMAR_TOPICS,
  grammarMastery,
  grammarQuestionIds,
} from '../data/grammar/topics';
import { GRAMMAR_LESSONS } from '../data/grammar/bank';
import { ROADMAP_DAYS } from '../data/roadmapData';

interface GrammarViewProps {
  userProgress: UserProgress;
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  onStartQuiz: (questionIds: string[]) => void;
  onOpenDay: (day: number) => void;
  /** Opened from a link to one topic (roadmap, dashboard): scroll to its lesson on phones. */
  jumpToTopic?: boolean;
}

const STATUS_STYLE = {
  new: 'bg-slate-100 text-slate-600',
  learning: 'bg-amber-100 text-amber-800',
  mastered: 'bg-emerald-100 text-emerald-800',
};

export const GrammarView: React.FC<GrammarViewProps> = ({ userProgress, selectedTopicId, onSelectTopic, onStartQuiz, onOpenDay, jumpToTopic }) => {
  const masteries = useMemo(
    () => Object.fromEntries(GRAMMAR_TOPICS.map(t => [t.id, grammarMastery(t.id, userProgress)])),
    [userProgress]
  );
  const masteredCount = GRAMMAR_TOPICS.filter(t => masteries[t.id].status === 'mastered').length;
  const topic = GRAMMAR_TOPICS.find(t => t.id === selectedTopicId) ?? GRAMMAR_TOPICS[0];
  const lesson = GRAMMAR_LESSONS[topic.id];
  const mastery = masteries[topic.id];
  const days = ROADMAP_DAYS.filter(d => d.grammarTopicIds?.includes(topic.id)).map(d => d.day);

  // On phones the lesson sits below the topic list: bring it into view when a topic is
  // picked, or on arrival from a link to one topic — but not when the tab is just opened.
  // (Compares with the last topic rather than counting renders, so React's dev double-run is harmless.)
  const shownTopic = useRef(selectedTopicId);
  useEffect(() => {
    const changed = shownTopic.current !== selectedTopicId;
    shownTopic.current = selectedTopicId;
    if ((changed || jumpToTopic) && typeof window !== 'undefined' && window.innerWidth < 1024) {
      document.getElementById('grammar-topic')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedTopicId, jumpToTopic]);

  const statusLabel = (id: string) => {
    const m = masteries[id];
    return m.status === 'mastered' ? 'Đã nắm vững' : m.status === 'learning' ? `Đúng ${m.correct}/${GRAMMAR_QUESTION_COUNT}` : 'Chưa làm';
  };

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <SpellCheck className="w-6 h-6 text-indigo-600" /> Ngữ Pháp TOEIC
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {GRAMMAR_TOPICS.length} chủ điểm hay ra ở Part 5–6. Mỗi chủ điểm có bài học ngắn và {GRAMMAR_QUESTION_COUNT} câu kiểm tra từ cơ bản đến nâng cao.
            </p>
          </div>
          <div className="sm:text-right shrink-0">
            <p className="text-sm font-extrabold text-slate-900">
              Đã nắm vững {masteredCount}/{GRAMMAR_TOPICS.length}
            </p>
            <div className="w-full sm:w-48 h-2 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${(masteredCount / GRAMMAR_TOPICS.length) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Phones: a compact two-column picker; desktop: a full list with descriptions. */}
        <ul className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2 content-start">
          {GRAMMAR_TOPICS.map((t, i) => {
            const m = masteries[t.id];
            const active = t.id === topic.id;
            return (
              <li key={t.id}>
                <button
                  onClick={() => onSelectTopic(t.id)}
                  aria-current={active ? 'true' : undefined}
                  className={`w-full h-full text-left p-2.5 lg:p-3 rounded-2xl border transition-all flex items-start gap-2 lg:gap-3 ${
                    active ? 'bg-indigo-50 border-indigo-300 ring-1 ring-indigo-200' : 'bg-white border-slate-200 hover:border-indigo-200'
                  }`}
                >
                  <span
                    className={`w-6 h-6 lg:w-7 lg:h-7 rounded-full text-[11px] lg:text-xs font-black flex items-center justify-center shrink-0 ${
                      m.status === 'mastered' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {m.status === 'mastered' ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs lg:text-sm font-extrabold text-slate-900 leading-snug">{t.title}</span>
                    <span className="hidden lg:block text-[11px] text-slate-500 leading-snug">{t.short}</span>
                    <span className={`lg:hidden block text-[10px] font-semibold mt-0.5 ${m.status === 'mastered' ? 'text-emerald-700' : m.status === 'learning' ? 'text-amber-700' : 'text-slate-400'}`}>
                      {statusLabel(t.id)}
                    </span>
                    <span className="hidden lg:flex flex-wrap gap-1.5 mt-1.5">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${STATUS_STYLE[m.status]}`}>{statusLabel(t.id)}</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-50 text-sky-700">{t.frequency}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <section id="grammar-topic" className="lg:col-span-8 scroll-mt-28 space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">{topic.title}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{topic.frequency}</p>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${STATUS_STYLE[mastery.status]}`}>{statusLabel(topic.id)}</span>
            </div>

            {days.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                <CalendarDays className="w-4 h-4 text-indigo-500" />
                Học trong lộ trình:
                {days.map(d => (
                  <button key={d} onClick={() => onOpenDay(d)} className="font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded-md">
                    Ngày {d}
                  </button>
                ))}
              </div>
            )}

            {lesson && (
              <>
                <p className="text-sm text-slate-700 leading-relaxed">{lesson.summary}</p>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5 mb-2">
                    <BookOpen className="w-4 h-4 text-indigo-600" /> Quy tắc cần nhớ
                  </h3>
                  <ol className="space-y-2">
                    {lesson.rules.map((r, i) => (
                      <li key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                        <p className="text-sm text-slate-800 font-semibold leading-snug">{r.rule}</p>
                        <p className="text-xs text-indigo-700 mt-1 italic">Ví dụ: {r.example}</p>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                  <h3 className="text-sm font-extrabold text-amber-900 flex items-center gap-1.5 mb-1.5">
                    <AlertTriangle className="w-4 h-4" /> Bẫy hay gặp
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-amber-900">
                    {lesson.traps.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm">
            <h3 className="text-sm font-extrabold text-slate-900">Kiểm tra {GRAMMAR_QUESTION_COUNT} câu</h3>
            <p className="text-xs text-slate-500 mt-1">
              Câu 1–7 cơ bản, 8–14 trung bình, 15–20 nâng cao. Chọn đáp án là thấy giải thích ngay. Đúng từ {GRAMMAR_PASS_MARK}/{GRAMMAR_QUESTION_COUNT} câu là nắm vững chủ điểm này.
            </p>
            <div className="grid grid-cols-3 gap-2 mt-3 text-center">
              <div className="bg-slate-50 rounded-xl p-2">
                <p className="text-lg font-black text-slate-900">{mastery.answered}/{GRAMMAR_QUESTION_COUNT}</p>
                <p className="text-[10px] text-slate-500 font-semibold">Đã làm</p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-2">
                <p className="text-lg font-black text-emerald-700">{mastery.correct}</p>
                <p className="text-[10px] text-slate-500 font-semibold">Đúng</p>
              </div>
              <div className="bg-rose-50 rounded-xl p-2">
                <p className="text-lg font-black text-rose-600">{mastery.wrongIds.length}</p>
                <p className="text-[10px] text-slate-500 font-semibold">Sai (lần gần nhất)</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <button
                onClick={() => onStartQuiz(grammarQuestionIds(topic.id))}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2"
              >
                {mastery.answered === 0 ? 'Làm bài kiểm tra' : 'Làm lại cả 20 câu'} <ArrowRight className="w-4 h-4" />
              </button>
              {mastery.wrongIds.length > 0 && (
                <button
                  onClick={() => onStartQuiz(mastery.wrongIds)}
                  className="flex-1 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Làm lại {mastery.wrongIds.length} câu sai
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
