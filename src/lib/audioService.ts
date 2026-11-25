// Browser native speech synthesis and audio effects helper

type ToneStep = { freq: number; at: number };
type Lang = 'en-US' | 'en-GB';
type Speaker = 'narrator' | 'man' | 'woman';

export type SpeechErrorKind = 'unsupported' | 'no-voice' | 'blocked' | 'failed';

interface SpeakOptions {
  rate?: number;
  voiceLang?: Lang;
  onEnd?: () => void;
  onError?: (kind: SpeechErrorKind) => void;
}

interface Segment {
  text: string;
  speaker: Speaker;
  /** "M2:" / "W2:" — the second man or woman in a three-speaker conversation. */
  second?: boolean;
}

// Speaker tags used in TOEIC scripts: "M:", "W:", "M1:", "W2:", "Man:", "Woman:", "Narrator:".
const SPEAKER_RE = /^\s*(M\d?|W\d?|Man|Woman|Narrator)\s*:\s*/i;

// Chrome's Google voices silently stop after ~15 s of continuous speech, which cut
// Part 3/4 recordings in half. Keeping each utterance short avoids it entirely.
const MAX_CHUNK_CHARS = 180;

// Name fragments that identify a voice's gender on Windows, macOS/iOS, Chrome and Edge.
const MALE_HINTS = ['male', 'david', 'mark', 'guy', 'davis', 'tony', 'jason', 'eric', 'christopher', 'roger', 'steffan', 'brian', 'andrew', 'ryan', 'thomas', 'george', 'alex', 'daniel', 'fred', 'aaron', 'arthur', 'oliver', 'rishi', 'gordon'];
const FEMALE_HINTS = ['female', 'zira', 'jenny', 'aria', 'ana', 'michelle', 'emma', 'ava', 'sara', 'jane', 'nancy', 'libby', 'sonia', 'maisie', 'hazel', 'susan', 'samantha', 'karen', 'moira', 'tessa', 'victoria', 'allison', 'serena', 'kate', 'martha', 'catherine', 'nicky', 'google us english'];

function voiceGender(v: SpeechSynthesisVoice): 'male' | 'female' | null {
  const name = v.name.toLowerCase();
  // Check "female" before "male" since the former contains the latter.
  if (FEMALE_HINTS.some(h => name.includes(h))) return 'female';
  if (MALE_HINTS.some(h => name.includes(h))) return 'male';
  return null;
}

function voiceQuality(v: SpeechSynthesisVoice): number {
  const n = v.name;
  if (n.includes('Natural') || n.includes('Neural')) return 3;
  if (n.includes('Google') || n.includes('Premium') || n.includes('Enhanced')) return 2;
  if (n.includes('Samantha') || n.includes('Daniel') || n.includes('Microsoft')) return 1;
  return 0;
}

/** Split one line of speech into sentence-sized chunks under MAX_CHUNK_CHARS. */
function chunkText(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [text];
  const out: string[] = [];
  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    if (s.length <= MAX_CHUNK_CHARS) {
      out.push(s);
      continue;
    }
    // Very long sentence: break on commas / semicolons, then hard-wrap by words.
    let buf = '';
    for (const part of s.split(/(?<=[,;:])\s+/)) {
      if ((buf + ' ' + part).trim().length > MAX_CHUNK_CHARS && buf) {
        out.push(buf.trim());
        buf = '';
      }
      if (part.length > MAX_CHUNK_CHARS) {
        for (const w of part.split(/\s+/)) {
          if ((buf + ' ' + w).trim().length > MAX_CHUNK_CHARS && buf) {
            out.push(buf.trim());
            buf = '';
          }
          buf += ' ' + w;
        }
      } else {
        buf += ' ' + part;
      }
    }
    if (buf.trim()) out.push(buf.trim());
  }
  return out;
}

/** Turn a TOEIC audio script into speakable segments with speaker info. */
export function parseScript(script: string): Segment[] {
  const segments: Segment[] = [];
  let speaker: Speaker = 'narrator';
  let second = false;
  const lines = script.split(/\n+/).map(l => l.trim()).filter(Boolean);
  lines.forEach(line => {
    const m = line.match(SPEAKER_RE);
    if (m) {
      const tag = m[1].toLowerCase();
      speaker = tag.startsWith('w') ? 'woman' : tag.startsWith('m') ? 'man' : 'narrator';
      second = tag === 'm2' || tag === 'w2';
      line = line.slice(m[0].length);
    }
    // "(A) text" → "A. text" so voices read the letter clearly instead of skipping the brackets.
    line = line.replace(/^\(([A-D])\)\s*/, '$1. ');
    const chunks = chunkText(line);
    chunks.forEach(text => {
      segments.push({ text, speaker, second });
    });
  });
  return segments;
}

