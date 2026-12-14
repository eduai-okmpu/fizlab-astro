/** 8.5-11 How many metres of copper wire are on a coil: from R = U/I and the wire diameter, and from the coil's size. */
export const RHO_CU = 0.017; // Ω·mm²/m, copper at 20 °C

/** Three coils (mm): wire diameter d, inner diameter D1, width b, number of layers; `fill` < 1 because real turns do not lie perfectly. */
export const COILS = [
  { d: 0.25, D1: 16, b: 24, layers: 8, fill: 0.92 },
  { d: 0.35, D1: 20, b: 35, layers: 10, fill: 0.9 },
  { d: 0.5, D1: 25, b: 40, layers: 8, fill: 0.88 },
];
export type Coil = (typeof COILS)[number];

/** Cross-section of a round wire of diameter d (mm), mm². */
export const area = (d: number): number => (Math.PI * d * d) / 4;
/** Wire length from its resistance: L = RS/ρ, m (S in mm², ρ in Ω·mm²/m). */
export const lengthFromR = (R: number, d: number, rho = RHO_CU): number => (R * area(d)) / rho;
/** Resistance of a wire: R = ρL/S, Ω. */
export const resistance = (L: number, d: number, rho = RHO_CU): number => (rho * L) / area(d);
/** Wire diameter from N tight turns that take a length ℓ on a pencil, mm. */
export const diameterFromTurns = (len: number, N: number): number => len / N;
/** Outer diameter of the winding, mm. */
export const outerD = (k: Coil): number => k.D1 + 2 * k.layers * k.d;
/**
 * Estimate from the coil's size: N = (b/d)·(D₂ − D₁)/(2d) turns, each of
 * mean length π(D₁ + D₂)/2; returns metres.
 */
export function estimate(D1: number, D2: number, b: number, d: number): { N: number; L: number } {
  const N = (b / d) * ((D2 - D1) / (2 * d));
  return { N, L: (N * Math.PI * (D1 + D2)) / 2 / 1000 };
}
/** The real length of wire on the coil, m. */
export const trueLength = (k: Coil): number => k.fill * estimate(k.D1, outerD(k), k.b, k.d).L;
