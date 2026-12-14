/** 10.3D-3 Temperature characteristic of an NTC thermistor, compared with a copper wire coil. */
export const NTC = { R25: 10, B: 3950 }; // kΩ at 25 °C, B constant in K
export const CU = { R0: 100, alpha: 0.0043 }; // Ω at 0 °C, 1/K
export type Sensor = 'ntc' | 'copper';

/** Thermistor resistance at t °C, kΩ: R = R25·exp(B(1/T − 1/T25)). */
export const rNtc = (t: number): number => NTC.R25 * Math.exp(NTC.B * (1 / (t + 273.15) - 1 / 298.15));
/** Copper coil resistance at t °C, Ω: R = R0(1 + αt). */
export const rCopper = (t: number): number => CU.R0 * (1 + CU.alpha * t);
/** B constant from two measured points (t in °C, R in any unit), K. */
export const bFrom = (t1: number, R1: number, t2: number, R2: number): number => Math.log(R1 / R2) / (1 / (t1 + 273.15) - 1 / (t2 + 273.15));
/** Temperature coefficient of resistance from two points, 1/K: α = (R2 − R1)/(R1·t2 − R2·t1). */
export const alphaFrom = (t1: number, R1: number, t2: number, R2: number): number => (R2 - R1) / (R1 * t2 - R2 * t1);
/** Bath temperature after dt seconds, approaching the thermostat setting with time constant tau. */
export const approach = (t: number, set: number, dt: number, tau = 6): number => set + (t - set) * Math.exp(-dt / tau);
