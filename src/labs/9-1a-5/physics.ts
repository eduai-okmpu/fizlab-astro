/** 9.1A-5 Vectors on a grid: sum, difference, length, direction and components. */
export type V = [number, number];
const rad = Math.PI / 180;

/** Sum of two vectors: (ax + bx; ay + by). */
export const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
/** Difference a − b = a + (−b). */
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
/** Length (modulus) of a vector: |a| = √(ax² + ay²). */
export const length = (a: V): number => Math.hypot(a[0], a[1]);
/** Angle of a vector with the x axis, degrees, −180…180. */
export const angle = (a: V): number => Math.atan2(a[1], a[0]) / rad;
/** Components of a vector of length L at angle α to the x axis: ax = L cos α, ay = L sin α. */
export const components = (L: number, deg: number): V => [L * Math.cos(deg * rad), L * Math.sin(deg * rad)];
/** Projection of a on the direction of b: a·b/|b|. */
export const projectionOn = (a: V, b: V): number => (a[0] * b[0] + a[1] * b[1]) / length(b);
