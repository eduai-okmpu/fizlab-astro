/** 10.3D-5 The p–n junction: depletion layer width and diode current against the bias voltage. */
export const VBI = 0.7; // V, built-in (contact) potential difference of a silicon junction
export const W0 = 0.5; // µm, depletion width with no bias
export const IS = 2e-9; // A, reverse saturation current
export const NVT = 0.0465; // V, n·kT/e

/** Width of the depletion layer at bias U (U > 0 forward), µm; it shrinks in forward bias and grows in reverse. */
export const width = (U: number): number => W0 * Math.sqrt(Math.max(VBI - U, 0.02) / VBI);
/** Current through the junction (Shockley equation), A. */
export const current = (U: number): number => IS * (Math.exp(U / NVT) - 1);
/** Height of the potential barrier for the carriers at bias U, V. */
export const barrier = (U: number): number => Math.max(VBI - U, 0.02);

/** Two diodes of the kit: silicon and germanium (built-in voltage V, saturation current A, n·kT/e V, leakage resistance Ω). */
export const MATS = {
  si: { Vbi: 0.7, Is: 2e-9, nVt: 0.0465, Rleak: 1e9 },
  ge: { Vbi: 0.3, Is: 1e-6, nVt: 0.03, Rleak: 1.5e6 },
} as const;
export type Mat = keyof typeof MATS;
/** Series resistor that limits the forward current, Ω. */
export const R_SERIES = 100;

/** Current through a diode of material m at voltage U across it (Shockley law plus surface leakage), A. */
export const diodeI = (m: Mat, U: number): number => {
  const p = MATS[m];
  return p.Is * (Math.exp(Math.min(U, 2) / p.nVt) - 1) + U / p.Rleak;
};
/** Depletion width of material m at voltage U, µm. */
export const widthM = (m: Mat, U: number): number => W0 * Math.sqrt(Math.max(MATS[m].Vbi - U, 0.02) / MATS[m].Vbi);
/** Voltage across the diode when a supply E drives it through the series resistor R: solves E = U + R·I(U) by bisection, V. */
export function operating(m: Mat, E: number, R = R_SERIES): number {
  let a = Math.min(E, 0) - 1, b = Math.max(E, 0) + 1e-9;
  for (let i = 0; i < 80; i++) {
    const u = (a + b) / 2;
    if (u + R * diodeI(m, u) > E) b = u; else a = u;
  }
  return (a + b) / 2;
}
