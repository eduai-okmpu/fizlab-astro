/** 11.3B-2 The Bohr model of hydrogen: levels Eₙ = −13.6 eV/n², orbit radii rₙ = n²r₁, photon wavelengths and the Rydberg constant. */
import { HC, fitLine } from '../_lib/N-quantum.ts';
export { fitLine };

export const RY = 13.598; // eV, ionisation energy of hydrogen (reduced-mass value)
export const A0 = 0.0529; // nm, radius of the first Bohr orbit
export const V1 = 2.188e6; // m/s, electron speed on the first orbit

/** Energy of level n, eV. */
export const level = (n: number): number => -RY / (n * n);
/** Radius of orbit n, nm. */
export const radius = (n: number): number => A0 * n * n;
/** Speed of the electron on orbit n, m/s. */
export const speed = (n: number): number => V1 / n;
/** Photon energy for a jump from level m down to level n, eV. */
export const photon = (m: number, n: number): number => level(m) - level(n);
/** Wavelength of that photon (in vacuum), nm. */
export const wavelength = (m: number, n: number): number => HC / photon(m, n);
/** The factor (1/n² − 1/m²) of the Rydberg formula. */
export const factor = (m: number, n: number): number => 1 / (n * n) - 1 / (m * m);
/** Rydberg constant from these levels, 1/m: R = Ry/(hc). */
export const RYDBERG = RY / (HC * 1e-9);
/** Series name for the lower level n. */
export const series = (n: number): 'lyman' | 'balmer' | 'paschen' => (n === 1 ? 'lyman' : n === 2 ? 'balmer' : 'paschen');
/** R (1/m) from points (factor, 1/λ in 1/m): slope of the fitted line. */
export const rydbergFrom = (pts: [number, number][]): number => fitLine(pts).b;
