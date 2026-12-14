/** 11.1B-2 Building a transformer: how the core and the numbers of turns set the output voltage and the primary current. */
export const F = 50; // Hz, mains frequency
export const R_PER_TURN = 0.005; // Ω per turn of the copper winding

/** Ways of assembling the core: part of the primary flux that reaches the secondary (k) and the magnetising inductance per turn² (H). */
export const CORES = [
  { id: 'closed', k: 0.97, lm: 2e-5 },
  { id: 'open', k: 0.6, lm: 1.5e-6 },
  { id: 'air', k: 0.08, lm: 1e-7 },
] as const;

/** Primary windings, turns. */
export const PRIMARY = [200, 400] as const;
/** Taps of the secondary winding, turns. */
export const TAPS = [50, 100, 200, 300, 400, 600, 800] as const;

/** Ranges of the AC voltmeter. */
export const RANGES = [
  { max: 3, minor: 0.1, major: 1, digits: 0 },
  { max: 6, minor: 0.2, major: 1, digits: 0 },
  { max: 15, minor: 0.5, major: 5, digits: 0 },
  { max: 30, minor: 1, major: 5, digits: 0 },
  { max: 60, minor: 2, major: 10, digits: 0 },
] as const;

/** Turns ratio of an ideal transformer: U₂/U₁ = N₂/N₁. */
export const ideal = (U1: number, N1: number, N2: number): number => (U1 * N2) / N1;

/** Secondary voltage at no load, V: U₂ = k·U₁·N₂/N₁. */
export const secondary = (U1: number, N1: number, N2: number, k: number): number => k * ideal(U1, N1, N2);

/** Magnetising (no-load) primary current, A: U₁ divided by the impedance of the primary winding. */
export const noLoadCurrent = (U1: number, N1: number, lm: number): number => U1 / Math.hypot(R_PER_TURN * N1, 2 * Math.PI * F * lm * N1 * N1);

/** Transformation ratio from measured voltages: K = U₁/U₂. */
export const ratioFrom = (U1: number, U2: number): number => U1 / U2;

/** Index of the smallest voltmeter range that holds U. */
export const bestRange = (U: number): number => { const i = RANGES.findIndex((r) => r.max >= U); return i < 0 ? RANGES.length - 1 : i; };
