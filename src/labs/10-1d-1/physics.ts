/** 10.1D-1 Adding two forces at an angle: a ring held still by three spring balances; the third balances the resultant of the other two. */

/** Degrees to radians. */
export const rad = (deg: number): number => (deg * Math.PI) / 180;
/** Radians to degrees. */
export const deg = (r: number): number => (r * 180) / Math.PI;

/** Magnitude of the resultant of F1 and F2 at angle α (deg) between them: R = √(F1² + F2² + 2F1F2 cos α). */
export const resultant = (F1: number, F2: number, a: number): number =>
  Math.sqrt(Math.max(0, F1 * F1 + F2 * F2 + 2 * F1 * F2 * Math.cos(rad(a))));
/** Angle (deg) between F1 and the resultant: tan β = F2 sin α/(F1 + F2 cos α). */
export const angleToF1 = (F1: number, F2: number, a: number): number => deg(Math.atan2(F2 * Math.sin(rad(a)), F1 + F2 * Math.cos(rad(a))));
/** Sum of force vectors given as [Fx, Fy]. */
export const addVectors = (fs: [number, number][]): [number, number] => fs.reduce<[number, number]>((s, f) => [s[0] + f[0], s[1] + f[1]], [0, 0]);
/** A force of magnitude F at angle θ (deg) as components [F cos θ, F sin θ]. */
export const vec = (F: number, th: number): [number, number] => [F * Math.cos(rad(th)), F * Math.sin(rad(th))];
/** Relative difference between a measured and a calculated value, %. */
export const diffPct = (measured: number, calc: number): number => (Math.abs(measured - calc) / calc) * 100;
