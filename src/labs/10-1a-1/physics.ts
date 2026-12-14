/** 10.1A-1 Repeated measurements of the time of 10 swings of a pendulum: mean, absolute and relative error. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Stopwatch resolution (instrument error), s. */
export const STOPWATCH = 0.01;
/** Typical scatter of a hand-timed reading (reaction time), s. */
export const SPREAD = 0.12;

/** Period of a simple pendulum of length l (m): T = 2π√(l/g). */
export const period = (l: number, g = G): number => 2 * Math.PI * Math.sqrt(l / g);
/** Arithmetic mean of the values. */
export const mean = (xs: number[]): number => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
/** Absolute deviations |xᵢ − x̄| of every value from the mean. */
export const deviations = (xs: number[]): number[] => { const m = mean(xs); return xs.map((x) => Math.abs(x - m)); };
/** Random error: the mean of the absolute deviations, Δx = Σ|xᵢ − x̄|/n. */
export const randomError = (xs: number[]): number => mean(deviations(xs));
/** Total absolute error: random error plus instrument error. */
export const absError = (xs: number[], instrument = STOPWATCH): number => randomError(xs) + instrument;
/** Relative error in percent: ε = Δx/x̄·100 %. */
export const relError = (dx: number, x: number): number => (dx / x) * 100;
/** Standard deviation of one value (sample), s = √(Σ(xᵢ − x̄)²/(n − 1)). */
export const stdDev = (xs: number[]): number => {
  if (xs.length < 2) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1));
};
/** A hand-timed reading: the true value plus a normal random error (Box–Muller), rounded to the stopwatch. */
export const handTimed = (truth: number, spread = SPREAD, rnd = Math.random): number => {
  const u = Math.max(1e-9, rnd()), v = rnd();
  const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  return Math.round((truth + spread * Math.max(-2.5, Math.min(2.5, z))) / STOPWATCH) * STOPWATCH;
};
