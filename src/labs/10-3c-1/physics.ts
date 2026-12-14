/** 10.3C-1 Ohm's law for part of a circuit: an unknown resistor fed from a potentiometer (voltage divider). */
export const E = 6; // V, source
export const RP = 20; // Ω, potentiometer
export const RX = [12, 20, 33]; // Ω, the unknown resistors (hidden from the student)

/** Two resistances in parallel, Ω. */
export const par = (a: number, b: number): number => (a + b > 0 ? (a * b) / (a + b) : 0);
/** Voltage across the load Rx when the potentiometer slider is at k (0…1 of the way from the bottom end), V. */
export function divider(k: number, Rx: number, e = E, rp = RP): number {
  const low = par(k * rp, Rx);
  return (e * low) / ((1 - k) * rp + low);
}
/** Ohm's law: current through R at voltage U, A. */
export const current = (U: number, R: number): number => U / R;
/** Resistance from the slope b of the I(U) line (I = b·U): R = 1/b, Ω. */
export const fromSlope = (b: number): number => 1 / b;
