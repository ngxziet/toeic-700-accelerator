'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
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
  Check,
  Zap,
  BookOpen,
  Filter,
  Eye,
  Sliders,
  ChevronRight,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';
import { fireConfetti } from '../lib/confetti';
import { Question, ExamTest, UserProgress, ToeicPart } from '../types/toeic';
import { PRACTICE_QUESTIONS, MOCK_TESTS } from '../data/questionsData';
import { AudioService, SPEECH_ERROR_MESSAGES } from '../lib/audioService';
import { FULL_TESTS, LEVEL_INFO, PLANNED_TEST_COUNT, ensureQuestionsLoaded, findQuestion, loadFullTest } from '../data/tests/registry';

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
  /** Open this full test in timed exam mode as soon as the view mounts. */
  autoStartTestId?: string;
  onAutoStartHandled?: () => void;
}

const PART_INFO_MAP: Record<ToeicPart, { name: string; section: 'Listening' | 'Reading'; desc: string; count: string; tips: string }> = {
  part1: {
    name: 'Part 1: Photographs',
    section: 'Listening',
    desc: 'Tranh miêu tả đồ vật và con người',
    count: '6 câu thi thật',
    tips: 'Loại ngay câu có "being + V3" nếu tranh không có người. Tránh bẫy từ phát âm na ná.'
  },
  part2: {
    name: 'Part 2: Question - Response',
    section: 'Listening',
    desc: 'Hỏi & Đáp nhanh phản xạ tức thì',
    count: '25 câu thi thật',
    tips: 'Hỏi WH- tuyệt đối không chọn Yes/No. Đáp án gián tiếp "I don\'t know / Let me check" trúng 95%.'
  },
  part3: {
    name: 'Part 3: Short Conversations',
    section: 'Listening',
    desc: 'Hội thoại ngắn giữa 2-3 người',
    count: '39 câu thi thật',
    tips: 'Bắt buộc đọc trước 3 câu hỏi trước khi audio phát. Bắt cặp từ đồng nghĩa Paraphrase.'
  },
  part4: {
    name: 'Part 4: Short Talks',
    section: 'Listening',
    desc: 'Bài nói chuyện đơn, thông báo loa, tin nhắn',
    count: '30 câu thi thật',
    tips: 'Xác định nơi phát thông báo ở 2 câu đầu. Câu hỏi "do next" thường ở câu cuối.'
  },
  part5: {
    name: 'Part 5: Incomplete Sentences',
    section: 'Reading',
    desc: 'Điền từ vào câu đơn (Ngữ pháp & Từ vựng)',
    count: '30 câu thi thật',
    tips: 'Mẹo 5 giây: Nhìn 4 đáp án phân biệt Từ loại vs Từ vựng. Phân biệt Although vs Despite.'
  },
  part6: {
    name: 'Part 6: Text Completion',
    section: 'Reading',
    desc: 'Điền từ và câu vào đoạn văn bản',
    count: '16 câu thi thật',
    tips: 'Đọc câu trước và sau để chọn liên từ logic. Câu điền cả câu văn cần bám sát ngữ cảnh toàn bài.'
  },
  part7: {
    name: 'Part 7: Reading Comprehension',
    section: 'Reading',
    desc: 'Đọc hiểu đoạn đơn, đoạn đôi & đoạn ba',
    count: '54 câu thi thật',
    tips: 'Kỷ luật thời gian: 54 phút cho 54 câu. Đoạn đôi/ba luôn có câu bắt cầu Cross-reference giữa 2 bài.'
  }
};

