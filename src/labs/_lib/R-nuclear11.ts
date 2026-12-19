/**
 * Shared pure helpers for batch R (grade 11, module 11.3C: nuclear physics):
 * atomic masses, binding and reaction energies, a seeded random generator.
 * No DOM and no kit imports, so physics files and tests can use it directly.
 */
import { U_MEV, M_H, M_N } from './N-quantum.ts';
export { U_MEV, M_H, M_N };

export const LN2 = Math.LN2;
/** J per MeV. */
export const MEV_J = 1.602176634e-13;
/** kg per atomic mass unit. */
export const U_KG = 1.66053907e-27;
/** Seconds in a (Julian) year. */
export const YEAR_S = 3.15576e7;

/** Atomic masses, u (AME 2020, neutral atoms; electrons cancel in balances). */
export const MASS: Record<string, number> = {
  n: 1.00866492, H1: 1.00782503, H2: 2.01410178, H3: 3.01604928, He3: 3.01602932, He4: 4.00260325,
  Li6: 6.0151229, Li7: 7.0160034, Be9: 9.0121831, C12: 12, N14: 14.003074, O16: 15.9949146, O17: 16.9991317,
  Ne20: 19.9924402, Na24: 23.990963, Al27: 26.9815385, P30: 29.9783138, Fe56: 55.9349363, Ni62: 61.9283449,
  Kr84: 83.9114977, Kr92: 91.926173, Sn120: 119.9022016, Ba138: 137.905247, Ba141: 140.914403, Au197: 196.9665688,
  Pb208: 207.976652, U235: 235.0439299, U238: 238.0507882,
};

/** Mass defect of a nucleus with Z protons and A nucleons whose atom has mass M (u), in u. */
export const massDefect = (Z: number, A: number, M: number): number => Z * M_H + (A - Z) * M_N - M;
/** Binding energy, MeV. */
export const bindingMeV = (Z: number, A: number, M: number): number => massDefect(Z, A, M) * U_MEV;
/** Binding energy per nucleon, MeV. */
export const perNucleon = (Z: number, A: number, M: number): number => bindingMeV(Z, A, M) / A;
/** Energy yield Q of a reaction, MeV, from the masses before and after (u). Q > 0: energy is released. */
export const qValue = (before: number[], after: number[]): number =>
  (before.reduce((s, m) => s + m, 0) - after.reduce((s, m) => s + m, 0)) * U_MEV;
/** Energy released per kilogram of fuel, J/kg, when a reaction of Q MeV uses fuel of mass m u. */
export const perKg = (Q: number, m: number): number => (Q * MEV_J) / (m * U_KG);

/** Seeded pseudo-random numbers in [0, 1) (mulberry32), so tests are repeatable. */
export function rng(seed = 1): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A Poisson-distributed whole number with mean m (Knuth for small m, normal for large). */
export function poisson(m: number, r: () => number = Math.random): number {
  if (m <= 0) return 0;
  if (m > 60) {
    const u = Math.max(1e-12, r()), v = r();
    return Math.max(0, Math.round(m + Math.sqrt(m) * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)));
  }
  const L = Math.exp(-m);
  let k = 0, p = 1;
  do { k++; p *= r(); } while (p > L);
  return k - 1;
}
