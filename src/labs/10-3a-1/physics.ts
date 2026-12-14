/**
 * 10.3A-1 Interaction of point charges: Coulomb's law in a medium,
 * F = k|q₁||q₂|/(εr²), with k = 1/(4πε₀).
 */
export const EPS0 = 8.854e-12; // F/m
export const K = 1 / (4 * Math.PI * EPS0); // ≈ 8.99·10⁹ N·m²/C²

/** Media with their relative permittivity ε. */
export const MEDIA = [
  { id: 'vac', kk: 'Вакуум', en: 'Vacuum', eps: 1, color: 'rgba(255,255,255,0)' },
  { id: 'air', kk: 'Ауа', en: 'Air', eps: 1.0006, color: 'rgba(238,243,251,0.6)' },
  { id: 'ker', kk: 'Керосин', en: 'Kerosene', eps: 2.1, color: 'rgba(240,225,170,0.45)' },
  { id: 'oil', kk: 'Кастор майы', en: 'Castor oil', eps: 4.7, color: 'rgba(230,200,120,0.45)' },
];

/** Signed Coulomb force on charge 2, N: positive = repulsion, negative = attraction (q in C, r in m). */
export const force = (q1: number, q2: number, r: number, eps = 1): number => (K * q1 * q2) / (eps * r * r);

/** The constant k/ε recovered from a measurement: F·r²/(q₁q₂), N·m²/C². */
export const kFrom = (F: number, r: number, q1: number, q2: number): number => (F * r * r) / (q1 * q2);

/** Relative permittivity from the forces in vacuum and in the medium at the same r: ε = F₀/F. */
export const epsFrom = (F0: number, F: number): number => F0 / F;
