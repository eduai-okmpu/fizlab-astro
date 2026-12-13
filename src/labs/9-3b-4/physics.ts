/**
 * 9.3B-4 Free and forced oscillations of a load on a spring. The top of the
 * spring is moved by a motor: y = a·cos ωt. Then x'' = −ω₀²(x − y) − 2βx'.
 */

/** Natural angular frequency ω₀ = √(k/m). */
export const omega0 = (k: number, m: number): number => Math.sqrt(k / m);

/** Steady amplitude of forced oscillations, same units as a. */
export const amplitude = (a: number, w0: number, beta: number, w: number): number =>
  (a * w0 * w0) / Math.sqrt((w0 * w0 - w * w) ** 2 + 4 * beta * beta * w * w);

/** Phase lag of the load behind the motor, rad (0…π). */
export const lag = (w0: number, beta: number, w: number): number => Math.atan2(2 * beta * w, w0 * w0 - w * w);

/** Steady state at time t: position and velocity. */
export function steady(a: number, w0: number, beta: number, w: number, t: number) {
  const A = amplitude(a, w0, beta, w), ph = lag(w0, beta, w);
  return { x: A * Math.cos(w * t - ph), v: -A * w * Math.sin(w * t - ph) };
}

/** Damping β from the quality factor Q: β = ω₀/(2Q). */
export const betaOf = (w0: number, Q: number): number => w0 / (2 * Q);

/** One step of the motion (semi-implicit Euler, small substeps). drive = false: free oscillations. */
export function step(s: { x: number; v: number; t: number }, dt: number, o: { w0: number; beta: number; a: number; w: number; drive: boolean }): void {
  const n = Math.max(20, Math.ceil(dt / 0.001)), h = dt / n;
  for (let i = 0; i < n; i++) {
    const y = o.drive ? o.a * Math.cos(o.w * s.t) : 0;
    s.v += (-o.w0 * o.w0 * (s.x - y) - 2 * o.beta * s.v) * h;
    s.x += s.v * h;
    s.t += h;
  }
}

export const F0 = 1.0; // Hz, natural frequency of the load on the spring
export const DRIVE = 0.5; // cm, stroke of the motor
export const QS = [20, 8, 4];
