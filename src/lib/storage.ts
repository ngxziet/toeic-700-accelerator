import { UserProgress, VocabItem } from '../types/toeic';

const STORAGE_KEY = 'toeic_vibe_user_progress_v4';

const defaultProgress: UserProgress = {
  streak: 0,
  lastActiveDate: '',
  completedDays: [], // Starts clean at Day 1
  testedQuestions: {},
  flaggedQuestionIds: [],
  errorNotebook: [],
  masteredVocabIds: [],
  bookmarkedVocabIds: [],
  customVocabList: [],
  vocabSRSStatus: {},
  testScores: []
};

export const getStoredProgress = (): UserProgress => {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProgress));
      return defaultProgress;
    }
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress,
      ...parsed,
      completedDays: parsed.completedDays || [],
      bookmarkedVocabIds: parsed.bookmarkedVocabIds || [],
      customVocabList: parsed.customVocabList || [],
      vocabSRSStatus: parsed.vocabSRSStatus || {},
      errorNotebook: parsed.errorNotebook || [],
      testScores: parsed.testScores || []
    };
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

export const resetAllProgress = (): UserProgress => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProgress));
  }
  return defaultProgress;
};

export const markDayCompleted = (day: number): UserProgress => {
  const current = getStoredProgress();
  if (!current.completedDays.includes(day)) {
    current.completedDays.push(day);
    const today = new Date().toISOString().split('T')[0];
    if (current.lastActiveDate !== today) {
      current.streak = (current.streak || 0) + 1;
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
    const exists = current.errorNotebook.find(e => e.questionId === questionId);
    if (!exists) {
      current.errorNotebook.unshift({
        questionId,
        userSelected: selected,
        failedAt: Date.now(),
        notes
      });
    }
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

// --- VOCABULARY LOCAL STORAGE MANAGEMENT ---

export const toggleVocabMastered = (vocabId: string): UserProgress => {
  const current = getStoredProgress();
  if (!current.masteredVocabIds) current.masteredVocabIds = [];
  if (!current.vocabSRSStatus) current.vocabSRSStatus = {};

  if (current.masteredVocabIds.includes(vocabId)) {
    current.masteredVocabIds = current.masteredVocabIds.filter(id => id !== vocabId);
    current.vocabSRSStatus[vocabId] = 'learning';
  } else {
    current.masteredVocabIds.push(vocabId);
    current.vocabSRSStatus[vocabId] = 'mastered';
  }
  saveProgress(current);
  return current;
};

export const toggleBookmarkedVocab = (vocabId: string): UserProgress => {
  const current = getStoredProgress();
  if (!current.bookmarkedVocabIds) current.bookmarkedVocabIds = [];

  if (current.bookmarkedVocabIds.includes(vocabId)) {
    current.bookmarkedVocabIds = current.bookmarkedVocabIds.filter(id => id !== vocabId);
  } else {
    current.bookmarkedVocabIds.push(vocabId);
  }
  saveProgress(current);
  return current;
};

export const setVocabSRSStatus = (vocabId: string, status: 'learning' | 'review' | 'mastered'): UserProgress => {
  const current = getStoredProgress();
  if (!current.vocabSRSStatus) current.vocabSRSStatus = {};
  if (!current.masteredVocabIds) current.masteredVocabIds = [];

  current.vocabSRSStatus[vocabId] = status;

  if (status === 'mastered') {
    if (!current.masteredVocabIds.includes(vocabId)) current.masteredVocabIds.push(vocabId);
  } else {
    current.masteredVocabIds = current.masteredVocabIds.filter(id => id !== vocabId);
  }

  saveProgress(current);
  return current;
};

export const addCustomVocab = (item: Omit<VocabItem, 'id' | 'isCustom' | 'createdAt'>): UserProgress => {
  const current = getStoredProgress();
  const newItem: VocabItem = {
    ...item,
    id: `custom-${Date.now()}`,
    isCustom: true,
    createdAt: Date.now()
  };
  if (!current.customVocabList) current.customVocabList = [];
  if (!current.bookmarkedVocabIds) current.bookmarkedVocabIds = [];

  current.customVocabList.unshift(newItem);
  current.bookmarkedVocabIds.push(newItem.id);
  saveProgress(current);
  return current;
};

export const deleteCustomVocab = (vocabId: string): UserProgress => {
  const current = getStoredProgress();
  if (current.customVocabList) {
    current.customVocabList = current.customVocabList.filter(v => v.id !== vocabId);
  }
  if (current.bookmarkedVocabIds) {
    current.bookmarkedVocabIds = current.bookmarkedVocabIds.filter(id => id !== vocabId);
  }
  if (current.masteredVocabIds) {
    current.masteredVocabIds = current.masteredVocabIds.filter(id => id !== vocabId);
  }
  saveProgress(current);
  return current;
};

export const exportUserDataJSON = (): string => {
  const current = getStoredProgress();
  return JSON.stringify(current, null, 2);
};

export const importUserDataJSON = (jsonString: string): UserProgress => {
  try {
    const data = JSON.parse(jsonString);
    saveProgress(data);
    return data;
  } catch (err) {
    console.error('Failed importing user data JSON', err);
    throw new Error('Định dạng dữ liệu sao lưu không hợp lệ!');
  }
};
