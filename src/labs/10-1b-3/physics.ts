/** 10.1B-3 Independence of motions: one ball is dropped and another launched horizontally at the same moment; flash photos every 0.1 s. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Time between flashes of the stroboscope, s. */
export const FLASH = 0.1;
/** Release height, m. */
export const HEIGHT = 1.8;

/** Drop below the start after time t, m: y = gt²/2 (the same for both balls). */
export const drop = (t: number, g = G): number => (g * t * t) / 2;
/** Horizontal distance of the launched ball, m: x = v0·t. */
export const across = (v0: number, t: number): number => v0 * t;
/** Time to fall a height h from rest (or with a horizontal start), s: t = √(2h/g). */
export const fallTime = (h: number, g = G): number => Math.sqrt((2 * h) / g);
/** Number of flashes taken before the balls reach the floor (the start flash not counted). */
export const flashCount = (h: number, dt = FLASH): number => Math.floor(fallTime(h) / dt + 1e-9);
/** Free-fall acceleration from a measured drop y in time t: g = 2y/t². */
export const gFrom = (y: number, t: number): number => (2 * y) / (t * t);
/** Speed of the launched ball at time t: v = √(v0² + (gt)²). */
export const speed = (v0: number, t: number, g = G): number => Math.hypot(v0, g * t);
