/**
 * Shared motion configuration — central timing & geometry constants
 * modeled on Travel-Sample's motion system.
 */

/* ---------- Scroll reveals (components/motion/ScrollReveal.tsx) ---------- */
export const REVEAL_DURATION_MS = 720;
export const REVEAL_LETTER_STAGGER_MS = 26;
export const REVEAL_TRIGGER_RATIO = 0.92;
export const REVEAL_EASING = 'cubic-bezier(.22,1,.36,1)';

/* ---------- Scroll-linked decorations (components/motion/ScrollEffects.tsx) */
export const STAMP_SPIN = {
  rotBaseDeg: -16,
  rotDegPerPx: 0.012,
  scaleBase: 0.92,
  scalePerPx: 0.00004,
} as const;

export const DRIFT_DECOR = {
  yBasePx: 14,
  yPxPerScrollPx: 0.015,
  rotBaseDeg: -3,
  rotDegPerScrollPx: 0.003,
} as const;
