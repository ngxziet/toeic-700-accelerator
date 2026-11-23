import { ExamTest, Question } from '../../types/toeic';
import { PRACTICE_QUESTIONS } from '../questionsData';
import { VOCAB_QUIZ_PREFIX, vocabQuizQuestion } from '../vocabQuiz';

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
  {
    id: 'full-02',
    number: 2,
    level: 'easy',
    band: '450–550',
    description: 'Khởi động 2: bẫy đồng âm và đáp án gián tiếp nhiều hơn, Part 6–7 có đoạn dài hơn.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test02').then(m => m.TEST_02),
  },
  {
    id: 'full-03',
    number: 3,
    level: 'easy',
    band: '450–550',
    description: 'Khởi động 3: tình huống công sở và du lịch quen thuộc, bẫy đáp án gần nghĩa ở Part 2–4.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test03').then(m => m.TEST_03),
  },
  {
    id: 'full-04',
    number: 4,
    level: 'medium',
    band: '550–650',
    description: 'Trung bình: câu hỏi suy luận nhiều hơn, bẫy số liệu và đảo ngữ ở Part 5–7.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test04').then(m => m.TEST_04),
  },
  {
    id: 'full-05',
    number: 5,
    level: 'medium',
    band: '550–650',
    description: 'Trung bình: tình huống văn phòng, y tế và mua sắm; Part 7 có nhiều câu hỏi suy luận và NOT.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test05').then(m => m.TEST_05),
  },
  {
    id: 'full-06',
    number: 6,
    level: 'medium',
    band: '550–650',
    description: 'Trung bình: dịch vụ khách hàng, quản lý dự án và thông báo nội bộ; Part 7 có nhiều đoạn ba tài liệu.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test06').then(m => m.TEST_06),
  },
  {
    id: 'full-07',
    number: 7,
    level: 'medium',
    band: '550–650',
    description: 'Trung bình: thông báo, thư từ và tin nhắn công sở; Part 5–6 tập trung đảo ngữ và mệnh đề quan hệ.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test07').then(m => m.TEST_07),
  },
  {
    id: 'full-08',
    number: 8,
    level: 'hard',
    band: '650–750',
    description: 'Khó: câu hỏi suy luận và ngụ ý ở Part 3–4; Part 5 có đảo ngữ và câu giả định; Part 7 có đoạn ba tài liệu.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test08').then(m => m.TEST_08),
  },
  {
    id: 'full-09',
    number: 9,
    level: 'hard',
    band: '700–800',
    description: 'Khó: hội thoại công sở và tài chính nhiều bẫy suy luận ở Part 3; Part 7 có đoạn ba tài liệu về thu hồi sản phẩm và hợp đồng.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test09').then(m => m.TEST_09),
  },
  {
    id: 'full-10',
    number: 10,
    level: 'hard',
    band: '700–800',
    description: 'Khó nhất: Part 2–3 có đáp án gián tiếp, Part 5 dùng đảo ngữ và so sánh kép, Part 7 gồm đoạn ba tài liệu về khóa học, thuê nhà và nhà hàng.',
    questionCount: 200,
    durationMinutes: 120,
    load: () => import('./test10').then(m => m.TEST_10),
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

/**
 * Synchronous lookup. Full-test ("t01-…") and grammar ("g-…") questions are only known once
 * loaded; vocabulary-check questions ("vq-…") are generated from the word list.
 */
export function findQuestion(id: string): Question | undefined {
  return PRACTICE_BY_ID.get(id) ?? loadedQuestions.get(id) ?? (id.startsWith(VOCAB_QUIZ_PREFIX) ? vocabQuizQuestion(id) : undefined);
}

let grammarLoad: Promise<void> | null = null;
/** The grammar lessons and quizzes live in their own chunk. */
export function loadGrammarQuestions(): Promise<void> {
  if (!grammarLoad) {
    grammarLoad = import('../grammar/bank').then(m => {
      m.GRAMMAR_QUESTIONS.forEach(q => loadedQuestions.set(q.id, q));
    });
    grammarLoad.catch(() => (grammarLoad = null));
  }
  return grammarLoad;
}

/** Load whichever tests (and the grammar bank) the given question ids belong to. */
export async function ensureQuestionsLoaded(ids: string[]): Promise<void> {
  const testIds = new Set(ids.map(testIdForQuestion).filter((t): t is string => !!t && !!FULL_TESTS.find(f => f.id === t)));
  const needsGrammar = ids.some(id => id.startsWith('g-'));
  await Promise.all([...Array.from(testIds).map(loadFullTest), ...(needsGrammar ? [loadGrammarQuestions()] : [])]);
}
