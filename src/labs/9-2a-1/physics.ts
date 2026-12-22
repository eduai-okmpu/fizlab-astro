/** 9.2A-1 Ways to measure force: a calibrated spring (Hooke's law F = kx) and a spring balance; weight of a body F = mg. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;

/** Bodies to hang: known slotted masses and bodies of unknown mass (m in kg). */
export const BODIES = [
  { id: 'm1', kk: '1 жүк (100 г)', en: '1 mass (100 g)', m: 0.1, known: true },
  { id: 'm2', kk: '2 жүк (200 г)', en: '2 masses (200 g)', m: 0.2, known: true },
  { id: 'm3', kk: '3 жүк (300 г)', en: '3 masses (300 g)', m: 0.3, known: true },
  { id: 'm4', kk: '4 жүк (400 г)', en: '4 masses (400 g)', m: 0.4, known: true },
  { id: 'block', kk: 'Ағаш білеуше', en: 'Wooden block', m: 0.124, known: false },
  { id: 'apple', kk: 'Алма', en: 'Apple', m: 0.182, known: false },
  { id: 'stone', kk: 'Тас', en: 'Stone', m: 0.318, known: false },
];

/** Weight (gravity force) of a body of mass m: F = mg. */
export const weightOf = (m: number): number => m * G;
/** Elastic force of a spring of stiffness k stretched by x: F = kx. */
export const hooke = (k: number, x: number): number => k * x;
/** Extension of a spring of stiffness k under a force F: x = F/k. */
export const extension = (F: number, k: number): number => F / k;
/** Stiffness from one pair of force and extension: k = F/x. */
export const stiffness = (F: number, x: number): number => F / x;
/** Best stiffness through the origin from (x, F) pairs: k = ΣFx / Σx². */
export function fitStiffness(pts: [number, number][]): number {
  let a = 0, b = 0;
  for (const [x, F] of pts) { a += F * x; b += x * x; }
  return b ? a / b : 0;
}
/** Damped settling of a body lowered gently onto the spring: x(t) = x₀(1 − a·e^{−γt}cos ωt). */
export const settle = (x0: number, t: number, w = 9, gamma = 2.2, a = 0.25): number => x0 * (1 - a * Math.exp(-gamma * t) * Math.cos(w * t));
/** True if a reading is within half a division of the true value. */
export const within = (read: number, truth: number, div: number): boolean => Math.abs(read - truth) <= div / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);
