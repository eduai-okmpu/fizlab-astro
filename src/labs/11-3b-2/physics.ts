/** 11.3B-2 The Bohr model of hydrogen: levels Eₙ = −13.6 eV/n², orbit radii rₙ = n²r₁, photon wavelengths and the Rydberg constant. */
import { HC, fitLine, fitOrigin } from '../_lib/N-quantum.ts';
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

// —— measuring the Balmer lines with a grating goniometer ——
/** Grating period, nm: 600 lines per millimetre. */
export const D_NM = 1e6 / 600;
/** Least count of the goniometer vernier, degrees (main scale 0.5°, 10 vernier divisions over 9 of them). */
export const LC = 0.05;
/** Balmer lines of hydrogen in air (NIST, nm): upper level m, name, relative brightness. */
export const BALMER = [
  { m: 3, name: 'Hα', nm: 656.28, I: 1 },
  { m: 4, name: 'Hβ', nm: 486.13, I: 0.6 },
  { m: 5, name: 'Hγ', nm: 434.05, I: 0.35 },
  { m: 6, name: 'Hδ', nm: 410.17, I: 0.2 },
] as const;
/** Diffraction angle of order k for wavelength nm on a grating of period d (nm), degrees: d·sinθ = kλ. */
export const angleOf = (nm: number, d = D_NM, k = 1): number => (Math.asin((k * nm) / d) * 180) / Math.PI;
/** Wavelength from the measured angle θ (degrees) in order k, nm: λ = d·sinθ/k. */
export const lambdaFrom = (deg: number, d = D_NM, k = 1): number => (d * Math.sin((deg * Math.PI) / 180)) / k;
/** The Balmer line nearest to a telescope angle (within tol degrees), or null. */
export function lineAt(deg: number, tol = 1.2): (typeof BALMER)[number] | null {
  let best: (typeof BALMER)[number] | null = null;
  for (const l of BALMER) if (Math.abs(angleOf(l.nm) - deg) <= tol && (!best || Math.abs(angleOf(l.nm) - deg) < Math.abs(angleOf(best.nm) - deg))) best = l;
  return best;
}
/** R (1/m) from points (factor, 1/λ in 1/m) by a line through the origin: 1/λ = R·factor. */
export const rydbergOrigin = (pts: [number, number][]): number => fitOrigin(pts);
/** Bohr's theoretical Rydberg constant for an infinitely heavy nucleus, 1/m: R = mₑe⁴/(8ε₀²h³c). */
export const R_BOHR = (9.1093837e-31 * 1.602176634e-19 ** 4) / (8 * 8.8541878128e-12 ** 2 * 6.62607015e-34 ** 3 * 2.99792458e8);
