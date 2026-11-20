'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Dashboard } from '../components/Dashboard';
import { RoadmapView } from '../components/RoadmapView';
import { TricksView } from '../components/TricksView';
import { PracticeView } from '../components/PracticeView';
import { WrongNotebookView } from '../components/WrongNotebookView';
import { VocabView } from '../components/VocabView';
import { FocusTimerModal } from '../components/FocusTimerModal';
import { UserProgress, ToeicPart, VocabItem } from '../types/toeic';
import { 
  getStoredProgress, 
  markDayCompleted, 
  recordQuestionAnswer, 
  removeErrorFromNotebook, 
  toggleVocabMastered, 
  toggleBookmarkedVocab,
  addCustomVocab,
  deleteCustomVocab,
  setVocabSRSStatus,
  importUserDataJSON,
  saveProgress,
  resetAllProgress
} from '../lib/storage';

export default function Home() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [selectedTrickId, setSelectedTrickId] = useState<string | undefined>(undefined);
  const [drillQuestionIds, setDrillQuestionIds] = useState<string[] | undefined>(undefined);
  const [isTimerOpen, setIsTimerOpen] = useState<boolean>(false);

  // Initialize progress from localStorage on client
  useEffect(() => {
    const progress = getStoredProgress();
    setUserProgress(progress);
    const nextDay = progress.completedDays && progress.completedDays.length > 0 
      ? Math.min(40, progress.completedDays.length + 1)
      : 1;
    setSelectedDayNumber(nextDay);
  }, []);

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

  // Action Handlers
  const handleMarkDayDone = (day: number) => {
    const updated = markDayCompleted(day);
    setUserProgress({ ...updated });
  };

  const handleResetProgress = () => {
    const clean = resetAllProgress();
    setUserProgress({ ...clean });
    setSelectedDayNumber(1);
  };

  const handleRecordAnswer = (
    questionId: string,
    selected: 'A' | 'B' | 'C' | 'D',
    isCorrect: boolean,
    notes?: string
  ) => {
    const updated = recordQuestionAnswer(questionId, selected, isCorrect, notes);
    setUserProgress({ ...updated });
  };

  const handleRemoveError = (questionId: string) => {
    const updated = removeErrorFromNotebook(questionId);
    setUserProgress({ ...updated });
  };

  const handleToggleVocab = (vocabId: string) => {
    const updated = toggleVocabMastered(vocabId);
    setUserProgress({ ...updated });
  };

  const handleToggleBookmark = (vocabId: string) => {
    const updated = toggleBookmarkedVocab(vocabId);
    setUserProgress({ ...updated });
  };

  const handleAddCustomVocab = (item: Omit<VocabItem, 'id' | 'isCustom' | 'createdAt'>) => {
    const updated = addCustomVocab(item);
    setUserProgress({ ...updated });
  };

  const handleDeleteCustomVocab = (vocabId: string) => {
    const updated = deleteCustomVocab(vocabId);
    setUserProgress({ ...updated });
  };

  const handleSetSRSStatus = (vocabId: string, status: 'learning' | 'review' | 'mastered') => {
    const updated = setVocabSRSStatus(vocabId, status);
    setUserProgress({ ...updated });
  };

  const handleImportBackup = (jsonStr: string) => {
    const updated = importUserDataJSON(jsonStr);
    setUserProgress({ ...updated });
  };

  const handleSaveTestScore = (scoreData: {
    testId: string;
    testTitle: string;
    date: string;
    listeningScore: number;
    readingScore: number;
    totalScore: number;
    correctCount: number;
    totalCount: number;
    timeSpentSeconds: number;
  }) => {
    const current = { ...userProgress };
    if (!current.testScores) current.testScores = [];
    current.testScores.unshift(scoreData);
    saveProgress(current);
    setUserProgress(current);
  };

  // Cross-component navigations
  const handleStartDrill = (questionIds: string[]) => {
    setDrillQuestionIds(questionIds);
    setCurrentTab('practice');
  };

  const handleViewTrick = (trickId: string) => {
    setSelectedTrickId(trickId);
    setCurrentTab('tricks');
  };

  const handleRetestQuestions = (questionIds: string[]) => {
    setDrillQuestionIds(questionIds);
    setCurrentTab('practice');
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
          setCurrentTab(tab);
        }}
        userProgress={userProgress}
        onOpenTimer={() => setIsTimerOpen(true)}
      />

      {/* Main Body Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {currentTab === 'dashboard' && (
          <Dashboard
            userProgress={userProgress}
            onNavigate={(tab) => setCurrentTab(tab)}
            onSelectDay={(day) => {
              setSelectedDayNumber(day);
              setCurrentTab('roadmap');
            }}
            onOpenTimer={() => setIsTimerOpen(true)}
            onResetProgress={handleResetProgress}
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
            onOpenTimer={() => setIsTimerOpen(true)}
          />
        )}

        {currentTab === 'tricks' && (
          <TricksView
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
          />
        )}

        {currentTab === 'notebook' && (
          <WrongNotebookView
            userProgress={userProgress}
            onRetestQuestions={handleRetestQuestions}
            onRemoveError={handleRemoveError}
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
          />
        )}
      </main>

      {/* Study Session Pomodoro Modal */}
      <FocusTimerModal
        isOpen={isTimerOpen}
        onClose={() => setIsTimerOpen(false)}
        onSessionComplete={(minutes) => {
          // Can record completed study session
        }}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-6 sm:py-8 pb-safe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-indigo-600">TOEIC VIBE 700+</span>
            <span>•</span>
            <span>Chiến Thuật 80/20 &amp; Mẹo Bẫy ETS</span>
          </div>
          <div>
            Kỷ luật 1 - 1.5h/ngày trong 40 ngày • Tối ưu hóa điểm số nhanh nhất
          </div>
        </div>
      </footer>
    </div>
  );
}
