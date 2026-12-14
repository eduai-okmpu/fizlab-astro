/** 9.4A-6 α, β and γ radiation: bending in a magnetic field (r = p/(qB)) and stopping by absorbers. */
export const E = 1.602e-19; // C
export const MEV = 1.602e-13; // J
export const C = 2.998e8; // m/s
export const L = 0.2; // m, source to screen

export type Kind = 'a' | 'b' | 'g';
/** Charge (in e), rest energy (MeV) and kinetic energy (MeV) of each radiation. */
export const RAYS: Record<Kind, { q: number; mc2: number; T: number }> = {
  a: { q: 2, mc2: 3727.4, T: 5.3 }, // α from polonium-210
  b: { q: -1, mc2: 0.511, T: 1.0 }, // β⁻ electron, 1 MeV
  g: { q: 0, mc2: 0, T: 1.33 }, // γ photon from cobalt-60
};

/** Momentum, kg·m/s, from kinetic energy T and rest energy mc² (both MeV), relativistically: pc = √(T² + 2T·mc²). */
export const momentum = (T: number, mc2: number): number => (Math.sqrt(T * T + 2 * T * mc2) * MEV) / C;
/** Radius of the circular path, m, in a field B (T): r = p/(|q|B). Infinite for no charge or no field. */
export function radius(k: Kind, B: number): number {
  const r = RAYS[k];
  if (!r.q || B <= 0) return Infinity;
  return momentum(r.T, r.mc2) / (Math.abs(r.q) * E * B);
}
/** Sideways shift on the screen at distance L (m), or null if the particle curls round before it gets there. */
export function deflection(rad: number, dist = L): number | null {
  if (!Number.isFinite(rad)) return 0;
  if (rad <= dist) return null;
  return rad - Math.sqrt(rad * rad - dist * dist);
}
/** Radius found from the measured shift y on a screen at distance L: r = (L² + y²)/(2y). */
export const radiusFrom = (y: number, dist = L): number => (dist * dist + y * y) / (2 * y);

export type Absorber = 'none' | 'paper' | 'al' | 'pb';
/** Share of the radiation that gets through an absorber (paper 0.1 mm, aluminium 3 mm, lead 2 cm). */
export function transmission(k: Kind, a: Absorber): number {
  if (a === 'none') return 1;
  if (k === 'a') return 0; // a 5 MeV α stops in about 0.04 mm of paper
  if (k === 'b') return a === 'paper' ? 0.93 : 0; // range of a 1 MeV β in aluminium ≈ 1.5 mm
  const mu = { paper: 0.05, al: 0.148, pb: 0.667 }[a]; // 1/cm for 1.33 MeV γ
  const x = { paper: 0.01, al: 0.3, pb: 2 }[a]; // cm
  return Math.exp(-mu * x);
}
