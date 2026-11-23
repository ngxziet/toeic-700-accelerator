'use client';

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { DailyLesson } from '../types/toeic';
import { LessonProgress } from '../data/roadmapData';
import { GRAMMAR_PASS_MARK, GRAMMAR_QUESTION_COUNT } from '../data/grammar/topics';

export interface DayStepsProps {
  lesson: DailyLesson;
  progress: LessonProgress;
  onViewTrick: (trickId: string) => void;
  onStartDrill: (questionIds: string[]) => void;
  onStudyWords: (ids: string[], label: string) => void;
  onStartFullTest: (testId: string) => void;
  /** Opens the grammar page at this topic (lesson + its 20-question check). */
  onOpenGrammar: (topicId: string) => void;
}

export interface DayStep {
  key: string;
  title: string;
  detail: string;
  status: string;
  done: boolean;
  /** False only when a step has nothing to check. */
  tracked: boolean;
  onClick: () => void;
}

const partLabel = (lesson: DailyLesson) =>
  lesson.targetPart.length >= 7 ? 'Part 1–7' : `Part ${lesson.targetPart.map(p => p.slice(4)).join(', ')}`;

/** The steps of a roadmap day, shared by the step list and the dashboard's "continue" button. */
export function buildDaySteps({
  lesson,
  progress,
  onViewTrick,
  onStartDrill,
  onStudyWords,
  onStartFullTest,
  onOpenGrammar,
}: DayStepsProps): DayStep[] {
  const { exam, review, vocabCheck, grammar, trick } = progress;
  const repeats = lesson.repeatCount ?? 0;
  const drillDetail =
    repeats > 0 && repeats < lesson.practiceQuestionCount
      ? `${partLabel(lesson)} · ${lesson.practiceQuestionCount - repeats} câu mới + ${repeats} câu ôn lại.`
      : repeats > 0
      ? `${partLabel(lesson)} · ôn lại các câu đã gặp, lần này cố đúng hết.`
      : `${partLabel(lesson)} · chấm ngay, có lời giải từng câu.`;

  const practice: DayStep = review
    ? {
        key: 'practice',
        title: `Làm lại ${review.ids.length} câu sai`,
        detail: 'Các câu bạn từng làm sai trong Sổ Câu Sai. Làm lại đến khi đúng hết.',
        status: `Đúng ${review.fixed}/${review.ids.length} câu`,
        done: review.fixed === review.ids.length,
        tracked: true,
        onClick: () => onStartDrill(review.ids),
      }
    : exam
    ? {
        key: 'practice',
        title: `Thi Full Test ${exam.label}`,
        detail: '200 câu, bấm giờ 120 phút như thi thật. Nộp bài là có điểm quy đổi.',
        status: exam.done ? 'Đã thi xong' : 'Chưa thi',
        done: exam.done,
        tracked: true,
        onClick: () => onStartFullTest(exam.testId),
      }
    : {
        key: 'practice',
        title: `Làm ${lesson.practiceQuestionCount} câu luyện`,
        detail: drillDetail,
        status: `Đã làm ${progress.drillDone}/${lesson.practiceQuestionCount} câu`,
        done: progress.practiceDone,
        tracked: true,
        onClick: () => onStartDrill(lesson.drillQuestionIds),
      };

  // Open the first topic still to learn; if all are learned, the first one (to review).
  const nextGrammar = grammar.find(g => g.mastery.status !== 'mastered') ?? grammar[0];
  const shortTitle = (t: string) => t.split(' (')[0];

  return [
    {
      key: 'trick',
      title: 'Học mẹo',
      detail: lesson.keyTrickTitle,
      status: !trick
        ? 'khoảng 5 phút'
        : trick.status === 'mastered'
        ? `Nắm vững · đúng ${trick.correct}/${trick.total} câu áp dụng`
        : trick.answered > 0
        ? `Đã luyện ${trick.answered}/${trick.total} câu · đúng ${trick.correct}`
        : trick.read
        ? `Đã học · còn ${trick.total} câu áp dụng để luyện`
        : `Chưa học · có ${trick.total} câu áp dụng`,
      done: progress.trickDone,
      tracked: !!trick,
      onClick: () => onViewTrick(lesson.keyTrickId),
    },
    practice,
    {
      key: 'words',
      title: `Học ${lesson.vocabCount} từ vựng`,
      detail: 'Thẻ có nghĩa, cấu trúc ngữ pháp, phát âm và câu ví dụ.',
      status: `Đã thuộc ${progress.wordsDone}/${lesson.vocabCount} từ`,
      done: progress.wordsComplete,
      tracked: true,
      onClick: () => onStudyWords(lesson.vocabIds, `Ngày ${lesson.day}`),
    },
    {
      key: 'check',
      title: `Kiểm tra ${vocabCheck.ids.length} từ`,
      detail: 'Mỗi từ một câu kiểu Part 5. Làm đúng là từ được tính đã thuộc.',
      status: `Đúng ${vocabCheck.correct}/${vocabCheck.ids.length} từ`,
      done: vocabCheck.done,
      tracked: true,
      onClick: () => onStartDrill(vocabCheck.ids),
    },
    ...(nextGrammar
      ? [
          {
            key: 'grammar',
            title: grammar.length > 1 ? `Ngữ pháp: ${grammar.length} chủ điểm` : `Ngữ pháp: ${shortTitle(grammar[0].title)}`,
            detail: `Bài học ngắn + ${GRAMMAR_QUESTION_COUNT} câu kiểm tra, đúng từ ${GRAMMAR_PASS_MARK} câu là nắm vững.`,
            status: grammar
              .map(g =>
                g.mastery.status === 'mastered'
                  ? `${shortTitle(g.title)}: đã nắm vững`
                  : `${shortTitle(g.title)}: đúng ${g.mastery.correct}/${GRAMMAR_QUESTION_COUNT}`
              )
              .join(' · '),
            done: progress.grammarDone,
            tracked: true,
            onClick: () => onOpenGrammar(nextGrammar.topicId),
          },
        ]
      : []),
  ];
}

