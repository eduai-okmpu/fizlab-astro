/** 11.3C-2 Nuclear binding energy: mass defect Δm = Z·m(¹H) + N·mₙ − M, Eb = Δm·c², the curve of Eb/A against A (with the semi-empirical formula for comparison). */
import { MASS, massDefect, bindingMeV, perNucleon, U_MEV, M_H, M_N } from '../_lib/R-nuclear11.ts';
export { massDefect, bindingMeV, perNucleon, U_MEV, M_H, M_N };

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Mass number as superscript digits, e.g. 56 → "⁵⁶". */
export const sup = (A: number): string => String(A).split('').map((d) => SUP[Number(d)]).join('');

/** Nuclides to study: symbol, Z, A, atomic mass M (u), names. */
export const NUCLIDES = [
  { el: 'H', Z: 1, A: 2, M: MASS.H2, kk: 'Дейтерий', en: 'Deuterium' },
  { el: 'He', Z: 2, A: 4, M: MASS.He4, kk: 'Гелий', en: 'Helium' },
  { el: 'Li', Z: 3, A: 7, M: MASS.Li7, kk: 'Литий', en: 'Lithium' },
  { el: 'C', Z: 6, A: 12, M: MASS.C12, kk: 'Көміртек', en: 'Carbon' },
  { el: 'O', Z: 8, A: 16, M: MASS.O16, kk: 'Оттек', en: 'Oxygen' },
  { el: 'Ne', Z: 10, A: 20, M: MASS.Ne20, kk: 'Неон', en: 'Neon' },
  { el: 'Al', Z: 13, A: 27, M: MASS.Al27, kk: 'Алюминий', en: 'Aluminium' },
  { el: 'Fe', Z: 26, A: 56, M: MASS.Fe56, kk: 'Темір', en: 'Iron' },
  { el: 'Ni', Z: 28, A: 62, M: MASS.Ni62, kk: 'Никель', en: 'Nickel' },
  { el: 'Kr', Z: 36, A: 84, M: MASS.Kr84, kk: 'Криптон', en: 'Krypton' },
  { el: 'Sn', Z: 50, A: 120, M: MASS.Sn120, kk: 'Қалайы', en: 'Tin' },
  { el: 'Ba', Z: 56, A: 138, M: MASS.Ba138, kk: 'Барий', en: 'Barium' },
  { el: 'Au', Z: 79, A: 197, M: MASS.Au197, kk: 'Алтын', en: 'Gold' },
  { el: 'Pb', Z: 82, A: 208, M: MASS.Pb208, kk: 'Қорғасын', en: 'Lead' },
  { el: 'U', Z: 92, A: 235, M: MASS.U235, kk: 'Уран', en: 'Uranium' },
  { el: 'U', Z: 92, A: 238, M: MASS.U238, kk: 'Уран', en: 'Uranium' },
];

/** Semi-empirical (Weizsäcker) binding energy, MeV: volume, surface, Coulomb, asymmetry and pairing terms. */
export function weizsacker(Z: number, A: number): number {
  const N = A - Z;
  const pair = Z % 2 === 0 && N % 2 === 0 ? 1 : Z % 2 === 1 && N % 2 === 1 ? -1 : 0;
  return 15.75 * A - 17.8 * A ** (2 / 3) - (0.711 * Z * (Z - 1)) / A ** (1 / 3) - (23.7 * (A - 2 * Z) ** 2) / A + (pair * 11.18) / Math.sqrt(A);
}
/** Proton number of the most stable nucleus with A nucleons (valley of stability). */
export const zStable = (A: number): number => A / (2 + 0.0155 * A ** (2 / 3));
/** Smooth binding curve Eb/A (MeV) from the semi-empirical formula, without the pairing term. */
export function curve(A: number): number {
  const Z = zStable(A);
  return (15.75 * A - 17.8 * A ** (2 / 3) - (0.711 * Z * (Z - 1)) / A ** (1 / 3) - (23.7 * (A - 2 * Z) ** 2) / A) / A;
}
/** Energy released (MeV) when the binding per nucleon of A nucleons rises from e1 to e2. */
export const released = (A: number, e1: number, e2: number): number => A * (e2 - e1);
/** Card values a student works with: m(¹H) and mₙ to 6 decimals, 1 u·c² = 931.5 MeV. */
export const CARD = { mH: 1.007825, mn: 1.008665, uc2: 931.5 };
/** Atomic mass as printed on the data card (6 decimals), u. */
export const cardMass = (M: number): number => Math.round(M * 1e6) / 1e6;
/** Mass defect a student gets from the card values, u. */
export const cardDefect = (Z: number, A: number, M: number): number => Z * CARD.mH + (A - Z) * CARD.mn - cardMass(M);
/** Binding energy per nucleon a student gets from the card values, MeV. */
export const cardEps = (Z: number, A: number, M: number): number => (cardDefect(Z, A, M) * CARD.uc2) / A;
