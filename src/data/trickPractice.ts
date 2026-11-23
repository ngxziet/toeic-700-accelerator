import { ToeicPart, ToeicTrick, UserProgress } from '../types/toeic';
import { QuestionKind, questionKinds } from './questionKinds';
import { PRACTICE_QUESTIONS } from './questionsData';
import { DRILL_INDEX, rowKinds } from './tests/drillIndex';
import { grammarQuestionIds } from './grammar/topics';
import { TOEIC_TRICKS } from './tricksData';

/**
 * A practice set for every trick: its hand-picked samples, then whole units (Part 3/4
 * recordings, Part 6/7 passages) of the same question type from Đề 4–10 and the bank,
 * spread across tests, plus a few questions of the matching grammar topic for Part 5.
 * Đề 1–3 stay unseen for the roadmap's exam days.
 */
const TARGET = 15;
const DRILL_TEST_NUMBERS = [4, 5, 6, 7, 8, 9, 10];

const TRICK_FOCUS: Record<string, { parts: ToeicPart[]; kinds?: QuestionKind[]; grammar?: string }> = {
  'trick-p1-being': { parts: ['part1'] },
  'trick-p1-sound-trap': { parts: ['part1'] },
  'trick-p2-wh-yesno': { parts: ['part2'], kinds: ['p2-wh', 'p2-yes-no'] },
  'trick-p2-indirect': { parts: ['part2'] },
  'trick-p2-same-word-trap': { parts: ['part2'] },
  'trick-p2-choice-negative': { parts: ['part2'], kinds: ['p2-choice', 'p2-negative-tag'] },
  'trick-p2-suggestion': { parts: ['part2'], kinds: ['p2-suggestion', 'p2-statement'] },
  'trick-p3-preview': { parts: ['part3'] },
  'trick-p3-paraphrase': { parts: ['part3'] },
  'trick-p3-intent': { parts: ['part3', 'part4'], kinds: ['speaker-intent'] },
  'trick-p3-graphic': { parts: ['part3', 'part4'], kinds: ['graphic', 'three-speakers'] },
  'trick-p4-talk-types': { parts: ['part4'], kinds: ['p4-voicemail', 'p4-announcement', 'p4-ad-tour-news'] },
  'trick-p5-pos-5s': { parts: ['part5'], kinds: ['p5-word-form'], grammar: 'word-form' },
  'trick-p5-conjunctions': { parts: ['part5'], kinds: ['p5-conj-vs-prep'], grammar: 'conjunctions' },
  'trick-p5-verb-tense': { parts: ['part5'], kinds: ['p5-verb-form'], grammar: 'tenses' },
  'trick-p5-prepositions': { parts: ['part5'], kinds: ['p5-preposition'], grammar: 'prepositions' },
  'trick-p5-pronoun-relative': { parts: ['part5'], kinds: ['p5-pronoun-relative'], grammar: 'relative' },
  'trick-p5-comparison-paired': { parts: ['part5'], kinds: ['p5-comparison-paired'], grammar: 'comparison' },
  'trick-p6-context': { parts: ['part6'] },
  'trick-p6-sentence-insert': { parts: ['part6'], kinds: ['sentence-insert'] },
  'trick-p7-time-pacing': { parts: ['part7'], kinds: ['p7-single'] },
  'trick-p7-cross-reference': { parts: ['part7'], kinds: ['p7-double', 'p7-triple'] },
  'trick-p7-question-types': { parts: ['part7'], kinds: ['p7-not-true', 'p7-synonym', 'sentence-insert'] },
  'trick-p7-chat': { parts: ['part7'], kinds: ['p7-text-chat'] },
};

const testId = (test: number, n: number) => `t${String(test).padStart(2, '0')}-q${String(n).padStart(3, '0')}`;

function matchingUnits(parts: ToeicPart[], kinds?: QuestionKind[]): string[][] {
  const partNumbers = parts.map(p => Number(p.slice(4)));
  const matches = (k: QuestionKind[]) => !kinds || k.some(x => kinds.includes(x));
  // Round-robin over the tests so a set mixes Đề 4, 5, 6… instead of draining one test.
  const perTest = DRILL_TEST_NUMBERS.map(n =>
    (DRILL_INDEX[n] ?? [])
      .filter(row => partNumbers.includes(row[0]) && matches(rowKinds(row)))
      .map(row => Array.from({ length: row[2] }, (_, i) => testId(n, row[1] + i)))
  );
  const fromTests: string[][] = [];
  for (let i = 0; perTest.some(units => i < units.length); i++) perTest.forEach(units => units[i] && fromTests.push(units[i]));

  const bank = new Map<string, { ids: string[]; kinds: QuestionKind[] }>();
  PRACTICE_QUESTIONS.filter(q => parts.includes(q.part)).forEach(q => {
    const key = (q.part === 'part3' || q.part === 'part4') && q.audioScript ? q.audioScript : q.passage || q.id;
    const unit = bank.get(key) ?? { ids: [], kinds: [] };
    unit.ids.push(q.id);
    unit.kinds.push(...questionKinds(q));
    bank.set(key, unit);
  });
  const fromBank = Array.from(bank.values()).filter(u => matches(u.kinds)).map(u => u.ids);
  // Bank sets of the type first when a test has few of them (e.g. graphic questions).
  return kinds ? [...fromBank, ...fromTests] : [...fromTests, ...fromBank];
}

const cache = new Map<string, string[]>();

export function trickPracticeIds(trick: ToeicTrick): string[] {
  const cached = cache.get(trick.id);
  if (cached) return cached;
  const focus = TRICK_FOCUS[trick.id] ?? { parts: [trick.part] };
  const ids: string[] = [...trick.sampleQuestionIds];
  const add = (unit: string[]) => unit.forEach(id => !ids.includes(id) && ids.push(id));
  const grammarIds = focus.grammar ? grammarQuestionIds(focus.grammar).filter((_, i) => i % 4 === 0) : [];
  const goal = TARGET - grammarIds.length;
  for (const unit of matchingUnits(focus.parts, focus.kinds)) {
    if (ids.length >= goal) break;
    if (ids.length > 0 && ids.length + unit.length > goal + 3) continue;
    add(unit);
  }
  add(grammarIds);
  cache.set(trick.id, ids);
  return ids;
}

/** Correct answers (latest attempt) needed, as a share of the set, to count a trick as mastered. */
export const TRICK_PASS_RATE = 0.8;

export interface TrickProgress {
  read: boolean;
  total: number;
  answered: number;
  correct: number;
  status: 'new' | 'read' | 'practicing' | 'mastered';
}

export function trickProgress(trick: ToeicTrick, progress: UserProgress | null | undefined): TrickProgress {
  const ids = trickPracticeIds(trick);
  const tested = progress?.testedQuestions ?? {};
  const answered = ids.filter(id => tested[id]);
  const correct = answered.filter(id => tested[id].isCorrect).length;
  const read = !!progress?.readTrickIds?.includes(trick.id);
  const mastered = answered.length === ids.length && correct >= Math.ceil(ids.length * TRICK_PASS_RATE);
  const status = mastered ? 'mastered' : answered.length > 0 ? 'practicing' : read ? 'read' : 'new';
  return { read, total: ids.length, answered: answered.length, correct, status };
}

/** A trick counts as learned once it has been marked as read or practised. */
export const trickLearned = (p: TrickProgress) => p.read || p.answered > 0;

export const trickById = (id: string) => TOEIC_TRICKS.find(t => t.id === id);
