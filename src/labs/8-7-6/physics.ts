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

/** Focal length from the measured object and image distances, cm: F = df/(d + f); with d = Infinity, F = f. */
export const focalFrom = (d: number, f: number): number => (Number.isFinite(d) ? (d * f) / (d + f) : f);

/** Radius, cm, of the light spot on a screen s cm from the mirror when rays from height a meet at the image point f cm away: a·|s − f|/f. */
export const spot = (a: number, f: number, s: number): number => (a * Math.abs(s - f)) / f;

/** Whether a screen at s shows a sharp image formed at f (within the depth of focus max(0.5 cm, 2.5 % of f)). */
export const sharpAt = (f: number | null, s: number): boolean => f !== null && f > 0 && Math.abs(s - f) <= Math.max(0.5, 0.025 * f) + 1e-9;

/** Radius of curvature of the "unknown mirror", cm: an even number 32 … 48. */
export const randomR = (r = Math.random()): number => 32 + 2 * Math.floor(r * 9);
