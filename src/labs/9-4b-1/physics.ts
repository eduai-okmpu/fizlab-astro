/** 9.4B-1 Half-life: random decay of a set of nuclei, N(t) = N₀·2^(−t/T½), and T½ from a fitted line through ln N(t). */
import { fitLine } from '../9-4a-3/physics.ts';

/** Short-lived isotopes used in school experiments: half-life in seconds (handbook values). */
export const ISOTOPES = [
  { id: 'Rn-220', kk: 'Радон-220 (α)', en: 'Radon-220 (α)', T: 55.6 },
  { id: 'Pa-234m', kk: 'Протактиний-234m (β)', en: 'Protactinium-234m (β)', T: 70.2 },
  { id: 'Ba-137m', kk: 'Барий-137m (γ)', en: 'Barium-137m (γ)', T: 153 },
  { id: 'I-128', kk: 'Йод-128 (β)', en: 'Iodine-128 (β)', T: 1500 },
];

/** Decay constant λ = ln 2 / T½, 1/s. */
export const decayConst = (T: number): number => Math.LN2 / T;
/** Expected number of nuclei left after time t: N = N₀·2^(−t/T½). */
export const expected = (N0: number, t: number, T: number): number => N0 * Math.pow(2, -t / T);
/** Chance that one nucleus decays within time dt: 1 − 2^(−dt/T½). */
export const decayChance = (dt: number, T: number): number => 1 - Math.pow(2, -dt / T);
/** Activity (decays per second) of N nuclei: A = λN. */
export const activity = (N: number, T: number): number => decayConst(T) * N;

/** Random moments of decay for n nuclei (exponential lifetimes with half-life T). */
export function lifetimes(n: number, T: number, r: () => number = Math.random): number[] {
  return Array.from({ length: n }, () => -Math.log(1 - r()) / decayConst(T));
}
/** How many of the nuclei with these decay moments are still whole at time t. */
export const remaining = (life: number[], t: number): number => life.reduce((s, x) => s + (x > t ? 1 : 0), 0);

/** Half-life from points (t, N): a straight line through (t, ln N) has slope −ln 2/T½. Null if it cannot be found. */
export function fitHalfLife(pts: [number, number][]): number | null {
  const good = pts.filter(([, N]) => N > 0).map(([t, N]) => [t, Math.log(N)] as [number, number]);
  if (good.length < 2) return null;
  const { b } = fitLine(good);
  return b < 0 ? -Math.LN2 / b : null;
}
/** N₀ of the fitted line: e to the power of its intercept. */
export function fitN0(pts: [number, number][]): number {
  const good = pts.filter(([, N]) => N > 0).map(([t, N]) => [t, Math.log(N)] as [number, number]);
  return good.length < 2 ? (pts[0]?.[1] ?? 0) : Math.exp(fitLine(good).a);
}
