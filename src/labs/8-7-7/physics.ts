/** 8.7-7 Thin lenses: 1/F = 1/d + 1/f with F < 0 for a diverging lens. Distances in cm. */

/** Image distance, cm: positive behind the lens (real), negative on the object's side (virtual); null at the focus. */
export const imageDist = (d: number, F: number): number | null => (Math.abs(d - F) < 1e-9 ? null : (d * F) / (d - F));

/** Signed magnification: positive for an upright image. */
export const magnification = (d: number, f: number): number => -f / d;

export type Size = 'bigger' | 'smaller' | 'equal';
/** The three properties of the image. */
export interface Props { real: boolean; upright: boolean; size: Size }

/** Properties of the image of an object d cm from a lens of focal length F (negative for diverging); null at the focus. */
export function props(d: number, F: number): Props | null {
  const f = imageDist(d, F);
  if (f === null) return null;
  const G = magnification(d, f);
  return { real: f > 0, upright: G > 0, size: Math.abs(Math.abs(G) - 1) < 0.03 ? 'equal' : Math.abs(G) > 1 ? 'bigger' : 'smaller' };
}

/** Optical power, dioptres. */
export const power = (Fcm: number): number => 100 / Fcm;
