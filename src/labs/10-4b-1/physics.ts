/** 10.4B-1 Faraday's law: a current ramped in a long primary solenoid changes the flux through a small secondary coil inside it; ε = −N₂·ΔΦ/Δt. */
export const MU0 = 4e-7 * Math.PI;
export const N1 = 800; // turns of the primary
export const L1 = 0.2; // m, length of the primary
export const R2 = 0.02; // m, radius of the secondary coil
export const S2 = Math.PI * R2 * R2; // m², area of one secondary turn
export const I_MAX = 3; // A

/** Field inside the primary, T: B = μ0·(N1/L1)·I. */
export const fieldIn = (I: number): number => (MU0 * N1 * I) / L1;

/** Flux through one turn of the secondary, Wb. */
export const flux = (I: number): number => fieldIn(I) * S2;

/** Induced EMF in N2 turns, V, when the current changes at rate dIdt (A/s): ε = −N2·dΦ/dt. */
export const emf = (N2: number, dIdt: number): number => -N2 * flux(dIdt);

/** Mutual inductance of the pair, H: M = μ0·(N1/L1)·N2·S2. */
export const mutual = (N2: number): number => (MU0 * N1 * N2 * S2) / L1;
