import { UserProgress } from '../types/toeic';

const STORAGE_KEY = 'toeic_vibe_user_progress_v1';

const defaultProgress: UserProgress = {
  streak: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedDays: [1, 2],
  testedQuestions: {},
  flaggedQuestionIds: [],
  errorNotebook: [
    {
      questionId: 'q-p2-01',
      userSelected: 'A',
      failedAt: Date.now() - 86400000,
      notes: 'Bẫy câu hỏi WH- When không bao giờ trả lời bằng Yes. Phải chọn câu gián tiếp.'
    },
    {
      questionId: 'q-p5-02',
      userSelected: 'A',
      failedAt: Date.now() - 43200000,
      notes: 'Nhầm By và Until. By đi với deadline nộp báo cáo (submit by Friday).'
    }
  ],
  masteredVocabIds: ['v-01', 'v-03'],
  testScores: [
    {
      testId: 'test-mini-ets-1',
      testTitle: 'ETS Format 2024 - Mini Diagnostic Test',
      date: 'Hôm qua',
      listeningScore: 335,
      readingScore: 315,
      totalScore: 650,
      correctCount: 11,
      totalCount: 15,
      timeSpentSeconds: 1120
    }
  ]
};

export const getStoredProgress = (): UserProgress => {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProgress));
      return defaultProgress;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed reading user progress from local storage', err);
    return defaultProgress;
  }
};

export const saveProgress = (progress: UserProgress): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed saving user progress to local storage', err);
  }
};

export const markDayCompleted = (day: number): UserProgress => {
  const current = getStoredProgress();
  if (!current.completedDays.includes(day)) {
    current.completedDays.push(day);
    // Check streak
    const today = new Date().toISOString().split('T')[0];
    if (current.lastActiveDate !== today) {
      current.streak += 1;
      current.lastActiveDate = today;
    }
    saveProgress(current);
  }
  return current;
};

export const recordQuestionAnswer = (
  questionId: string,
  selected: 'A' | 'B' | 'C' | 'D',
  isCorrect: boolean,
  notes?: string
): UserProgress => {
  const current = getStoredProgress();
  current.testedQuestions[questionId] = {
    selected,
    isCorrect,
    timestamp: Date.now()
  };

  if (!isCorrect) {
    // Add to error notebook if not already there
    const exists = current.errorNotebook.find(e => e.questionId === questionId);
    if (!exists) {
      current.errorNotebook.unshift({
        questionId,
        userSelected: selected,
        failedAt: Date.now(),
        notes
      });
    }
  } else {
    // If answered correctly in retest, we can keep or tag it
  }

  saveProgress(current);
  return current;
};

export const removeErrorFromNotebook = (questionId: string): UserProgress => {
  const current = getStoredProgress();
  current.errorNotebook = current.errorNotebook.filter(e => e.questionId !== questionId);
  saveProgress(current);
  return current;
};

export const toggleVocabMastered = (vocabId: string): UserProgress => {
  const current = getStoredProgress();
  if (current.masteredVocabIds.includes(vocabId)) {
    current.masteredVocabIds = current.masteredVocabIds.filter(id => id !== vocabId);
  } else {
    current.masteredVocabIds.push(vocabId);
  }
  saveProgress(current);
  return current;
};

export const toggleFlaggedQuestion = (questionId: string): UserProgress => {
  const current = getStoredProgress();
  if (current.flaggedQuestionIds.includes(questionId)) {
    current.flaggedQuestionIds = current.flaggedQuestionIds.filter(id => id !== questionId);
  } else {
    current.flaggedQuestionIds.push(questionId);
  }
  saveProgress(current);
  return current;
};
