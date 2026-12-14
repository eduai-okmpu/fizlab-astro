/** 8.7-6 A concave spherical mirror: F = R/2 and 1/F = 1/d + 1/f (near the axis). Distances in cm. */

/** Image distance in front of the mirror, cm (negative: a virtual image behind it); null for an object in the focal plane. */
export const imageDist = (d: number, F: number): number | null => (Math.abs(d - F) < 1e-9 ? null : (d * F) / (d - F));

/** Magnification Γ = |f|/d. */
export const magnification = (d: number, f: number): number => Math.abs(f) / d;

/** Where a ray parallel to the axis at height h crosses the axis after reflection, cm from the pole (exact, sphere of radius R). */
export function axisCrossing(h: number, R: number): number {
  const s = Math.min(1, Math.abs(h) / R);
  return R - R / (2 * Math.sqrt(1 - s * s));
}

/** Kind of image: real or virtual, enlarged, reduced or equal. */
export function kind(d: number, F: number): { real: boolean; size: 'bigger' | 'smaller' | 'equal' } | null {
  const f = imageDist(d, F);
  if (f === null) return null;
  const G = magnification(d, f);
  return { real: f > 0, size: Math.abs(G - 1) < 0.02 ? 'equal' : G > 1 ? 'bigger' : 'smaller' };
}
