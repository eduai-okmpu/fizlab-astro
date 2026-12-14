/** 10.4A-4 Field of a long straight wire, B = μ0·I/(2πr), and on the axis of a solenoid of finite length. */
export const MU0 = 4e-7 * Math.PI; // T·m/A
export const SOL = { N: 400, l: 0.2, R: 0.02 }; // turns, length (m), radius (m)

/** Field of a long straight wire at distance r (m), T. */
export const wireField = (I: number, r: number): number => (MU0 * I) / (2 * Math.PI * r);

/** Field at the middle of a long solenoid, T: B = μ0·N·I/l. */
export const idealSolenoid = (N: number, I: number, l: number): number => (MU0 * N * I) / l;

/** Field on the axis of a solenoid at x (m) from its centre, T. */
export function solenoidAxis(I: number, x: number, s = SOL): number {
  const a = x + s.l / 2, b = x - s.l / 2;
  return ((MU0 * s.N * I) / (2 * s.l)) * (a / Math.hypot(s.R, a) - b / Math.hypot(s.R, b));
}

/** Meter range that holds v: full scale 1, 2 or 5 × 10^k with its divisions. */
export function autoRange(v: number): { max: number; minor: number; major: number } {
  const x = Math.max(Math.abs(v), 1e-12), k = 10 ** Math.floor(Math.log10(x)), m = x / k;
  const [f, mi, ma] = m <= 1 + 1e-9 ? [1, 0.02, 0.2] : m <= 2 + 1e-9 ? [2, 0.05, 0.5] : m <= 5 + 1e-9 ? [5, 0.1, 1] : [10, 0.2, 2];
  return { max: f * k, minor: mi * k, major: ma * k };
}
