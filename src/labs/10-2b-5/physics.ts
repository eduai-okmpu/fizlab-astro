/** 10.2B-5 The ideal-gas equation pV = (m/M)RT: measuring the gas constant R. */

export const R = 8.314; // J/(mol·K)
export const ZERO_C = 273.15;

/** Amount of substance, mol, from mass in g and molar mass in g/mol. */
export const moles = (m: number, M: number): number => m / M;

/** Pressure, kPa, of m grams of gas with molar mass M (g/mol) in V litres at T kelvins. */
export const pressure = (m: number, M: number, V: number, T: number): number => (moles(m, M) * R * T) / (V * 1e-3) / 1e3;

/** Gas constant from a measurement: R = pV/(νT), with p in kPa and V in L (kPa·L = J). */
export const gasConstant = (p: number, V: number, m: number, M: number, T: number): number => (p * V) / (moles(m, M) * T);

/** Density of the gas, kg/m³ (= g/L): ρ = pM/(RT). */
export const density = (p: number, M: number, T: number): number => (p * 1e3 * M * 1e-3) / (R * T);
