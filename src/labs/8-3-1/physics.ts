/**
 * 8.3-1 Air under a loaded piston is heated: it expands at constant pressure,
 * lifts the load and does work A = p·ΔV. First law: Q = ΔU + A.
 */
export const R = 8.314; // J/(mol·K)
export const P0 = 101300; // Pa, atmospheric pressure
export const G = 9.8; // m/s²
export const AREA = 1e-3; // m², piston area (10 cm²)
export const CV = 2.5 * R; // J/(mol·K), air (diatomic) at constant volume

/** Pressure of the gas under a piston carrying a load of m kg, Pa: p = p₀ + mg/S. */
export const gasPressure = (m: number, S = AREA): number => P0 + (m * G) / S;

/** Amount of gas, mol: n = pV/(RT). */
export const moles = (p: number, V: number, T: number): number => (p * V) / (R * T);

/** Height of the gas column at T, K, at constant pressure (Charles's law): h = h₀·T/T₀. */
export const heightAt = (h0: number, T0: number, T: number): number => (h0 * T) / T0;

/** Work of the gas, J: A = p·S·Δh. */
export const gasWork = (p: number, dh: number, S = AREA): number => p * S * dh;

/** Increase in the potential energy of the load, J: E = m·g·Δh. */
export const liftEnergy = (m: number, dh: number): number => m * G * dh;

/** Change of internal energy, J: ΔU = n·Cv·ΔT. */
export const deltaU = (n: number, dT: number): number => n * CV * dT;

/** Heat taken by the gas, J: Q = ΔU + A. */
export const heatIn = (n: number, dT: number): number => n * (CV + R) * dT;

/** Pressure of saturated steam at t °C, Pa (Antoine equation for water, 1…100 °C, good to about 110 °C). */
export const steamPressure = (t: number): number => 133.322 * 10 ** (8.07131 - 1730.63 / (233.426 + t));

/** The cork: mass, kg; cross-section, m²; length, m; extra pressure, Pa, that the friction holds back. */
export const CORK = { m: 0.004, S: 2e-4, L: 0.02, hold: 30000 };

/** Speed of the cork, m/s, when the steam with extra pressure dp, Pa, pushes it along its length: ½mv² = Δp·S·L. */
export const corkSpeed = (dp: number, c = CORK): number => Math.sqrt((2 * Math.max(0, dp) * c.S * c.L) / c.m);
