/** 11.2B-3 The thin lens equation 1/F = 1/d + 1/f on an optical bench: image distance, focal length, optical power, magnification and the blur of an image on a screen. */

/** Converging lenses on the bench (the unknown one gets a random F). */
export const LENSES = [
  { id: 'f10', kk: 'Линза, F = 10 см', en: 'Lens, F = 10 cm', F: 10 },
  { id: 'f15', kk: 'Линза, F = 15 см', en: 'Lens, F = 15 cm', F: 15 },
  { id: 'f20', kk: 'Линза, F = 20 см', en: 'Lens, F = 20 cm', F: 20 },
  { id: 'x', kk: 'Белгісіз линза', en: 'Unknown lens', F: 0 },
] as const;

/** Image distance f (cm) for object distance d and focal length F: f = dF/(d − F); Infinity at d = F, negative for a virtual image. */
export const imageDist = (d: number, F: number): number => (Math.abs(d - F) < 1e-9 ? Infinity : (d * F) / (d - F));

/** Focal length from the object and image distances: F = df/(d + f). */
export const focal = (d: number, f: number): number => (d * f) / (d + f);

/** Optical power, dioptres, of a lens whose focal length is F cm: D = 1/F with F in metres. */
export const power = (Fcm: number): number => 100 / Fcm;

/** Linear magnification Γ = f/d. */
export const magnification = (d: number, f: number): number => f / d;

/** Radius of the light spot from one object point on a screen s behind a lens of half-aperture a when the sharp image is at f: a·|1 − s/f|. */
export const blur = (a: number, f: number, s: number): number => a * Math.abs(1 - (Number.isFinite(f) ? s / f : 0));

/** Whether a screen at distance s shows a sharp image (within the depth of focus max(0.5 cm, 2.5 % of f)). */
export const sharp = (f: number, s: number): boolean => f > 0 && Number.isFinite(f) && Math.abs(s - f) <= Math.max(0.5, 0.025 * f) + 1e-9;

/** A random focal length for the unknown lens: a whole number of centimetres, 12…22. */
export const randomF = (r = Math.random()): number => 12 + Math.floor(r * 11);
