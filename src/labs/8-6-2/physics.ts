/** 8.6-2 An electromagnet: a coil on an iron nail fed through a rheostat; the number of paper clips it lifts. */
export const EMF = 4.5; // V, battery
export const R_INT = 1.5; // Ω, battery and wires
export const R_TURN = 0.005; // Ω per turn of the coil
export const R_RHEO = 20; // Ω, full rheostat
export const MAX_CLIPS = 12;
export const MU0 = 4e-7 * Math.PI;

/** Current in the circuit, A, for N turns and rheostat share p (0…1 of its full resistance). */
export const current = (N: number, p: number): number => EMF / (R_INT + R_TURN * N + R_RHEO * p);

/** Ampere-turns NI, the "strength" of the coil. */
export const ampereTurns = (N: number, I: number): number => N * I;

/** Field inside a long empty coil of length L (m), T: B = μ0NI/L. */
export const coilField = (N: number, I: number, L: number): number => (MU0 * N * I) / L;

/** Paper clips lifted (school model): about one clip per 30 ampere-turns with an iron core, almost none without. */
export const clips = (N: number, I: number, core: boolean): number => Math.min(MAX_CLIPS, Math.floor((N * I) / (core ? 30 : 600)));

/** Which end of the nail is the north pole: +1 current direction gives N at the top. */
export const topPole = (dir: 1 | -1): 'N' | 'S' => (dir > 0 ? 'N' : 'S');
