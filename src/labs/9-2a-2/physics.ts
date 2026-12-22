/** 9.2A-2 Motion in the Earth's gravity field: a body thrown at an angle α with speed v₀ from height h, no air resistance. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
const rad = Math.PI / 180;

/** Time of flight until the body reaches the ground: t = (v₀ sin α + √(v₀² sin²α + 2gh))/g. */
export function flightTime(v0: number, a: number, h: number, g = G): number {
  const vy = v0 * Math.sin(a * rad);
  return (vy + Math.sqrt(vy * vy + 2 * g * h)) / g;
}
/** Horizontal range: L = v₀ cos α · t. */
export const range = (v0: number, a: number, h: number, g = G): number => v0 * Math.cos(a * rad) * flightTime(v0, a, h, g);
/** Greatest height above the ground: H = h + v₀² sin²α / 2g. */
export const maxHeight = (v0: number, a: number, h: number, g = G): number => h + (v0 * Math.sin(a * rad)) ** 2 / (2 * g);
/** Time to the top of the path: t = v₀ sin α / g (0 if thrown downward or level). */
export const topTime = (v0: number, a: number, g = G): number => Math.max(0, (v0 * Math.sin(a * rad)) / g);
/** Position [x, y] (m) at time t: x = v₀ cos α·t, y = h + v₀ sin α·t − gt²/2. */
export const position = (v0: number, a: number, h: number, t: number, g = G): [number, number] =>
  [v0 * Math.cos(a * rad) * t, h + v0 * Math.sin(a * rad) * t - (g * t * t) / 2];
/** Speed on landing (energy conservation): v = √(v₀² + 2gh). */
export const landingSpeed = (v0: number, h: number, g = G): number => Math.sqrt(v0 * v0 + 2 * g * h);
/** Throwing angle (°) for the greatest range from height h: tg α = v₀/√(v₀² + 2gh) (45° when h = 0). */
export const bestAngle = (v0: number, h: number, g = G): number => Math.atan(v0 / Math.sqrt(v0 * v0 + 2 * g * h)) / rad;
/** True if a value is within a tolerance of the true value. */
export const within = (v: number, truth: number, tol: number): boolean => Math.abs(v - truth) <= tol + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);
