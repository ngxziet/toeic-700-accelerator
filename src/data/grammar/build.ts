import { Question } from '../../types/toeic';
import { grammarQuestionIds, grammarTopic } from './topics';

/** [sentence with _______, correct option, distractor, distractor, distractor, explanation (Vietnamese)] */
export type GrammarItem = [sentence: string, correct: string, d1: string, d2: string, d3: string, explanation: string];

export interface GrammarLesson {
  topicId: string;
  /** Two or three sentences: what the topic is and how TOEIC tests it. */
  summary: string;
  rules: { rule: string; example: string }[];
  traps: string[];
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;
const LEVELS: { from: number; label: string; score: Question['targetScoreLevel'] }[] = [
  { from: 0, label: 'Cơ bản', score: 600 },
  { from: 7, label: 'Trung bình', score: 650 },
  { from: 14, label: 'Nâng cao', score: 700 },
];

/** Same position sequence for every load, and each letter used 5 times per topic. */
function answerSlots(topicId: string): number[] {
  let seed = Array.from(topicId).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const slots = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3];
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }
  return slots;
}

/**
 * Twenty items, written easiest first: 1–7 basic, 8–14 intermediate, 15–20 advanced.
 * The correct option is authored first and moved to a balanced position here, so
 * explanations must never mention option letters.
 */
export function grammarQuestions(topicId: string, items: GrammarItem[]): Question[] {
  const ids = grammarQuestionIds(topicId);
  if (items.length !== ids.length) throw new Error(`Grammar topic ${topicId} needs ${ids.length} questions, has ${items.length}`);
  const title = grammarTopic(topicId)?.title ?? topicId;
  const slots = answerSlots(topicId);
  return items.map(([sentence, correct, d1, d2, d3, explanation], i) => {
    const level = [...LEVELS].reverse().find(l => i >= l.from)!;
    const texts = [d1, d2, d3];
    texts.splice(slots[i], 0, correct);
    return {
      id: ids[i],
      part: 'part5',
      questionNumber: 101 + i,
      prompt: sentence,
      options: texts.map((text, j) => ({ id: LETTERS[j], text })),
      correctAnswer: LETTERS[slots[i]],
      explanation,
      frequencyLevel: 'High',
      targetScoreLevel: level.score,
      tags: ['Ngữ pháp', title, level.label],
    };
  });
}
