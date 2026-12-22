/** 8.7-1 Refraction of light from air into glass (a semicircular block on an optical disc): n = sin α / sin β. */
export const RAD = Math.PI / 180;

/** Glass plates: refractive index n (yellow light). */
export const GLASSES = [
  { id: 'crown', kk: 'Кронглас (терезе шынысы)', en: 'Crown glass (window glass)', n: 1.52, tint: 'rgba(170,215,225,0.45)' },
  { id: 'acryl', kk: 'Органикалық шыны', en: 'Acrylic glass', n: 1.49, tint: 'rgba(200,225,240,0.45)' },
  { id: 'flint', kk: 'Флинтглас', en: 'Flint glass', n: 1.65, tint: 'rgba(185,200,235,0.5)' },
  { id: 'x', kk: 'Белгісіз шыны', en: 'Unknown glass', n: 1.58, tint: 'rgba(205,215,190,0.5)' },
] as const;

/** Angle of refraction, degrees, for light going from n1 into n2 at incidence a (degrees); null for total internal reflection. */
export function refraction(a: number, n1: number, n2: number): number | null {
  const s = (n1 / n2) * Math.sin(a * RAD);
  return Math.abs(s) > 1 ? null : Math.asin(s) / RAD;
}

/** Refractive index from the measured angles (degrees): n = sin α / sin β. */
export const indexFrom = (a: number, b: number): number => Math.sin(a * RAD) / Math.sin(b * RAD);

/** Sideways shift of a ray that crosses a plate of thickness d at incidence a (degrees), same units as d. */
export function shift(d: number, a: number, n: number): number {
  const b = (refraction(a, 1, n) ?? 0) * RAD;
  return (d * Math.sin(a * RAD - b)) / Math.cos(b);
}

/** Refractive index of the "unknown glass" for one lesson: 1.46 … 1.66 in steps of 0.02. */
export const unknownN = (r = Math.random()): number => Math.round((1.46 + 0.02 * Math.floor(r * 11)) * 100) / 100;
