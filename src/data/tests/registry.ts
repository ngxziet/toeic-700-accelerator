import { ExamTest, Question } from '../../types/toeic';
import { PRACTICE_QUESTIONS } from '../questionsData';

export type TestLevel = 'easy' | 'medium' | 'hard';

export interface FullTestMeta {
  id: string;
  number: number;
  level: TestLevel;
  /** Score band the test is written for, e.g. "450–550". */
  band: string;
  description: string;
  questionCount: number;
  durationMinutes: number;
  /** Each test lives in its own chunk so the app doesn't download every test up front. */
  load: () => Promise<ExamTest>;
}

export const LEVEL_INFO: Record<TestLevel, { label: string; cls: string }> = {
  easy: { label: 'Khởi động', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  medium: { label: 'Trung bình', cls: 'bg-amber-100 text-amber-800 border-amber-200' },
  hard: { label: 'Khó', cls: 'bg-rose-100 text-rose-800 border-rose-200' },
};

/** Planned size of the series; tests not listed in FULL_TESTS yet are still being written. */
export const PLANNED_TEST_COUNT = 10;

export const FULL_TESTS: FullTestMeta[] = [
  {
    id: 'full-01',
    number: 1,
    level: 'easy',
    band: '450–550',
    description: 'Câu ngắn, từ vựng thông dụng, bẫy cơ bản. Dùng để làm quen trọn format 200 câu / 120 phút.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test01').then(m => m.TEST_01),
  },
];

// ---------------------------------------------------------------------------
// Question lookup shared by the exam room, the wrong-answer notebook and drills.
// Full-test question ids look like "t01-q045" → test number 1.
// ---------------------------------------------------------------------------

const PRACTICE_BY_ID = new Map(PRACTICE_QUESTIONS.map(q => [q.id, q]));
const loadedQuestions = new Map<string, Question>();
const loadedTests = new Map<string, Promise<ExamTest>>();

export function loadFullTest(id: string): Promise<ExamTest> {
  const meta = FULL_TESTS.find(t => t.id === id);
  if (!meta) return Promise.reject(new Error(`Unknown test ${id}`));
  let pending = loadedTests.get(id);
  if (!pending) {
    pending = meta.load().then(test => {
      test.questions.forEach(q => loadedQuestions.set(q.id, q));
      return test;
    });
    // Let a failed download (e.g. offline) be retried next time.
    pending.catch(() => loadedTests.delete(id));
    loadedTests.set(id, pending);
  }
  return pending;
}

export function testIdForQuestion(questionId: string): string | null {
  const m = questionId.match(/^t(\d+)-/);
  return m ? `full-${m[1].padStart(2, '0')}` : null;
}

/** Synchronous lookup; full-test questions are only known once their test has been loaded. */
export function findQuestion(id: string): Question | undefined {
  return PRACTICE_BY_ID.get(id) ?? loadedQuestions.get(id);
}

/** Load whichever tests the given question ids belong to. */
export async function ensureQuestionsLoaded(ids: string[]): Promise<void> {
  const testIds = new Set(ids.map(testIdForQuestion).filter((t): t is string => !!t && !!FULL_TESTS.find(f => f.id === t)));
  await Promise.all(Array.from(testIds).map(loadFullTest));
}
