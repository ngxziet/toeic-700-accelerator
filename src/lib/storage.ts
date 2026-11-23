import { DailyActivity, UserProgress, VocabItem } from '../types/toeic';
import { addDays, toDateKey } from './dates';

const STORAGE_KEY = 'toeic_vibe_user_progress_v4';

// Always return a fresh object so callers can never mutate a shared default
// (previously the same object was reused, so a reset could keep old data).
const DEFAULT_GOAL_MINUTES = 60;

export const createDefaultProgress = (): UserProgress => ({
  dailyActivity: {},
  dailyGoalMinutes: DEFAULT_GOAL_MINUTES,
  examDate: '',
  streak: 0,
  lastActiveDate: '',
  completedDays: [], // Starts clean at Day 1
  testedQuestions: {},
  flaggedQuestionIds: [],
  errorNotebook: [],
  masteredVocabIds: [],
  bookmarkedVocabIds: [],
  readTrickIds: [],
  customVocabList: [],
  vocabSRSStatus: {},
  testScores: []
});

const asArray = <T>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);
const asRecord = <T>(value: unknown): Record<string, T> =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, T>) : {};

// Coerce any parsed JSON (old versions, partial backups, garbage) into a valid UserProgress.
export const normalizeProgress = (raw: unknown): UserProgress => {
  const data = asRecord<unknown>(raw);
  const base = createDefaultProgress();
  return {
    dailyActivity: asRecord<DailyActivity>(data.dailyActivity),
    dailyGoalMinutes:
      typeof data.dailyGoalMinutes === 'number' && data.dailyGoalMinutes > 0 ? data.dailyGoalMinutes : DEFAULT_GOAL_MINUTES,
    examDate: typeof data.examDate === 'string' ? data.examDate : '',
    streak: typeof data.streak === 'number' ? data.streak : base.streak,
    lastActiveDate: typeof data.lastActiveDate === 'string' ? data.lastActiveDate : base.lastActiveDate,
    completedDays: asArray<number>(data.completedDays),
    testedQuestions: asRecord(data.testedQuestions),
    flaggedQuestionIds: asArray<string>(data.flaggedQuestionIds),
    errorNotebook: asArray(data.errorNotebook),
    masteredVocabIds: asArray<string>(data.masteredVocabIds),
    bookmarkedVocabIds: asArray<string>(data.bookmarkedVocabIds),
    readTrickIds: asArray<string>(data.readTrickIds),
    customVocabList: asArray<VocabItem>(data.customVocabList),
    vocabSRSStatus: asRecord(data.vocabSRSStatus),
    testScores: asArray(data.testScores)
  };
};

// In-memory cache: avoids re-reading + JSON.parse-ing localStorage on every click.
let cache: UserProgress | null = null;

// Returns a deep copy so that mutations by callers never leak into the cache
// or into React state objects already rendered.
const clone = (p: UserProgress): UserProgress => JSON.parse(JSON.stringify(p));

const readFromStorage = (): UserProgress => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = createDefaultProgress();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return normalizeProgress(JSON.parse(raw));
  } catch (err) {
    console.error('Failed reading user progress from local storage', err);
    return createDefaultProgress();
  }
};

// --- Change notifications & cloud-sync bookkeeping ---

export type ProgressChangeSource = 'local' | 'remote';
type Listener = (progress: UserProgress, source: ProgressChangeSource) => void;
const listeners = new Set<Listener>();

/** Subscribe to every progress change. Returns an unsubscribe function. */
export const subscribeProgress = (listener: Listener): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const notify = (progress: UserProgress, source: ProgressChangeSource) => {
  listeners.forEach(l => {
    try {
      l(clone(progress), source);
    } catch (err) {
      console.error(err);
    }
  });
};

const SYNC_META_KEY = 'toeic_vibe_sync_meta';

export interface SyncMeta {
  /** Account that the local data belongs to (null = never synced / signed out). */
  userId: string | null;
  /** Server updated_at of the last version we pulled or pushed. */
  remoteVersion: string | null;
  /** True when there are local changes not yet uploaded. */
  dirty: boolean;
  lastSyncedAt: number | null;
}

const defaultMeta = (): SyncMeta => ({ userId: null, remoteVersion: null, dirty: false, lastSyncedAt: null });

export const getSyncMeta = (): SyncMeta => {
  if (typeof window === 'undefined') return defaultMeta();
  try {
    return { ...defaultMeta(), ...JSON.parse(localStorage.getItem(SYNC_META_KEY) || '{}') };
  } catch {
    return defaultMeta();
  }
};

export const setSyncMeta = (patch: Partial<SyncMeta>): SyncMeta => {
  const next = { ...getSyncMeta(), ...patch };
  try {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
};

/** Increments on every local change; lets the sync engine detect edits made while an upload was in flight. */
let localRevision = 0;
export const getLocalRevision = () => localRevision;

// Keep multiple open tabs of the app in sync
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      cache = null;
      notify(getStoredProgress(), 'remote');
    }
  });
}

// A streak is only alive if the last study day was today or yesterday.
const withLiveStreak = (p: UserProgress): UserProgress => {
  const today = toDateKey();
  const yesterday = toDateKey(addDays(new Date(), -1));
  if (p.streak > 0 && p.lastActiveDate !== today && p.lastActiveDate !== yesterday) {
    p.streak = 0;
  }
  return p;
};

