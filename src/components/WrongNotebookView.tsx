'use client';

import React, { useState, useEffect } from 'react';
import { 
  AlertCircle, 
  RotateCcw, 
  Trash2, 
  CheckCircle2, 
  ArrowRight, 
  ShieldAlert, 
  FileText,
  HelpCircle,
  Sparkles,
  Zap
} from 'lucide-react';
import { UserProgress, Question } from '../types/toeic';
import { ensureQuestionsLoaded, findQuestion } from '../data/tests/registry';

interface WrongNotebookViewProps {
  userProgress: UserProgress;
  onRetestQuestions: (questionIds: string[]) => void;
  onRemoveError: (questionId: string) => void;
}

export const WrongNotebookView: React.FC<WrongNotebookViewProps> = ({
  userProgress,
  onRetestQuestions,
  onRemoveError,
}) => {
  const [selectedPartFilter, setSelectedPartFilter] = useState<string>('all');

  const errorEntries = userProgress.errorNotebook;

  // Wrong answers from full tests need their test downloaded before they can be shown.
  const [, setLoadedTick] = useState(0);
  const errorKey = errorEntries.map(e => e.questionId).join(',');
  useEffect(() => {
    let alive = true;
    ensureQuestionsLoaded(errorEntries.map(e => e.questionId))
      .then(() => alive && setLoadedTick(t => t + 1))
      .catch(() => {});
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errorKey]);

  // Match question data
  const wrongQuestions = errorEntries.map(entry => {
    const question = findQuestion(entry.questionId);
    return {
      entry,
      question
    };
  }).filter(item => item.question !== undefined) as {
    entry: (typeof errorEntries)[0];
    question: Question;
  }[];

  const filteredItems = selectedPartFilter === 'all'
    ? wrongQuestions
    : wrongQuestions.filter(item => item.question.part === selectedPartFilter);

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-rose-100 text-rose-700 rounded-md">
              SỔ TAY CÂU SAI
            </span>
            <span className="text-xs text-slate-500 font-medium">Chiến lược diệt gọn điểm yếu</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Kho Lưu Trữ Các Bẫy Đã Từng Mắc Phải
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            "Không bao giờ để mất điểm 2 lần ở cùng 1 dạng bẫy". Làm lại cho đến khi đạt tỉ lệ đúng 100%.
          </p>
        </div>

        {wrongQuestions.length > 0 && (
          <button
            onClick={() => onRetestQuestions(wrongQuestions.map(w => w.question.id))}
            className="flex items-center gap-2 px-5 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition-all self-start md:self-auto hover:scale-[1.02]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tái Đấu Toàn Bộ {wrongQuestions.length} Câu Sai</span>
          </button>
        )}
      </div>

      {/* Part Filter Bar */}
      {wrongQuestions.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['all', 'part1', 'part2', 'part3', 'part5', 'part6', 'part7'].map((part) => (
            <button
              key={part}
              onClick={() => setSelectedPartFilter(part)}
              className={`px-3.5 py-1.5 text-xs font-bold whitespace-nowrap rounded-xl transition-all ${
                selectedPartFilter === part
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {part === 'all' ? 'Tất Cả Câu Sai' : part.toUpperCase()}
            </button>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-lg text-slate-900">Sổ Tay Hiện Đang Trống!</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Bạn chưa có câu sai nào trong mục này. Hãy vào mục Luyện Đề hoặc Lộ Trình để kiểm tra kiến thức, các câu làm sai sẽ tự động được gom về đây.
          </p>
        </div>
      ) : (
        /* Wrong Questions List */
        <div className="space-y-4">
          {filteredItems.map(({ entry, question }) => (
            <div 
              key={question.id}
              className="bg-white rounded-3xl border border-rose-200 shadow-sm p-6 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 text-[10px] font-black uppercase rounded bg-rose-100 text-rose-700">
                    {question.part.toUpperCase()} • CÂU {question.questionNumber}
                  </span>
                  {question.trapType && (
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                      ⚠️ {question.trapType}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-rose-600 font-bold">Bạn đã chọn: ({entry.userSelected})</span>
                  <span>•</span>
                  <span className="text-emerald-600 font-extrabold">Đáp án đúng: ({question.correctAnswer})</span>
                </div>
              </div>

              {/* Prompt */}
              {question.prompt && (
                <p className="font-bold text-sm sm:text-base text-slate-900 leading-relaxed">
                  {question.prompt}
                </p>
              )}

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {question.options.map(opt => {
                  const isUserPick = entry.userSelected === opt.id;
                  const isCorrect = question.correctAnswer === opt.id;

                  let optClass = 'bg-slate-50 border-slate-200 text-slate-700';
                  if (isCorrect) optClass = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold';
                  else if (isUserPick) optClass = 'bg-rose-50 border-rose-300 text-rose-950 font-semibold';

                  return (
                    <div 
                      key={opt.id}
                      className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${optClass}`}
                    >
                      <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black shrink-0 ${
                        isCorrect ? 'bg-emerald-600 text-white' : isUserPick ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {opt.id}
                      </span>
                      <span>{opt.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Explanation & User note */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                <p className="text-slate-700 leading-relaxed font-medium">
                  <strong>Giải thích:</strong> {question.explanation}
                </p>
                {question.trickTip && (
                  <p className="text-indigo-900 font-semibold">
                    💡 <strong>Mẹo tránh bẫy:</strong> {question.trickTip}
                  </p>
                )}
                {entry.notes && (
                  <div className="pt-2 border-t border-slate-200/80 text-slate-500 italic">
                    Ghi chú cá nhân: "{entry.notes}"
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  onClick={() => onRemoveError(question.id)}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  title="Đã thành thục và xóa khỏi sổ tay"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Đã Thuộc (Xóa)</span>
                </button>

                <button
                  onClick={() => onRetestQuestions([question.id])}
                  className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Làm Lại Câu Này</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
