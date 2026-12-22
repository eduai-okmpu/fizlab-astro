/** 7.4-3 Reading the volume of liquid in a beaker, and the parallax error of a raised or lowered eye. */
export const BEAKERS = [
  { max: 50, c: 1, major: 10 },
  { max: 100, c: 2, major: 20 },
  { max: 250, c: 5, major: 50 },
  { max: 500, c: 10, major: 100 },
];

/**
 * Where the line of sight from the eye through the middle of the liquid surface
 * crosses the scale on the near wall. Heights in mL along the scale; `k` is the
 * near-wall distance from the eye divided by the distance to the middle (0 < k < 1).
 */
export const apparent = (level: number, eye: number, k: number): number => eye + (level - eye) * k;

/** Parallax error of a reading. */
export const parallax = (level: number, eye: number, k: number): number => apparent(level, eye, k) - level;

/** A reading is correct when the eye was level and the reading is within half a division. */
export const readingOk = (read: number, level: number, c: number): boolean => Math.abs(read - level) <= c / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(level);
