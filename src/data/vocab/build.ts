import { VocabItem, VocabLevel, VocabTopic } from '../../types/toeic';

type Pos = 'n' | 'v' | 'adj' | 'adv' | 'phr' | 'prep' | 'conj';

/**
 * Compact row so hundreds of words stay readable in source:
 * [word, phonetic, pos, meaning, grammar ("a | b | c"), wordFamily, example, exampleVi, collocation, synonyms ("a, b")]
 */
export type WordRow = [string, string, Pos, string, string, string, string, string, string, string?];

const POS_MAP: Record<Pos, VocabItem['partOfSpeech']> = {
  n: 'noun',
  v: 'verb',
  adj: 'adjective',
  adv: 'adverb',
  phr: 'phrase',
  // Prepositions and conjunctions are shown as "phrase" — the card label is what matters to learners.
  prep: 'phrase',
  conj: 'phrase',
};

const FREQ_BY_LEVEL: Record<VocabLevel, VocabItem['frequency']> = {
  basic: 'Top 500 Cực Phổ Biến',
  intermediate: 'Từ Khóa Ghi Điểm 650+',
  advanced: 'Nâng Cao 750+',
};

/** Stable id from the word itself, so reordering the list never breaks saved progress. */
export const vocabId = (word: string) =>
  'v-' +
  word
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function defineWords(topic: VocabTopic, level: VocabLevel, rows: WordRow[]): VocabItem[] {
  return rows.map(([word, phonetic, pos, meaning, grammar, wordFamily, exampleSentence, exampleTranslation, toeicCollocation, synonyms]) => ({
    id: vocabId(word),
    word,
    phonetic,
    partOfSpeech: POS_MAP[pos],
    meaning,
    grammar: grammar.split('|').map(s => s.trim()).filter(Boolean),
    wordFamily: wordFamily || undefined,
    exampleSentence,
    exampleTranslation,
    toeicCollocation,
    frequency: FREQ_BY_LEVEL[level],
    topic,
    level,
    synonyms: synonyms ? synonyms.split(',').map(s => s.trim()).filter(Boolean) : undefined,
  }));
}
