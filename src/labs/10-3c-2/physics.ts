/** 10.3C-2 Mixed connection: R1 in series with R2 and R3 in parallel, fed by an ideal source. */
export const E = 12; // V
export const RES = [10, 20, 30, 40, 60]; // Ω, resistors in the kit

/** Resistance of two resistors in parallel, Ω. */
export const par = (a: number, b: number): number => (a * b) / (a + b);
/** Total resistance R1 + R2∥R3, Ω. */
export const total = (R1: number, R2: number, R3: number): number => R1 + par(R2, R3);
/** All currents (A) and voltages (V) of the circuit. */
export function solve(R1: number, R2: number, R3: number, e = E) {
  const R = total(R1, R2, R3), I = e / R, U1 = I * R1, U23 = e - U1;
  return { R, I, U1, U23, I2: U23 / R2, I3: U23 / R3 };
}
