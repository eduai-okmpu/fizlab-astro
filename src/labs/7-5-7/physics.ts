/**
 * 7.5-7 Inertia. A block rides on a trolley. When the trolley brakes, friction
 * can slow the block by at most μg; if the trolley slows faster, the block keeps
 * moving forward and slides along the trolley.
 */
export const G = 9.8; // N/kg

/** Deceleration of the trolley that stops from speed v (m/s) in time tb (s), m/s². */
export const braking = (v: number, tb: number): number => v / tb;

/** Largest deceleration friction can give the block, m/s². */
export const maxFrictionDecel = (mu: number): number => mu * G;

/** Distance the block slides forward along the trolley, m. Zero when friction can keep up. */
export function slip(v: number, tb: number, mu: number): number {
  const a = braking(v, tb), af = maxFrictionDecel(mu);
  if (a <= af) return 0;
  return (v * v) / (2 * af) - (v * v) / (2 * a);
}

/** Shortest braking time for which the block does not slide, s. */
export const safeTime = (v: number, mu: number): number => v / maxFrictionDecel(mu);
