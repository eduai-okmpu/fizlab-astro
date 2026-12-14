/**
 * 10.2B-4 Isochoric process (named after Charles in the Kazakh textbook): air shut in a flask at
 * 20 °C and atmospheric pressure is heated in a water bath; its pressure grows in proportion to the
 * absolute temperature, p/T = const. Extrapolating p(t) to p = 0 gives absolute zero.
 */

export const ZERO_C = 273.15;
/** The flask is closed at 20 °C and 101,3 kPa. */
export const T_START = 20 + ZERO_C, P_START = 101.3;

/** Pressure in the flask, kPa, at temperature t in °C (volume constant). */
export const pressureAt = (t: number, p0 = P_START, T0 = T_START): number => (p0 * (t + ZERO_C)) / T0;

/** Least-squares line p = a + b·t (shared with the gas model). */
export { fitLine as fit } from '../10-2a-2/physics.ts';

/** Temperature, °C, at which the fitted line reaches p = 0 (absolute zero, ideally −273 °C). */
export const zeroFrom = (f: { a: number; b: number }): number => -f.a / f.b;

/** Pressure coefficient of the gas, 1/K: (p − p₀)/(p₀·t) with p₀ at 0 °C; ideally 1/273. */
export const pressureCoeff = (f: { a: number; b: number }): number => f.b / f.a;
