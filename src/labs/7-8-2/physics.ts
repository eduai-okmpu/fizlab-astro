/** 7.8-2 Kinetic and potential energy of a ball rolling in a U-shaped track y = A·x². */
export const G = 9.8;
export const A = 1.2; // track shape, 1/m
export const trackY = (x: number): number => A * x * x;
export const slope = (x: number): number => 2 * A * x;

export const potential = (m: number, h: number): number => m * G * h;
export const kinetic = (m: number, v: number): number => (m * v * v) / 2;
/** Speed at height h after release from rest at h0, with no friction. */
export const speedAt = (h0: number, h: number): number => Math.sqrt(Math.max(0, 2 * G * (h0 - h)));

/**
 * One step of motion along the track. u is the speed along the track (signed),
 * mu a rolling-friction coefficient. Returns the new [x, u] and the energy turned into heat.
 */
export function step(x: number, u: number, dt: number, m: number, mu: number): [number, number, number] {
  const s = slope(x), cos = 1 / Math.sqrt(1 + s * s), sin = s * cos;
  let a = -G * sin;
  let heat = 0;
  if (mu > 0 && u !== 0) { a -= Math.sign(u) * mu * G * cos; heat = mu * m * G * cos * Math.abs(u) * dt; }
  const u2 = u + a * dt;
  const nu = mu > 0 && Math.sign(u2) !== Math.sign(u) && Math.abs(sin) < mu * cos ? 0 : u2;
  return [x + nu * cos * dt, nu, heat];
}
