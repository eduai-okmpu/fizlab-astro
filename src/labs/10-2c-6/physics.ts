/**
 * 10.2C-6 Refrigerators and heat pumps: work A moves heat Q₂ from a cold body
 * to a hot one, which receives Q₁ = Q₂ + A. The ideal (Carnot) coefficients of
 * performance are T₂/(T₁ − T₂) for a refrigerator and T₁/(T₁ − T₂) for a heat pump.
 * A real machine reaches about half of the ideal value with its working fluid
 * hotter than the hot side and colder than the cold side.
 */
export const K0 = 273.15;
export const LIFT_HOT = 10; // K, condenser above the hot side
export const LIFT_COLD = 8; // K, evaporator below the cold side
export const QUALITY = 0.55; // fraction of the Carnot value reached

export type Mode = 'pump' | 'fridge';

/** Ideal (Carnot) coefficient of performance for hot and cold sides at tHot, tCold (°C). */
export function copMax(mode: Mode, tHot: number, tCold: number): number {
  const Th = tHot + K0, Tc = tCold + K0;
  return mode === 'pump' ? Th / (Th - Tc) : Tc / (Th - Tc);
}

/** Coefficient of performance of a real machine, with the temperature lifts of its heat exchangers. */
export function copReal(mode: Mode, tHot: number, tCold: number): number {
  return QUALITY * copMax(mode, tHot + LIFT_HOT, tCold - LIFT_COLD);
}

/** Heat given to the hot side, Q₁ = Q₂ + A (any energy unit). */
export const heatHot = (Q2: number, A: number): number => Q2 + A;

/** Energies after running with electric power P (kW) for t hours: A, Q₂ taken from the cold side, Q₁ given to the hot side (kW·h). */
export function energies(mode: Mode, tHot: number, tCold: number, P: number, t: number): { A: number; Q1: number; Q2: number } {
  const A = P * t, k = copReal(mode, tHot, tCold);
  const Q1 = mode === 'pump' ? k * A : (k + 1) * A;
  return { A, Q1, Q2: Q1 - A };
}
