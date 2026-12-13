/** 7.2-2 Measuring physical quantities: scale division, reading, and its uncertainty. */
export type InstrId = 'ruler' | 'thermo' | 'cyl' | 'watch';

export interface Scale { from: number; to: number; major: number; n: number }

/** Several scale variants per instrument, so each new task differs. */
export const VARIANTS: Record<InstrId, Scale[]> = {
  ruler: [{ from: 0, to: 20, major: 1, n: 10 }, { from: 0, to: 20, major: 1, n: 2 }],
  thermo: [{ from: -20, to: 50, major: 10, n: 5 }, { from: 0, to: 100, major: 10, n: 10 }, { from: -30, to: 40, major: 10, n: 2 }],
  cyl: [{ from: 0, to: 100, major: 20, n: 10 }, { from: 0, to: 250, major: 50, n: 10 }, { from: 0, to: 50, major: 10, n: 10 }],
  watch: [{ from: 0, to: 60, major: 5, n: 25 }, { from: 0, to: 60, major: 5, n: 5 }],
};

/** Scale division: c = (difference of two neighbouring labels) / (divisions between them). */
export const divisionValue = (s: Scale): number => s.major / s.n;

/** Uncertainty of a single reading: half a division. */
export const readingError = (s: Scale): number => divisionValue(s) / 2;

/** Index-based random reading that lies exactly on a division, away from the ends. */
export function readingAt(s: Scale, u: number): number {
  const c = divisionValue(s), steps = Math.round((s.to - s.from) / c);
  const k = Math.round(steps * (0.1 + 0.8 * u));
  return Number((s.from + k * c).toFixed(6));
}

export const close = (a: number, b: number, eps = 1e-6): boolean => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
