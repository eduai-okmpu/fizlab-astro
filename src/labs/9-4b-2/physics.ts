/** 9.4B-2 Nuclear composition and isotopes: Z protons + N neutrons, A = Z + N, and a table of real light nuclides (Z ≤ 20). */

/** Element symbols and names for Z = 1…20 (index Z − 1). */
export const ELEMENTS = [
  ['H', 'Сутек', 'Hydrogen'], ['He', 'Гелий', 'Helium'], ['Li', 'Литий', 'Lithium'], ['Be', 'Бериллий', 'Beryllium'],
  ['B', 'Бор', 'Boron'], ['C', 'Көміртек', 'Carbon'], ['N', 'Азот', 'Nitrogen'], ['O', 'Оттек', 'Oxygen'],
  ['F', 'Фтор', 'Fluorine'], ['Ne', 'Неон', 'Neon'], ['Na', 'Натрий', 'Sodium'], ['Mg', 'Магний', 'Magnesium'],
  ['Al', 'Алюминий', 'Aluminium'], ['Si', 'Кремний', 'Silicon'], ['P', 'Фосфор', 'Phosphorus'], ['S', 'Күкірт', 'Sulfur'],
  ['Cl', 'Хлор', 'Chlorine'], ['Ar', 'Аргон', 'Argon'], ['K', 'Калий', 'Potassium'], ['Ca', 'Кальций', 'Calcium'],
].map(([sym, kk, en], i) => ({ Z: i + 1, sym, kk, en }));

export type Unit = 's' | 'min' | 'h' | 'd' | 'y';
/** A nuclide: Z, A and, for a radioactive one, its half-life (value and unit) and decay mode. */
export interface Nuclide { Z: number; A: number; hl?: [number, Unit]; mode?: 'β−' | 'β+' | 'EC' }

const st = (Z: number, ...As: number[]): Nuclide[] => As.map((A) => ({ Z, A }));
const ra = (Z: number, A: number, v: number, u: Unit, mode: Nuclide['mode']): Nuclide => ({ Z, A, hl: [v, u], mode });

/** Stable isotopes and well-known radioactive ones (handbook half-lives). */
export const NUCLIDES: Nuclide[] = [
  ...st(1, 1, 2), ra(1, 3, 12.32, 'y', 'β−'),
  ...st(2, 3, 4), ra(2, 6, 0.807, 's', 'β−'),
  ...st(3, 6, 7), ra(3, 8, 0.84, 's', 'β−'),
  ra(4, 7, 53.2, 'd', 'EC'), ...st(4, 9), ra(4, 10, 1.39e6, 'y', 'β−'),
  ra(5, 8, 0.77, 's', 'β+'), ...st(5, 10, 11), ra(5, 12, 0.0202, 's', 'β−'),
  ra(6, 11, 20.4, 'min', 'β+'), ...st(6, 12, 13), ra(6, 14, 5730, 'y', 'β−'),
  ra(7, 13, 9.97, 'min', 'β+'), ...st(7, 14, 15), ra(7, 16, 7.13, 's', 'β−'),
  ra(8, 15, 122, 's', 'β+'), ...st(8, 16, 17, 18), ra(8, 19, 26.9, 's', 'β−'),
  ra(9, 18, 110, 'min', 'β+'), ...st(9, 19), ra(9, 20, 11.0, 's', 'β−'),
  ra(10, 19, 17.2, 's', 'β+'), ...st(10, 20, 21, 22), ra(10, 23, 37.2, 's', 'β−'),
  ra(11, 22, 2.6, 'y', 'β+'), ...st(11, 23), ra(11, 24, 15.0, 'h', 'β−'),
  ...st(12, 24, 25, 26), ra(12, 27, 9.46, 'min', 'β−'),
  ra(13, 26, 7.2e5, 'y', 'β+'), ...st(13, 27), ra(13, 28, 2.24, 'min', 'β−'),
  ...st(14, 28, 29, 30), ra(14, 31, 2.62, 'h', 'β−'), ra(14, 32, 153, 'y', 'β−'),
  ra(15, 30, 2.5, 'min', 'β+'), ...st(15, 31), ra(15, 32, 14.3, 'd', 'β−'),
  ...st(16, 32, 33, 34, 36), ra(16, 35, 87.4, 'd', 'β−'),
  ...st(17, 35, 37), ra(17, 36, 3.0e5, 'y', 'β−'),
  ...st(18, 36, 38, 40), ra(18, 39, 269, 'y', 'β−'), ra(18, 41, 110, 'min', 'β−'),
  ...st(19, 39, 41), ra(19, 40, 1.25e9, 'y', 'β−'), ra(19, 42, 12.4, 'h', 'β−'),
  ...st(20, 40, 42, 43, 44, 46, 48), ra(20, 41, 1.0e5, 'y', 'EC'), ra(20, 45, 163, 'd', 'β−'),
];

/** Mass number A = Z + N. */
export const massNumber = (Z: number, N: number): number => Z + N;
/** The element with Z protons, or null for Z outside 1…20. */
export const element = (Z: number) => ELEMENTS[Z - 1] ?? null;
/** The nuclide with these Z and A from the table, or null if it is not there (very unstable or does not exist). */
export const lookup = (Z: number, A: number): Nuclide | null => NUCLIDES.find((n) => n.Z === Z && n.A === A) ?? null;
/** All listed isotopes of element Z, lightest first. */
export const isotopesOf = (Z: number): Nuclide[] => NUCLIDES.filter((n) => n.Z === Z).sort((a, b) => a.A - b.A);
/** True when two nuclides are isotopes of each other: same Z, different A. */
export const areIsotopes = (a: { Z: number; A: number }, b: { Z: number; A: number }): boolean => a.Z === b.Z && a.A !== b.A;
/** Nuclear radius, fm: R ≈ 1.2·A^(1/3). */
export const radiusFm = (A: number): number => 1.2 * Math.cbrt(A);
/** Electrons on the shells of a neutral atom (2, 8, 8, 2 rule, true for Z ≤ 20). */
export function shells(Z: number): number[] {
  const out: number[] = [];
  let left = Z;
  for (const cap of [2, 8, 8, 2]) { if (left <= 0) break; out.push(Math.min(cap, left)); left -= cap; }
  return out;
}
/** Half-life in seconds. */
export const seconds = (hl: [number, Unit]): number => hl[0] * { s: 1, min: 60, h: 3600, d: 86400, y: 3.156e7 }[hl[1]];
