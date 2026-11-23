import { Question } from '../types/toeic';

/**
 * Question types the roadmap can aim a day's drill at. Detected from the question text
 * itself, so the same rules work for the full tests and the practice bank.
 */
export type QuestionKind =
  // Part 2
  | 'p2-wh'
  | 'p2-yes-no'
  | 'p2-choice'
  | 'p2-negative-tag'
  | 'p2-suggestion'
  | 'p2-statement'
  // Part 3 / 4
  | 'graphic'
  | 'speaker-intent'
  | 'three-speakers'
  | 'p4-voicemail'
  | 'p4-announcement'
  | 'p4-ad-tour-news'
  // Part 5
  | 'p5-word-form'
  | 'p5-verb-form'
  | 'p5-conj-vs-prep'
  | 'p5-preposition'
  | 'p5-pronoun-relative'
  | 'p5-comparison-paired'
  // Part 6
  | 'sentence-insert'
  // Part 7
  | 'p7-single'
  | 'p7-double'
  | 'p7-triple'
  | 'p7-text-chat'
  | 'p7-not-true'
  | 'p7-synonym';

const words = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);

const NEGATIVE_START = /^(isn't|aren't|doesn't|don't|didn't|won't|haven't|hasn't|wasn't|weren't|can't|shouldn't|wouldn't|couldn't)\b/i;
const TAG_END = /,\s*(isn't|aren't|don't|doesn't|didn't|won't|haven't|hasn't|wasn't|weren't|can't|shouldn't|right|correct)\s*\w*\s*\?$/i;
const SUGGESTION_START =
  /^(could|would|can|will) you\b|^why don't|^why not\b|^shall\b|^let's\b|^how about\b|^what about\b|^would you (like|mind)\b|^do you want\b|^should we\b|^do you mind\b/i;

function part2Kind(q: Question): QuestionKind {
  const s = (q.prompt ?? '').trim();
  if (!s.endsWith('?')) return 'p2-statement';
  if (/\bor\b/i.test(s)) return 'p2-choice';
  if (SUGGESTION_START.test(s)) return 'p2-suggestion';
  if (NEGATIVE_START.test(s) || TAG_END.test(s)) return 'p2-negative-tag';
  if (/^(who|whom|whose|what|which|when|where|why|how)\b/i.test(s)) return 'p2-wh';
  return 'p2-yes-no';
}

const PRONOUNS = new Set(
  'he him his himself she her hers herself they them their theirs themselves it its itself we us our ours ourselves you your yours yourself yourselves i me my mine myself who whom whose which that whoever whichever what whatever one ones each anyone someone everyone those these'.split(' ')
);
const PREPOSITIONS = new Set(
  'in on at by for from to with within without until till during since about above below over under through throughout among between across along around after before beside besides beyond near toward towards upon into onto against despite except of off past per via behind inside outside opposite regarding concerning following prior'.split(' ')
);
const CONJ_PREP = /^(although|though|even though|despite|in spite of|because|because of|since|due to|owing to|while|during|unless|whereas|as long as|provided that|so that|in order to|even if)$/i;

function sharesStem(opts: string[]): boolean {
  const single = opts.filter(o => !o.includes(' '));
  if (single.length < 3) return false;
  const stem = (o: string) => o.toLowerCase().slice(0, Math.max(4, Math.min(6, o.length - 3)));
  const counts = new Map<string, number>();
  single.forEach(o => counts.set(stem(o).slice(0, 4), (counts.get(stem(o).slice(0, 4)) ?? 0) + 1));
  return Math.max(...Array.from(counts.values())) >= 3;
}

