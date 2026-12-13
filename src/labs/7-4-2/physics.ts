/** 7.4-2 Lever balance with a set of weights, and an electronic balance with tare. Masses in grams. */
export const WEIGHTS = [100, 50, 20, 20, 10, 5, 2, 2, 1, 0.5, 0.2, 0.2, 0.1];

/** Sum of the weights on the pan, rounded to 0.1 g. */
export const total = (ws: number[]): number => Math.round(ws.reduce((a, b) => a + b, 0) * 10) / 10;

/** Beam tilt in degrees: left pan heavier → positive (left side goes down). Saturates at ±12°. */
export const tilt = (left: number, right: number): number => 12 * Math.tanh((left - right) / 3);

/** The beam counts as level when the difference is under 0.05 g. */
export const balanced = (left: number, right: number): boolean => Math.abs(left - right) < 0.05;

/** Electronic balance: shows gross mass minus the stored tare. */
export const display = (gross: number, tare: number): number => Math.round((gross - tare) * 10) / 10;

/** Greedy choice of weights for a mass (the weight set can make any multiple of 0.1 g up to 211 g). */
export function pick(m: number): number[] {
  let left = Math.round(m * 10);
  const out: number[] = [];
  for (const w of WEIGHTS) { const k = Math.round(w * 10); if (k <= left) { out.push(w); left -= k; } }
  return left === 0 ? out : [];
}