export const getStoredProgress = (): UserProgress => {
  if (typeof window === 'undefined') return createDefaultProgress();
  if (!cache) cache = readFromStorage();
  return withLiveStreak(clone(cache));
};

const emptyActivity = (): DailyActivity => ({ minutes: 0, answered: 0, correct: 0, vocab: 0, daysDone: 0 });

// Log study activity for today and keep the streak up to date.
const logActivity = (p: UserProgress, delta: Partial<DailyActivity>): void => {
  const today = toDateKey();
  const entry = { ...emptyActivity(), ...p.dailyActivity[today] };
  (Object.keys(delta) as (keyof DailyActivity)[]).forEach(k => {
    entry[k] += delta[k] || 0;
  });
  p.dailyActivity[today] = entry;

  if (p.lastActiveDate !== today) {
    const yesterday = toDateKey(addDays(new Date(), -1));
    p.streak = p.lastActiveDate === yesterday ? (p.streak || 0) + 1 : 1;
    p.lastActiveDate = today;
  }
};

export const saveProgress = (progress: UserProgress, source: ProgressChangeSource = 'local'): void => {
  if (typeof window === 'undefined') return;
  cache = clone(progress);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed saving user progress to local storage', err);
  }
  if (source === 'local') {
    localRevision++;
    if (!getSyncMeta().dirty) setSyncMeta({ dirty: true });
  }
  notify(progress, source);
};

/** Replace local progress with data that came from the cloud (does not mark it as a local change). */
export const applyRemoteProgress = (progress: UserProgress): UserProgress => {
  const normalized = normalizeProgress(progress);
  saveProgress(normalized, 'remote');
  return withLiveStreak(clone(normalized));
};

export const resetAllProgress = (): UserProgress => {
  const fresh = createDefaultProgress();
  saveProgress(fresh);
  return fresh;
};

export const markDayCompleted = (day: number): UserProgress => {
  const current = getStoredProgress();
  if (!current.completedDays.includes(day)) {
    current.completedDays.push(day);
    logActivity(current, { daysDone: 1 });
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
  logActivity(current, { answered: 1, correct: isCorrect ? 1 : 0 });

  if (!isCorrect) {
    const exists = current.errorNotebook.some(e => e.questionId === questionId);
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

export const addTestScore = (scoreData: UserProgress['testScores'][number]): UserProgress => {
  const current = getStoredProgress();
  current.testScores.unshift(scoreData);
  saveProgress(current);
  return current;
};

export const addStudyMinutes = (minutes: number): UserProgress => {
  const current = getStoredProgress();
  if (minutes > 0) {
    logActivity(current, { minutes });
    saveProgress(current);
  }
  return current;
};

export const setDailyGoalMinutes = (minutes: number): UserProgress => {
  const current = getStoredProgress();
  current.dailyGoalMinutes = Math.max(10, Math.min(300, Math.round(minutes)));
  saveProgress(current);
  return current;
};

export const setExamDate = (dateKey: string): UserProgress => {
  const current = getStoredProgress();
  current.examDate = /^\d{4}-\d{2}-\d{2}$/.test(dateKey) ? dateKey : '';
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

export const toggleTrickRead = (trickId: string): UserProgress => {
  const current = getStoredProgress();
  current.readTrickIds = current.readTrickIds.includes(trickId)
    ? current.readTrickIds.filter(id => id !== trickId)
    : [...current.readTrickIds, trickId];
  saveProgress(current);
  return current;
};

export const toggleBookmarkedVocab = (vocabId: string): UserProgress => {
  const current = getStoredProgress();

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

  current.vocabSRSStatus[vocabId] = status;
  logActivity(current, { vocab: 1 });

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

  current.customVocabList.unshift(newItem);
  current.bookmarkedVocabIds.push(newItem.id);
  saveProgress(current);
  return current;
};

export const deleteCustomVocab = (vocabId: string): UserProgress => {
  const current = getStoredProgress();
  current.customVocabList = current.customVocabList.filter(v => v.id !== vocabId);
  current.bookmarkedVocabIds = current.bookmarkedVocabIds.filter(id => id !== vocabId);
  current.masteredVocabIds = current.masteredVocabIds.filter(id => id !== vocabId);
  delete current.vocabSRSStatus[vocabId];
  saveProgress(current);
  return current;
};

export const exportUserDataJSON = (): string => {
  const current = getStoredProgress();
  return JSON.stringify(current, null, 2);
};

export const importUserDataJSON = (jsonString: string): UserProgress => {
  let data: unknown;
  try {
    data = JSON.parse(jsonString);
  } catch (err) {
    console.error('Failed importing user data JSON', err);
    throw new Error('Định dạng dữ liệu sao lưu không hợp lệ!');
  }
  // Reject anything that is not a progress object (e.g. `[]`, `"abc"`, `123`),
  // which previously got saved and crashed the app on next load.
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Định dạng dữ liệu sao lưu không hợp lệ!');
  }
  const normalized = normalizeProgress(data);
  saveProgress(normalized);
  return normalized;
};
