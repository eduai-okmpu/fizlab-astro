/** 11.3B-6 A particle in an infinitely deep potential well: Eₙ = n²h²/(8mL²), standing de Broglie waves ψₙ = √(2/L)·sin(nπx/L). */
import { H, ME, E, HC, fitOrigin } from '../_lib/N-quantum.ts';
export { fitOrigin };

/** h²/(8mₑ), eV·nm²: the energy of the lowest level of an electron in a 1 nm well. */
export const K = (H * H) / (8 * ME) / E * 1e18;
/** Energy of level n of an electron in a well of width L nm, eV. */
export const energy = (n: number, L: number, m = ME): number => ((n * n * H * H) / (8 * m * (L * 1e-9) ** 2)) / E;
/** De Broglie wavelength on level n: the well holds n half-waves, λ = 2L/n (nm). */
export const wavelengthN = (n: number, L: number): number => (2 * L) / n;
/** Wave function ψₙ at position x (0…L), in units of 1/√L. */
export const psi = (n: number, x: number, L: number): number => Math.sqrt(2) * Math.sin((n * Math.PI * x) / L);
/** Probability of finding the particle between a and b (fractions of L) on level n. */
export function probability(n: number, a: number, b: number): number {
  const F = (u: number) => u - Math.sin(2 * n * Math.PI * u) / (2 * n * Math.PI);
  return F(b) - F(a);
}
/** Wavelength of the photon given off in a jump from level m to n, nm. */
export const photonNm = (m: number, n: number, L: number): number => HC / (energy(m, L) - energy(n, L));
/** A "nice" axis top and step for values up to v: steps of 1, 2 or 5 × 10ᵏ with 50 small divisions. */
export function axis(v: number): { max: number; minor: number; major: number } {
  const raw = v / 5, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  const major = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  return { max: major * 5, minor: major / 10, major };
}
