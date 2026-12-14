/** 8.5-9 Ohm's law for a section of a circuit: an adjustable supply and a resistance box. */
export const BOX = [2, 4, 5, 8, 10, 15, 20]; // Ω, resistances of the box
export const U_MAX = 6; // V

/** Ohm's law: current through a resistance R at voltage U, A. */
export const current = (U: number, R: number): number => U / R;
/** Voltage that drives current I through R, V. */
export const voltage = (I: number, R: number): number => I * R;
/** Resistance from voltage and current, Ω. */
export const resistance = (U: number, I: number): number => U / I;
