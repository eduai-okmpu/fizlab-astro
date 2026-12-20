/**
 * 10.3A-2 Electric field strength of point charges, E = kq/r², and the
 * superposition principle: the field of several charges is the vector sum
 * of their fields.
 */
export const K = 8.9875e9; // N·m²/C²

export interface Q { x: number; y: number; q: number } // m, m, C

/** Field of one point charge at (x, y), N/C, as [Ex, Ey] (y grows downward on screen; the maths does not care). */
export function fieldOf(c: Q, x: number, y: number): [number, number] {
  const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
  if (r < 1e-9) return [0, 0];
  const e = (K * c.q) / r2;
  return [(e * dx) / r, (e * dy) / r];
}

/** Total field of several charges (superposition), N/C. */
export function fieldAt(cs: Q[], x: number, y: number): [number, number] {
  let ex = 0, ey = 0;
  for (const c of cs) { const [a, b] = fieldOf(c, x, y); ex += a; ey += b; }
  return [ex, ey];
}

/** Size of the field of a point charge q at distance r, N/C. */
export const strength = (q: number, r: number): number => (K * Math.abs(q)) / (r * r);

/** Angle between two vectors, degrees (0…180). */
export function angleBetween(a: [number, number], b: [number, number]): number {
  const m = Math.hypot(...a) * Math.hypot(...b);
  if (m === 0) return 0;
  return (Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / m))) * 180) / Math.PI;
}

/** Size of the sum of two vectors of sizes E1, E2 at angle α (degrees): E² = E₁² + E₂² + 2E₁E₂cos α. */
export const sumOfTwo = (E1: number, E2: number, alpha: number): number =>
  Math.sqrt(Math.max(0, E1 * E1 + E2 * E2 + 2 * E1 * E2 * Math.cos((alpha * Math.PI) / 180)));

/** Direction of a vector, degrees anticlockwise from +x (0…360), for axes with y pointing up. */
export const direction = (v: [number, number]): number => ((Math.atan2(v[1], v[0]) * 180) / Math.PI + 360) % 360;

/** Smallest difference between two directions, degrees (0…180). */
export const angleDiff = (a: number, b: number): number => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

/** Vector sum of two fields given by size and direction (degrees): [E, θ]. */
export function addPolar(E1: number, t1: number, E2: number, t2: number): [number, number] {
  const r = Math.PI / 180, x = E1 * Math.cos(t1 * r) + E2 * Math.cos(t2 * r), y = E1 * Math.sin(t1 * r) + E2 * Math.sin(t2 * r);
  return [Math.hypot(x, y), direction([x, y])];
}

/** Meter ranges of the field sensor, kN/C: full scale, minor and major divisions. */
export const RANGES = [
  { max: 20, minor: 0.5, major: 5 },
  { max: 50, minor: 1, major: 10 },
  { max: 200, minor: 5, major: 50 },
];
