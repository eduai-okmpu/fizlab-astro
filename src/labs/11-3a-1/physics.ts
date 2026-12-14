/** 11.3A-1 The photoelectric effect: stopping voltage against frequency for the lines of a mercury lamp; h and A from the graph. */
import { HC, C, E, fitLine } from '../_lib/N-quantum.ts';
export { fitLine };

/** Lines of a mercury lamp picked out by filters: wavelength nm, relative brightness. */
export const LINES = [
  { nm: 365.0, rel: 0.8 },
  { nm: 404.7, rel: 0.55 },
  { nm: 435.8, rel: 1 },
  { nm: 546.1, rel: 0.9 },
  { nm: 577.0, rel: 0.6 },
];

/** Cathode materials and their work functions A, eV (handbook values). */
export const CATHODES = [
  { id: 'Cs', kk: 'Цезий', en: 'Caesium', A: 2.14 },
  { id: 'K', kk: 'Калий', en: 'Potassium', A: 2.29 },
  { id: 'Na', kk: 'Натрий', en: 'Sodium', A: 2.36 },
  { id: 'Ca', kk: 'Кальций', en: 'Calcium', A: 2.87 },
];

/** Photon energy hν, eV, for a wavelength in nm. */
export const photonEV = (nm: number): number => HC / nm;
/** Frequency ν, Hz, for a wavelength in nm. */
export const freq = (nm: number): number => C / (nm * 1e-9);
/** Stopping voltage, V: eU = hν − A (0 when there is no effect). */
export const stopV = (nm: number, A: number): number => Math.max(0, photonEV(nm) - A);
/** Threshold (red-limit) frequency ν₀ = A/h, Hz. */
export const threshold = (A: number): number => (A * E) / 6.62607015e-34;

/**
 * Photocurrent, nA, at anode voltage U (negative = retarding) for a line of
 * relative brightness rel at intensity 0…100 %. Below saturation the current
 * falls linearly to zero at U = −U_s (energies spread evenly from 0 to eU_s).
 */
export function current(U: number, nm: number, A: number, inten: number, rel = 1): number {
  const Us = stopV(nm, A);
  if (Us <= 0 || inten <= 0) return 0;
  const Isat = 0.3 * inten * rel;
  if (U >= 0) return Isat * (1 - 0.5 * Math.exp(-U / 0.5));
  if (U <= -Us) return 0;
  return Isat * 0.5 * (1 + U / Us);
}

/** Planck constant from the slope of U_s(ν) (slope in V per Hz): h = e·ΔU/Δν. */
export const hFromSlope = (slope: number): number => E * slope;

/** h (J·s), work function A (eV) and threshold ν₀ (Hz) from points (ν in Hz, U_s in V). */
export function fromGraph(pts: [number, number][]): { h: number; A: number; nu0: number } | null {
  if (new Set(pts.map((p) => p[0])).size < 2) return null;
  const { a, b } = fitLine(pts);
  if (b <= 0) return null;
  return { h: hFromSlope(b), A: -a, nu0: -a / b };
}
