import { UserProgress, VocabItem } from '../types/toeic';

const STORAGE_KEY = 'toeic_vibe_user_progress_v2';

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
  masteredVocabIds: ['v-01', 'v-05'],
  bookmarkedVocabIds: ['v-06', 'v-20'],
  customVocabList: [
    {
      id: 'custom-1',
      word: 'contingency plan',
      phonetic: '/kənˈtɪn.dʒən.si plæn/',
      partOfSpeech: 'phrase',
      meaning: 'kế hoạch dự phòng (khi có sự cố bất ngờ)',
      exampleSentence: 'The management devised a contingency plan in case the supplier went bankrupt.',
      exampleTranslation: 'Ban quản lý đã xây dựng một kế hoạch dự phòng phòng trường hợp nhà cung ứng phá sản.',
      toeicCollocation: 'devise a contingency plan / emergency contingency',
      frequency: 'Từ Khóa Ghi Điểm 650+',
      topic: 'Từ Vựng Tự Lưu',
      isCustom: true,
      createdAt: Date.now()
    }
  ],
  vocabSRSStatus: {
    'v-01': 'mastered',
    'v-05': 'mastered',
    'v-06': 'review',
    'v-20': 'review'
  },
  testScores: [
    {
      testId: 'test-full-diagnostic-ets',
      testTitle: 'ETS Format 2024 - Full Practice Test',
      date: 'Hôm qua',
      listeningScore: 335,
      readingScore: 315,
      totalScore: 650,
      correctCount: 16,
      totalCount: 22,
      timeSpentSeconds: 1340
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
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress,
      ...parsed,
      bookmarkedVocabIds: parsed.bookmarkedVocabIds || [],
      customVocabList: parsed.customVocabList || [],
      vocabSRSStatus: parsed.vocabSRSStatus || {}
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

export const markDayCompleted = (day: number): UserProgress => {
  const current = getStoredProgress();
  if (!current.completedDays.includes(day)) {
    current.completedDays.push(day);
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
  current.bookmarkedVocabIds = current.bookmarkedVocabIds.filter(id => id !== vocabId);
  current.masteredVocabIds = current.masteredVocabIds.filter(id => id !== vocabId);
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
