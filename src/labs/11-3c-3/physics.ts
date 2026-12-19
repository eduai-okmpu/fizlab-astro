/** 11.3C-3 Particle detectors: the counting curve (plateau) of a Geiger counter, and tracks in a cloud chamber in a magnetic field: r = p/(|q|B), range and ionisation. */
import { poisson, rng } from '../_lib/R-nuclear11.ts';
export { poisson, rng };

/** Geiger tube: start of counting, start and end of the plateau, start of continuous discharge (V). */
export const TUBE = { start: 360, p0: 420, p1: 600, burst: 620 };

/** Count rate of a Geiger counter (1/s) at voltage U when R0 particles per second enter it. */
export function geigerRate(U: number, R0: number): number {
  if (U <= TUBE.start) return 0;
  if (U < TUBE.p0) { const x = (U - TUBE.start) / (TUBE.p0 - TUBE.start); return R0 * x * x * (3 - 2 * x); }
  const plateau = R0 * (1 + 0.0002 * (U - TUBE.p0)); // 2 % per 100 V
  return U <= TUBE.burst ? plateau : plateau + R0 * ((U - TUBE.burst) / 30) ** 2;
}
/** Slope of the plateau, % per 100 V, from rates n1, n2 at U1 < U2. */
export const plateauSlope = (n1: number, U1: number, n2: number, U2: number): number => (((n2 - n1) / n1) * 100 * 100) / (U2 - U1);
/** Good working voltage: the middle of the plateau. */
export const workingVoltage = (): number => (TUBE.p0 + TUBE.p1) / 2;

/** Particles seen in the chamber: charge (e), rest energy mc² (MeV), kinetic energy range (MeV). */
export const PARTICLES = [
  { id: 'a', sym: 'α', q: 2, m: 3727.38, E: [4.5, 6] },
  { id: 'p', sym: 'p', q: 1, m: 938.272, E: [1.8, 3] },
  { id: 'e-', sym: 'e⁻', q: -1, m: 0.511, E: [0.4, 1.5] },
  { id: 'e+', sym: 'e⁺', q: 1, m: 0.511, E: [0.4, 1.5] },
] as const;
export type Particle = (typeof PARTICLES)[number];

/** Momentum times c, MeV, of a particle of rest energy m with kinetic energy T (relativistic). */
export const pc = (m: number, T: number): number => Math.sqrt(T * T + 2 * T * m);
/** Speed as a fraction of c. */
export const beta = (m: number, T: number): number => pc(m, T) / (T + m);
/** Radius of the track, m, in a field B (T): r = p/(|q|B). */
export const radius = (m: number, T: number, q: number, B: number): number => pc(m, T) / (299.792458 * Math.abs(q) * B);
/** Range in air, cm: α from 0.31·E^1.5; a proton as an α of the same speed; electrons from the Katz–Penfold rule. */
export function rangeCm(p: Particle, T: number): number {
  if (p.id === 'a') return 0.31 * T ** 1.5;
  if (p.id === 'p') return 0.31 * (3.97 * T) ** 1.5;
  return (0.412 * T ** (1.265 - 0.0954 * Math.log(T))) / 1.205e-3;
}
/** Ionisation along the track relative to a fast electron: q²/β². */
export const ionisation = (p: Particle, T: number): number => (p.q * p.q) / beta(p.m, T) ** 2;
