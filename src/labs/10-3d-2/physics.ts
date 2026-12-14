/** 10.3D-2 Electrolysis of copper(II) sulfate: Faraday's law m = kIt and the charge of a copper ion. */
export const F = 96485; // C/mol, Faraday constant
export const NA = 6.022e23; // 1/mol
export const E_CHARGE = 1.602e-19; // C
export const M_CU = 63.55e-3; // kg/mol
export const Z_CU = 2; // valence of Cu²⁺
export const EMF = 4; // V, supply
export const R_BATH = 1.5; // Ω, the bath
export const ECHEM = M_CU / (Z_CU * F); // kg/C, electrochemical equivalent of copper (≈ 0.329 mg/C)

/** Current with the rheostat set to Rrh, A. */
export const current = (Rrh: number): number => EMF / (R_BATH + Rrh);
/** Rheostat resistance for a slider position 0…1, Ω. */
export const rheo = (k: number): number => 0.5 + 7.5 * k;
/** Mass of copper deposited by current I in time t: Faraday's first law, kg. */
export const deposit = (I: number, t: number, k = ECHEM): number => k * I * t;
/** Charge of one ion from the measured current, time and deposited mass, C. */
export const ionCharge = (I: number, t: number, dm: number, M = M_CU): number => (M * I * t) / (dm * NA);
/** Electrochemical equivalent from a measurement, kg/C. */
export const kFrom = (dm: number, I: number, t: number): number => dm / (I * t);
