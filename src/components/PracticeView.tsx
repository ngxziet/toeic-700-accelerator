'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  RotateCcw, 
  Flag, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  HelpCircle, 
  ArrowLeft, 
  ArrowRight, 
  Layers, 
  Award, 
  Clock, 
  Sparkles, 
  Highlighter, 
  FileText,
  BookmarkCheck,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question, ExamTest, UserProgress, ToeicPart } from '../types/toeic';
import { PRACTICE_QUESTIONS, MOCK_TESTS } from '../data/questionsData';
import { AudioService } from '../lib/audioService';

interface PracticeViewProps {
  userProgress: UserProgress;
  onRecordAnswer: (questionId: string, selected: 'A' | 'B' | 'C' | 'D', isCorrect: boolean, notes?: string) => void;
  onSaveTestScore: (scoreData: {
    testId: string;
    testTitle: string;
    date: string;
    listeningScore: number;
    readingScore: number;
    totalScore: number;
    correctCount: number;
    totalCount: number;
    timeSpentSeconds: number;
  }) => void;
  filterQuestionIds?: string[];
  initialPart?: ToeicPart | 'all';
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  userProgress,
  onRecordAnswer,
  onSaveTestScore,
  filterQuestionIds,
  initialPart = 'all',
}) => {
  // Test selection states
  const [activeTest, setActiveTest] = useState<ExamTest | null>(null);
  const [selectedPartFilter, setSelectedPartFilter] = useState<ToeicPart | 'all'>(initialPart);
  const [isExamMode, setIsExamMode] = useState<boolean>(false); // Immediate feedback vs Submit at end
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // In-session test state
  const [userAnswers, setUserAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [revealedExplanations, setRevealedExplanations] = useState<Record<string, boolean>>({});
  const [testCompleted, setTestCompleted] = useState<boolean>(false);
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [showScript, setShowScript] = useState<boolean>(false);

  // Highlight state for reading passages
  const [highlightActive, setHighlightActive] = useState<boolean>(false);

  // Determine active questions set
  const questionsList: Question[] = useMemo(() => {
    if (activeTest) {
      return activeTest.questions;
    }
    if (filterQuestionIds && filterQuestionIds.length > 0) {
      return PRACTICE_QUESTIONS.filter(q => filterQuestionIds.includes(q.id));
    }
    if (selectedPartFilter !== 'all') {
      return PRACTICE_QUESTIONS.filter(q => q.part === selectedPartFilter);
    }
    return PRACTICE_QUESTIONS;
  }, [activeTest, filterQuestionIds, selectedPartFilter]);

  const currentQ: Question = questionsList[currentIndex] || questionsList[0];

  // Timer for test
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeTest && !testCompleted) {
      timer = setInterval(() => {
        setTimeSpent(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeTest, testCompleted]);

  // Handle Audio speech synthesis
  const handlePlayAudio = () => {
    if (isPlayingAudio) {
      AudioService.stop();
      setIsPlayingAudio(false);
      return;
    }

    const scriptToPlay = currentQ.audioScript || currentQ.prompt || '';
    if (!scriptToPlay) return;

    setIsPlayingAudio(true);
    AudioService.speak(scriptToPlay, {
      rate: audioSpeed,
      onEnd: () => setIsPlayingAudio(false),
    });
  };

  const handleSelectOption = (optId: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQ) return;
    setUserAnswers(prev => ({ ...prev, [currentQ.id]: optId }));

    const isCorrect = optId === currentQ.correctAnswer;
    if (isCorrect) {
      AudioService.playCorrectSound();
    } else {
      AudioService.playWrongSound();
    }

    onRecordAnswer(currentQ.id, optId, isCorrect, currentQ.trapType);

    if (!isExamMode) {
      setRevealedExplanations(prev => ({ ...prev, [currentQ.id]: true }));
    }
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds(prev => 
      prev.includes(qId) ? prev.filter(id => id !== qId) : [...prev, qId]
    );
  };

  const calculateScore = () => {
    let listeningCorrect = 0;
    let readingCorrect = 0;
    let listeningTotal = 0;
    let readingTotal = 0;

    questionsList.forEach(q => {
      const isListening = ['part1', 'part2', 'part3', 'part4'].includes(q.part);
      if (isListening) listeningTotal++;
      else readingTotal++;

      if (userAnswers[q.id] === q.correctAnswer) {
        if (isListening) listeningCorrect++;
        else readingCorrect++;
      }
    });

    const lScaled = listeningTotal > 0 ? Math.round((listeningCorrect / listeningTotal) * 495) : 350;
    const rScaled = readingTotal > 0 ? Math.round((readingCorrect / readingTotal) * 495) : 340;
    const totalScaled = Math.min(990, Math.max(10, lScaled + rScaled));

    return {
      listeningScore: lScaled,
      readingScore: rScaled,
      totalScore: totalScaled,
      correctCount: listeningCorrect + readingCorrect,
      totalCount: questionsList.length,
    };
  };

  const handleFinishTest = () => {
    setTestCompleted(true);
    AudioService.stop();
    setIsPlayingAudio(false);

    const scores = calculateScore();
    confetti({
      particleCount: 130,
      spread: 90,
      origin: { y: 0.5 }
    });

    onSaveTestScore({
      testId: activeTest?.id || 'practice-drill',
      testTitle: activeTest?.title || 'Luyện Tập Theo Bộ',
      date: 'Hôm nay',
      listeningScore: scores.listeningScore,
      readingScore: scores.readingScore,
      totalScore: scores.totalScore,
      correctCount: scores.correctCount,
      totalCount: scores.totalCount,
      timeSpentSeconds: timeSpent
    });
  };

  // If no test started and not in drill mode, show Test Selector
  if (!activeTest && (!filterQuestionIds || filterQuestionIds.length === 0)) {
    return (
      <div className="space-y-8 pb-16">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-700 rounded-md">
              PHÒNG THI &amp; LUYỆN TẬP
            </span>
            <span className="text-xs text-slate-500 font-medium">Format chuẩn Study4 &amp; ETS 2024</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Luyện Đề Bấm Giờ &amp; Bộ Câu Hỏi Tần Suất 80/20
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Mô phỏng chân thực áp lực phòng thi, audio chuẩn giọng người bản xứ, giải thích bẫy cặn kẽ và quy đổi điểm 10-990.
          </p>
        </div>

        {/* Featured Mock Tests */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            <span>Đề Thi Thử Mô Phỏng Chuẩn ETS</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MOCK_TESTS.map((test) => (
              <div 
                key={test.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between card-hover"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
                      {test.source}
                    </span>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {test.durationMinutes} phút
                    </span>
                  </div>

                  <h4 className="font-extrabold text-base text-slate-900 mb-2">
                    {test.title}
                  </h4>

                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    {test.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {test.partsIncluded.map(p => (
                      <span key={p} className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-600 rounded">
                        {p.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setActiveTest(test);
                      setIsExamMode(true);
                      setCurrentIndex(0);
                      setUserAnswers({});
                      setTestCompleted(false);
                      setTimeSpent(0);
                    }}
                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all text-center"
                  >
                    Thi Thử Tính Điểm
                  </button>

                  <button
                    onClick={() => {
                      setActiveTest(test);
                      setIsExamMode(false);
                      setCurrentIndex(0);
                      setUserAnswers({});
                      setTestCompleted(false);
                      setTimeSpent(0);
                    }}
                    className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all"
                    title="Luyện tập xem đáp án ngay"
                  >
                    Xem Ngay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Practice by Part Drill Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Luyện Chuyên Sâu Từng Part (Part-by-Part Drill)</h3>
              <p className="text-xs text-slate-500">Tập trung rèn phản xạ cho Part bạn đang yếu nhất</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { id: 'part1', name: 'Part 1', desc: 'Tranh ảnh (Photos)' },
              { id: 'part2', name: 'Part 2', desc: 'Hỏi & Đáp (Q&A)' },
              { id: 'part3', name: 'Part 3', desc: 'Hội thoại ngắn' },
              { id: 'part5', name: 'Part 5', desc: 'Ngữ pháp & Từ loại' },
              { id: 'part6', name: 'Part 6', desc: 'Điền đoạn văn' },
              { id: 'part7', name: 'Part 7', desc: 'Đọc hiểu văn bản' },
            ].map(p => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPartFilter(p.id as ToeicPart);
                  setActiveTest({
                    id: `drill-${p.id}`,
                    title: `Luyện Tập Tập Trung ${p.name}`,
                    description: p.desc,
                    source: 'Study4 Targeted Drill',
                    totalQuestions: PRACTICE_QUESTIONS.filter(q => q.part === p.id).length,
                    durationMinutes: 15,
                    partsIncluded: [p.id as ToeicPart],
                    questions: PRACTICE_QUESTIONS.filter(q => q.part === p.id)
                  });
                  setIsExamMode(false);
                  setCurrentIndex(0);
                  setUserAnswers({});
                  setTestCompleted(false);
                }}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-left transition-all group"
              >
                <span className="block font-black text-sm text-slate-800 group-hover:text-indigo-600 mb-1">
                  {p.name}
                </span>
                <span className="text-[11px] text-slate-500 line-clamp-1">{p.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- Active Test or Drill Screen ---
  const answeredCount = Object.keys(userAnswers).length;
  const isSelected = userAnswers[currentQ?.id];
  const isFlagged = flaggedIds.includes(currentQ?.id);
  const showExplanation = !isExamMode || revealedExplanations[currentQ?.id] || testCompleted;
  const isListeningQ = ['part1', 'part2', 'part3', 'part4'].includes(currentQ?.part);

  return (
    <div className="space-y-6 pb-20">
      {/* Top Test Navigation Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              AudioService.stop();
              setActiveTest(null);
            }}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Thoát bài thi"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-extrabold text-sm sm:text-base text-slate-900 line-clamp-1">
              {activeTest?.title || 'Luyện Tập Theo Bộ'}
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-indigo-600">Câu {currentIndex + 1} / {questionsList.length}</span>
              <span>•</span>
              <span>Đã trả lời: {answeredCount}/{questionsList.length}</span>
            </div>
          </div>
        </div>

        {/* Timer & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-mono font-bold">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>
              {String(Math.floor(timeSpent / 60)).padStart(2, '0')}:
              {String(timeSpent % 60).padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={() => toggleFlag(currentQ.id)}
            className={`p-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
              isFlagged 
                ? 'bg-amber-50 border-amber-300 text-amber-700' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            title="Đánh dấu câu hỏi cần xem lại"
          >
            <Flag className={`w-4 h-4 ${isFlagged ? 'fill-amber-500 text-amber-500' : ''}`} />
            <span className="hidden sm:inline">{isFlagged ? 'Đã Gắn Cờ' : 'Gắn Cờ'}</span>
          </button>

          <button
            onClick={handleFinishTest}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
          >
            Nộp Bài
          </button>
        </div>
      </div>

      {/* Listening Audio Player Bar (Shown when question has audio/listening) */}
      {isListeningQ && (
        <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3">
            <button
              onClick={handlePlayAudio}
              className="w-10 h-10 rounded-xl bg-indigo-500 hover:bg-indigo-600 flex items-center justify-center text-white shadow-lg transition-transform hover:scale-105"
            >
              {isPlayingAudio ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-indigo-400" />
                <span className="font-bold text-xs">Audio ETS Native Player</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-300">Giọng Chuẩn Bản Xứ</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {isPlayingAudio ? 'Đang phát âm thanh...' : 'Bấm Play để nghe câu hỏi và các phương án'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Speed Selector */}
            <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-[11px] font-bold">
              {[0.8, 1.0, 1.2].map(speed => (
                <button
                  key={speed}
                  onClick={() => setAudioSpeed(speed)}
                  className={`px-2 py-1 rounded ${audioSpeed === speed ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {speed}x
                </button>
              ))}
            </div>

            {/* Show Script Toggle */}
            <button
              onClick={() => setShowScript(!showScript)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors border border-slate-700"
            >
              {showScript ? 'Ẩn Transcript' : 'Xem Transcript'}
            </button>
          </div>
        </div>
      )}

      {/* Script Drawer if toggled */}
      {showScript && currentQ.audioScript && (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl animate-fadeIn">
          <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider block mb-1">
            TRANSCRIPT CHI TIẾT
          </span>
          <pre className="text-xs text-slate-800 font-sans whitespace-pre-wrap leading-relaxed">
            {currentQ.audioScript}
          </pre>
        </div>
      )}

      {/* Main Question Body: Dual pane for Part 6 & 7, Single pane for Part 1-5 */}
      <div className={`grid gap-6 ${currentQ.passage ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}>
        {/* Left Reading Passage for Part 6 & Part 7 */}
        {currentQ.passage && (
          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4 max-h-[600px] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold text-slate-900">{currentQ.passageTitle || 'Reading Passage'}</span>
              </div>
              <button
                onClick={() => setHighlightActive(!highlightActive)}
                className={`p-1.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 ${
                  highlightActive ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
                title="Bật/Tắt chế độ tô màu từ khóa"
              >
                <Highlighter className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-[11px]">Bút Highlight</span>
              </button>
            </div>

            <div className="text-xs sm:text-sm text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
              {currentQ.passage}
            </div>
          </div>
        )}

        {/* Right Pane: Question & Options (Full width or 6 cols) */}
        <div className={`${currentQ.passage ? 'lg:col-span-6' : 'max-w-3xl mx-auto w-full'} space-y-6`}>
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            {/* Question Meta tags */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-black uppercase rounded-md bg-indigo-100 text-indigo-700">
                  {currentQ.part.toUpperCase()} • CÂU {currentQ.questionNumber}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-slate-100 text-slate-600">
                  Tần suất: {currentQ.frequencyLevel}
                </span>
              </div>
              {currentQ.trapType && (
                <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                  ⚠️ {currentQ.trapType}
                </span>
              )}
            </div>

            {/* Part 1 Image if exists */}
            {currentQ.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-inner max-w-md mx-auto">
                <img 
                  src={currentQ.image} 
                  alt="TOEIC Part 1 Photo" 
                  className="w-full h-56 object-cover"
                />
              </div>
            )}

            {/* Question Prompt */}
            {currentQ.prompt && (
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-snug">
                {currentQ.prompt}
              </h3>
            )}

            {/* Options List */}
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isUserChosen = userAnswers[currentQ.id] === opt.id;
                const isCorrect = opt.id === currentQ.correctAnswer;
                const isAnswered = !!userAnswers[currentQ.id];

                let optionStyles = 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800';

                if (isAnswered) {
                  if (showExplanation) {
                    if (isCorrect) {
                      optionStyles = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold shadow-sm';
                    } else if (isUserChosen) {
                      optionStyles = 'bg-rose-50 border-rose-400 text-rose-950 font-bold';
                    }
                  } else if (isUserChosen) {
                    optionStyles = 'bg-indigo-50 border-indigo-500 text-indigo-950 font-bold ring-2 ring-indigo-500/20';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${optionStyles}`}
                  >
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      showExplanation && isCorrect
                        ? 'bg-emerald-600 text-white'
                        : showExplanation && isUserChosen && !isCorrect
                        ? 'bg-rose-600 text-white'
                        : isUserChosen
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}>
                      {showExplanation && isCorrect ? <Check className="w-4 h-4 stroke-[3]" /> : opt.id}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-relaxed pt-0.5">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Detailed Explanation Accordion */}
            {showExplanation && (
              <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    LỜI GIẢI CHI TIẾT &amp; CHIẾN THUẬT PHÒNG THI
                  </span>
                  <span className="text-xs font-extrabold text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
                    Đáp án đúng: {currentQ.correctAnswer}
                  </span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {currentQ.explanation}
                </p>

                {currentQ.trickTip && (
                  <div className="p-3 bg-white rounded-xl border border-indigo-100 flex items-start gap-2 text-xs text-indigo-900">
                    <span className="font-extrabold text-amber-600 shrink-0">💡 Mẹo 5s:</span>
                    <span className="leading-relaxed">{currentQ.trickTip}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Question Navigation Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl disabled:opacity-40 disabled:pointer-events-none hover:bg-slate-50 transition-all shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Câu Trước</span>
            </button>

            <span className="text-xs font-bold text-slate-500">
              {currentIndex + 1} / {questionsList.length}
            </span>

            <button
              onClick={() => setCurrentIndex(prev => Math.min(questionsList.length - 1, prev + 1))}
              disabled={currentIndex === questionsList.length - 1}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl disabled:opacity-40 disabled:pointer-events-none hover:bg-indigo-700 transition-all shadow-md"
            >
              <span>Câu Tiếp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Floating Question Palette */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2.5 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
            {questionsList.map((q, idx) => {
              const isAnswered = !!userAnswers[q.id];
              const isFlag = flaggedIds.includes(q.id);
              const isCurrent = idx === currentIndex;

              let btnStyle = 'bg-slate-100 text-slate-600 hover:bg-slate-200';
              if (isCurrent) {
                btnStyle = 'ring-2 ring-indigo-600 font-black';
              }
              if (isAnswered) {
                btnStyle += ' bg-indigo-600 text-white';
              }
              if (isFlag) {
                btnStyle += ' ring-2 ring-amber-500';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold shrink-0 transition-all ${btnStyle}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-3 text-xs text-slate-500 shrink-0">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block" /> Đã làm
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Gắn cờ
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-200 inline-block" /> Chưa làm
            </span>
          </div>
        </div>
      </div>

      {/* Test Completed Modal */}
      {testCompleted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-md">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-black uppercase text-indigo-600 tracking-wider">
                KẾT QUẢ ĐÁNH GIÁ CHUẨN ETS
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-1">
                {calculateScore().totalScore} / 990 Điểm
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Thời gian làm bài: {Math.floor(timeSpent / 60)} phút {timeSpent % 60} giây
              </p>
            </div>

            {/* Score Split */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-xs text-slate-500 block">Listening Scaled</span>
                <span className="text-xl font-black text-sky-700">{calculateScore().listeningScore}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Reading Scaled</span>
                <span className="text-xl font-black text-emerald-700">{calculateScore().readingScore}</span>
              </div>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 text-left">
              💡 <strong>Nhận xét:</strong> Bạn đã đúng {calculateScore().correctCount} / {questionsList.length} câu. Các câu sai đã được hệ thống tự động lưu vào <strong>Sổ Tay Câu Sai</strong> để bạn ôn tập và tái đấu bất cứ lúc nào!
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setTestCompleted(false);
                  setIsExamMode(false);
                  setCurrentIndex(0);
                }}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
              >
                Xem Lại Toàn Bộ Câu
              </button>

              <button
                onClick={() => {
                  setTestCompleted(false);
                  setActiveTest(null);
                }}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Về Danh Sách Đề
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
