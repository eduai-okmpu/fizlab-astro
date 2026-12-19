/** 11.3C-1 The law of radioactive decay: N = N₀·2^(−t/T), λ = ln2/T; half-life from a straight line of ln N against t. */
import { LN2, rng } from '../_lib/R-nuclear11.ts';
import { fitLine } from '../_lib/N-quantum.ts';
export { rng };

/** Isotopes with short half-lives T (s) that a school lab can watch decay; `step` is the stopwatch interval Δt (s) between readings. */
export const ISOTOPES = [
  { id: 'Rn220', sym: '²²⁰Rn', kk: 'Радон-220 (торон), α', en: 'Radon-220 (thoron), α', T: 55.6, step: 20 },
  { id: 'Ba137m', sym: '¹³⁷ᵐBa', kk: 'Барий-137m, γ', en: 'Barium-137m, γ', T: 153.1, step: 60 },
  { id: 'I128', sym: '¹²⁸I', kk: 'Йод-128, β⁻', en: 'Iodine-128, β⁻', T: 1499, step: 600 },
];

/** Decay constant λ = ln2/T, 1/s. */
export const lambda = (T: number): number => LN2 / T;
/** Mean lifetime τ = 1/λ, s. */
export const meanLife = (T: number): number => T / LN2;
/** Undecayed nuclei after time t: N₀·2^(−t/T). */
export const remaining = (N0: number, t: number, T: number): number => N0 * 2 ** (-t / T);
/** Activity A = λN, Bq. */
export const activity = (N: number, T: number): number => lambda(T) * N;
/** Probability that one nucleus decays within dt. */
export const decayProb = (dt: number, T: number): number => 1 - 2 ** (-dt / T);
/** Lets each of `alive` nuclei decay with probability p; returns how many decayed. */
export function step(alive: number, p: number, r: () => number = Math.random): number {
  let k = 0;
  for (let i = 0; i < alive; i++) if (r() < p) k++;
  return k;
}
/** λ, T and N₀ from points (t, N): least-squares line ln N = ln N₀ − λt (points with N > 0). */
export function fromLog(pts: [number, number][]): { lambda: number; T: number; N0: number } | null {
  const q = pts.filter((p) => p[1] > 0).map(([t, N]) => [t, Math.log(N)] as [number, number]);
  if (new Set(q.map((p) => p[0])).size < 2) return null;
  const { a, b } = fitLine(q);
  return b < 0 ? { lambda: -b, T: LN2 / -b, N0: Math.exp(a) } : null;
}
/** The next reading moment after t on a grid of step Δt. */
export const nextMark = (t: number, step: number): number => (Math.floor(t / step + 1e-9) + 1) * step;