export class AudioService {
  private static get synth(): SpeechSynthesis | null {
    return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  }
  // Hold references to queued utterances: Chrome garbage-collects unreferenced
  // utterances and then never fires their `end` event.
  private static queue: SpeechSynthesisUtterance[] = [];
  /** Bumped on every speak/stop so callbacks from an older playback are ignored. */
  private static generation = 0;
  private static startTimer: ReturnType<typeof setTimeout> | null = null;
  // One shared AudioContext: browsers cap how many can exist, and creating
  // a new one per click leaked contexts until sounds stopped working.
  private static audioCtx: AudioContext | null = null;
  private static activeTones = 0;
  private static voiceCache: Record<string, SpeechSynthesisVoice | null> = {};
  private static voiceListenerAttached = false;

  public static isSupported(): boolean {
    return this.synth !== null;
  }

  private static englishVoices(): SpeechSynthesisVoice[] {
    const synth = this.synth;
    if (!synth) return [];
    if (!this.voiceListenerAttached) {
      // Voices load asynchronously in Chrome; invalidate cache when they arrive.
      this.voiceListenerAttached = true;
      synth.addEventListener?.('voiceschanged', () => {
        AudioService.voiceCache = {};
      });
    }
    return synth.getVoices().filter(v => v.lang.replace('_', '-').toLowerCase().startsWith('en'));
  }

  /**
   * True once the browser has reported its voices and at least one is English.
   * Returns null while voices are still loading (Chrome loads them lazily).
   */
  public static hasEnglishVoice(): boolean | null {
    const synth = this.synth;
    if (!synth) return false;
    if (synth.getVoices().length === 0) return null;
    return this.englishVoices().length > 0;
  }

  /** Subscribe to voice list changes (fires once voices finish loading). */
  public static onVoicesChanged(cb: () => void): () => void {
    const synth = this.synth;
    if (!synth?.addEventListener) return () => {};
    synth.addEventListener('voiceschanged', cb);
    return () => synth.removeEventListener('voiceschanged', cb);
  }

  private static pickVoice(lang: Lang, speaker: Speaker): SpeechSynthesisVoice | null {
    const key = `${lang}|${speaker}`;
    if (this.voiceCache[key] !== undefined) return this.voiceCache[key];

    const voices = this.englishVoices();
    if (voices.length === 0) return null; // not loaded yet (or none installed); don't cache

    const want = speaker === 'man' ? 'male' : speaker === 'woman' ? 'female' : null;
    const sameLang = voices.filter(v => v.lang.replace('_', '-').startsWith(lang));
    const pool = sameLang.length > 0 ? sameLang : voices;
    const byQuality = (a: SpeechSynthesisVoice, b: SpeechSynthesisVoice) => voiceQuality(b) - voiceQuality(a);

    let voice: SpeechSynthesisVoice | null = null;
    if (want) {
      voice =
        [...pool].sort(byQuality).find(v => voiceGender(v) === want) ||
        [...voices].sort(byQuality).find(v => voiceGender(v) === want) ||
        null;
    }
    if (!voice) voice = [...pool].sort(byQuality)[0] ?? null;

    this.voiceCache[key] = voice;
    return voice;
  }

  /**
   * A different voice of the same gender for the second man/woman in a three-speaker
   * conversation (another accent is fine — the real test mixes accents). Null when the
   * device has only one such voice; the caller then shifts the pitch instead.
   */
  private static pickSecondVoice(lang: Lang, speaker: Speaker): SpeechSynthesisVoice | null {
    const key = `${lang}|${speaker}|2`;
    if (this.voiceCache[key] !== undefined) return this.voiceCache[key];
    const primary = this.pickVoice(lang, speaker);
    const want = speaker === 'man' ? 'male' : speaker === 'woman' ? 'female' : null;
    const voices = this.englishVoices();
    if (!primary || !want || voices.length === 0) return null;
    const others = voices
      .filter(v => v !== primary && voiceGender(v) === want)
      .sort((a, b) => Number(b.lang.replace('_', '-').startsWith(lang)) - Number(a.lang.replace('_', '-').startsWith(lang)) || voiceQuality(b) - voiceQuality(a));
    const voice = others[0] ?? null;
    this.voiceCache[key] = voice;
    return voice;
  }

