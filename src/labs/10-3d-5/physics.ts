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
