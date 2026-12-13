/** 7.9-2 Balance of a lever: weights of 50 g hung at holes 5 cm apart. */
export const G = 9.8;
export const UNIT = 0.05; // kg, one weight

export const weightOf = (n: number): number => n * UNIT * G;
/** Moment of a force, N·m, with the arm in cm. */
export const moment = (F: number, lCm: number): number => (F * lCm) / 100;
/** Balanced when the moments are equal. */
export const balanced = (n1: number, l1: number, n2: number, l2: number): boolean => Math.abs(n1 * l1 - n2 * l2) < 1e-9;
/** Tilt angle of the beam, radians (positive: left side down). The stop holds it at ±max. */
export const tilt = (M1: number, M2: number, max = 0.2): number => (M1 === M2 ? 0 : Math.sign(M1 - M2) * max);
