/** 8.5-3 Two resistors in series on a 4.5 V battery. */
export const EMF = 4.5; // V
export const R_INT = 0.5; // Ω
export const R1S = [2, 4, 6]; // Ω
export const R2S = [4, 6, 8]; // Ω

/** Total resistance of conductors in series, Ω. */
export const seriesR = (...rs: number[]): number => rs.reduce((a, b) => a + b, 0);
/** Current in the loop, A (the same everywhere in a series circuit). */
export const current = (R1: number, R2: number, E = EMF, r = R_INT): number => E / (seriesR(R1, R2) + r);
/** Voltage across one resistor, V. */
export const drop = (R: number, I: number): number => I * R;
