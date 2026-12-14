/** 10.1F-1 Stokes' law: the steady (terminal) speed of a ball falling in a viscous liquid grows as the square of its radius. */

export const G = 9.8; // m/s²
/** Density of the steel balls, kg/m³. */
export const STEEL = 7800;
/** Distance between the two marks on the cylinder, m. */
export const MARKS = 0.2;

/** Liquids at 20 °C: density kg/m³ and viscosity Pa·s. */
export const LIQUIDS = [
  { id: 'glycerine', kk: 'глицерин', en: 'glycerine', rho: 1260, eta: 1.41, color: 'rgba(232,226,190,0.75)' },
  { id: 'castor', kk: 'кастор майы', en: 'castor oil', rho: 960, eta: 0.99, color: 'rgba(240,214,120,0.6)' },
];

/** Ball radii to choose from, mm. */
export const RADII = [1, 1.5, 2, 2.5, 3];

/** Stokes' drag on a ball of radius r (m) moving at v (m/s) in a liquid of viscosity eta, N. */
export const stokesForce = (eta: number, r: number, v: number): number => 6 * Math.PI * eta * r * v;

/** Terminal speed, m/s: gravity = buoyancy + Stokes' drag. */
export const terminalSpeed = (r: number, rhoB: number, rhoL: number, eta: number, g = G): number => (2 * r * r * g * (rhoB - rhoL)) / (9 * eta);

/** Viscosity found from a measured terminal speed v, Pa·s. */
export const viscosityFrom = (r: number, v: number, rhoB: number, rhoL: number, g = G): number => (2 * r * r * g * (rhoB - rhoL)) / (9 * v);

/** Reynolds number of the ball (diameter 2r); Stokes' law holds for Re below about 1. */
export const reynolds = (rhoL: number, v: number, r: number, eta: number): number => (rhoL * v * 2 * r) / eta;

/** Time constant of reaching the terminal speed, s. */
export const relaxTime = (r: number, rhoB: number, eta: number): number => (2 * r * r * rhoB) / (9 * eta);
