/** 11.3B-3 De Broglie waves: electron diffraction by graphite; ring radius against accelerating voltage, λ = h/√(2meU), lattice spacing from the rings. */
import { H, ME, E, C } from '../_lib/N-quantum.ts';

export const L = 0.135; // m, distance from the graphite foil to the screen
/** Graphite plane spacings giving the two rings, nm (d₁₀ = a√3/2, d₁₁ = a/2, a = 0.246 nm). */
export const D_PLANES = [0.213, 0.123];

/** De Broglie wavelength of an electron accelerated by U volts (non-relativistic), nm. */
export const lambda = (U: number): number => (H / Math.sqrt(2 * ME * E * U)) * 1e9;
/** The same with the relativistic correction, nm. */
export const lambdaRel = (U: number): number => (H / Math.sqrt(2 * ME * E * U * (1 + (E * U) / (2 * ME * C * C)))) * 1e9;
/** Electron speed after U volts (non-relativistic), m/s. */
export const speed = (U: number): number => Math.sqrt((2 * E * U) / (ME));
/** Ring radius on the screen, mm: Bragg 2d·sin θ = λ, the ray turns by 2θ, r = L·tan 2θ. */
export function ringRadius(U: number, d: number): number {
  const s = lambdaRel(U) / (2 * d);
  return s >= 1 ? Infinity : L * Math.tan(2 * Math.asin(s)) * 1000;
}
/** Plane spacing found from a ring diameter D (mm) at voltage U, nm. */
export function spacingFrom(D: number, U: number): number {
  const th = Math.atan(D / 2 / 1000 / L) / 2;
  return lambda(U) / (2 * Math.sin(th));
}
/** Small-angle formula r ≈ Lλ/d, mm. */
export const ringApprox = (U: number, d: number): number => (L * lambda(U)) / d * 1000;
