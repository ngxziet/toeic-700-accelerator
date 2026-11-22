// Browser native speech synthesis and audio effects helper

type ToneStep = { freq: number; at: number };

export class AudioService {
  private static synth: SpeechSynthesis | null = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  private static currentUtterance: SpeechSynthesisUtterance | null = null;
  // One shared AudioContext: browsers cap how many can exist, and creating
  // a new one per click leaked contexts until sounds stopped working.
  private static audioCtx: AudioContext | null = null;
  private static voiceCache: Partial<Record<'en-US' | 'en-GB', SpeechSynthesisVoice | null>> = {};

  private static voiceListenerAttached = false;

  public static isSupported(): boolean {
    return this.synth !== null;
  }

  private static pickVoice(lang: 'en-US' | 'en-GB'): SpeechSynthesisVoice | null {
    if (!this.synth) return null;
    if (!this.voiceListenerAttached) {
      // Voices load asynchronously in Chrome; invalidate cache when they arrive.
      this.voiceListenerAttached = true;
      this.synth.addEventListener?.('voiceschanged', () => {
        AudioService.voiceCache = {};
      });
    }
    if (this.voiceCache[lang] !== undefined) return this.voiceCache[lang] ?? null;

    const voices = this.synth.getVoices();
    if (voices.length === 0) return null; // not loaded yet; don't cache

    const voice =
      voices.find(v =>
        v.lang.startsWith(lang) &&
        (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel'))
      ) ||
      voices.find(v => v.lang.startsWith(lang)) ||
      voices.find(v => v.lang.startsWith('en')) ||
      null;

    this.voiceCache[lang] = voice;
    return voice;
  }

  public static speak(
    text: string,
    options?: {
      rate?: number;
      voiceLang?: 'en-US' | 'en-GB';
      onEnd?: () => void;
      onBoundary?: (charIndex: number) => void;
    }
  ): void {
    if (!this.synth) return;

    this.stop();

    const lang = options?.voiceLang || 'en-US';
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate || 1.0;
    utterance.pitch = 1.0;
    utterance.lang = lang;

    const voice = this.pickVoice(lang);
    if (voice) utterance.voice = voice;

    if (options?.onEnd) {
      utterance.onend = () => options.onEnd?.();
      utterance.onerror = () => options.onEnd?.();
    }
    if (options?.onBoundary) {
      utterance.onboundary = (e) => options.onBoundary?.(e.charIndex);
    }

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  public static stop(): void {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  private static getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.audioCtx || this.audioCtx.state === 'closed') {
        const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        this.audioCtx = new Ctor();
      }
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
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
      };
      osc.start(t0);
      osc.stop(t0 + duration);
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
