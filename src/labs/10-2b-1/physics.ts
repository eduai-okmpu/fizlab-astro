/** 10.2B-1 Isoprocesses of a fixed amount of gas: isothermal, isobaric and isochoric. */

export const R = 8.314; // J/(mol·K)
/** Starting state of the gas under the piston: 100 kPa, 1 L, 300 K. */
export const P0 = 100, V0 = 1, T0 = 300;

export type Process = 'T' | 'p' | 'V';

/** Amount of gas, mol, from p in kPa, V in litres and T in K. */
export const moles = (p = P0, V = V0, T = T0): number => (p * 1e3 * V * 1e-3) / (R * T);

/** Pressure, kPa, from the ideal-gas equation with ν mol, V in litres, T in K. */
export const pressure = (nu: number, V: number, T: number): number => (nu * R * T) / (V * 1e-3) / 1e3;

/** Volume, L, from the ideal-gas equation with ν mol, p in kPa, T in K. */
export const volume = (nu: number, p: number, T: number): number => (nu * R * T) / (p * 1e3) / 1e-3;

/**
 * State of the gas when the process starts from (P0, V0, T0) and x is the quantity being changed:
 * the volume in L for the isothermal process, the temperature in K for the other two.
 */
export function state(proc: Process, x: number): { p: number; V: number; T: number } {
  if (proc === 'T') return { p: (P0 * V0) / x, V: x, T: T0 };
  if (proc === 'p') return { p: P0, V: (V0 * x) / T0, T: x };
  return { p: (P0 * x) / T0, V: V0, T: x };
}

/** The combined gas-law constant pV/T, kPa·L/K (= J/K): the same for every state of a fixed amount of gas. */
export const combined = (p: number, V: number, T: number): number => (p * V) / T;
