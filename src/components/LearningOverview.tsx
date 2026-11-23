'use client';

import React from 'react';
import { ArrowRight, BookOpen, Lightbulb, SpellCheck, Check } from 'lucide-react';
import { ToeicPart, UserProgress } from '../types/toeic';
import { TOEIC_TRICKS } from '../data/tricksData';
import { trickLearned, trickProgress } from '../data/trickPractice';
import { GRAMMAR_TOPICS, grammarMastery } from '../data/grammar/topics';
import { HIGH_FREQUENCY_VOCAB } from '../data/vocabData';
import { PRACTICE_QUESTIONS } from '../data/questionsData';

interface LearningOverviewProps {
  userProgress: UserProgress;
  onNavigate: (tab: string) => void;
  onViewTrick: (trickId: string) => void;
  onOpenGrammar: (topicId: string) => void;
}

const PARTS: { part: ToeicPart; label: string; name: string }[] = [
  { part: 'part1', label: 'P1', name: 'Mô tả tranh' },
  { part: 'part2', label: 'P2', name: 'Hỏi – đáp' },
  { part: 'part3', label: 'P3', name: 'Hội thoại' },
  { part: 'part4', label: 'P4', name: 'Bài nói' },
  { part: 'part5', label: 'P5', name: 'Điền câu' },
  { part: 'part6', label: 'P6', name: 'Điền đoạn' },
  { part: 'part7', label: 'P7', name: 'Đọc hiểu' },
];

/** Last question number of each part in a 200-question test (P1 1–6 … P7 147–200). */
const PART_ENDS: [number, ToeicPart][] = [
  [6, 'part1'],
  [31, 'part2'],
  [70, 'part3'],
  [100, 'part4'],
  [130, 'part5'],
  [146, 'part6'],
  [200, 'part7'],
];

const BANK_PART: Record<string, ToeicPart> = Object.fromEntries(PRACTICE_QUESTIONS.map(q => [q.id, q.part]));

/** Part of an answered question. Grammar-bank questions count as Part 5; vocab checks are left out. */
function partOf(id: string): ToeicPart | null {
  const test = /^t\d+-q(\d+)$/.exec(id);
  if (test) {
    const n = Number(test[1]);
    return PART_ENDS.find(([end]) => n <= end)?.[1] ?? null;
  }
  if (id.startsWith('g-')) return 'part5';
  if (id.startsWith('vq-')) return null;
  return BANK_PART[id] ?? null;
}

const CHIP: Record<string, string> = {
  new: 'bg-white text-slate-500 border-slate-200 hover:border-slate-300',
  read: 'bg-sky-50 text-sky-800 border-sky-200 hover:border-sky-300',
  practicing: 'bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-300',
  mastered: 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:border-emerald-400',
};

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);

