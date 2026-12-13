/** 9.3A-3 Conservation of momentum: two gliders collide or push apart on an air track. */
export type Kind = 'elastic' | 'inelastic' | 'explosion';

/** Momentum, kg·m/s. */
export const momentum = (m: number, v: number): number => m * v;

/** Total momentum of two gliders. */
export const total = (m1: number, v1: number, m2: number, v2: number): number => m1 * v1 + m2 * v2;

/**
 * Speeds after the interaction: elastic bumpers, sticky (inelastic) bumpers,
 * or a compressed spring released between gliders at rest with energy E (J).
 */
export function after(k: Kind, m1: number, v1: number, m2: number, v2: number, E = 0.05): [number, number] {
  if (k === 'elastic') return [((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2), ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2)];
  if (k === 'inelastic') { const u = (m1 * v1 + m2 * v2) / (m1 + m2); return [u, u]; }
  // both start at rest: m1 u1 + m2 u2 = 0 and m1 u1²/2 + m2 u2²/2 = E
  const u2 = Math.sqrt((2 * E * m1) / (m2 * (m1 + m2)));
  return [(-m2 * u2) / m1, u2];
}

/** Kinetic energy of two gliders, J. */
export const kinetic = (m1: number, v1: number, m2: number, v2: number): number => (m1 * v1 * v1 + m2 * v2 * v2) / 2;

export const MASSES = [0.2, 0.3, 0.4, 0.6]; // kg
export const SPRING_E = 0.05; // J stored in the spring for the "explosion"