function part5Kind(q: Question): QuestionKind | null {
  const opts = q.options.map(o => o.text.trim());
  const lower = opts.map(o => o.toLowerCase());
  if (lower.some(o => /^(more|most|less|least)\b|er than$|est$/.test(o)) || lower.some(o => /^(either|neither|both|not only|whether)$/.test(o)))
    return 'p5-comparison-paired';
  if (lower.filter(o => CONJ_PREP.test(o)).length >= 2) return 'p5-conj-vs-prep';
  if (lower.every(o => words(o).every(w => PRONOUNS.has(w)))) return 'p5-pronoun-relative';
  if (lower.every(o => words(o).length <= 2 && words(o).every(w => PREPOSITIONS.has(w)))) return 'p5-preposition';
  // Subject–verb agreement: "is / are / was / were", "has / have / had".
  if (lower.every(o => /^(is|are|was|were|be|been|being|am|has|have|had|do|does|did)$/.test(o))) return 'p5-verb-form';
  const verbish = lower.filter(o => /^(has|have|had|will|is|are|was|were|be|been|being|to)\b|ing$|ed$/.test(o)).length;
  if (sharesStem(opts) && verbish >= 3 && lower.some(o => o.includes(' '))) return 'p5-verb-form';
  if (sharesStem(opts) || sharesStem(opts.map(o => o.split(' ').pop() ?? o))) {
    return verbish >= 3 && lower.some(o => /^(has|have|had|will|is|are|was|were|been)\b/.test(o)) ? 'p5-verb-form' : 'p5-word-form';
  }
  return null;
}

function talkKind(script: string): QuestionKind | null {
  const s = script.toLowerCase();
  if (/(leave|leaving) a message|this message|voicemail|call me back|please call|returning your call|i'm calling (to|about|from|because)|this is [a-z]+ [a-z]+ from|hi,? [a-z]+\. this is/.test(s)) return 'p4-voicemail';
  if (/advertis|visit our|call now|on sale|discount|special offer|tour|guide|museum|news|report|broadcast|radio|weather|traffic update|podcast|listeners/.test(s)) return 'p4-ad-tour-news';
  if (/attention|passengers|shoppers|announc|employees|staff|everyone|welcome/.test(s)) return 'p4-announcement';
  return null;
}

export function questionKinds(q: Question): QuestionKind[] {
  const kinds: QuestionKind[] = [];
  const prompt = q.prompt ?? '';
  switch (q.part) {
    case 'part2':
      kinds.push(part2Kind(q));
      break;
    case 'part3':
    case 'part4': {
      if (/look at the graphic/i.test(prompt)) kinds.push('graphic');
      if (/mean when|imply|why does the (wo)?man say|why does the speaker say|what does the speaker mean|what does the (wo)?man mean/i.test(prompt)) kinds.push('speaker-intent');
      const script = q.audioScript ?? '';
      if (q.part === 'part3') {
        const speakers = new Set((script.match(/^\s*(M\d?|W\d?|Man|Woman)\s*:/gim) ?? []).map(t => t.replace(':', '').trim().toUpperCase()));
        if (speakers.size >= 3) kinds.push('three-speakers');
      } else {
        const talk = talkKind(script);
        if (talk) kinds.push(talk);
      }
      break;
    }
    case 'part5': {
      const k = part5Kind(q);
      if (k) kinds.push(k);
      break;
    }
    case 'part6':
      if (q.options.filter(o => /[.!?]$/.test(o.text.trim()) && o.text.trim().split(/\s+/).length > 3).length >= 3) kinds.push('sentence-insert');
      break;
    case 'part7':
      if (q.passageType === 'double') kinds.push('p7-double');
      if (q.passageType === 'triple') kinds.push('p7-triple');
      if (q.passageType !== 'double' && q.passageType !== 'triple') kinds.push('p7-single');
      if (/\d{1,2}:\d{2}\s*[AP]\.?M/i.test(q.passage ?? '') && /mean when|writes|imply/i.test(prompt)) kinds.push('p7-text-chat');
      else if (/\d{1,2}:\d{2}\s*[AP]\.?M\.?\]|\[\d{1,2}:\d{2}/i.test(q.passage ?? '')) kinds.push('p7-text-chat');
      if (/\bNOT\b|is (indicated|stated|true|mentioned) about|what is true/i.test(prompt)) kinds.push('p7-not-true');
      if (/closest in meaning/i.test(prompt)) kinds.push('p7-synonym');
      if (/best belong|marked \[1\]|positions marked/i.test(prompt)) kinds.push('sentence-insert');
      break;
  }
  return kinds;
}
