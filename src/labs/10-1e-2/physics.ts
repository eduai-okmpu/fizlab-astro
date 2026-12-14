/** 10.1E-2 Elastic and inelastic collisions of two pucks on an air table (2D, with a coefficient of restitution e). */

export type V2 = [number, number];

/** Puck radius, m. */
export const RADIUS = 0.07;
/** Puck masses to choose from, kg. */
export const MASSES = [0.1, 0.2, 0.3];

/**
 * Unit vector from puck 1 to puck 2 at the moment they touch, when puck 1 moves
 * along +x with its centre a distance b above puck 2's centre (b < 2R).
 */
export function contactNormal(b: number, R = RADIUS): V2 {
  const d = 2 * R, dy = -Math.min(Math.abs(b), d * 0.999) * Math.sign(b || 1);
  return [Math.sqrt(d * d - dy * dy) / d, dy / d];
}

/**
 * Velocities after a smooth collision along the normal n with restitution e
 * (e = 1 elastic, e = 0 perfectly inelastic along n). The tangential parts do not change.
 */
export function collide(m1: number, m2: number, v1: V2, v2: V2, n: V2, e: number): [V2, V2] {
  const g = (v1[0] - v2[0]) * n[0] + (v1[1] - v2[1]) * n[1];
  if (g <= 0) return [[...v1], [...v2]];
  const J = ((1 + e) * m1 * m2 * g) / (m1 + m2);
  return [[v1[0] - (J / m1) * n[0], v1[1] - (J / m1) * n[1]], [v2[0] + (J / m2) * n[0], v2[1] + (J / m2) * n[1]]];
}

/** Momentum vector of a puck, kg·m/s. */
export const momentum = (m: number, v: V2): V2 => [m * v[0], m * v[1]];

/** Kinetic energy of a puck, J. */
export const kinetic = (m: number, v: V2): number => (m * (v[0] * v[0] + v[1] * v[1])) / 2;

/** Share of kinetic energy kept in a head-on collision with the second puck at rest. */
export const keptHeadOn = (m1: number, m2: number, e: number): number => 1 - ((1 - e * e) * m2) / (m1 + m2);

/** Direction of a velocity, degrees from +x (counter-clockwise positive, y up). */
export const angleDeg = (v: V2): number => (Math.atan2(v[1], v[0]) * 180) / Math.PI;
