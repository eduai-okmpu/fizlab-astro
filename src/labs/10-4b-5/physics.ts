/** 10.4B-5 The transformer: U1/U2 ≈ N1/N2 at no load; under load the output voltage drops and some power is lost. */
export const TURNS = [100, 200, 400, 800] as const;
export const F = 50; // Hz, mains frequency of the supply
export const KC = 0.97; // part of the primary flux that also passes through the secondary (the rest leaks)
export const LM = 2e-5; // H per turn², magnetising inductance of a winding on this core
export const R_PER_TURN = 0.005; // Ω per turn, copper resistance of a winding
/** Load resistances, Ω (Infinity: the secondary is open, no load). */
export const LOADS = [Infinity, 100, 20, 5] as const;

export const ratio = (N1: number, N2: number): number => N1 / N2;
export const winding = (N: number): number => R_PER_TURN * N;

/** Resistance of both windings seen from the secondary side, Ω. */
export const equivalent = (N1: number, N2: number): number => winding(N2) + winding(N1) * (N2 / N1) ** 2;

/** Secondary voltage (rms), V. */
export function secondary(U1: number, N1: number, N2: number, RL: number): number {
  const e2 = (KC * U1 * N2) / N1;
  return Number.isFinite(RL) ? (e2 * RL) / (RL + equivalent(N1, N2)) : e2;
}

/** Secondary current, A. */
export const current2 = (U1: number, N1: number, N2: number, RL: number): number =>
  Number.isFinite(RL) ? secondary(U1, N1, N2, RL) / RL : 0;

/** Power lost in the iron core (eddy currents and hysteresis), W; it grows with the flux, i.e. with U1/N1. */
export const ironLoss = (U1: number, N1: number): number => ((U1 * 100) / N1) ** 2 / 400;

/** Magnetising current of the primary (reactive), A. */
export const magnetising = (U1: number, N1: number): number => U1 / (2 * Math.PI * F * LM * N1 * N1);

/** Power drawn from the supply (active), W. */
export function inputPower(U1: number, N1: number, N2: number, RL: number): number {
  const I2 = current2(U1, N1, N2, RL);
  return secondary(U1, N1, N2, RL) * I2 + I2 * I2 * equivalent(N1, N2) + ironLoss(U1, N1);
}

/** Primary current (rms), A: the active part plus the magnetising part. */
export function current1(U1: number, N1: number, N2: number, RL: number): number {
  const Ia = inputPower(U1, N1, N2, RL) / U1;
  return Math.hypot(Ia, magnetising(U1, N1));
}

/** Efficiency P2/P1 (0 with no load). */
export function efficiency(U1: number, N1: number, N2: number, RL: number): number {
  const P2 = secondary(U1, N1, N2, RL) * current2(U1, N1, N2, RL);
  return P2 / inputPower(U1, N1, N2, RL);
}

/** Ranges of the AC voltmeter. */
export const RANGES = [
  { max: 1.5, minor: 0.05, major: 0.5, digits: 1 },
  { max: 3, minor: 0.1, major: 1, digits: 0 },
  { max: 6, minor: 0.2, major: 1, digits: 0 },
  { max: 15, minor: 0.5, major: 5, digits: 0 },
  { max: 30, minor: 1, major: 5, digits: 0 },
  { max: 60, minor: 2, major: 10, digits: 0 },
] as const;

/** Index of the smallest range that holds the voltage. */
export const bestRange = (U: number): number => {
  const i = RANGES.findIndex((r) => r.max >= U);
  return i < 0 ? RANGES.length - 1 : i;
};
