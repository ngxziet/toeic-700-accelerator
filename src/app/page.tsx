'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '../components/Navbar';
import { Dashboard } from '../components/Dashboard';
import { AndroidDownload } from '../components/InstallSection';
import { UserProgress, VocabItem } from '../types/toeic';
import { toDateKey } from '../lib/dates';
import { nextLessonDay } from '../data/roadmapData';
import { ensureQuestionsLoaded } from '../data/tests/registry';
import { VOCAB_QUIZ_PREFIX, vocabIdFromQuiz } from '../data/vocabQuiz';
import { GRAMMAR_TOPICS } from '../data/grammar/topics';
import {
  getStoredProgress,
  markDayCompleted,
  recordQuestionAnswer,
  removeErrorFromNotebook,
  toggleVocabMastered,
  toggleBookmarkedVocab,
  toggleTrickRead,
  addCustomVocab,
  deleteCustomVocab,
  setVocabSRSStatus,
  importUserDataJSON,
  addTestScore,
  addStudyMinutes,
  setDailyGoalMinutes,
  setExamDate,
  resetAllProgress,
  subscribeProgress
} from '../lib/storage';
import { initCloudSync, useCloud } from '../lib/cloudSync';

// Code-split every tab except the Dashboard (the landing tab), so the first
// load only ships what is needed. The heavy data files (questions, vocab,
// tricks) travel with the views that use them.
const loadRoadmap = () => import('../components/RoadmapView').then(m => m.RoadmapView);
const loadTricks = () => import('../components/TricksView').then(m => m.TricksView);
const loadPractice = () => import('../components/PracticeView').then(m => m.PracticeView);
const loadNotebook = () => import('../components/WrongNotebookView').then(m => m.WrongNotebookView);
const loadVocab = () => import('../components/VocabView').then(m => m.VocabView);
const loadGrammar = () => import('../components/GrammarView').then(m => m.GrammarView);
const loadTimer = () => import('../components/FocusTimerModal').then(m => m.FocusTimerModal);

const ViewLoading = () => (
  <div className="flex items-center justify-center py-24">
    <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
  </div>
);

const RoadmapView = dynamic(loadRoadmap, { ssr: false, loading: ViewLoading });
const TricksView = dynamic(loadTricks, { ssr: false, loading: ViewLoading });
const PracticeView = dynamic(loadPractice, { ssr: false, loading: ViewLoading });
const WrongNotebookView = dynamic(loadNotebook, { ssr: false, loading: ViewLoading });
const VocabView = dynamic(loadVocab, { ssr: false, loading: ViewLoading });
const GrammarView = dynamic(loadGrammar, { ssr: false, loading: ViewLoading });
const FocusTimerModal = dynamic(loadTimer, { ssr: false });
const AccountModal = dynamic(() => import('../components/AccountModal').then(m => m.AccountModal), { ssr: false });

type TestScore = UserProgress['testScores'][number];

const TAB_KEY = 'toeic_vibe_last_tab';
const TABS = ['dashboard', 'roadmap', 'tricks', 'practice', 'notebook', 'vocab', 'grammar'];

