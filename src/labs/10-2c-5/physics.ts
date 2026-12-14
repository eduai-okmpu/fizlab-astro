/**
 * 10.2C-5 The Carnot cycle of a monatomic ideal gas: isothermal expansion at
 * T₁, adiabatic expansion to T₂, isothermal compression at T₂, adiabatic
 * compression back. η = 1 − T₂/T₁.
 */
export const R = 8.314; // J/(mol·K)
export const NU = 0.1; // mol
export const GAMMA = 5 / 3;
export const V1 = 1; // L

export interface Cycle { T1: number; T2: number; r: number }
export interface Pt { V: number; p: number; T: number }

/** Volumes of the four corners, L: 1 → 2 isothermal at T₁, 2 → 3 adiabatic, 3 → 4 isothermal at T₂, 4 → 1 adiabatic. */
export function corners(c: Cycle): [number, number, number, number] {
  const k = (c.T1 / c.T2) ** (1 / (GAMMA - 1));
  return [V1, V1 * c.r, V1 * c.r * k, V1 * k];
}

/** Pressure, kPa, of ν moles at T (K) in V (L). */
export const pressure = (T: number, V: number): number => (NU * R * T) / V; // J/L = kPa

/** Point of the cycle at phase s in [0, 4): the integer part is the stage, the rest the fraction of it. */
export function at(c: Cycle, s: number): Pt {
  const v = corners(c), i = Math.min(3, Math.floor(s)), f = s - i;
  const a = v[i], b = v[(i + 1) % 4];
  const V = a * (b / a) ** f; // geometric spacing looks even on both kinds of curve
  const T = i === 0 ? c.T1 : i === 2 ? c.T2 : i === 1 ? c.T1 * (v[1] / V) ** (GAMMA - 1) : c.T2 * (v[3] / V) ** (GAMMA - 1);
  return { V, T, p: pressure(T, V) };
}

/** Heat taken from the heater, J: Q₁ = νRT₁·ln(V₂/V₁). */
export const heatIn = (c: Cycle): number => NU * R * c.T1 * Math.log(c.r);
/** Heat given to the cooler, J: Q₂ = νRT₂·ln(V₃/V₄). */
export const heatOut = (c: Cycle): number => { const v = corners(c); return NU * R * c.T2 * Math.log(v[2] / v[3]); };
/** Work of the gas in one cycle, J. */
export const cycleWork = (c: Cycle): number => heatIn(c) - heatOut(c);
/** Carnot efficiency η = 1 − T₂/T₁. */
export const carnot = (T1: number, T2: number): number => 1 - T2 / T1;
