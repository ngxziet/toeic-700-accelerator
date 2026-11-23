import { Question } from '../../types/toeic';
import { GrammarLesson, grammarQuestions } from './build';
import { GRAMMAR_TOPICS } from './topics';
import { ITEMS_1, LESSONS_1 } from './bank1';
import { ITEMS_2, LESSONS_2 } from './bank2';
import { ITEMS_3, LESSONS_3 } from './bank3';

/** Lessons and quizzes for every topic — loaded on demand (grammar page, grammar quiz). */
const ITEMS = { ...ITEMS_1, ...ITEMS_2, ...ITEMS_3 };

export const GRAMMAR_LESSONS: Record<string, GrammarLesson> = Object.fromEntries(
  [...LESSONS_1, ...LESSONS_2, ...LESSONS_3].map(l => [l.topicId, l])
);

export const GRAMMAR_QUESTIONS: Question[] = GRAMMAR_TOPICS.flatMap(t => grammarQuestions(t.id, ITEMS[t.id] ?? []));
