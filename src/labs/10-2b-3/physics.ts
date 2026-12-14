/** 10.2B-3 Boyle's law with a syringe and a pressure gauge: pV = const at constant temperature. */

export const R = 8.314; // J/(mol·K)
/** Air shut in the syringe at the start: 50 mL at 100 kPa and 20 °C. */
export const V0 = 50, P0 = 100, T0 = 293.15;
/** Ratio of heat capacities of air. */
export const GAMMA = 1.4;
/** Time constant of the gas cooling back to room temperature, s. */
export const TAU = 2.5;
/** Share of the adiabatic temperature change kept when the plunger is pushed by hand (the rest goes to the walls at once). */
export const QUICK = 0.3;

/** Boyle's law: pressure (same units as p0) after the volume changes from V0 to V at constant temperature. */
export const boyle = (p0: number, v0: number, v: number): number => (p0 * v0) / v;

/** Temperature right after a quick (adiabatic) change of volume from v1 to v2, K. */
export const adiabaticT = (T: number, v1: number, v2: number, g = GAMMA): number => T * (v1 / v2) ** (g - 1);

/** Temperature right after a hand-speed change of volume: only part of the adiabatic change. */
export const quickT = (T: number, v1: number, v2: number, k = QUICK): number => T + k * (adiabaticT(T, v1, v2) - T);

/** Temperature after cooling (or warming) towards the room for a time t, K. */
export const relax = (T: number, room: number, t: number, tau = TAU): number => room + (T - room) * Math.exp(-t / tau);

/** Pressure of the shut-in air, kPa, from its volume (mL) and temperature (K), with p0·V0/T0 fixed. */
export const pressure = (v: number, T: number, p0 = P0, v0 = V0, t0 = T0): number => (p0 * v0 * T) / (t0 * v);

/** Amount of air in the syringe, mol. */
export const moles = (p0 = P0, v0 = V0, t0 = T0): number => (p0 * 1e3 * v0 * 1e-6) / (R * t0);
