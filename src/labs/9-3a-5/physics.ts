/** 9.3A-5 Energy of a skater in a bowl: h(x) = H·(x/L)². Friction turns mechanical energy into heat. */
export const G = 9.8;
export const L = 5; // m, half-width of the bowl
export const HB = 5; // m, height of the rim

/** Height of the bowl at x, m. */
export const height = (x: number): number => HB * (x / L) ** 2;

/** Slope dh/dx at x. */
export const slope = (x: number): number => (2 * HB * x) / (L * L);

/** Potential energy, J. */
export const potential = (m: number, h: number): number => m * G * h;

/** Kinetic energy, J. */
export const kinetic = (m: number, v: number): number => (m * v * v) / 2;

/** Speed at height h after starting from rest at h0 without friction. */
export const speedAt = (h0: number, h: number): number => Math.sqrt(Math.max(0, 2 * G * (h0 - h)));

/** Start position x (> 0) for a start height h0. */
export const startX = (h0: number): number => L * Math.sqrt(h0 / HB);

/**
 * One step of the motion along the bowl. State: x (m) and the speed along
 * the track vs (m/s, + to the right). μ is the friction coefficient.
 */
export function step(s: { x: number; vs: number }, dt: number, mu: number): void {
  const n = Math.max(40, Math.ceil(dt / 0.0005)), h = dt / n;
  for (let i = 0; i < n; i++) {
    const k = slope(s.x), q = Math.sqrt(1 + k * k);
    const cos = 1 / q, sin = k / q;
    let a = -G * sin;
    const fr = mu * G * cos;
    if (Math.abs(s.vs) > 1e-4) a -= Math.sign(s.vs) * fr;
    else if (Math.abs(G * sin) <= fr) { s.vs = 0; continue; }
    else a -= Math.sign(-sin) * fr;
    s.vs += a * h;
    s.x += (s.vs / q) * h;
  }
}

/** Mechanical energy now, J. */
export const mechanical = (m: number, x: number, vs: number): number => potential(m, height(x)) + kinetic(m, vs);
