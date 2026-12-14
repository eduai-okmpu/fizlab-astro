/** 10.3C-5 Kirchhoff's laws for a two-loop circuit: sources ℰ1 (with R1) and ℰ2 (with R2) in parallel with R3. */
export const RES = [10, 20, 30, 40, 50]; // Ω

/** Potential of the top node above the bottom node, V (from the node law). */
export const nodeV = (E1: number, E2: number, R1: number, R2: number, R3: number): number => (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3);
/** Branch currents, A: I1 and I2 flow up through the sources into the top node, I3 flows down through R3. */
export function currents(E1: number, E2: number, R1: number, R2: number, R3: number) {
  const V = nodeV(E1, E2, R1, R2, R3);
  return { V, I1: (E1 - V) / R1, I2: (E2 - V) / R2, I3: V / R3 };
}
/** Node law check: I1 + I2 − I3 (zero in theory). */
export const nodeSum = (I1: number, I2: number, I3: number): number => I1 + I2 - I3;
/** Loop law for a loop with one source: the sum of the voltage drops I·R round the loop (equals ℰ in theory). */
export const loopDrop = (Ia: number, Ra: number, I3: number, R3: number): number => Ia * Ra + I3 * R3;