export const PracticeView: React.FC<PracticeViewProps> = ({
  userProgress,
  onRecordAnswer,
  onSaveTestScore,
  filterQuestionIds,
  initialPart = 'all',
  autoStartTestId,
  onAutoStartHandled,
}) => {
  // Main view mode: 'exam-room' | 'part-drill' | 'trap-drill'
  const [activeTabMode, setActiveTabMode] = useState<'exam-room' | 'part-drill' | 'trap-drill'>('exam-room');

  // In-session test state
  const [activeTest, setActiveTest] = useState<ExamTest | null>(null);
  const [selectedPartFilter, setSelectedPartFilter] = useState<ToeicPart | 'all'>(initialPart);
  const [selectedScoreFilter, setSelectedScoreFilter] = useState<number | 'all'>('all');
  const [selectedTrapFilter, setSelectedTrapFilter] = useState<string>('all');
  // Drills opened from another screen (today's plan, wrong-answer notebook, tricks) are for
  // learning, so they give instant feedback; the exam lobby keeps timed exam mode.
  const [isExamMode, setIsExamMode] = useState<boolean>(!(filterQuestionIds && filterQuestionIds.length > 0));
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Mobile specific: Switch between reading passage and question
  const [mobileReadingTab, setMobileReadingTab] = useState<'passage' | 'question'>('question');

  const [userAnswers, setUserAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [revealedExplanations, setRevealedExplanations] = useState<Record<string, boolean>>({});
  const [testCompleted, setTestCompleted] = useState<boolean>(false);
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [showScript, setShowScript] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [showDirections, setShowDirections] = useState<boolean>(false);
  const [showAnswerSheet, setShowAnswerSheet] = useState<boolean>(false);

  // Reading Text highlighter state
  const [highlightActive, setHighlightActive] = useState<boolean>(false);

  // Drill questions from full tests resolve only once their test is loaded. The caller
  // loads them first, but if that failed (offline) or the module was reloaded, load the
  // missing tests here and re-render; on failure show a message instead of crashing.
  const [drillLoadTick, setDrillLoadTick] = useState(0);
  const [drillLoadState, setDrillLoadState] = useState<'idle' | 'loading' | 'failed'>('idle');
  const loadMissingDrillQuestions = () => {
    if (!filterQuestionIds?.some(id => !findQuestion(id))) return;
    setDrillLoadState('loading');
    ensureQuestionsLoaded(filterQuestionIds)
      .then(() => {
        // Ids that still don't resolve (e.g. a test that no longer exists) can't be retried.
        setDrillLoadState(filterQuestionIds.every(id => !findQuestion(id)) ? 'failed' : 'idle');
        setDrillLoadTick(t => t + 1);
      })
      .catch(() => setDrillLoadState('failed'));
  };
  useEffect(() => {
    loadMissingDrillQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterQuestionIds]);

  // Determine active questions set
  const questionsList: Question[] = useMemo(() => {
    if (activeTest) {
      return activeTest.questions;
    }
    // Drills may include full-test questions (e.g. retrying wrong answers from Đề 1); the
    // caller loads those tests first, so findQuestion can resolve every id.
    let list: Question[] = filterQuestionIds && filterQuestionIds.length > 0
      ? filterQuestionIds.map(id => findQuestion(id)).filter((q): q is Question => !!q)
      : PRACTICE_QUESTIONS;
    if (selectedPartFilter !== 'all') {
      list = list.filter(q => q.part === selectedPartFilter);
    }
    if (selectedScoreFilter !== 'all') {
      list = list.filter(q => q.targetScoreLevel === selectedScoreFilter);
    }
    if (selectedTrapFilter !== 'all') {
      list = list.filter(q => q.trapType?.toLowerCase().includes(selectedTrapFilter.toLowerCase()));
    }
    return list;
    // drillLoadTick: recompute once missing full-test questions have been loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTest, filterQuestionIds, selectedPartFilter, selectedScoreFilter, selectedTrapFilter, drillLoadTick]);

  const currentQ: Question = questionsList[currentIndex] || questionsList[0];

  // Stop audio when moving to another question — except within a Part 3/4 set, where the
  // next question shares the same recording (like the real test, it keeps playing).
  const playingScriptRef = useRef<string | null>(null);
  useEffect(() => {
    const sameRecording = !!playingScriptRef.current && playingScriptRef.current === currentQ?.audioScript;
    if (!sameRecording) {
      AudioService.stop();
      setIsPlayingAudio(false);
      playingScriptRef.current = null;
    }
    setAudioError(null);
    setShowScript(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, activeTest]);

  // Consecutive questions that share one recording, e.g. "Câu 32–34".
  const audioSetRange = useMemo(() => {
    if (!currentQ?.audioScript || !['part3', 'part4'].includes(currentQ.part)) return null;
    let first = currentIndex;
    let last = currentIndex;
    while (first > 0 && questionsList[first - 1]?.audioScript === currentQ.audioScript) first--;
    while (last < questionsList.length - 1 && questionsList[last + 1]?.audioScript === currentQ.audioScript) last++;
    if (first === last) return null;
    return [questionsList[first].questionNumber, questionsList[last].questionNumber] as const;
  }, [currentQ, currentIndex, questionsList]);

  // Stop audio when leaving the practice tab entirely
  useEffect(() => () => AudioService.stop(), []);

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

  // Exam mode counts down from the test's time limit and hands the test in at zero.
  const timeLimitSeconds = activeTest && isExamMode ? activeTest.durationMinutes * 60 : null;
  const secondsLeft = timeLimitSeconds !== null ? Math.max(0, timeLimitSeconds - timeSpent) : null;
  useEffect(() => {
    if (timeLimitSeconds !== null && !testCompleted && timeSpent >= timeLimitSeconds) {
      handleFinishTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeSpent, timeLimitSeconds, testCompleted]);

  // Audio synthesis player
  const handlePlayAudio = () => {
    if (isPlayingAudio) {
      AudioService.stop();
      setIsPlayingAudio(false);
      playingScriptRef.current = null;
      return;
    }

    const scriptToPlay = currentQ?.audioScript || currentQ?.prompt || '';
    if (!scriptToPlay) return;

    setAudioError(null);
    setIsPlayingAudio(true);
    playingScriptRef.current = currentQ?.audioScript ?? null;
    AudioService.speak(scriptToPlay, {
      rate: audioSpeed,
      onEnd: () => {
        setIsPlayingAudio(false);
        playingScriptRef.current = null;
      },
      onError: (kind) => setAudioError(SPEECH_ERROR_MESSAGES[kind]),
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

  // Keyboard shortcuts (desktop): A-D / 1-4 answer, ←/→ navigate, Space audio, F flag.
  // A ref keeps the listener stable while always calling the latest handlers.
  const shortcutRef = useRef<(e: KeyboardEvent) => void>(() => {});
  shortcutRef.current = (e: KeyboardEvent) => {
    const inExamRoom = !!activeTest || (!!filterQuestionIds && filterQuestionIds.length > 0);
    if (!inExamRoom || testCompleted || showAnswerSheet || !currentQ) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;

    const key = e.key.toUpperCase();
    const optionByKey: Record<string, 'A' | 'B' | 'C' | 'D'> = { A: 'A', B: 'B', C: 'C', D: 'D', '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    const opt = optionByKey[key];
    if (opt && currentQ.options.some(o => o.id === opt)) {
      e.preventDefault();
      handleSelectOption(opt);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setCurrentIndex(prev => Math.min(questionsList.length - 1, prev + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setCurrentIndex(prev => Math.max(0, prev - 1));
    } else if (e.key === ' ' && (currentQ.audioScript || ['part1', 'part2', 'part3', 'part4'].includes(currentQ.part))) {
      e.preventDefault();
      handlePlayAudio();
    } else if (key === 'F') {
      e.preventDefault();
      toggleFlag(currentQ.id);
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => shortcutRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const calculateScore = () => {
    let listeningCorrect = 0;
    let readingCorrect = 0;
    let listeningTotal = 0;
    let readingTotal = 0;

    const partBreakdown: Record<ToeicPart, { correct: number; total: number }> = {
      part1: { correct: 0, total: 0 },
      part2: { correct: 0, total: 0 },
      part3: { correct: 0, total: 0 },
      part4: { correct: 0, total: 0 },
      part5: { correct: 0, total: 0 },
      part6: { correct: 0, total: 0 },
      part7: { correct: 0, total: 0 },
    };

    questionsList.forEach(q => {
      const isListening = ['part1', 'part2', 'part3', 'part4'].includes(q.part);
      if (isListening) listeningTotal++;
      else readingTotal++;

      partBreakdown[q.part].total++;

      if (userAnswers[q.id] === q.correctAnswer) {
        if (isListening) listeningCorrect++;
        else readingCorrect++;
        partBreakdown[q.part].correct++;
      }
    });

    const lScaled = listeningTotal > 0 ? Math.round((listeningCorrect / listeningTotal) * 495) : 340;
    const rScaled = readingTotal > 0 ? Math.round((readingCorrect / readingTotal) * 495) : 320;
    const totalScaled = Math.min(990, Math.max(10, lScaled + rScaled));

    return {
      listeningScore: lScaled,
      readingScore: rScaled,
      totalScore: totalScaled,
      correctCount: listeningCorrect + readingCorrect,
      totalCount: questionsList.length,
      partBreakdown
    };
  };

  const handleFinishTest = () => {
    setTestCompleted(true);
    AudioService.stop();
    setIsPlayingAudio(false);

    const scores = calculateScore();
    fireConfetti({
      particleCount: 140,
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

  // Questions for a "Săn Bẫy" card: matched on trap label or tags. Shared by the card's
  // count badge and its start button so the two can never disagree.
  const trapQuestions = (trap: string) =>
    PRACTICE_QUESTIONS.filter(q =>
      q.trapType?.toLowerCase().includes(trap.toLowerCase()) ||
      q.tags.some(t => t.toLowerCase().includes(trap.toLowerCase()))
    );

  // Full tests are downloaded on demand (each is its own chunk).
  const [loadingTestId, setLoadingTestId] = useState<string | null>(null);
  const startFullTest = async (testId: string, exam: boolean) => {
    setLoadingTestId(testId);
    try {
      const test = await loadFullTest(testId);
      setActiveTest(test);
      setIsExamMode(exam);
      setCurrentIndex(0);
      setUserAnswers({});
      setRevealedExplanations({});
      setFlaggedIds([]);
      setTestCompleted(false);
      setTimeSpent(0);
    } catch {
      alert('Không tải được đề. Kiểm tra kết nối mạng rồi thử lại (đề đã mở một lần sẽ dùng được khi offline).');
    } finally {
      setLoadingTestId(null);
    }
  };

  useEffect(() => {
    if (!autoStartTestId) return;
    onAutoStartHandled?.();
    startFullTest(autoStartTestId, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartTestId]);

  // Launch a Part drill directly
  const startPartDrill = (part: ToeicPart, mode: 'exam' | 'instant') => {
    const partQuestions = PRACTICE_QUESTIONS.filter(q => q.part === part);
    setActiveTest({
      id: `drill-${part}`,
      title: `${PART_INFO_MAP[part].name} (${partQuestions.length} Câu Trọng Tâm)`,
      description: PART_INFO_MAP[part].desc,
      source: 'Study4 Targeted Drill',
      totalQuestions: partQuestions.length,
      durationMinutes: Math.max(5, Math.round(partQuestions.length * 1.2)),
      partsIncluded: [part],
      questions: partQuestions
    });
    setIsExamMode(mode === 'exam');
    setCurrentIndex(0);
    setUserAnswers({});
    setRevealedExplanations({});
    setTestCompleted(false);
    setTimeSpent(0);
  };

  // ==========================================
  // --- HOME / LOBBY SELECTION VIEW ----------
  // ==========================================
  if (!activeTest && (!filterQuestionIds || filterQuestionIds.length === 0)) {
    return (
      <div className="space-y-6 sm:space-y-8 pb-20">
        {/* Lobby Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
              <span className="px-2.5 py-0.5 text-[10px] sm:text-xs font-bold bg-indigo-100 text-indigo-700 rounded-md">
                TRUNG TÂM LUYỆN ĐỀ &amp; PHÒNG THI MÔ PHỎNG
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Format ETS 2024</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              Phòng Thi Đầy Đủ 7 Part &amp; Bộ Đề Bấm Giờ Chuẩn Hóa
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Mô phỏng 100% không gian thi thật: Audio bản xứ, phiếu tô đáp án trắc nghiệm, bài đọc chia đôi màn hình có bút highlight và chấm điểm quy đổi thang 10-990.
            </p>
          </div>

          {/* Mode Tabs (Scrollable on small phones) */}
          <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-2xl shadow-sm self-start md:self-auto overflow-x-auto w-full sm:w-auto scrollbar-none">
            <button
              onClick={() => setActiveTabMode('exam-room')}
              className={`flex-1 sm:flex-initial px-3 sm:px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                activeTabMode === 'exam-room' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Phòng Thi ETS</span>
            </button>

            <button
              onClick={() => setActiveTabMode('part-drill')}
              className={`flex-1 sm:flex-initial px-3 sm:px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                activeTabMode === 'part-drill' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Luyện 7 Part</span>
            </button>

            <button
              onClick={() => setActiveTabMode('trap-drill')}
              className={`flex-1 sm:flex-initial px-3 sm:px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                activeTabMode === 'trap-drill' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Săn Bẫy 80/20</span>
            </button>
          </div>
        </div>

        {/* TAB 1: PHÒNG THI ETS MÔ PHỎNG */}
        {activeTabMode === 'exam-room' && (
          <div className="space-y-6">
            {/* Full 200-question tests, ordered by difficulty */}
            <div className="space-y-3">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Bộ Đề Full Test 200 Câu · 120 Phút</h2>
                  <p className="text-[11px] sm:text-xs text-slate-500">
                    Đúng format thi thật (Part 1 → 7). Làm từ đề dễ đến khó. Đã có {FULL_TESTS.length}/{PLANNED_TEST_COUNT} đề, các đề sau đang được bổ sung.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {FULL_TESTS.map(meta => {
                  const attempts = (userProgress.testScores || []).filter(s => s.testId === meta.id);
                  const best = attempts.reduce<number | null>((m, s) => (m === null || s.totalScore > m ? s.totalScore : m), null);
                  const isLoading = loadingTestId === meta.id;
                  return (
                    <div key={meta.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-5 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 text-[10px] font-black uppercase rounded-md border ${LEVEL_INFO[meta.level].cls}`}>
                          {LEVEL_INFO[meta.level].label} · {meta.band}
                        </span>
                        <span className="text-[11px] text-slate-400 font-bold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {meta.durationMinutes} phút
                        </span>
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">Đề {meta.number} — Full Test {meta.questionCount} câu</h3>
                        <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{meta.description}</p>
                      </div>
                      <p className="text-[11px] font-semibold text-slate-600">
                        {attempts.length === 0
                          ? 'Chưa làm lần nào'
                          : `Đã thi ${attempts.length} lần · Cao nhất ${best} điểm`}
                      </p>
                      <div className="flex items-center gap-2 mt-auto">
                        <button
                          disabled={isLoading}
                          onClick={() => startFullTest(meta.id, true)}
                          className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5"
                        >
                          <Award className="w-4 h-4" />
                          {isLoading ? 'Đang tải đề…' : 'Thi 120 phút'}
                        </button>
                        <button
                          disabled={isLoading}
                          onClick={() => startFullTest(meta.id, false)}
                          className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 text-slate-700 font-semibold text-xs rounded-xl"
                          title="Luyện từng câu, chấm ngay và xem lời giải"
                        >
                          Luyện
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 pt-2">Đề Luyện Ngắn Theo Kỹ Năng</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {MOCK_TESTS.map((test) => (
                <div 
                  key={test.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 flex flex-col justify-between card-hover relative overflow-hidden"
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 text-[10px] font-black uppercase bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
                        {test.source}
                      </span>
                      <span className="text-xs text-slate-400 font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {test.durationMinutes} phút
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-snug">
                      {test.title}
                    </h3>

                    <p className="text-xs text-slate-500 leading-relaxed">
                      {test.description}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {test.partsIncluded.map(p => (
                        <span key={p} className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-700 rounded">
                          {p.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 sm:pt-6 border-t border-slate-100 mt-4 sm:mt-6 flex items-center gap-2">
                    <button
                      onClick={() => {
                        setActiveTest(test);
                        setIsExamMode(true);
                        setCurrentIndex(0);
                        setUserAnswers({});
                        setRevealedExplanations({});
                        setTestCompleted(false);
                        setTimeSpent(0);
                      }}
                      className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-md transition-all text-center flex items-center justify-center gap-1.5"
                    >
                      <Award className="w-4 h-4" />
                      <span>Vào Thi Thử Bấm Giờ</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTest(test);
                        setIsExamMode(false);
                        setCurrentIndex(0);
                        setUserAnswers({});
                        setRevealedExplanations({});
                        setTestCompleted(false);
                        setTimeSpent(0);
                      }}
                      className="px-3.5 py-3 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 font-semibold text-xs rounded-xl transition-all"
                      title="Luyện tập xem đáp án ngay"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Exam Room Instructions Card */}
            <div className="p-4 sm:p-6 bg-gradient-to-r from-indigo-50 to-sky-50 rounded-3xl border border-indigo-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] sm:text-xs font-bold text-indigo-700 uppercase tracking-wide">Quy chế phòng thi mô phỏng</span>
                <h4 className="font-extrabold text-sm sm:text-base text-slate-900">Chiến thuật phân bổ thời gian đạt 650-700+</h4>
                <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                  Listening (45 phút liên tục, không quay lại) • Reading (75 phút: Part 5 10p, Part 6 8p, Part 7 54p). Không bao giờ kẹt quá 90 giây ở một câu đọc hiểu.
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0 w-full sm:w-auto">
                <div className="flex-1 sm:flex-initial text-center px-3 sm:px-4 py-2 bg-white rounded-xl border border-indigo-100 shadow-sm">
                  <span className="text-[10px] text-slate-400 block font-semibold">Listening</span>
                  <span className="text-xs sm:text-sm font-black text-sky-600">5 - 495</span>
                </div>
                <div className="flex-1 sm:flex-initial text-center px-3 sm:px-4 py-2 bg-white rounded-xl border border-indigo-100 shadow-sm">
                  <span className="text-[10px] text-slate-400 block font-semibold">Reading</span>
                  <span className="text-xs sm:text-sm font-black text-emerald-600">5 - 495</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LUYỆN TẬP CHUYÊN SÂU TỪNG PART (ĐẦY ĐỦ 7 PART) */}
        {activeTabMode === 'part-drill' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {(Object.keys(PART_INFO_MAP) as ToeicPart[]).map((part) => {
                const info = PART_INFO_MAP[part];
                const count = PRACTICE_QUESTIONS.filter(q => q.part === part).length;
                const isListening = info.section === 'Listening';

                return (
                  <div 
                    key={part}
                    className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col justify-between card-hover"
                  >
                    <div className="space-y-2.5 sm:space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={`px-2.5 py-0.5 text-[10px] font-black uppercase rounded-md ${
                          isListening ? 'bg-sky-100 text-sky-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {info.section}
                        </span>
                        <span className="text-xs font-bold text-slate-400">
                          {info.count}
                        </span>
                      </div>

                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                        {info.name}
                      </h3>

                      <p className="text-xs text-slate-500 line-clamp-2">
                        {info.desc}
                      </p>

                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-600 leading-relaxed">
                        <strong className="text-indigo-600">💡 Mẹo cốt lõi:</strong> {info.tips}
                      </div>
                    </div>

                    <div className="pt-4 sm:pt-5 border-t border-slate-100 mt-4 sm:mt-5 flex items-center gap-2">
                      <button
                        onClick={() => startPartDrill(part, 'instant')}
                        className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-md transition-all text-center flex items-center justify-center gap-1.5"
                      >
                        <Zap className="w-3.5 h-3.5 fill-white" />
                        <span>Luyện {count} Câu ({part.toUpperCase()})</span>
                      </button>

                      <button
                        onClick={() => startPartDrill(part, 'exam')}
                        className="px-3 sm:px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all"
                        title="Thi thử tính điểm"
                      >
                        Bấm Giờ
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: SĂN BẪY ĐIỂM 80/20 */}
        {activeTabMode === 'trap-drill' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div className="max-w-2xl">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">Kho câu hỏi bẫy điểm</span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">Luyện Chuyên Sâu Từng Dạng Bẫy ETS</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Chọn đúng loại bẫy mà bạn thường xuyên làm sai nhất để làm quen và biến điểm yếu thành phản xạ tự nhiên.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {[
                  { trap: 'Being + V3', label: 'Bẫy Being + V3 (Part 1)', icon: '🖼️', part: 'part1' },
                  { trap: 'Indirect', label: 'Bẫy Câu Trả Lời Gián Tiếp (Part 2)', icon: '🎧', part: 'part2' },
                  { trap: 'Paraphrase', label: 'Bẫy Paraphrase Từ Đồng Nghĩa (Part 3 & 4)', icon: '🔄', part: 'part3' },
                  { trap: 'Từ Loại', label: 'Bẫy Vị Trí Từ Loại N/Adj/Adv (Part 5)', icon: '⏱️', part: 'part5' },
                  { trap: 'Liên từ', label: 'Bẫy Liên Từ vs Giới Từ Although/Despite (Part 5)', icon: '⚖️', part: 'part5' },
                  { trap: 'Cross-Reference', label: 'Bẫy Bắt Cầu Đoạn Đôi & Ba (Part 7)', icon: '🔗', part: 'part7' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      const matched = trapQuestions(item.trap);
                      setActiveTest({
                        id: `trap-drill-${idx}`,
                        title: `Luyện Bẫy: ${item.label}`,
                        description: `Tập trung tiêu diệt các bẫy dạng ${item.trap}`,
                        source: 'ETS Trap Specialist',
                        totalQuestions: matched.length > 0 ? matched.length : 3,
                        durationMinutes: 10,
                        partsIncluded: [item.part as ToeicPart],
                        questions: matched.length > 0 ? matched : PRACTICE_QUESTIONS.filter(q => q.part === item.part)
                      });
                      setIsExamMode(false);
                      setCurrentIndex(0);
                      setUserAnswers({});
                      setRevealedExplanations({});
                      setTestCompleted(false);
                    }}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50 hover:bg-amber-50 active:bg-amber-100 border border-slate-200 hover:border-amber-300 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                        {trapQuestions(item.trap).length || PRACTICE_QUESTIONS.filter(q => q.part === item.part).length} Câu Mẫu
                      </span>
                    </div>
                    <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-amber-900 mb-1">
                      {item.label}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Nhấn để luyện tập ngay lập tức →
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // --- ACTIVE EXAM / DRILL SCREEN -----------
  // ==========================================
  const answeredCount = Object.keys(userAnswers).length;
  const isSelected = userAnswers[currentQ?.id];
  const isFlagged = flaggedIds.includes(currentQ?.id);
  // Instant mode reveals the key only after the learner picks an answer, never before.
  const showExplanation = !!revealedExplanations[currentQ?.id] || testCompleted || (!isExamMode && !!isSelected);
  const isListeningQ = ['part1', 'part2', 'part3', 'part4'].includes(currentQ?.part);
  // Part 1 & 2 answer choices are audio-only in the real test. Keep them hidden until the
  // learner has answered (practice mode), opened the transcript, or finished the test —
  // otherwise the question can be solved by reading and never tests listening.
  const hideListeningText =
    (currentQ?.part === 'part1' || currentQ?.part === 'part2') &&
    !testCompleted &&
    !showScript &&
    !(!isExamMode && isSelected) &&
    !revealedExplanations[currentQ?.id];

  if (!currentQ) {
    return (
      <div className="max-w-md mx-auto mt-10 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 text-center space-y-3">
        <p className="text-sm font-bold text-slate-900">
          {drillLoadState === 'failed' ? 'Không tải được bộ câu hỏi' : 'Đang tải bộ câu hỏi…'}
        </p>
        <p className="text-xs text-slate-500">
          {drillLoadState === 'failed'
            ? 'Kiểm tra kết nối mạng rồi thử lại (đề đã mở một lần sẽ dùng được khi offline).'
            : 'Các câu này nằm trong đề Full Test, cần tải đề trước khi làm.'}
        </p>
        {drillLoadState === 'failed' && (
          <button
            onClick={loadMissingDrillQuestions}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
          >
            Thử lại
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 pb-36 sm:pb-28">
      {/* Top Test Navigation Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => {
              AudioService.stop();
              setActiveTest(null);
            }}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 active:bg-slate-200 transition-colors shrink-0"
            title="Thoát phòng thi"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <div className="min-w-0">
            <h2 className="font-extrabold text-xs sm:text-base text-slate-900 truncate">
              {activeTest?.title || 'Phòng Thi Mô Phỏng'}
            </h2>
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 truncate">
              <span className="font-bold text-indigo-600">Câu {currentIndex + 1}/{questionsList.length}</span>
              <span>•</span>
              <span className="hidden xs:inline">Đã làm: {answeredCount}/{questionsList.length} •</span>
              <span className="font-semibold text-slate-700 uppercase">{currentQ?.part}</span>
            </div>
          </div>
        </div>

        {/* Timer & Floating Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Answer sheet drawer toggle button */}
          <button
            onClick={() => setShowAnswerSheet(true)}
            className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center gap-1"
            title="Mở phiếu tô đáp án"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Phiếu Đáp Án</span>
          </button>

          {/* Directions toggle */}
          <button
            onClick={() => setShowDirections(!showDirections)}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all flex items-center gap-1"
            title="Xem hướng dẫn làm bài thi"
          >
            <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
            <span className="hidden sm:inline">Directions</span>
          </button>

          {/* Test Timer */}
          <div
            className={`flex items-center gap-1 px-2.5 py-1.5 text-white rounded-xl text-xs font-mono font-bold ${
              secondsLeft !== null && secondsLeft <= 300 ? 'bg-rose-600' : 'bg-slate-900'
            }`}
            title={secondsLeft !== null ? 'Thời gian còn lại — hết giờ bài sẽ tự nộp' : 'Thời gian đã làm'}
          >
            <Clock className="w-3 h-3 text-indigo-200" />
            <span>
              {(() => {
                const s = secondsLeft ?? timeSpent;
                const h = Math.floor(s / 3600);
                const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
                const ss = String(s % 60).padStart(2, '0');
                return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
              })()}
            </span>
          </div>

          {/* Flag button */}
          <button
            onClick={() => toggleFlag(currentQ.id)}
            className={`p-1.5 sm:p-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1 ${
              isFlagged 
                ? 'bg-amber-50 border-amber-300 text-amber-700' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            title="Đánh dấu câu hỏi cần xem lại"
          >
            <Flag className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFlagged ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>

          {/* Submit Test Button */}
          <button
            onClick={handleFinishTest}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition-all active:scale-95"
          >
            Nộp Bài
          </button>
        </div>
      </div>

      {/* Real ETS Directions Modal / Banner */}
      {showDirections && (
        <div className="p-4 sm:p-5 bg-indigo-50/90 border border-indigo-200 rounded-2xl animate-fadeIn space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-indigo-900 uppercase tracking-wide flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              ETS DIRECTIONS • {currentQ?.part.toUpperCase()}
            </span>
            <button
              onClick={() => setShowDirections(false)}
              className="text-xs text-indigo-600 font-bold hover:underline"
            >
              Đóng lại ✕
            </button>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            <strong>Hướng dẫn:</strong> {PART_INFO_MAP[currentQ.part]?.desc}.
          </p>
          <div className="p-2.5 bg-white rounded-xl border border-indigo-100 text-[11px] text-indigo-950 font-semibold">
            🎯 <strong>Chiến thuật phòng thi:</strong> {PART_INFO_MAP[currentQ.part]?.tips}
          </div>
        </div>
      )}

      {/* Listening Audio Player Bar */}
      {isListeningQ && (
        <div className="bg-slate-900 text-white rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              onClick={handlePlayAudio}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-500 hover:bg-indigo-600 active:scale-95 flex items-center justify-center text-white shadow-lg transition-transform shrink-0"
            >
              {isPlayingAudio ? <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" /> : <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />}
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="font-bold text-xs truncate">Audio Player ({currentQ.part.toUpperCase()})</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 shrink-0">Bản Xứ</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                {isPlayingAudio ? 'Đang phát âm thanh...' : 'Chạm Play để nghe câu hỏi'}
                {audioSetRange && ` · Câu ${audioSetRange[0]}–${audioSetRange[1]} dùng chung bài nghe`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Speed Selector */}
            <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-[10px] sm:text-[11px] font-bold">
              {[0.8, 1.0, 1.2].map(speed => (
                <button
                  key={speed}
                  onClick={() => setAudioSpeed(speed)}
                  className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded ${audioSpeed === speed ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {speed}x
                </button>
              ))}
            </div>

            {/* Transcript Drawer Toggle */}
            <button
              onClick={() => setShowScript(!showScript)}
              className="px-2.5 sm:px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors border border-slate-700"
            >
              {showScript ? 'Ẩn Lời' : 'Xem Lời'}
            </button>
          </div>
        </div>
      )}

      {isListeningQ && audioError && (
        <div role="alert" className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold leading-relaxed">
          🔇 {audioError}
        </div>
      )}

      {/* Audio Transcript Drawer if toggled */}
      {showScript && currentQ.audioScript && (
        <div className="p-3.5 sm:p-4 bg-slate-50 border border-slate-200 rounded-2xl animate-fadeIn">
          <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider block mb-1">
            TRANSCRIPT CHI TIẾT
          </span>
          <pre className="text-xs text-slate-800 font-sans whitespace-pre-wrap leading-relaxed">
            {currentQ.audioScript}
          </pre>
        </div>
      )}

      {/* MOBILE SEGMENTED CONTROL FOR PART 6 & 7 (PASSAGE VS QUESTION) */}
      {currentQ.passage && (
        <div className="lg:hidden flex items-center p-1 bg-slate-200/90 rounded-2xl">
          <button
            onClick={() => setMobileReadingTab('passage')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              mobileReadingTab === 'passage' 
                ? 'bg-white text-indigo-700 shadow-sm' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>1. Đọc Bài Văn Bản</span>
          </button>
          <button
            onClick={() => setMobileReadingTab('question')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              mobileReadingTab === 'question' 
                ? 'bg-white text-indigo-700 shadow-sm' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>2. Trả Lời Câu #{currentQ.questionNumber}</span>
          </button>
        </div>
      )}

      {/* Main Question Body: Dual pane on desktop (lg:grid-cols-12), Tabbed or stacked on mobile */}
      <div className={`grid gap-4 sm:gap-6 ${currentQ.passage ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}>
        {/* Left Reading Passage for Part 6 & Part 7 */}
        {currentQ.passage && (
          <div className={`lg:col-span-6 bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-7 space-y-4 max-h-[500px] sm:max-h-[650px] overflow-y-auto ${
            mobileReadingTab === 'question' ? 'hidden lg:block' : 'block'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
                <span className="text-xs font-bold text-slate-900 truncate">{currentQ.passageTitle || 'Reading Passage'}</span>
                {currentQ.passageType === 'double' && (
                  <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-black uppercase rounded bg-amber-100 text-amber-800 shrink-0">
                    Đoạn Đôi
                  </span>
                )}
              </div>
              <button
                onClick={() => setHighlightActive(!highlightActive)}
                className={`p-1.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 shrink-0 ${
                  highlightActive ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
                title="Bật/Tắt chế độ tô màu từ khóa"
              >
                <Highlighter className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-[11px] hidden sm:inline">Bút Highlight</span>
              </button>
            </div>

            <div className={`text-xs sm:text-sm text-slate-800 leading-relaxed font-sans whitespace-pre-wrap ${
              highlightActive ? 'selection:bg-amber-300 selection:text-slate-950' : ''
            }`}>
              {currentQ.passage}
            </div>

            {/* Mobile bottom button to jump to question */}
            <div className="lg:hidden pt-2 border-t border-slate-100">
              <button
                onClick={() => setMobileReadingTab('question')}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <span>Chuyển Sang Trả Lời Câu #{currentQ.questionNumber}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Right Pane: Question & Options */}
        <div className={`${currentQ.passage ? 'lg:col-span-6' : 'max-w-3xl mx-auto w-full'} space-y-4 sm:space-y-6 ${
          currentQ.passage && mobileReadingTab === 'passage' ? 'hidden lg:block' : 'block'
        }`}>
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-8 space-y-4 sm:space-y-6">
            {/* Quick link on mobile to see passage */}
            {currentQ.passage && (
              <div className="lg:hidden flex items-center justify-between pb-2 border-b border-slate-100">
                <button
                  onClick={() => setMobileReadingTab('passage')}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>← Mở Lại Đoạn Văn Bản Để Đọc</span>
                </button>
              </div>
            )}

            {/* Question Meta tags */}
            <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-black uppercase rounded bg-indigo-100 text-indigo-700">
                  {currentQ.part.toUpperCase()} • CÂU {currentQ.questionNumber}
                </span>
                <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-bold rounded bg-slate-100 text-slate-600">
                  {currentQ.frequencyLevel}
                </span>
                <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-bold rounded bg-sky-50 text-sky-700 border border-sky-100">
                  Aim {currentQ.targetScoreLevel}+
                </span>
              </div>
              {currentQ.trapType && showExplanation && (
                <span className="text-[10px] sm:text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                  ⚠️ {currentQ.trapType}
                </span>
              )}
            </div>

            {/* Part 1 Photo preview */}
            {currentQ.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-inner max-w-md mx-auto">
                <img 
                  src={currentQ.image} 
                  alt="TOEIC Part 1 Photo" 
                  className="w-full h-56 sm:h-72 object-contain bg-slate-100"
                />
                {currentQ.imageCredit && (
                  <p className="px-2 py-1 text-[9px] text-slate-400 bg-slate-50 text-right">Ảnh: {currentQ.imageCredit}</p>
                )}
              </div>
            )}

            {/* Question Prompt */}
            {currentQ.prompt && (
              <h3 className="font-extrabold text-sm sm:text-lg text-slate-900 leading-snug">
                {hideListeningText && currentQ.part === 'part2'
                  ? '🎧 Nghe câu hỏi và chọn câu trả lời phù hợp nhất.'
                  : currentQ.prompt}
              </h3>
            )}

            {/* Options List */}
            <div className="space-y-2.5 sm:space-y-3">
              {currentQ.options.map((opt) => {
                const isUserChosen = userAnswers[currentQ.id] === opt.id;
                const isCorrect = opt.id === currentQ.correctAnswer;
                const isAnswered = !!userAnswers[currentQ.id];

                let optionStyles = 'bg-slate-50 border-slate-200 hover:bg-slate-100 active:bg-slate-200 text-slate-800';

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
                    className={`w-full p-3 sm:p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer min-h-[48px] active:scale-[0.99] ${optionStyles}`}
                  >
                    <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      showExplanation && isCorrect
                        ? 'bg-emerald-600 text-white'
                        : showExplanation && isUserChosen && !isCorrect
                        ? 'bg-rose-600 text-white'
                        : isUserChosen
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}>
                      {showExplanation && isCorrect ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" /> : opt.id}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-relaxed pt-0.5">
                      {hideListeningText ? <span className="text-slate-400 italic">Đáp án {opt.id} (nghe audio)</span> : opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detailed Explanation Accordion */}
            {showExplanation && (
              <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2.5 sm:space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    LỜI GIẢI CHI TIẾT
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
                    <span className="font-extrabold text-amber-600 shrink-0">💡 Mẹo:</span>
                    <span className="leading-relaxed">{currentQ.trickTip}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Question Navigation Controls */}
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <button
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl disabled:opacity-40 disabled:pointer-events-none hover:bg-slate-50 active:bg-slate-100 transition-all shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Câu Trước</span>
            </button>

            <span className="text-xs font-bold text-slate-500">
              {currentIndex + 1} / {questionsList.length}
            </span>

            <button
              onClick={() => setCurrentIndex(prev => Math.min(questionsList.length - 1, prev + 1))}
              disabled={currentIndex === questionsList.length - 1}
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl disabled:opacity-40 disabled:pointer-events-none hover:bg-indigo-700 active:scale-95 transition-all shadow-md"
            >
              <span>Câu Tiếp</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Keyboard shortcut hints (desktop only) */}
          <div className="hidden lg:flex items-center justify-center flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-400">
            <span className="flex items-center gap-1"><kbd className="kbd">A</kbd>–<kbd className="kbd">D</kbd> chọn đáp án</span>
            <span className="flex items-center gap-1"><kbd className="kbd">←</kbd><kbd className="kbd">→</kbd> chuyển câu</span>
            {isListeningQ && <span className="flex items-center gap-1"><kbd className="kbd">Space</kbd> nghe audio</span>}
            <span className="flex items-center gap-1"><kbd className="kbd">F</kbd> đánh dấu</span>
          </div>
        </div>
      </div>

      {/* Answer Sheet Fullscreen / Bottom Drawer Modal */}
      {showAnswerSheet && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-100 p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-600" />
                <span className="text-xs sm:text-sm font-extrabold text-slate-900 uppercase">
                  PHIẾU TÔ ĐÁP ÁN • {answeredCount}/{questionsList.length} CÂU
                </span>
              </div>
              <button
                onClick={() => setShowAnswerSheet(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 font-bold text-sm"
              >
                ✕ Đóng
              </button>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 max-h-72 overflow-y-auto p-1">
              {questionsList.map((q, idx) => {
                const isAns = !!userAnswers[q.id];
                const isFlag = flaggedIds.includes(q.id);
                const isCurr = idx === currentIndex;

                let bubbleStyle = 'bg-slate-100 text-slate-700 hover:bg-slate-200';
                if (isAns) bubbleStyle = 'bg-indigo-600 text-white font-bold';
                if (isFlag) bubbleStyle += ' ring-2 ring-amber-500';
                if (isCurr) bubbleStyle += ' ring-2 ring-indigo-900 font-black';

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowAnswerSheet(false);
                    }}
                    className={`p-2.5 rounded-xl text-xs transition-all flex flex-col items-center justify-center min-h-[44px] ${bubbleStyle}`}
                  >
                    <span className="text-[10px] opacity-75">#{idx + 1}</span>
                    <span className="font-extrabold">{userAnswers[q.id] || '-'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Floating Question Palette with Mobile Safe Area */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2 sm:py-2.5 px-3 sm:px-4 shadow-lg pb-[calc(env(safe-area-inset-bottom,0px)+0.5rem)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5 touch-pan-x">
            {questionsList.map((q, idx) => {
              const isAnswered = !!userAnswers[q.id];
              const isFlag = flaggedIds.includes(q.id);
              const isCurrent = idx === currentIndex;

              let btnStyle = 'bg-slate-100 text-slate-600 active:bg-slate-200';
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
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-bold shrink-0 transition-all ${btnStyle}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setShowAnswerSheet(true)}
            className="sm:hidden px-2.5 py-1.5 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-700 shrink-0"
          >
            Phiếu
          </button>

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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-5 sm:p-8 text-center space-y-5 sm:space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-md">
              <Award className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <div>
              <span className="text-[10px] sm:text-xs font-black uppercase text-indigo-600 tracking-wider">
                BẢNG BÁO CÁO ĐIỂM SỐ CHUẨN ETS
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                {calculateScore().totalScore} / 990 Điểm
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Đúng {calculateScore().correctCount} / {questionsList.length} câu • {Math.floor(timeSpent / 60)}p {timeSpent % 60}s
              </p>
            </div>

            {/* Score Split */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-[11px] sm:text-xs text-slate-500 block font-medium">Listening Scaled</span>
                <span className="text-xl sm:text-2xl font-black text-sky-700">{calculateScore().listeningScore}</span>
              </div>
              <div>
                <span className="text-[11px] sm:text-xs text-slate-500 block font-medium">Reading Scaled</span>
                <span className="text-xl sm:text-2xl font-black text-emerald-700">{calculateScore().readingScore}</span>
              </div>
            </div>

            {/* Part by Part Performance Breakdown */}
            <div className="space-y-2 text-left">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase text-slate-400 block">
                CHI TIẾT ĐỘ CHÍNH XÁC TỪNG PART
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(Object.keys(calculateScore().partBreakdown) as ToeicPart[]).map(p => {
                  const b = calculateScore().partBreakdown[p];
                  if (b.total === 0) return null;
                  const pct = Math.round((b.correct / b.total) * 100);

                  return (
                    <div key={p} className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span className="uppercase text-slate-700">{p}</span>
                        <span className={pct >= 70 ? 'text-emerald-600' : 'text-rose-600'}>{pct}%</span>
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-slate-400">{b.correct}/{b.total} câu</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 text-left">
              💡 <strong>Nhận xét:</strong> Tất cả các câu sai đã được lưu tự động vào <strong>Sổ Tay Câu Sai</strong> để bạn ôn luyện lại bất cứ lúc nào.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  // Review mode: show the key for every question, including skipped ones.
                  setRevealedExplanations(Object.fromEntries(questionsList.map(q => [q.id, true])));
                  setTestCompleted(false);
                  setIsExamMode(false);
                  setCurrentIndex(0);
                }}
                className="px-4 sm:px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
              >
                Xem Lại Từng Câu
              </button>

              <button
                onClick={() => {
                  setTestCompleted(false);
                  setActiveTest(null);
                }}
                className="px-5 sm:px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Về Sảnh Phòng Thi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
