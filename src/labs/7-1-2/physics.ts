/**
 * 7.1-2 Scientific method on a pendulum: hypothesis → experiment → conclusion.
 * Equation of motion θ'' = −(g/l)·sin θ, solved numerically (RK4), so the
 * period's small growth with amplitude is real, and mass has no effect.
 */
export const G = 9.8;

/** Small-swing period, T₀ = 2π√(l/g). */
export const periodSmall = (l: number): number => 2 * Math.PI * Math.sqrt(l / G);

/** Period for amplitude amp (rad), series good to 0.1 % up to 60°. */
export const period = (l: number, amp: number): number =>
  periodSmall(l) * (1 + amp ** 2 / 16 + (11 * amp ** 4) / 3072);

/** One RK4 step of the pendulum; the mass m is not needed. */
export function step(th: number, om: number, l: number, dt: number): [number, number] {
  const f = (t: number) => -(G / l) * Math.sin(t);
  const k1t = om, k1o = f(th);
  const k2t = om + (dt / 2) * k1o, k2o = f(th + (dt / 2) * k1t);
  const k3t = om + (dt / 2) * k2o, k3o = f(th + (dt / 2) * k2t);
  const k4t = om + dt * k3o, k4o = f(th + dt * k3t);
  return [th + (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t), om + (dt / 6) * (k1o + 2 * k2o + 2 * k3o + k4o)];
}

/** Time for n full swings, released from rest at angle amp, by simulation. */
export function timeOfSwings(l: number, amp: number, n = 10, dt = 1e-3): number {
  let th = amp, om = 0, t = 0, count = 0;
  for (;;) {
    const [t2, o2] = step(th, om, l, dt);
    if (om > 0 && o2 <= 0) {               // back at the starting side: one full swing
      count++;
      if (count === n) return t + dt * (om / (om - o2));
    }
    th = t2; om = o2; t += dt;
    if (t > 1e4) return NaN;
  }
}
