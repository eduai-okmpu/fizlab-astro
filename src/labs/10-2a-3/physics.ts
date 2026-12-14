/** 10.2A-3 The basic equation of kinetic theory: p = (1/3)·n·m₀·⟨v²⟩ = (2/3)·n·⟨E⟩ = nkT. */
import { K_B } from '../10-2a-2/physics.ts';

export { K_B };

/** Concentration of molecules n = N/V, m⁻³ (V in m³). */
export const concentration = (N: number, V: number): number => N / V;

/** Pressure from the basic equation p = (1/3)·n·m₀·⟨v²⟩, Pa. */
export const pressureMKT = (n: number, m0: number, meanSq: number): number => (n * m0 * meanSq) / 3;

/** Mean kinetic energy of translation of a molecule (3/2)kT, J. */
export const meanEnergy = (T: number): number => 1.5 * K_B * T;

/** Pressure through the mean energy p = (2/3)·n·⟨E⟩, Pa. */
export const pressureFromEnergy = (n: number, E: number): number => (2 / 3) * n * E;

/** Pressure of an ideal gas p = nkT, Pa. */
export const pressureNkT = (n: number, T: number): number => n * K_B * T;

/**
 * Pressure measured in the particle model: the summed 2|vx| (m/s) of all hits on the
 * piston over a model time t (s), for a box w px wide shown at k px per (m/s),
 * where each model particle stands for `per` real molecules of mass m0, in a volume V (m³).
 */
export const pressureFromHits = (hits: number, m0: number, per: number, w: number, t: number, k: number, V: number): number => (hits * m0 * per * w) / (t * k * V);
