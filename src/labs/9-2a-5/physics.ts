/** 9.2A-5 Newton's third law: two bodies act on each other with forces equal in size and opposite in direction, F₁₂ = −F₂₁. */

/** Stiffness of the spring inside each spring balance, N/m. */
export const K_BALANCE = 62.5;
/** Stiffness of the buffer spring between the carts, N/m. */
export const K_BUFFER = 200;
/** Energy stored in the compressed buffer spring, J. */
export const E_BUFFER = 0.1;

/** Extension of a spring balance of stiffness k under force F: x = F/k. */
export const stretch = (F: number, k = K_BALANCE): number => F / k;
/** Compression of the buffer spring that stores energy E: d = √(2E/k). */
export const compression = (E = E_BUFFER, k = K_BUFFER): number => Math.sqrt((2 * E) / k);
/** Speeds of two carts pushed apart by a spring storing energy E (momentum stays zero): [v₁, v₂]. */
export function pushSpeeds(m1: number, m2: number, E = E_BUFFER): [number, number] {
  return [Math.sqrt((2 * E * m2) / (m1 * (m1 + m2))), Math.sqrt((2 * E * m1) / (m2 * (m1 + m2)))];
}
/** Accelerations given by the same force F to two masses: [F/m₁, F/m₂]; their ratio is m₂/m₁. */
export const accels = (F: number, m1: number, m2: number): [number, number] => [F / m1, F / m2];

/**
 * Two carts at rest with a compressed spring between them, released at t = 0.
 * Steps the motion and returns the distances [s₁, s₂] each has moved and the spring force F after time t.
 */
export function carts(m1: number, m2: number, t: number, E = E_BUFFER, k = K_BUFFER, dt = 1e-4): { s1: number; s2: number; F: number } {
  const d = compression(E, k);
  let x1 = 0, x2 = 0, v1 = 0, v2 = 0, F = k * d;
  for (let tt = 0; tt < t - 1e-12; tt += dt) {
    const h = Math.min(dt, t - tt), gap = x2 - x1;
    F = gap < d ? k * (d - gap) : 0;
    v1 -= (F / m1) * h; v2 += (F / m2) * h;
    x1 += v1 * h; x2 += v2 * h;
  }
  const gap = x2 - x1;
  return { s1: -x1, s2: x2, F: gap < d ? k * (d - gap) : 0 };
}
