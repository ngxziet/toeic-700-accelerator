'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DailyLesson } from '../types/toeic';
import { LessonProgress } from '../data/roadmapData';

interface DayStepsProps {
  lesson: DailyLesson;
  progress: LessonProgress;
  onViewTrick: (trickId: string) => void;
  onStartDrill: (questionIds: string[]) => void;
  onStudyWords: (ids: string[], label: string) => void;
  onStartFullTest: (testId: string) => void;
}

const partLabel = (lesson: DailyLesson) =>
  lesson.targetPart.length >= 7
    ? 'Part 1–7'
    : `Part ${lesson.targetPart.map(p => p.slice(4)).join(', ')}`;

/** The three steps of a roadmap day — shown on the dashboard and in the roadmap. */
export const DaySteps: React.FC<DayStepsProps> = ({
  lesson,
  progress,
  onViewTrick,
  onStartDrill,
  onStudyWords,
  onStartFullTest,
}) => {
  const { exam, review } = progress;
  const repeats = lesson.repeatCount ?? 0;
  const drillDetail =
    repeats > 0 && repeats < lesson.practiceQuestionCount
      ? `${partLabel(lesson)} · ${lesson.practiceQuestionCount - repeats} câu mới + ${repeats} câu ôn lại từ các ngày trước.`
      : repeats > 0
      ? `${partLabel(lesson)} · ôn lại các câu đã gặp, lần này cố đúng hết.`
      : `${partLabel(lesson)} · chọn đáp án là biết đúng sai và xem lời giải ngay.`;
  const steps = [
    {
      n: 1,
      title: 'Đọc mẹo',
      detail: lesson.keyTrickTitle,
      status: 'khoảng 5 phút',
      done: false,
      onClick: () => onViewTrick(lesson.keyTrickId),
    },
    review
      ? {
          n: 2,
          title: `Làm lại ${review.ids.length} câu sai`,
          detail: 'Các câu bạn từng làm sai, lấy từ Sổ Câu Sai. Làm lại đến khi đúng hết.',
          status: `Đã làm đúng ${review.fixed}/${review.ids.length} câu`,
          done: review.fixed === review.ids.length,
          onClick: () => onStartDrill(review.ids),
        }
      : exam
      ? {
          n: 2,
          title: `Thi Full Test ${exam.label}`,
          detail: '200 câu, bấm giờ 120 phút như thi thật. Nộp bài là có điểm quy đổi.',
          status: exam.done ? 'Đã thi xong' : 'Chưa thi',
          done: exam.done,
          onClick: () => onStartFullTest(exam.testId),
        }
      : {
          n: 2,
          title: `Làm ${lesson.practiceQuestionCount} câu luyện`,
          detail: drillDetail,
          status: `Đã làm ${progress.drillDone}/${lesson.practiceQuestionCount} câu`,
          done: progress.practiceDone,
          onClick: () => onStartDrill(lesson.drillQuestionIds),
        },
    {
      n: 3,
      title: `Học ${lesson.vocabCount} từ vựng`,
      detail: 'Thẻ có nghĩa, cấu trúc ngữ pháp, phát âm và câu ví dụ.',
      status: `Đã thuộc ${progress.wordsDone}/${lesson.vocabCount} từ`,
      done: progress.wordsComplete,
      onClick: () => onStudyWords(lesson.vocabIds, `Ngày ${lesson.day}`),
    },
  ];

  return (
    <ol className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
      {steps.map(step => (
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
                {step.status}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
};