export default function Home() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [selectedTrickId, setSelectedTrickId] = useState<string | undefined>(undefined);
  const [drillQuestionIds, setDrillQuestionIds] = useState<string[] | undefined>(undefined);
  // Full test to open straight away when the exam room mounts (roadmap exam days).
  const [pendingFullTestId, setPendingFullTestId] = useState<string | null>(null);
  // Flashcards limited to one day's words (opened from the dashboard / roadmap).
  const [grammarTopicId, setGrammarTopicId] = useState<string>(GRAMMAR_TOPICS[0].id);
  const [grammarJump, setGrammarJump] = useState(false);
  const [vocabFocus, setVocabFocus] = useState<{ ids: string[]; label: string } | null>(null);
  const [isTimerOpen, setIsTimerOpen] = useState<boolean>(false);
  // Mount the timer only after it is first opened, then keep it mounted so a
  // running focus session survives closing the modal.
  const [timerMounted, setTimerMounted] = useState<boolean>(false);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const cloud = useCloud();

  // Cloud sync: start it, and refresh the UI whenever data arrives from
  // another device (or another tab).
  useEffect(() => {
    const unsubscribe = subscribeProgress((progress, source) => {
      if (source === 'remote') setUserProgress(progress);
    });
    initCloudSync();
    return unsubscribe;
  }, []);

  // Opening a password-reset link → show the "set new password" form
  useEffect(() => {
    if (cloud.passwordRecovery) setIsAccountOpen(true);
  }, [cloud.passwordRecovery]);

  // Initialize progress from localStorage on client
  useEffect(() => {
    const progress = getStoredProgress();
    setUserProgress(progress);
    setSelectedDayNumber(nextLessonDay(progress.completedDays));
    // Resume on the tab the user was last on
    const lastTab = localStorage.getItem(TAB_KEY);
    if (lastTab && TABS.includes(lastTab)) setCurrentTab(lastTab);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(TAB_KEY, currentTab);
    } catch {
      // ignore quota / private mode errors
    }
  }, [currentTab]);

  // Wait for the service worker to control the page before preloading the tabs
  // so they can be cached for offline visits, including on the first visit.
  useEffect(() => {
    const worker = process.env.NODE_ENV === 'production' ? navigator.serviceWorker : undefined;
    let cancelPreload: (() => void) | undefined;
    let disposed = false;

    const preload = () => {
      [loadRoadmap, loadPractice, loadVocab, loadGrammar, loadTricks, loadNotebook, loadTimer].forEach(load => {
        load().catch(() => {});
      });
    };

    const schedulePreload = () => {
      if (disposed || cancelPreload) return;
      if (window.requestIdleCallback) {
        const id = window.requestIdleCallback(preload, { timeout: 3000 });
        cancelPreload = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(preload, 1500);
        cancelPreload = () => window.clearTimeout(id);
      }
    };

    if (worker) {
      worker.addEventListener('controllerchange', schedulePreload);
      if (worker.controller) schedulePreload();
      worker.register('/sw.js').catch(schedulePreload);
    } else {
      schedulePreload();
    }

    return () => {
      disposed = true;
      worker?.removeEventListener('controllerchange', schedulePreload);
      cancelPreload?.();
    };
  }, []);

  // Scroll back to the top when switching tabs (important on mobile)
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [currentTab]);

  if (!userProgress) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-bold text-slate-500">Đang khởi tạo phòng luyện TOEIC 700+...</p>
        </div>
      </div>
    );
  }

  const openTimer = () => {
    setTimerMounted(true);
    setIsTimerOpen(true);
  };

  // Action Handlers — storage helpers return a fresh object each call,
  // so it can go straight into state.
  const handleMarkDayDone = (day: number) => setUserProgress(markDayCompleted(day));

  const handleResetProgress = () => {
    setUserProgress(resetAllProgress());
    setSelectedDayNumber(1);
  };

  const handleRecordAnswer = (
    questionId: string,
    selected: 'A' | 'B' | 'C' | 'D',
    isCorrect: boolean,
    notes?: string
  ) => {
    let next = recordQuestionAnswer(questionId, selected, isCorrect, notes);
    // The vocabulary check is the real test of a word: right → learned, wrong → back to learning.
    if (questionId.startsWith(VOCAB_QUIZ_PREFIX)) {
      next = setVocabSRSStatus(vocabIdFromQuiz(questionId), isCorrect ? 'mastered' : 'learning');
    }
    setUserProgress(next);
  };

  const handleRemoveError = (questionId: string) => setUserProgress(removeErrorFromNotebook(questionId));
  const handleToggleVocab = (vocabId: string) => setUserProgress(toggleVocabMastered(vocabId));
  const handleToggleBookmark = (vocabId: string) => setUserProgress(toggleBookmarkedVocab(vocabId));
  const handleToggleTrickRead = (trickId: string) => setUserProgress(toggleTrickRead(trickId));
  const handleAddCustomVocab = (item: Omit<VocabItem, 'id' | 'isCustom' | 'createdAt'>) =>
    setUserProgress(addCustomVocab(item));
  const handleDeleteCustomVocab = (vocabId: string) => setUserProgress(deleteCustomVocab(vocabId));
  const handleSetSRSStatus = (vocabId: string, status: 'learning' | 'review' | 'mastered') =>
    setUserProgress(setVocabSRSStatus(vocabId, status));
  // Throws on invalid input; VocabView catches it and shows an alert.
  const handleImportBackup = (jsonStr: string) => setUserProgress(importUserDataJSON(jsonStr));
  const handleSaveTestScore = (scoreData: TestScore) => setUserProgress(addTestScore(scoreData));
  const handleMinutesStudied = (minutes: number) => setUserProgress(addStudyMinutes(minutes));
  const handleSetGoal = (minutes: number) => setUserProgress(setDailyGoalMinutes(minutes));
  const handleSetExamDate = (dateKey: string) => setUserProgress(setExamDate(dateKey));

  // Cross-component navigations
  const handleStartDrill = async (questionIds: string[]) => {
    // Questions from full tests are resolved only after their test has been loaded.
    try {
      await ensureQuestionsLoaded(questionIds);
    } catch {
      // Offline and not cached: the drill opens with whatever questions are available.
    }
    setDrillQuestionIds(questionIds);
    setCurrentTab('practice');
  };

  const handleStartFullTest = (testId: string) => {
    setDrillQuestionIds(undefined);
    setPendingFullTestId(testId);
    setCurrentTab('practice');
  };

  const handleStudyWords = (ids: string[], label: string) => {
    setVocabFocus({ ids, label });
    setCurrentTab('vocab');
  };

  const handleOpenGrammar = (topicId: string) => {
    setGrammarTopicId(topicId);
    setGrammarJump(true);
    setCurrentTab('grammar');
  };

  const handleViewTrick = (trickId: string) => {
    setSelectedTrickId(trickId);
    setCurrentTab('tricks');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          if (tab === 'practice') {
            setDrillQuestionIds(undefined);
          }
          if (tab === 'vocab') {
            setVocabFocus(null);
          }
          if (tab === 'grammar') {
            setGrammarJump(false);
          }
          if (tab === 'tricks') {
            // The tab itself opens the full list; only "Đọc mẹo" links jump to one trick.
            setSelectedTrickId(undefined);
          }
          setCurrentTab(tab);
        }}
        userProgress={userProgress}
        onOpenTimer={openTimer}
        onOpenAccount={() => setIsAccountOpen(true)}
        cloud={cloud}
      />

      {/* Main Body Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {currentTab === 'dashboard' && <AndroidDownload />}
        {currentTab === 'dashboard' && (
          <Dashboard
            userProgress={userProgress}
            onNavigate={(tab) => setCurrentTab(tab)}
            onSelectDay={(day) => {
              setSelectedDayNumber(day);
              setCurrentTab('roadmap');
            }}
            onOpenTimer={openTimer}
            onStartDrill={handleStartDrill}
            onViewTrick={handleViewTrick}
            onStudyWords={handleStudyWords}
            onStartFullTest={handleStartFullTest}
            onOpenGrammar={handleOpenGrammar}
            onMarkDayDone={handleMarkDayDone}
            onResetProgress={handleResetProgress}
            onSetGoal={handleSetGoal}
            onSetExamDate={handleSetExamDate}
          />
        )}

        {currentTab === 'roadmap' && (
          <RoadmapView
            userProgress={userProgress}
            selectedDayNumber={selectedDayNumber}
            onSelectDay={(day) => setSelectedDayNumber(day)}
            onMarkDayDone={handleMarkDayDone}
            onStartDrill={handleStartDrill}
            onViewTrick={handleViewTrick}
            onStudyWords={handleStudyWords}
            onStartFullTest={handleStartFullTest}
            onOpenGrammar={handleOpenGrammar}
            onOpenTimer={openTimer}
          />
        )}

        {currentTab === 'tricks' && (
          <TricksView
            userProgress={userProgress}
            onToggleRead={handleToggleTrickRead}
            onPracticeTrick={handleStartDrill}
            selectedTrickId={selectedTrickId}
          />
        )}

        {currentTab === 'practice' && (
          <PracticeView
            userProgress={userProgress}
            onRecordAnswer={handleRecordAnswer}
            onSaveTestScore={handleSaveTestScore}
            filterQuestionIds={drillQuestionIds}
            autoStartTestId={pendingFullTestId ?? undefined}
            onAutoStartHandled={() => setPendingFullTestId(null)}
          />
        )}

        {currentTab === 'notebook' && (
          <WrongNotebookView
            userProgress={userProgress}
            onRetestQuestions={handleStartDrill}
            onRemoveError={handleRemoveError}
          />
        )}

        {currentTab === 'grammar' && (
          <GrammarView
            userProgress={userProgress}
            selectedTopicId={grammarTopicId}
            jumpToTopic={grammarJump}
            onSelectTopic={setGrammarTopicId}
            onStartQuiz={handleStartDrill}
            onOpenDay={(day) => {
              setSelectedDayNumber(day);
              setCurrentTab('roadmap');
            }}
          />
        )}

        {currentTab === 'vocab' && (
          <VocabView
            userProgress={userProgress}
            onToggleMastered={handleToggleVocab}
            onToggleBookmark={handleToggleBookmark}
            onAddCustomVocab={handleAddCustomVocab}
            onDeleteCustomVocab={handleDeleteCustomVocab}
            onSetSRSStatus={handleSetSRSStatus}
            onImportBackup={handleImportBackup}
            focusIds={vocabFocus?.ids}
            focusLabel={vocabFocus?.label}
            onClearFocus={() => setVocabFocus(null)}
          />
        )}
      </main>

      {/* Study Session Pomodoro Modal */}
      {timerMounted && (
        <FocusTimerModal
          isOpen={isTimerOpen}
          onClose={() => setIsTimerOpen(false)}
          onMinutesStudied={handleMinutesStudied}
          todayMinutes={userProgress.dailyActivity[toDateKey()]?.minutes ?? 0}
          goalMinutes={userProgress.dailyGoalMinutes}
        />
      )}

      {isAccountOpen && <AccountModal isOpen={isAccountOpen} onClose={() => setIsAccountOpen(false)} />}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-6 sm:py-8 pb-safe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-indigo-600">TOEIC VIBE 700+</span>
            <span>•</span>
            <span>Chiến Thuật 80/20 &amp; Mẹo Bẫy ETS</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:justify-end">
            <span>Kỷ luật 1 - 1.5h/ngày trong 40 ngày • Tối ưu hóa điểm số nhanh nhất</span>
            <AndroidDownload compact />
            <a href="/privacy" className="underline hover:text-indigo-600">Quyền riêng tư</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
