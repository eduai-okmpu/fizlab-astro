/** 9.3B-10 Free oscillations in an LC circuit (with a small resistance R). */

/** Thomson's formula T = 2π√(LC), s. */
export const thomson = (L: number, C: number): number => 2 * Math.PI * Math.sqrt(L * C);

/** Damping β = R/(2L), 1/s. */
export const beta = (R: number, L: number): number => R / (2 * L);

/** Angular frequency of damped oscillations ω = √(1/LC − β²). */
export const omega = (L: number, C: number, R: number): number => Math.sqrt(Math.max(0, 1 / (L * C) - beta(R, L) ** 2));

/** Charge q(t) on the capacitor charged to q0 at t = 0, C. */
export function charge(q0: number, L: number, C: number, R: number, t: number): number {
  const b = beta(R, L), w = omega(L, C, R);
  return q0 * Math.exp(-b * t) * (Math.cos(w * t) + (b / w) * Math.sin(w * t));
}

/** Current i(t) = dq/dt, A. */
export function current(q0: number, L: number, C: number, R: number, t: number): number {
  const b = beta(R, L), w = omega(L, C, R);
  return -q0 * Math.exp(-b * t) * ((w * w + b * b) / w) * Math.sin(w * t);
}

/** Energy of the electric field W = q²/(2C), J. */
export const electric = (q: number, C: number): number => (q * q) / (2 * C);

/** Energy of the magnetic field W = Li²/2, J. */
export const magnetic = (i: number, L: number): number => (L * i * i) / 2;

export const U0 = 10; // V, battery
export const LS = [0.1, 0.4, 1.0]; // H, coils with an iron core
export const CS = [100e-6, 200e-6, 400e-6, 800e-6]; // F
