/** 9.3A-1 Problems on collisions of two gliders on an air track (1-D, no friction). */
export type Kind = 'elastic' | 'inelastic';

/** Momentum p = mv, kg·m/s. */
export const momentum = (m: number, v: number): number => m * v;

/** Kinetic energy, J. */
export const kinetic = (m: number, v: number): number => (m * v * v) / 2;

/** Common speed after a perfectly inelastic collision (the gliders stick). */
export const inelastic = (m1: number, v1: number, m2: number, v2: number): number => (m1 * v1 + m2 * v2) / (m1 + m2);

/** Speeds after a perfectly elastic collision: [u1, u2]. */
export const elastic = (m1: number, v1: number, m2: number, v2: number): [number, number] => [
  ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2),
  ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2),
];

/** Speeds after a collision of the given kind: [u1, u2]. */
export const after = (k: Kind, m1: number, v1: number, m2: number, v2: number): [number, number] => {
  if (k === 'elastic') return elastic(m1, v1, m2, v2);
  const u = inelastic(m1, v1, m2, v2);
  return [u, u];
};

/** Kinetic energy turned into heat and deformation, J. */
export const energyLoss = (k: Kind, m1: number, v1: number, m2: number, v2: number): number => {
  const [u1, u2] = after(k, m1, v1, m2, v2);
  return kinetic(m1, v1) + kinetic(m2, v2) - kinetic(m1, u1) - kinetic(m2, u2);
};

export const MASSES = [0.2, 0.3, 0.4, 0.5, 0.6, 0.8]; // kg
export const SPEEDS1 = [0.2, 0.3, 0.4, 0.5, 0.6]; // m/s, to the right
export const SPEEDS2 = [-0.4, -0.3, -0.2, -0.1, 0, 0.1]; // m/s

/** A random problem in which glider 1 catches up with or meets glider 2. */
export function problem(rnd: () => number = Math.random) {
  const pick = <T>(a: T[]) => a[Math.floor(rnd() * a.length) % a.length];
  const m1 = pick(MASSES), m2 = pick(MASSES), v1 = pick(SPEEDS1);
  let v2 = pick(SPEEDS2);
  if (v2 >= v1) v2 = 0;
  return { m1, m2, v1, v2 };
}
