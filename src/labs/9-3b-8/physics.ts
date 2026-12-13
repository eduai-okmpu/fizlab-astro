/** 9.3B-8 A load on a spring: stiffness from the stretch and the period of oscillations. */
export const G = 9.81;

/** Stretch at rest Δl = mg/k, m. */
export const stretch = (m: number, k: number): number => (m * G) / k;

/** Stiffness from the stretch k = mg/Δl, N/m. */
export const kFrom = (m: number, dl: number): number => (m * G) / dl;

/** Period T = 2π√(m/k), s. */
export const period = (m: number, k: number): number => 2 * Math.PI * Math.sqrt(m / k);

/** One step of x'' = −(k/m)x − 2βx', x measured from the rest position. */
export function step(s: { x: number; v: number }, dt: number, k: number, m: number, beta: number): void {
  const n = Math.max(10, Math.ceil(dt / 0.001)), h = dt / n;
  for (let i = 0; i < n; i++) { s.v += (-(k / m) * s.x - 2 * beta * s.v) * h; s.x += s.v * h; }
}

export const SPRINGS = [10, 20, 40]; // N/m, hidden from the student
export const MASSES = [0.05, 0.1, 0.15, 0.2, 0.25]; // kg
