/** 10.2A-1 Forces between two atoms: the Lennard-Jones model of attraction and repulsion. */

export const K_B = 1.380649e-23; // J/K
export const EV = 1.602176634e-19; // J
export const AMU = 1.66054e-27; // kg

/** Noble-gas atoms: σ (nm), well depth ε/k (K), mass (amu). */
export const ATOMS = [
  { id: 'Ne', kk: 'неон', en: 'neon', sigma: 0.2749, epsK: 35.6, mass: 20.18, color: '#e8a0a0' },
  { id: 'Ar', kk: 'аргон', en: 'argon', sigma: 0.3405, epsK: 119.8, mass: 39.95, color: '#a8c4ec' },
  { id: 'Kr', kk: 'криптон', en: 'krypton', sigma: 0.3600, epsK: 171, mass: 83.8, color: '#b9dcae' },
];

/** Depth of the potential well ε, J, from ε/k in kelvin. */
export const epsJ = (epsK: number): number => K_B * epsK;

/** Potential energy of two atoms a distance r apart (same units as σ), J: 4ε[(σ/r)¹² − (σ/r)⁶]. */
export function potential(r: number, sigma: number, eps: number): number {
  const s6 = (sigma / r) ** 6;
  return 4 * eps * (s6 * s6 - s6);
}

/** Force between the atoms, N, for r and σ in metres; positive = repulsion, negative = attraction. */
export function force(r: number, sigma: number, eps: number): number {
  const s6 = (sigma / r) ** 6;
  return ((24 * eps) / r) * (2 * s6 * s6 - s6);
}

/** Equilibrium distance where the force is zero: r₀ = 2^(1/6)·σ. */
export const equilibrium = (sigma: number): number => 2 ** (1 / 6) * sigma;

/** Distance of the strongest attraction: (26/7)^(1/6)·σ. */
export const maxAttraction = (sigma: number): number => (26 / 7) ** (1 / 6) * sigma;
