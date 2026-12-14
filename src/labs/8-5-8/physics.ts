/** 8.5-8 A slide rheostat in series with a 10 Ω resistor on a 4.5 V battery. */
export const EMF = 4.5; // V
export const R_INT = 0.5; // Ω
export const R_LOAD = 10; // Ω
export const RHEO_MAX = 30; // Ω

/** Resistance of the rheostat with the slider at k (0 at the input end … 1 at the far end), Ω. */
export const rheoR = (k: number, max = RHEO_MAX): number => max * Math.max(0, Math.min(1, k));
/** Current in the circuit, A. */
export const current = (Rrh: number, E = EMF, R = R_LOAD, r = R_INT): number => E / (R + Rrh + r);
/** Voltage across the load resistor, V. */
export const loadVoltage = (Rrh: number, E = EMF, R = R_LOAD, r = R_INT): number => current(Rrh, E, R, r) * R;
/** The smallest and largest currents the rheostat allows, A. */
export const range = (E = EMF, R = R_LOAD, r = R_INT, max = RHEO_MAX): [number, number] => [E / (R + max + r), E / (R + r)];
