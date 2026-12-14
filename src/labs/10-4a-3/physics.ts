/** 10.4A-3 Field on the axis of a cylindrical permanent magnet, measured with a Hall-probe teslameter; the remanence Br is found from the field at the pole. */

/** School magnets: remanence Br (T), radius R and length L (m). */
export const MAGNETS = [
  { id: 'ferrite', kk: 'Феррит диск', en: 'Ferrite disc', Br: 0.38, R: 0.0125, L: 0.01, color: '#7d7f86' },
  { id: 'ndfeb', kk: 'Неодим цилиндр', en: 'Neodymium cylinder', Br: 1.18, R: 0.005, L: 0.01, color: '#c3c7cf' },
  { id: 'alnico', kk: 'Алнико өзекше', en: 'Alnico rod', Br: 1.25, R: 0.005, L: 0.05, color: '#9aa0ab' },
];

/** Teslameter ranges: full scale and one division, mT. */
export const RANGES = [
  { max: 20, minor: 0.5, major: 5 },
  { max: 200, minor: 5, major: 50 },
  { max: 1000, minor: 20, major: 200 },
];

/** Field on the axis at distance z (m) from the pole face of a cylinder magnet, T. */
export const axialField = (Br: number, R: number, L: number, z: number): number =>
  (Br / 2) * ((L + z) / Math.hypot(R, L + z) - z / Math.hypot(R, z));

/** Remanence found from the field B0 (T) measured right at the pole face: Br = 2B0·√(R² + L²)/L. */
export const remanenceFrom = (B0: number, R: number, L: number): number => (2 * B0 * Math.hypot(R, L)) / L;

/** The smallest range that holds the value (mT); the largest if none does. */
export const bestRange = (BmT: number): number => {
  const i = RANGES.findIndex((r) => BmT <= r.max);
  return i < 0 ? RANGES.length - 1 : i;
};
