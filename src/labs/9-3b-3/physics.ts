/** 9.3B-3 Period of a simple pendulum: the formula and a timed swing. */
export const G = 9.81;

/** Period of small oscillations T = 2π√(l/g), s. */
export const period0 = (l: number, g = G): number => 2 * Math.PI * Math.sqrt(l / g);

/** Period at amplitude θ₀ (rad), with the first corrections for large swings. */
export const period = (l: number, th0: number, g = G): number => period0(l, g) * (1 + th0 ** 2 / 16 + (11 * th0 ** 4) / 3072);

/** Frequency ν = 1/T, Hz. */
export const freq = (T: number): number => 1 / T;

/** One RK4 step of θ'' = −(g/l)·sin θ. */
export function step(s: { th: number; w: number }, dt: number, l: number, g = G): void {
  const f = (th: number) => -(g / l) * Math.sin(th);
  const k1t = s.w, k1w = f(s.th);
  const k2t = s.w + (k1w * dt) / 2, k2w = f(s.th + (k1t * dt) / 2);
  const k3t = s.w + (k2w * dt) / 2, k3w = f(s.th + (k2t * dt) / 2);
  const k4t = s.w + k3w * dt, k4w = f(s.th + k3t * dt);
  s.th += ((k1t + 2 * k2t + 2 * k3t + k4t) * dt) / 6;
  s.w += ((k1w + 2 * k2w + 2 * k3w + k4w) * dt) / 6;
}

export const MASSES = [0.05, 0.1, 0.2]; // kg
export const SWINGS = 5; // oscillations timed by the light gate

/** Light-gate timer: given the gate passes counted since it started, has it finished N full oscillations (2N passes)? */
export const gateDone = (passes: number, N: number): boolean => passes >= 2 * N;

/** Percentage difference between a measured and a calculated value. */
export const diffPct = (meas: number, calc: number): number => ((meas - calc) / calc) * 100;
