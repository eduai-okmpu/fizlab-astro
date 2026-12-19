/** 11.3C-6 Radiometric dating: age from the remaining activity of carbon-14, t = (T/ln2)·ln(A₀/A), and from the ratio of lead-206 to uranium-238, t = (T/ln2)·ln(1 + Pb/U). */
import { LN2, poisson, rng } from '../_lib/R-nuclear11.ts';
export { poisson, rng };

/** Carbon-14: half-life (years) and activity of living carbon, Bq per gram of carbon. */
export const C14 = { T: 5730, A0: 0.255 };
/** Uranium-238 → lead-206: half-life, years. */
export const U238 = { T: 4.468e9 };
/** Grams of carbon in a carbon-14 sample. */
export const MASS_G = 5;

/** Samples: dating method ('C' carbon-14, 'U' uranium–lead) and true age in years. */
export const SAMPLES = [
  { id: 'viking', m: 'C', age: 1100, kk: 'Викинг кемесінің емені', en: 'Oak from a Viking ship' },
  { id: 'tomb', m: 'C', age: 4600, kk: 'Мысыр пирамидасындағы ағаш', en: 'Wood from an Egyptian pyramid' },
  { id: 'bone', m: 'C', age: 14000, kk: 'Мамонт сүйегі', en: 'A mammoth bone' },
  { id: 'cave', m: 'C', age: 27000, kk: 'Үңгірдегі алау көмірі', en: 'Charcoal from a cave fire' },
  { id: 'granite', m: 'U', age: 3.0e8, kk: 'Гранит циркондары (Қазақстан)', en: 'Zircons from a granite (Kazakhstan)' },
  { id: 'moon', m: 'U', age: 3.85e9, kk: 'Ай жынысы', en: 'A rock from the Moon' },
  { id: 'jack', m: 'U', age: 4.4e9, kk: 'Ең көне циркон (Австралия)', en: 'The oldest zircon (Australia)' },
  { id: 'meteorite', m: 'U', age: 4.567e9, kk: 'Метеорит', en: 'A meteorite' },
] as const;

/** Share of the parent nuclei left after time t: 2^(−t/T). */
export const fraction = (t: number, T: number): number => 2 ** (-t / T);
/** Carbon-14 activity of a sample of age t, Bq per gram of carbon. */
export const activityAt = (t: number): number => C14.A0 * fraction(t, C14.T);
/** Expected counts from m grams of carbon of age t in a counting time tc (s). */
export const expectedCounts = (t: number, m: number, tc: number): number => activityAt(t) * m * tc;
/** Age (years) from a measured activity A (Bq per gram): t = (T/ln2)·ln(A₀/A). */
export const ageFromActivity = (A: number): number => (C14.T / LN2) * Math.log(C14.A0 / A);
/** Ratio of lead-206 atoms to uranium-238 atoms in a rock of age t (no lead at the start). */
export const ratioAt = (t: number): number => 2 ** (t / U238.T) - 1;
/** Age (years) from the ratio Pb/U: t = (T/ln2)·ln(1 + Pb/U). */
export const ageFromRatio = (r: number): number => (U238.T / LN2) * Math.log(1 + r);
/** Decimals that show v to 4 significant figures. */
export const sig4 = (v: number): number => Math.max(0, 3 - Math.floor(Math.log10(Math.abs(v))));
