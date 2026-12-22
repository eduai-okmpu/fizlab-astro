/** 8.5-2 Current against voltage for a resistor: a 6 V battery, a rheostat in series, the resistor under test. */
export const EMF = 6; // V
export const R_INT = 0.5; // Ω, internal resistance of the battery
export const RHEO_MAX = 50; // Ω, full rheostat
export const RESISTORS = [10, 20, 30]; // Ω

/** Current in the series loop, A. */
export const current = (R: number, Rrh: number, E = EMF, r = R_INT): number => E / (R + Rrh + r);
/** Voltage across the resistor under test, V. */
export const voltage = (R: number, Rrh: number, E = EMF, r = R_INT): number => current(R, Rrh, E, r) * R;
/** Resistance from a voltmeter and an ammeter reading, Ω. */
export const resistanceFrom = (U: number, I: number): number => U / I;
/** Resistance from the slope of the I(U) graph through the origin (least squares), Ω: R = 1/k, k = ΣUI/ΣU². */
export function resistanceFromGraph(pts: [number, number][]): number | null {
  let suu = 0, sui = 0;
  for (const [U, I] of pts) { suu += U * U; sui += U * I; }
  return sui > 1e-12 ? suu / sui : null;
}
