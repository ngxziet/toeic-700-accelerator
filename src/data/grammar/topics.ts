import { UserProgress } from '../../types/toeic';

/**
 * Grammar topics TOEIC Part 5/6 tests most. Only the light metadata lives here (it is
 * in the main bundle for the roadmap and dashboard); lessons and the 20 questions per
 * topic are in ./bank and load when the grammar page or a grammar quiz opens.
 */
export interface GrammarTopic {
  id: string;
  title: string;
  /** One line shown on cards: what the topic is about. */
  short: string;
  /** How often Part 5/6 tests it, shown as a hint. */
  frequency: string;
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  { id: 'word-form', title: 'Từ loại (N / Adj / Adv / V)', short: 'Chọn đúng dạng từ theo vị trí trong câu.', frequency: '6–8 câu mỗi đề' },
  { id: 'tenses', title: 'Thì của động từ', short: 'Dấu hiệu thời gian quyết định thì.', frequency: '2–4 câu mỗi đề' },
  { id: 'passive', title: 'Câu bị động', short: 'Có tân ngữ → chủ động; không có → bị động.', frequency: '2–3 câu mỗi đề' },
  { id: 'agreement', title: 'Hòa hợp chủ ngữ – động từ', short: 'Động từ chia theo chủ ngữ thật, không theo danh từ gần nhất.', frequency: '1–2 câu mỗi đề' },
  { id: 'pronouns', title: 'Đại từ', short: 'Chủ ngữ, tân ngữ, sở hữu, phản thân.', frequency: '1–2 câu mỗi đề' },
  { id: 'relative', title: 'Mệnh đề quan hệ', short: 'who / which / whose / that / whom / where.', frequency: '1–2 câu mỗi đề' },
  { id: 'conjunctions', title: 'Liên từ, giới từ & từ nối', short: 'Although vs despite, because vs due to, however…', frequency: '3–4 câu mỗi đề' },
  { id: 'prepositions', title: 'Giới từ thời gian & nơi chốn', short: 'by / until / for / during / within / at / on / in.', frequency: '2–3 câu mỗi đề' },
  { id: 'comparison', title: 'So sánh & cặp từ', short: 'than, the most, as … as, either … or, both … and.', frequency: '1–2 câu mỗi đề' },
  { id: 'gerund-infinitive', title: 'V-ing hay to V', short: 'Động từ nào đi với V-ing, động từ nào đi với to V.', frequency: '1–2 câu mỗi đề' },
  { id: 'participles', title: 'Phân từ (V-ing / V-ed)', short: 'Tính từ V-ing/V-ed và mệnh đề rút gọn.', frequency: '1–2 câu mỗi đề' },
  { id: 'conditionals', title: 'Câu điều kiện & giả định', short: 'If, unless, should + S + V, request that S + V nguyên mẫu.', frequency: '1 câu mỗi đề' },
  { id: 'quantifiers', title: 'Lượng từ & từ hạn định', short: 'each / every / all / most / few / little / another / other.', frequency: '1–2 câu mỗi đề' },
];

export const GRAMMAR_QUESTION_COUNT = 20;
/** Correct answers (latest attempt per question) needed to count a topic as learned. */
export const GRAMMAR_PASS_MARK = 16;

export const grammarQuestionIds = (topicId: string) =>
  Array.from({ length: GRAMMAR_QUESTION_COUNT }, (_, i) => `g-${topicId}-${String(i + 1).padStart(2, '0')}`);

export const grammarTopic = (id: string) => GRAMMAR_TOPICS.find(t => t.id === id);

export interface GrammarMastery {
  answered: number;
  correct: number;
  /** Ids answered wrong on the latest attempt — what "Làm lại câu sai" opens. */
  wrongIds: string[];
  status: 'new' | 'learning' | 'mastered';
}

/** Progress on a topic, from the learner's latest answer to each of its questions. */
export function grammarMastery(topicId: string, progress: UserProgress | null | undefined): GrammarMastery {
  const ids = grammarQuestionIds(topicId);
  const tested = progress?.testedQuestions ?? {};
  const answeredIds = ids.filter(id => tested[id]);
  const correct = answeredIds.filter(id => tested[id].isCorrect).length;
  const wrongIds = answeredIds.filter(id => !tested[id].isCorrect);
  const status = answeredIds.length === 0 ? 'new' : answeredIds.length === ids.length && correct >= GRAMMAR_PASS_MARK ? 'mastered' : 'learning';
  return { answered: answeredIds.length, correct, wrongIds, status };
}
