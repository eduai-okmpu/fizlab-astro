/** 9.3B-12 Dispersion in a glass prism: refractive index from the Sellmeier formula (real glass data). */
export const GLASSES = [
  { id: 'bk7', kk: 'Крон шыны (BK7)', en: 'Crown glass (BK7)', B: [1.03961212, 0.231792344, 1.01046945], C: [0.00600069867, 0.0200179144, 103.560653] },
  { id: 'f2', kk: 'Флинт шыны (F2)', en: 'Flint glass (F2)', B: [1.34533359, 0.209073176, 0.937357162], C: [0.00997743871, 0.0470450767, 111.886764] },
  { id: 'sf11', kk: 'Ауыр флинт (SF11)', en: 'Dense flint (SF11)', B: [1.73759695, 0.313747346, 1.89878101], C: [0.013188707, 0.0623068142, 155.23629] },
];

/** Spectral lines used to measure, wavelength in nm. */
export const LINES = [
  { id: 'red', kk: 'қызыл', en: 'red', nm: 656, color: '#e0312a' },
  { id: 'orange', kk: 'сарғылт', en: 'orange', nm: 610, color: '#f07a1a' },
  { id: 'yellow', kk: 'сары', en: 'yellow', nm: 589, color: '#e8c100' },
  { id: 'green', kk: 'жасыл', en: 'green', nm: 546, color: '#2f9e44' },
  { id: 'cyan', kk: 'көгілдір', en: 'cyan', nm: 486, color: '#1c9cc4' },
  { id: 'blue', kk: 'көк', en: 'blue', nm: 436, color: '#2b4bd8' },
  { id: 'violet', kk: 'күлгін', en: 'violet', nm: 405, color: '#7a3fc8' },
];

/** Refractive index of glass g at wavelength nm (Sellmeier formula, λ in µm). */
export function index(g: { B: number[]; C: number[] }, nm: number): number {
  const l2 = (nm / 1000) ** 2;
  let s = 1;
  for (let i = 0; i < 3; i++) s += (g.B[i] * l2) / (l2 - g.C[i]);
  return Math.sqrt(s);
}

const R = Math.PI / 180;

/**
 * Deviation of a ray through a prism of apex angle A (deg) for incidence
 * angle i (deg) on the first face; null if the ray is totally reflected inside.
 */
export function deviation(n: number, A: number, i: number): number | null {
  const r1 = Math.asin(Math.sin(i * R) / n), r2 = A * R - r1;
  const s = n * Math.sin(r2);
  if (Math.abs(s) >= 1) return null;
  return i + Math.asin(s) / R - A;
}

/** Least deviation δmin = 2·arcsin(n·sin(A/2)) − A, deg. */
export const minDeviation = (n: number, A: number): number => (2 * Math.asin(n * Math.sin((A / 2) * R))) / R - A;

/** Refractive index from the least deviation: n = sin((A + δ)/2) / sin(A/2). */
export const indexFrom = (A: number, dmin: number): number => Math.sin(((A + dmin) / 2) * R) / Math.sin((A / 2) * R);

/** Incidence angle that gives the least deviation, deg. */
export const minIncidence = (n: number, A: number): number => Math.asin(n * Math.sin((A / 2) * R)) / R;
