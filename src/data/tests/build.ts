import { ExamTest, Question, ToeicPart } from '../../types/toeic';

type Letter = 'A' | 'B' | 'C' | 'D';
type Opt3 = [string, string, string];
type Opt4 = [string, string, string, string];

/** [prompt, options, answer, explanation (Vietnamese), trap label?] */
export type SetItem = [string, Opt4, Letter, string, string?];
/** [options, answer, explanation, trap label?] — Part 6 blanks (prompt is generated). */
export type BlankItem = [Opt4, Letter, string, string?];

const LETTERS: Letter[] = ['A', 'B', 'C', 'D'];

/**
 * Compact authoring helpers for a 200-question test. Each helper returns finished
 * Question objects with ids like "t01-q045" (test 1, question 45).
 */
export function testBuilder(testNumber: number, targetScoreLevel: Question['targetScoreLevel']) {
  const tag = `Đề ${String(testNumber).padStart(2, '0')}`;
  const id = (n: number) => `t${String(testNumber).padStart(2, '0')}-q${String(n).padStart(3, '0')}`;
  const opts = (texts: string[]) => texts.map((text, i) => ({ id: LETTERS[i], text }));

  const base = (n: number, part: ToeicPart, answer: Letter, explanation: string, trap?: string, extra: string[] = []): Omit<Question, 'options'> => ({
    id: id(n),
    part,
    questionNumber: n,
    correctAnswer: answer,
    explanation,
    trapType: trap,
    frequencyLevel: 'High',
    targetScoreLevel,
    tags: [`Part ${part.slice(4)}`, tag, ...extra],
  });

  return {
    /** Part 1: photo + four spoken statements. */
    p1(n: number, image: string, credit: string, statements: Opt4, answer: Letter, explanation: string, trap?: string): Question {
      return {
        ...base(n, 'part1', answer, explanation, trap),
        image,
        imageCredit: credit,
        prompt: 'Look at the picture and listen to the four statements.',
        audioScript: statements.map((s, i) => `(${LETTERS[i]}) ${s}`).join('\n'),
        options: opts(statements),
      };
    },

    /** Part 2: spoken question + three spoken responses. */
    p2(n: number, question: string, responses: Opt3, answer: Letter, explanation: string, trap?: string): Question {
      return {
        ...base(n, 'part2', answer, explanation, trap),
        prompt: question,
        audioScript: `${question}\n${responses.map((r, i) => `(${LETTERS[i]}) ${r}`).join('\n')}`,
        options: opts(responses),
      };
    },

    /** Part 3 / 4: one recording, three questions. */
    set(part: 'part3' | 'part4', start: number, script: string, items: SetItem[]): Question[] {
      return items.map(([prompt, o, answer, explanation, trap], i) => ({
        ...base(start + i, part, answer, explanation, trap),
        prompt,
        audioScript: script,
        options: opts(o),
      }));
    },

    /**
     * Part 3 / 4 "Look at the graphic" set. The graphic (simple lines such as
     * "Room 101 — Marketing") is stored as the set's passage, so PracticeView shows it
     * beside the questions.
     */
    graphic(part: 'part3' | 'part4', start: number, title: string, graphic: string, script: string, items: SetItem[]): Question[] {
      return items.map(([prompt, o, answer, explanation, trap], i) => ({
        ...base(start + i, part, answer, explanation, trap, ['Graphic']),
        prompt,
        audioScript: script,
        passageTitle: `Graphic: ${title}`,
        passage: graphic,
        options: opts(o),
      }));
    },

    /** Part 5: incomplete sentence. */
    p5(n: number, sentence: string, o: Opt4, answer: Letter, explanation: string, trap?: string): Question {
      return { ...base(n, 'part5', answer, explanation, trap), prompt: sentence, options: opts(o) };
    },

    /** Part 6: one passage with four blanks numbered start..start+3. */
    p6(start: number, title: string, passage: string, items: BlankItem[]): Question[] {
      return items.map(([o, answer, explanation, trap], i) => ({
        ...base(start + i, 'part6', answer, explanation, trap),
        passageTitle: title,
        passage,
        prompt: `Select the best answer for blank [${start + i}].`,
        options: opts(o),
      }));
    },

    /** Part 7: single, double or triple passage with its questions. */
    p7(start: number, title: string, type: Question['passageType'], passage: string, items: SetItem[]): Question[] {
      return items.map(([prompt, o, answer, explanation, trap], i) => ({
        ...base(start + i, 'part7', answer, explanation, trap, type === 'double' || type === 'triple' ? ['Cross Reference'] : []),
        passageTitle: title,
        passageType: type,
        passage,
        prompt,
        options: opts(o),
      }));
    },
  };
}

