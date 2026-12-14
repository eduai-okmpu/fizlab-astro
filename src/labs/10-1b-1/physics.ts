/** 10.1B-1 A cart rolls from rest down an inclined plane; its acceleration is found from a = 2s/t². */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Rolling-resistance coefficient of the lab cart on its track. */
export const MU = 0.015;
/** Degrees to radians. */
export const rad = (deg: number): number => (deg * Math.PI) / 180;

/** Acceleration of the cart down a slope of angle α (deg): a = g(sin α − μ cos α), never negative. */
export const accel = (deg: number, mu = MU, g = G): number => Math.max(0, g * (Math.sin(rad(deg)) - mu * Math.cos(rad(deg))));
/** Acceleration on a frictionless slope: a = g sin α. */
export const ideal = (deg: number, g = G): number => g * Math.sin(rad(deg));
/** Time to cover s from rest: t = √(2s/a). */
export const timeTo = (s: number, a: number): number => Math.sqrt((2 * s) / a);
/** Acceleration from distance and time, starting from rest: a = 2s/t². */
export const accelFrom = (s: number, t: number): number => (2 * s) / (t * t);
/** Speed after distance s from rest: v = √(2as). */
export const speedAt = (s: number, a: number): number => Math.sqrt(2 * a * s);
/** Distance from rest after time t: s = at²/2. */
export const distance = (a: number, t: number): number => (a * t * t) / 2;