/** "What have I learned": tricks, grammar, words, and accuracy per part — each opens the place to study it. */
export const LearningOverview: React.FC<LearningOverviewProps> = ({ userProgress, onNavigate, onViewTrick, onOpenGrammar }) => {
  const tricks = TOEIC_TRICKS.map(t => ({ trick: t, p: trickProgress(t, userProgress) }));
  const tricksLearned = tricks.filter(t => trickLearned(t.p)).length;
  const tricksMastered = tricks.filter(t => t.p.status === 'mastered').length;

  const grammar = GRAMMAR_TOPICS.map(t => ({ topic: t, m: grammarMastery(t.id, userProgress) }));
  const grammarMastered = grammar.filter(g => g.m.status === 'mastered').length;
  const grammarLearning = grammar.filter(g => g.m.status === 'learning').length;
  const nextGrammar = grammar.find(g => g.m.status !== 'mastered')?.topic ?? GRAMMAR_TOPICS[0];

  const totalWords = HIGH_FREQUENCY_VOCAB.length;
  const wordIds = new Set(HIGH_FREQUENCY_VOCAB.map(v => v.id));
  const wordsMastered = (userProgress.masteredVocabIds ?? []).filter(id => wordIds.has(id)).length;

  const byPart = new Map<ToeicPart, { answered: number; correct: number }>();
  Object.entries(userProgress.testedQuestions ?? {}).forEach(([id, r]) => {
    const part = partOf(id);
    if (!part) return;
    const s = byPart.get(part) ?? { answered: 0, correct: 0 };
    s.answered++;
    if (r.isCorrect) s.correct++;
    byPart.set(part, s);
  });
  // The weakest part with enough answers to judge (at least 10).
  const weakest = PARTS.map(p => ({ ...p, s: byPart.get(p.part) }))
    .filter(p => p.s && p.s.answered >= 10)
    .sort((a, b) => pct(a.s!.correct, a.s!.answered) - pct(b.s!.correct, b.s!.answered))[0];

  const cards = [
    {
      key: 'tricks',
      icon: Lightbulb,
      tone: 'text-amber-600 bg-amber-50',
      bar: 'bg-amber-500',
      label: 'Mẹo làm bài',
      value: `${tricksLearned}/${TOEIC_TRICKS.length}`,
      done: tricksLearned,
      total: TOEIC_TRICKS.length,
      note: `đã học · nắm vững ${tricksMastered}`,
      onClick: () => onNavigate('tricks'),
    },
    {
      key: 'grammar',
      icon: SpellCheck,
      tone: 'text-indigo-600 bg-indigo-50',
      bar: 'bg-indigo-500',
      label: 'Ngữ pháp',
      value: `${grammarMastered}/${GRAMMAR_TOPICS.length}`,
      done: grammarMastered,
      total: GRAMMAR_TOPICS.length,
      note: `nắm vững · đang học ${grammarLearning}`,
      onClick: () => onOpenGrammar(nextGrammar.id),
    },
    {
      key: 'vocab',
      icon: BookOpen,
      tone: 'text-emerald-600 bg-emerald-50',
      bar: 'bg-emerald-500',
      label: 'Từ vựng',
      value: `${wordsMastered}/${totalWords}`,
      done: wordsMastered,
      total: totalWords,
      note: `từ đã thuộc (${pct(wordsMastered, totalWords)}%)`,
      onClick: () => onNavigate('vocab'),
    },
  ];

  return (
    <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-5">
      <div>
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Bạn đã học được gì</h2>
        <p className="text-xs text-slate-500 mt-0.5">Bấm vào từng mục để học tiếp đúng chỗ đó.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {cards.map(c => {
          const Icon = c.icon;
          return (
            <button
              key={c.key}
              onClick={c.onClick}
              className="group text-left p-4 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all"
            >
              <span className="flex items-center gap-2">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${c.tone}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-xs font-bold text-slate-700">{c.label}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-auto text-slate-300 group-hover:text-indigo-500 transition-colors" />
              </span>
              <span className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-slate-900">{c.value}</span>
                <span className="text-[11px] text-slate-500">{c.note}</span>
              </span>
              <span className="mt-2 block h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <span className={`block h-full rounded-full ${c.bar}`} style={{ width: `${pct(c.done, c.total)}%` }} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Per part: which tricks are learned, and how accurate the answers are */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 className="text-sm font-extrabold text-slate-900">Theo từng Part</h3>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold text-slate-500">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm border border-slate-300 bg-white" />Chưa học</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-sky-200" />Đã học</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-200" />Đang luyện</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-300" />Nắm vững</span>
          </span>
        </div>
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl">
          {PARTS.map(({ part, label, name }) => {
            const s = byPart.get(part);
            const acc = s ? pct(s.correct, s.answered) : 0;
            const partTricks = tricks.filter(t => t.trick.part === part);
            const isWeak = weakest?.part === part && acc < 70;
            return (
              <div key={part} className="p-3 sm:px-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <div className="md:w-28 shrink-0 flex md:block items-center gap-2">
                  <span className="text-sm font-black text-slate-900">{label}</span>
                  <span className="md:block text-[11px] text-slate-500">{name}</span>
                </div>
                <div className="flex-1 flex flex-wrap gap-1.5">
                  {partTricks.map(({ trick, p }) => (
                    <button
                      key={trick.id}
                      onClick={() => onViewTrick(trick.id)}
                      title={trick.title}
                      className={`max-w-full px-2 py-1 rounded-lg border text-[11px] font-semibold text-left transition-colors flex items-center gap-1 ${CHIP[p.status]}`}
                    >
                      {p.status === 'mastered' && <Check className="w-3 h-3 shrink-0" strokeWidth={3} />}
                      <span className="truncate">{trick.title.split(' (')[0]}</span>
                      {p.answered > 0 && p.status !== 'mastered' && (
                        <span className="shrink-0 opacity-70">
                          {p.correct}/{p.total}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => onNavigate('practice')}
                  className="md:w-44 shrink-0 text-left"
                  title="Mở trang luyện đề"
                >
                  {s ? (
                    <>
                      <span className="flex justify-between text-[11px] font-semibold">
                        <span className={isWeak ? 'text-rose-600' : 'text-slate-600'}>
                          Đúng {acc}%{isWeak && ' · yếu nhất'}
                        </span>
                        <span className="text-slate-400">{s.answered} câu</span>
                      </span>
                      <span className="mt-1 block h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <span
                          className={`block h-full rounded-full ${acc >= 80 ? 'bg-emerald-500' : acc >= 60 ? 'bg-amber-400' : 'bg-rose-400'}`}
                          style={{ width: `${acc}%` }}
                        />
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] text-slate-400">Chưa làm câu nào</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-slate-500">
          Tỉ lệ đúng tính theo lần làm gần nhất của mỗi câu, gồm cả câu luyện ngữ pháp (tính vào Part 5).
        </p>
      </div>
    </section>
  );
};
