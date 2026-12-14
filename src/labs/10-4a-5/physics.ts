/** 10.4A-5 Lorentz force: electrons in a fine-beam tube move on a circle in the field of Helmholtz coils; e/m = 2U/(B²r²). */
export const E = 1.602e-19; // C
export const ME = 9.109e-31; // kg
export const MU0 = 4e-7 * Math.PI;
export const COIL = { N: 130, R: 0.15 }; // Helmholtz pair: turns per coil, radius (m)
export const TUBE_R = 0.075; // m, inner radius of the glass bulb

/** Field in the middle of a Helmholtz pair, T: B = (4/5)^{3/2}·μ0·N·I/R. */
export const helmholtz = (I: number, c = COIL): number => (4 / 5) ** 1.5 * MU0 * c.N * I / c.R;

/** Speed of electrons after an accelerating voltage U, m/s: v = √(2eU/m). */
export const speed = (U: number): number => Math.sqrt((2 * E * U) / ME);

/** Lorentz force on a charge q moving at v at right angles to B, N. */
export const lorentz = (q: number, v: number, B: number): number => Math.abs(q) * v * B;

/** Radius of the circle, m: r = m·v/(e·B). */
export const radius = (U: number, B: number): number => (ME * speed(U)) / (E * B);

/** Specific charge from a measurement, C/kg: e/m = 2U/(B²r²). */
export const specificCharge = (U: number, B: number, r: number): number => (2 * U) / (B * B * r * r);

/** Period of revolution, s: T = 2πm/(eB), the same for every speed. */
export const period = (B: number): number => (2 * Math.PI * ME) / (E * B);
