/** 9.2A-4 Newton's second law: a glider on an air track pulled by a hanging mass; the weight of the hanger accelerates the whole system, a = F/(M + m). */

/** Free-fall acceleration, m/s². */
export const G = 9.81;

/** Pulling force: the weight of the hanging mass, F = mg (m in kg). */
export const force = (m: number, g = G): number => m * g;
/** Acceleration of the glider and the hanger together: a = mg/(M + m). */
export const accel = (M: number, m: number, g = G): number => (m * g) / (M + m);
/** Tension in the thread: T = Ma (smaller than mg). */
export const tension = (M: number, m: number, g = G): number => M * accel(M, m, g);
/** Acceleration from rest from a distance and a time: a = 2s/t². */
export const accelFrom = (s: number, t: number): number => (2 * s) / (t * t);
/** Time to cover s from rest with acceleration a: t = √(2s/a). */
export const timeTo = (s: number, a: number): number => Math.sqrt((2 * s) / a);
/** Newton's second law: F = ma. */
export const newton2 = (mass: number, a: number): number => mass * a;