/** First tracked step that isn't done — what "Tiếp tục" opens. */
export const nextDayStep = (steps: DayStep[]) => steps.find(s => s.tracked && !s.done) ?? null;

/** The steps of a roadmap day — shown on the dashboard and in the roadmap. */
export const DaySteps: React.FC<DayStepsProps> = props => {
  const steps = buildDaySteps(props);
  const tracked = steps.filter(s => s.tracked);
  const doneCount = tracked.filter(s => s.done).length;
  const next = nextDayStep(steps);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${(doneCount / tracked.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-bold text-slate-600 shrink-0">
          Xong {doneCount}/{tracked.length} bước
        </span>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-2.5">
        {steps.map((step, i) => {
          const isNext = step === next;
          return (
            <li key={step.key}>
              <button
                onClick={step.onClick}
                className={`group w-full h-full text-left px-3.5 py-3 rounded-2xl border transition-all active:scale-[0.99] flex items-start gap-3 ${
                  step.done
                    ? 'bg-emerald-50/70 border-emerald-200 hover:border-emerald-300'
                    : isNext
                    ? 'bg-white border-indigo-300 ring-2 ring-indigo-100 shadow-sm hover:border-indigo-400'
                    : 'bg-white border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/40'
                }`}
              >
                <span
                  className={`mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    step.done
                      ? 'bg-emerald-500 text-white'
                      : isNext
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {step.done ? <Check className="w-4 h-4" strokeWidth={3} /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 truncate">{step.title}</span>
                    {isNext && (
                      <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">
                        Làm tiếp
                      </span>
                    )}
                  </span>
                  <span className="block text-xs text-slate-500 leading-snug mt-0.5 line-clamp-1 sm:line-clamp-2">{step.detail}</span>
                  <span className={`block text-[11px] font-semibold mt-1 ${step.done ? 'text-emerald-700' : 'text-slate-600'}`}>
                    {step.status}
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 mt-1.5 shrink-0 text-slate-300 group-hover:text-indigo-500 transition-colors" />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
