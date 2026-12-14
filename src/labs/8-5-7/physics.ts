/** 8.5-7 Power of two lamps in series and in parallel on a 6 V supply. */
export const EMF = 6; // V
export const R_INT = 0.5; // Ω
/** Rated voltage and power: L1 is 6 V, 3 W; L2 is 6 V, 1.2 W. */
export const LAMPS = [{ U: 6, P: 3 }, { U: 6, P: 1.2 }];
const EXP = 0.55; // a hot filament: I grows as U^0.55

/** Rated current of lamp i, A. */
export const ratedI = (i: number): number => LAMPS[i].P / LAMPS[i].U;
/** Current through lamp i at voltage U, A. */
export const lampI = (i: number, U: number): number => ratedI(i) * Math.pow(Math.max(0, U) / LAMPS[i].U, EXP);
/** Voltage across lamp i at current I, V. */
export const lampU = (i: number, I: number): number => LAMPS[i].U * Math.pow(Math.max(0, I) / ratedI(i), 1 / EXP);

/** Lamps in series: one current, two voltages. */
export function series(E = EMF, r = R_INT): { I: number; U: [number, number] } {
  let lo = 0, hi = E / Math.max(r, 1e-3);
  for (let k = 0; k < 80; k++) { const I = (lo + hi) / 2; lampU(0, I) + lampU(1, I) + I * r > E ? (hi = I) : (lo = I); }
  const I = (lo + hi) / 2;
  return { I, U: [lampU(0, I), lampU(1, I)] };
}
/** Lamps in parallel: one voltage, two branch currents. */
export function parallel(E = EMF, r = R_INT): { U: number; I: [number, number] } {
  let lo = 0, hi = E;
  for (let k = 0; k < 80; k++) { const U = (lo + hi) / 2; U + (lampI(0, U) + lampI(1, U)) * r > E ? (hi = U) : (lo = U); }
  const U = (lo + hi) / 2;
  return { U, I: [lampI(0, U), lampI(1, U)] };
}
/** Power, W. */
export const power = (U: number, I: number): number => U * I;
/** Resistance of the hot filament, Ω. */
export const resistance = (U: number, I: number): number => U / I;
