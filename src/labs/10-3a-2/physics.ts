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