  public static speak(text: string, options?: SpeakOptions): void {
    const synth = this.synth;
    if (!synth) {
      options?.onError?.('unsupported');
      options?.onEnd?.();
      return;
    }

    const wasBusy = synth.speaking || synth.pending;
    this.stop();
    const gen = this.generation;

    const lang = options?.voiceLang || 'en-US';
    const rate = options?.rate || 1.0;
    const segments = parseScript(text);
    if (segments.length === 0) {
      options?.onEnd?.();
      return;
    }

    if (this.hasEnglishVoice() === false) {
      // Speaking anyway would use a non-English (often Vietnamese) voice.
      options?.onError?.('no-voice');
      options?.onEnd?.();
      return;
    }

    // Only one voice for both speakers → shift pitch so the man and woman still sound different.
    const manVoice = this.pickVoice(lang, 'man');
    const womanVoice = this.pickVoice(lang, 'woman');
    const sharedVoice = !manVoice || !womanVoice || manVoice === womanVoice;

    let finished = false;
    let started = false;
    let watchdog: ReturnType<typeof setTimeout> | null = null;
    const finish = (err?: SpeechErrorKind) => {
      if (watchdog) clearTimeout(watchdog);
      if (finished || gen !== this.generation) return;
      finished = true;
      this.queue = [];
      // Drop the rest of the queue so a failed playback doesn't keep talking in the background.
      if (err) synth.cancel();
      if (err) options?.onError?.(err);
      options?.onEnd?.();
    };

    const utterances = segments.map((seg, i) => {
      const u = new SpeechSynthesisUtterance(seg.text);
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1.0;
      const secondVoice = seg.second ? this.pickSecondVoice(lang, seg.speaker) : null;
      const voice = secondVoice ?? this.pickVoice(lang, seg.speaker);
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang;
      }
      if (sharedVoice && seg.speaker === 'man') u.pitch = 0.8;
      if (sharedVoice && seg.speaker === 'woman') u.pitch = 1.2;
      // No second voice of that gender on this device: same voice, clearly different pitch.
      if (seg.second && !secondVoice) u.pitch = seg.speaker === 'man' ? u.pitch * 1.2 : u.pitch * 0.8;
      u.onerror = (e) => {
        if (gen !== this.generation) return;
        // 'interrupted'/'canceled' come from our own stop(); anything else is a real failure.
        if (e.error === 'interrupted' || e.error === 'canceled') return;
        finish(e.error === 'not-allowed' ? 'blocked' : 'failed');
      };
      u.onstart = () => {
        started = true;
      };
      if (i === segments.length - 1) {
        u.onend = () => finish();
      }
      return u;
    });

    this.queue = utterances;

    const start = () => {
      this.startTimer = null;
      if (gen !== this.generation) return;
      // Chrome can be left in a paused state (e.g. after the tab was hidden); nothing plays until resumed.
      if (synth.paused) synth.resume();
      utterances.forEach(u => synth.speak(u));
      // Devices without a usable voice (or a stuck engine) never fire start/end, which left
      // the player showing "Đang phát" forever. Give up after a while and tell the learner.
      watchdog = setTimeout(() => {
        if (started || finished || gen !== this.generation) return;
        finish(this.englishVoices().length === 0 ? 'no-voice' : 'failed');
      }, 8000);
    };

    // Chrome drops an utterance queued in the same tick as cancel(); wait a beat if
    // something was playing. When idle, speak synchronously so iOS keeps the user gesture.
    if (wasBusy) {
      this.startTimer = setTimeout(start, 80);
    } else {
      start();
    }
  }

  public static stop(): void {
    this.generation++;
    if (this.startTimer) {
      clearTimeout(this.startTimer);
      this.startTimer = null;
    }
    const synth = this.synth;
    if (synth) {
      synth.cancel();
    }
    this.queue = [];
  }

  private static getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.audioCtx || this.audioCtx.state === 'closed') {
        const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        this.audioCtx = new Ctor();
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  private static playTone(type: OscillatorType, steps: ToneStep[], duration = 0.35): void {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t0 = ctx.currentTime;
      osc.type = type;
      steps.forEach(s => osc.frequency.setValueAtTime(s.freq, t0 + s.at));
      gain.gain.setValueAtTime(0.15, t0);
      gain.gain.exponentialRampToValueAtTime(0.01, t0 + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
        if (--this.activeTones === 0) void ctx.suspend().catch(() => {});
      };
      osc.start(t0);
      this.activeTones++;
      osc.stop(t0 + duration);
      // Also queue a resume when a previous tone's suspend is still pending.
      void ctx.resume().catch(() => {});
    } catch {
      // AudioContext may be blocked before a user gesture
    }
  }

  public static playCorrectSound(): void {
    this.playTone('sine', [
      { freq: 587.33, at: 0 }, // D5
      { freq: 880, at: 0.1 }   // A5
    ]);
  }

  public static playWrongSound(): void {
    this.playTone('sawtooth', [
      { freq: 220, at: 0 },
      { freq: 164.81, at: 0.15 }
    ]);
  }
}

export const SPEECH_ERROR_MESSAGES: Record<SpeechErrorKind, string> = {
  unsupported: 'Trình duyệt này không hỗ trợ đọc tiếng Anh. Hãy mở bằng Chrome, Edge hoặc Safari bản mới.',
  'no-voice': 'Máy chưa có giọng đọc tiếng Anh. Vào Cài đặt → Ngôn ngữ / Chuyển văn bản thành giọng nói và tải giọng English (US).',
  blocked: 'Trình duyệt đang chặn âm thanh. Hãy chạm nút Play lần nữa (một số máy cần chạm trực tiếp mới cho phát).',
  failed: 'Không phát được âm thanh. Kiểm tra âm lượng / chế độ im lặng rồi thử lại.',
};
