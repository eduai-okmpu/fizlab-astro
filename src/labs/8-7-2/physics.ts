/** 8.7-2 A converging lens on an optical bench: 1/F = 1/d + 1/f. Distances in cm. */
export const APERTURE = 2.5; // cm, half the lens diameter

/** Distance of the real image from the lens, cm; null if the object is at or inside the focus. */
export const imageDist = (d: number, F: number): number | null => (d > F ? (d * F) / (d - F) : null);

/** Focal length from the measured distances, cm: F = df/(d + f). */
export const focalFrom = (d: number, f: number): number => (d * f) / (d + f);

/** Optical power, dioptres, of a lens with focal length F in cm. */
export const power = (Fcm: number): number => 100 / Fcm;

/** Magnification Γ = f/d. */
export const magnification = (d: number, f: number): number => f / d;

/** Radius of the blur spot on a screen s cm from the lens, when the sharp image is at f cm. */
export const blur = (s: number, f: number, a = APERTURE): number => (a * Math.abs(s - f)) / f;

/** Whether a screen at s cm shows a sharp image formed at f cm (within max(0.5 cm, 2.5 % of f)). */
export const sharpAt = (f: number | null, s: number): boolean => f !== null && f > 0 && Math.abs(s - f) <= Math.max(0.5, 0.025 * f) + 1e-9;

/** Focal length of the "unknown lens", cm: a whole number 12 … 22. */
export const randomF = (r = Math.random()): number => 12 + Math.floor(r * 11);

/** Focal length from d and f, cm, allowing a distant object (d = Infinity gives F = f). */
export const focalAny = (d: number, f: number): number => (Number.isFinite(d) ? focalFrom(d, f) : f);
