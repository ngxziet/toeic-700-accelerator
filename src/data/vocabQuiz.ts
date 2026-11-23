import { Question, VocabItem } from '../types/toeic';
import { HIGH_FREQUENCY_VOCAB } from './vocabData';

/**
 * "Kiểm tra từ của ngày": one Part 5-style question per word, generated from the word's
 * own example sentence (the word is blanked out) with three distractors of the same part
 * of speech from other topics. When the sentence uses an inflected form, the question
 * asks for the word that matches the meaning instead, so every option is a base form.
 * Answering correctly marks the word as learned (see page.tsx).
 */

export const VOCAB_QUIZ_PREFIX = 'vq-';
export const vocabQuizId = (vocabId: string) => `${VOCAB_QUIZ_PREFIX}${vocabId}`;
export const vocabIdFromQuiz = (quizId: string) => quizId.slice(VOCAB_QUIZ_PREFIX.length);

const POS_VI: Record<VocabItem['partOfSpeech'], string> = {
  noun: 'danh từ',
  verb: 'động từ',
  adjective: 'tính từ',
  adverb: 'trạng từ',
  phrase: 'cụm từ',
  collocation: 'cụm từ',
};
const LETTERS = ['A', 'B', 'C', 'D'] as const;
const BY_ID = new Map(HIGH_FREQUENCY_VOCAB.map(v => [v.id, v]));

const hash = (s: string) => Array.from(s).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 17);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const posGroup = (p: VocabItem['partOfSpeech']) => (p === 'collocation' ? 'phrase' : p);

/** The sentence with the word blanked, or null when only an inflected form appears. */
function blankSentence(v: VocabItem): string | null {
  const re = new RegExp(`(^|[^A-Za-z'-])${escapeRe(v.word)}(?![A-Za-z'-])`, 'i');
  const m = v.exampleSentence.match(re);
  if (!m || m.index === undefined) return null;
  const start = m.index + m[1].length;
  return v.exampleSentence.slice(0, start) + '_______' + v.exampleSentence.slice(start + v.word.length);
}

/**
 * Three distractors of the same part of speech. Other topics first, so a distractor never
 * also fits the sentence; `sameTopic` is true when the word's topic had to be used too.
 */
function distractors(v: VocabItem): { words: VocabItem[]; sameTopic: boolean } {
  const related = new Set([v.word.toLowerCase(), ...(v.synonyms ?? []).map(s => s.toLowerCase())]);
  const usable = HIGH_FREQUENCY_VOCAB.filter(
    o =>
      o.id !== v.id &&
      posGroup(o.partOfSpeech) === posGroup(v.partOfSpeech) &&
      !related.has(o.word.toLowerCase()) &&
      !(o.synonyms ?? []).some(s => s.toLowerCase() === v.word.toLowerCase())
  );
  const otherTopics = usable.filter(o => o.topic !== v.topic);
  const sameTopic = otherTopics.length < 3;
  const candidates = sameTopic ? usable : otherTopics;
  const sameLevel = candidates.filter(o => o.level === v.level);
  const pool = sameLevel.length >= 3 ? sameLevel : candidates;
  const seed = hash(v.id);
  const picked: VocabItem[] = [];
  for (let i = 0; picked.length < 3 && i < pool.length; i++) {
    const o = pool[(seed + i * 7919) % pool.length];
    if (!picked.includes(o)) picked.push(o);
  }
  return { words: picked, sameTopic };
}

const cache = new Map<string, Question | null>();

export function vocabQuizQuestion(quizId: string): Question | undefined {
  if (cache.has(quizId)) return cache.get(quizId) ?? undefined;
  const v = BY_ID.get(vocabIdFromQuiz(quizId));
  const { words: wrong, sameTopic } = v ? distractors(v) : { words: [], sameTopic: false };
  if (!v || wrong.length < 3) {
    cache.set(quizId, null);
    return undefined;
  }
  // Same-topic distractors (e.g. linking words) could also fit the sentence: ask the meaning.
  const blanked = sameTopic ? null : blankSentence(v);
  const slot = hash(quizId) % 4;
  const texts = wrong.map(o => o.word);
  texts.splice(slot, 0, v.word);
  const question: Question = {
    id: quizId,
    part: 'part5',
    questionNumber: 101,
    prompt: blanked ?? `Từ nào có nghĩa là "${v.meaning}"?`,
    options: texts.map((text, i) => ({ id: LETTERS[i], text })),
    correctAnswer: LETTERS[slot],
    explanation:
      `${v.word} (${POS_VI[v.partOfSpeech]}) = ${v.meaning}.\n` +
      `${v.exampleSentence}\n→ ${v.exampleTranslation}` +
      (v.toeicCollocation ? `\nCụm hay gặp: ${v.toeicCollocation}.` : '') +
      `\nCác từ còn lại: ${wrong.map(o => `${o.word} = ${o.meaning}`).join('; ')}.`,
    frequencyLevel: 'High',
    targetScoreLevel: v.level === 'advanced' ? 700 : v.level === 'intermediate' ? 650 : 600,
    tags: ['Từ vựng', v.topic],
  };
  cache.set(quizId, question);
  return question;
}
