/** 11.3A-4 Light pressure: a laser beam pushes the vane of a torsion balance in vacuum (Lebedev's experiment); F = (1 + ρ)P/c. */
import { C } from '../_lib/N-quantum.ts';

export const ARM = 0.01; // m, distance from the fibre to the centre of a vane
export const K = 2.0e-9; // N·m/rad, torsion constant of the quartz fibre
export const LS = 1.0; // m, distance from the small mirror to the scale

/** Vanes of the balance: reflection coefficient ρ. */
export const VANES = [
  { id: 'black', kk: 'Қара (күйеленген) қанатша', en: 'Black (sooted) vane', rho: 0 },
  { id: 'mirror', kk: 'Айна қанатша (алюминий)', en: 'Mirror vane (aluminium)', rho: 0.9 },
];

/** Force of light of power P (W) falling normally on a surface with reflection coefficient ρ, N. */
export const force = (P: number, rho: number): number => ((1 + rho) * P) / C;
/** Light pressure on a surface, Pa, for intensity I (W/m²). */
export const pressure = (I: number, rho: number): number => ((1 + rho) * I) / C;
/** Momentum of one photon of wavelength nm, kg·m/s. */
export const photonMomentum = (nm: number): number => 6.62607015e-34 / (nm * 1e-9);
/** Turning angle of the balance, rad: φ = F·r/k. */
export const angle = (F: number): number => (F * ARM) / K;
/** Shift of the light spot on the scale, mm: the reflected ray turns by 2φ. */
export const spot = (phi: number): number => LS * Math.tan(2 * phi) * 1000;
/** Force found from a spot shift x (mm). */
export const forceFrom = (x: number): number => (K * Math.atan(x / 1000 / LS) / 2) / ARM;
