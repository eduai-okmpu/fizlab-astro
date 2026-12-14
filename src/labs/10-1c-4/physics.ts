/** 10.1C-4 Young's modulus of rubber: a cord loaded with masses; σ = F/S, ε = Δl/l0, E = σ/ε (Hooke's law). */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Unstretched working length of the cord, m. */
export const L0 = 0.30;

/** Cords: cross-section S in m², Young's modulus E in Pa. */
export const CORDS = [
  { id: 'c4', kk: 'Резеңке бау, d = 4 мм', en: 'Rubber cord, d = 4 mm', S: Math.PI * 0.002 ** 2, E: 3.0e6, w: 6, color: '#495057' },
  { id: 'c6', kk: 'Резеңке бау, d = 6 мм', en: 'Rubber cord, d = 6 mm', S: Math.PI * 0.003 ** 2, E: 3.0e6, w: 8, color: '#343a40' },
  { id: 'st', kk: 'Резеңке таспа, 12 × 1,5 мм', en: 'Rubber strip, 12 × 1.5 mm', S: 0.012 * 0.0015, E: 1.5e6, w: 10, color: '#c2255c' },
];

/** Cross-section of a round cord of diameter d: S = πd²/4. */
export const area = (d: number): number => (Math.PI * d * d) / 4;
/** Extension under a force F: Δl = F·l0/(E·S). */
export const extension = (F: number, E: number, S: number, l0 = L0): number => (F * l0) / (E * S);
/** Stress, Pa: σ = F/S. */
export const stress = (F: number, S: number): number => F / S;
/** Relative extension (strain): ε = Δl/l0. */
export const strain = (dl: number, l0 = L0): number => dl / l0;
/** Young's modulus from stress and strain: E = σ/ε. */
export const young = (sigma: number, eps: number): number => sigma / eps;
/** Stiffness of the cord, N/m: k = ES/l0. */
export const stiffness = (E: number, S: number, l0 = L0): number => (E * S) / l0;
