/** 8.5-4 Two resistors in parallel on a 4.5 V battery. */
export const EMF = 4.5; // V
export const R_INT = 0.5; // Ω
export const R1S = [6, 10, 15]; // Ω
export const R2S = [10, 15, 30]; // Ω

/** Resistance of conductors in parallel: 1/R = 1/R₁ + 1/R₂ + …, Ω. */
export const parallelR = (...rs: number[]): number => 1 / rs.reduce((a, r) => a + 1 / r, 0);
/** Voltage across the parallel block (the same for both branches), V. */
export const voltage = (R1: number, R2: number, E = EMF, r = R_INT): number => { const Rp = parallelR(R1, R2); return (E * Rp) / (Rp + r); };
/** Current in the branch with resistance R at voltage U, A. */
export const branch = (R: number, U: number): number => U / R;
/** Current in the main wire, A: the sum of the branch currents. */
export const total = (R1: number, R2: number, E = EMF, r = R_INT): number => { const U = voltage(R1, R2, E, r); return branch(R1, U) + branch(R2, U); };
