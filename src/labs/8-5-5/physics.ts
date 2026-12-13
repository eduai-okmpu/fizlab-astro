/** 8.5-5 Work and power of the current in a lamp: a 4.5 V battery, a rheostat and a 3.5 V, 0.28 A lamp. */
export const EMF = 4.5; // V
export const R_INT = 0.5; // Ω
export const RHEO_MAX = 20; // Ω
export const LAMP = { U: 3.5, I: 0.28 };

/** Current through the filament lamp at voltage U, A (the filament heats up, so I grows slower than U). */
export const lampCurrent = (U: number): number => LAMP.I * Math.pow(Math.max(0, U) / LAMP.U, 0.55);

/** Voltage across the lamp with the rheostat set to Rrh, V. */
export function lampVoltage(Rrh: number, E = EMF, r = R_INT): number {
  let lo = 0, hi = E;
  for (let i = 0; i < 60; i++) { const U = (lo + hi) / 2; U + lampCurrent(U) * (Rrh + r) > E ? (hi = U) : (lo = U); }
  return (lo + hi) / 2;
}
/** Power of the current, W. */
export const power = (U: number, I: number): number => U * I;
/** Work of the current in time t, J. */
export const work = (U: number, I: number, t: number): number => U * I * t;
