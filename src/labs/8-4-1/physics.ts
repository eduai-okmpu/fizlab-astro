/** 8.4-1 Two small balloons on threads from a rod, charged by rubbing with wool. */
export const K = 8.99e9; // N·m²/C²
export const G = 9.8; // m/s²
export const M = 0.002; // kg, one balloon
export const L = 0.5; // m, length of a thread
export const D0 = 0.16; // m, distance between the suspension points
export const RB = 0.05; // m, radius of a balloon
export const Q_RUB = 40e-9; // C, charge gained per stroke of the wool

/** Charge of a balloon after n strokes with wool, C (the balloon becomes negative). */
export const rubCharge = (n: number): number => -Q_RUB * n;
/** Magnitude of the Coulomb force between two point charges r apart, N. */
export const coulomb = (q1: number, q2: number, r: number): number => (K * Math.abs(q1 * q2)) / (r * r);
/** Distance between the balloon centres when each thread is deflected by α: outward (+1) or inward (−1), m. */
export const separation = (alpha: number, sign: 1 | -1 = 1): number => D0 + sign * 2 * L * Math.sin(alpha);
/** The electric force that holds a balloon at angle α to the vertical: F = mg·tg α, N. */
export const forceFromAngle = (alpha: number): number => M * G * Math.tan(alpha);
/** Charge of each balloon (equal charges, repulsion) found from the measured angle, C. */
export const chargeFromAngle = (alpha: number): number => separation(alpha) * Math.sqrt(forceFromAngle(alpha) / K);
/** Angle at which a thread touches its neighbour's balloon when they swing towards each other, rad. */
export const touchAngle = (): number => Math.asin((D0 - 2 * RB) / (2 * L));

/**
 * Equilibrium angle of each thread for charges q1, q2. Like charges repel and
 * settle where the electric force equals mg·tg α; unlike charges attract and,
 * if no balance exists before contact, the balloons touch.
 */
export function equilibrium(q1: number, q2: number): { alpha: number; repel: boolean; touch: boolean } {
  const repel = q1 * q2 >= 0;
  if (q1 === 0 || q2 === 0) return { alpha: 0, repel: true, touch: false };
  if (repel) {
    const f = (a: number) => coulomb(q1, q2, separation(a, 1)) - forceFromAngle(a);
    let lo = 0, hi = (80 * Math.PI) / 180;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; f(m) > 0 ? (lo = m) : (hi = m); }
    return { alpha: (lo + hi) / 2, repel, touch: false };
  }
  const aT = touchAngle(), n = 400;
  for (let i = 1; i <= n; i++) {
    const a = (aT * i) / n;
    if (coulomb(q1, q2, separation(a, -1)) <= forceFromAngle(a)) return { alpha: a, repel, touch: false };
  }
  return { alpha: aT, repel, touch: true };
}