// ---------------------------------------------------------------------------
// Answer-position balancing. Authors tend to put the key in the same slot (Test 1's
// first draft had "B" for almost half the listening questions), which lets learners
// score by guessing. Each part gets a balanced, seeded sequence of target letters and
// the correct option is swapped into place; option letters mentioned in the
// explanation are remapped (text inside "quotes" is left alone).
// Authoring rule: a bare capital A–D outside quotes always means an option letter, so
// write grammar patterns as "Neither ... nor ..." or put them in quotes, never "A nor B".
// ---------------------------------------------------------------------------

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

function balancedLetters(count: number, choices: number, rand: () => number): Letter[] {
  const out: Letter[] = [];
  while (out.length < count) {
    const block = LETTERS.slice(0, choices);
    for (let i = block.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [block[i], block[j]] = [block[j], block[i]];
    }
    out.push(...block);
  }
  return out.slice(0, count);
}

function remapLetters(text: string, map: Partial<Record<Letter, Letter>>): string {
  return text
    .split(/("[^"]*")/)
    .map((seg, i) =>
      i % 2 === 1
        ? seg
        : seg.replace(/(?<![A-Za-z0-9'À-ỹ])([A-D])(?![A-Za-z0-9'À-ỹ]|\.M)/g, (m, l: Letter) => map[l] ?? m)
    )
    .join('');
}

function balanceAnswers(questions: Question[], seed: number): Question[] {
  const rand = seededRandom(seed);
  const byPart = new Map<ToeicPart, Question[]>();
  questions.forEach(q => byPart.set(q.part, [...(byPart.get(q.part) ?? []), q]));
  const targets = new Map<string, Letter>();
  byPart.forEach(list => {
    const letters = balancedLetters(list.length, list[0].options.length, rand);
    list.forEach((q, i) => targets.set(q.id, letters[i]));
  });

  return questions.map(q => {
    const target = targets.get(q.id)!;
    if (target === q.correctAnswer) return q;
    // Part 7 "[1]–[4]" insertion options name positions in the passage, so they stay in order.
    if (q.options.every(o => /^\[\d\]$/.test(o.text))) return q;
    const texts = q.options.map(o => o.text);
    const from = LETTERS.indexOf(q.correctAnswer);
    const to = LETTERS.indexOf(target);
    [texts[from], texts[to]] = [texts[to], texts[from]];
    const map = { [q.correctAnswer]: target, [target]: q.correctAnswer } as Partial<Record<Letter, Letter>>;
    const options = texts.map((text, i) => ({ id: LETTERS[i], text }));
    let audioScript = q.audioScript;
    if (q.part === 'part1') audioScript = texts.map((s, i) => `(${LETTERS[i]}) ${s}`).join('\n');
    if (q.part === 'part2') audioScript = `${q.prompt}\n${texts.map((s, i) => `(${LETTERS[i]}) ${s}`).join('\n')}`;
    return {
      ...q,
      options,
      correctAnswer: target,
      audioScript,
      explanation: remapLetters(q.explanation, map),
      trickTip: q.trickTip ? remapLetters(q.trickTip, map) : q.trickTip,
    };
  });
}

export function assembleTest(
  meta: Omit<ExamTest, 'questions' | 'totalQuestions' | 'partsIncluded'>,
  questions: Question[],
  balanceSeed: number
): ExamTest {
  const sorted = balanceAnswers([...questions].sort((a, b) => a.questionNumber - b.questionNumber), balanceSeed);
  return {
    ...meta,
    questions: sorted,
    totalQuestions: sorted.length,
    partsIncluded: ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'],
  };
}
