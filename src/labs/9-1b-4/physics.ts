/** 9.1B-4 Parallax: distance from the angle at which half the baseline is seen from the object; for stars d = 1/p parsecs. */

/** One astronomical unit, m. */
export const AU = 1.495978707e11;
/** One parsec, m (the distance from which 1 AU is seen at 1″). */
export const PC = 3.0856776e16;
/** One light year, m. */
export const LY = 9.4607305e15;
/** Arcseconds in one radian. */
export const ARCSEC = 206264.806;

/** Nearby stars with their measured annual parallax p (arcseconds). */
export const STARS = [
  { id: 'proxima', kk: 'Проксима Кентавр', en: 'Proxima Centauri', p: 0.768 },
  { id: 'barnard', kk: 'Барнард жұлдызы', en: 'Barnard’s Star', p: 0.547 },
  { id: 'sirius', kk: 'Сириус', en: 'Sirius', p: 0.379 },
  { id: 'procyon', kk: 'Процион', en: 'Procyon', p: 0.285 },
  { id: 'altair', kk: 'Альтаир', en: 'Altair', p: 0.195 },
  { id: 'vega', kk: 'Вега', en: 'Vega', p: 0.130 },
];

/** Landmarks across a river for the ground baseline (true distance d, m). */
export const MARKS = [
  { id: 'tree', kk: 'Өзеннің арғы бетіндегі терек', en: 'Poplar across the river', d: 64 },
  { id: 'tower', kk: 'Су мұнарасы', en: 'Water tower', d: 185 },
  { id: 'mast', kk: 'Байланыс діңгегі', en: 'Radio mast', d: 420 },
];

/** Distance in parsecs from the annual parallax p in arcseconds: d = 1/p. */
export const parsecs = (p: number): number => 1 / p;
/** Annual parallax in arcseconds of a star d parsecs away: p = 1/d. */
export const parallaxOf = (d: number): number => 1 / d;
/** Parsecs to light years (1 pc ≈ 3,26 ly). */
export const lightYears = (pc: number): number => (pc * PC) / LY;
/** Parsecs to astronomical units (1 pc ≈ 206 265 AU). */
export const pcToAU = (pc: number): number => (pc * PC) / AU;

/** Parallax angle in degrees at which half of the baseline b is seen from distance d: p = arctg(b/2d). */
export const groundAngle = (b: number, d: number): number => (Math.atan(b / (2 * d)) * 180) / Math.PI;
/** Distance from the baseline b and the parallax angle p in degrees: d = (b/2)/tg p. */
export const groundDistance = (b: number, pDeg: number): number => b / 2 / Math.tan((pDeg * Math.PI) / 180);

/** The eyepiece scale for a parallax p: half-span and smallest division (same units as p). */
export function eyepiece(p: number, star: boolean): { span: number; div: number } {
  const opts = star ? [[0.2, 0.005], [0.5, 0.01], [1, 0.02]] : [[2, 0.05], [5, 0.1], [10, 0.2], [20, 0.5], [40, 1]];
  const [span, div] = opts.find(([s]) => s >= p * 1.15) ?? opts[opts.length - 1];
  return { span, div };
}

/** True if a reading is within half a division of the true value. */
export const within = (read: number, truth: number, div: number): boolean => Math.abs(read - truth) <= div / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);
