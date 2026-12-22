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

/** Diameter of the light spot, mm, that a parallel beam of diameter d0 (mm) makes on a screen L cm behind a lens of focal length F cm (F < 0: diverging): d0·|1 − L/F|. */
export const spotD = (d0: number, F: number, L: number): number => d0 * Math.abs(1 - L / F);

/**
 * Focal length, cm, from a spot of diameter D on a screen L cm behind the lens (beam diameter d0):
 * F = L/(1 − D/d0) if the rays have not yet crossed (diverging lens, or a converging one before its focus),
 * F = L/(1 + D/d0) once they have crossed behind the focus.
 */
export const focalFromSpot = (d0: number, D: number, L: number, crossed: boolean): number => L / (1 + (crossed ? 1 : -1) * (D / d0));

/** Focal length of the "unknown diverging lens", cm: −12 … −24 in steps of 2. */
export const randomDiv = (r = Math.random()): number => -(12 + 2 * Math.floor(r * 7));
