import type { Options } from 'canvas-confetti';

// Lazy-load canvas-confetti only when a celebration actually fires,
// so it stays out of the initial JS bundle.
export const fireConfetti = (options?: Options): void => {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  import('canvas-confetti')
    .then(({ default: confetti }) => confetti(options))
    .catch(() => {
      // Celebration is decorative; ignore load failures (e.g. offline)
    });
};
