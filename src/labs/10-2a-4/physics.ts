/** 10.2A-4 Stern's experiment: silver atoms fly from a hot wire to a rotating cylinder; the shift of the deposit gives their speed. */
import { K_B, AMU } from '../10-2a-2/physics.ts';

/** Radius of the outer cylinder, m. */
export const R_OUT = 0.10;
/** Radius of the inner cylinder with the slit, m. */
export const R_IN = 0.01;
/** Molar mass of silver, g/mol. */
export const M_AG = 107.87;

/** Mass of a silver atom, kg. */
export const silverMass = (): number => M_AG * AMU;

/** Mean speed of the atoms of mass m at temperature T, m/s: √(8kT/(πm)). */
export const meanSpeed = (T: number, m = silverMass()): number => Math.sqrt((8 * K_B * T) / (Math.PI * m));

/** Shift of the deposit along the outer cylinder, m, for n revolutions per second and atom speed v. */
export const shift = (n: number, v: number, R = R_OUT, r = R_IN): number => (2 * Math.PI * n * R * (R - r)) / v;

/** Speed of the atoms found from the measured shift s (m) at n rev/s, m/s. */
export const speedFrom = (n: number, s: number, R = R_OUT, r = R_IN): number => (2 * Math.PI * n * R * (R - r)) / s;

/**
 * The atoms in the beam have different speeds, so the strip is blurred. Its middle
 * (the mean shift) matches the mean speed; returns [middle, spread] of the shift, m.
 */
export function stripShape(n: number, T: number, m = silverMass()): [number, number] {
  const a = Math.sqrt((2 * K_B * T) / m), K = 2 * Math.PI * n * R_OUT * (R_OUT - R_IN);
  // beam flux ∝ v³·exp(−v²/a²): ⟨1/v⟩ = √π/(2a), ⟨1/v²⟩ = 1/a²
  const mean = (K * Math.sqrt(Math.PI)) / (2 * a), sd = (K / a) * Math.sqrt(1 - Math.PI / 4);
  return [mean, sd];
}
