/** 10.3D-7 Current in a vacuum and in a gas: a vacuum diode and a gas discharge tube. */

/** Vacuum diode: Child–Langmuir constant, A/V^1.5. */
export const K_VAC = 4e-6;
/** Saturation (emission) current for the three filament settings, A. */
export const I_SAT = [5e-3, 10e-3, 20e-3];
/** Anode current of a vacuum diode, A (the three-halves law, then saturation). */
export const vacuum = (U: number, isat: number) => (U <= 0 ? 0 : Math.min(K_VAC * U ** 1.5, isat));
/** Anode voltage at which the vacuum diode saturates, V. */
export const vacSatU = (isat: number) => (isat / K_VAC) ** (2 / 3);

/** Gas discharge: ion pairs made by the ionizer give this saturation current, A. */
export const IONIZER = [2e-6, 4e-6, 6e-6];
/** Breakdown (ignition) voltage of the tube, V. */
export const U_B = 320;
/** Burning voltage of the self-sustained discharge, V. */
export const U_BURN = 280;
/** Ballast resistance in the self-sustained discharge, Ω. */
export const R_BALLAST = 2e5;
/** Collection time constant of ions, V. */
const U_COL = 40;
/** Gas multiplication by impact ionisation, capped. */
export const multiplication = (U: number) => Math.min(1 / Math.max(1 - (U / U_B) ** 10, 1e-9), 5);
/** Current of a gas tube, A, and whether the discharge is self-sustained. */
export function gas(U: number, is: number, ionizer = true) {
  if (U <= 0) return { I: 0, self: false };
  if (U >= U_B) return { I: (U - U_BURN) / R_BALLAST, self: true };
  if (!ionizer) return { I: 0, self: false };
  return { I: is * (1 - Math.exp(-U / U_COL)) * multiplication(U), self: false };
}
