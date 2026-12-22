/** 8.7-11 Total internal reflection: light going from glass into air bends away from the normal and stops leaving at the critical angle. */
export const RAD = Math.PI / 180;

/** Materials of the half-cylinder: refractive index n. */
export const BLOCKS = [
  { id: 'crown', kk: 'Шыны (кронглас)', en: 'Glass (crown)', n: 1.52, tint: 'rgba(170,215,225,0.45)' },
  { id: 'acryl', kk: 'Органикалық шыны', en: 'Acrylic', n: 1.49, tint: 'rgba(200,225,240,0.45)' },
  { id: 'water', kk: 'Су (жартыцилиндр ыдыста)', en: 'Water (in a half-cylinder dish)', n: 1.33, tint: 'rgba(126,186,236,0.4)' },
  { id: 'flint', kk: 'Флинтглас', en: 'Flint glass', n: 1.65, tint: 'rgba(185,200,235,0.5)' },
  { id: 'x', kk: 'Белгісіз мөлдір зат', en: 'Unknown transparent material', n: 1.55, tint: 'rgba(205,215,190,0.5)' },
] as const;

/** Refractive index of the "unknown material" for one lesson: 1.40 … 1.70 in steps of 0.03. */
export const unknownBlock = (r = Math.random()): number => Math.round((1.4 + 0.03 * Math.floor(r * 11)) * 100) / 100;

/** Angle in air, degrees, for light leaving a medium n at incidence a (degrees); null once all light is reflected. */
export function outAngle(a: number, n: number): number | null {
  const s = n * Math.sin(a * RAD);
  return s > 1 ? null : Math.asin(s) / RAD;
}

/** Critical angle, degrees: sin α₀ = 1/n. */
export const critical = (n: number): number => Math.asin(1 / n) / RAD;

/** Ratio sin α / sin β for light leaving the medium: equals 1/n. */
export const ratio = (a: number, b: number): number => Math.sin(a * RAD) / Math.sin(b * RAD);

/** Refractive index from a measured critical angle (degrees). */
export const indexFromCritical = (a0: number): number => 1 / Math.sin(a0 * RAD);
