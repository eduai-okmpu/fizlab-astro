/**
 * 10.3A-3 Potential of point charges, φ = Σ kq/r (zero far away), and
 * equipotential lines: curves of equal φ, everywhere perpendicular to E.
 */
export const K = 8.9875e9; // N·m²/C²

export interface Q { x: number; y: number; q: number } // m, m, C

/** Potential at (x, y), V. */
export function potential(cs: Q[], x: number, y: number): number {
  let v = 0;
  for (const c of cs) v += (K * c.q) / Math.max(1e-6, Math.hypot(x - c.x, y - c.y));
  return v;
}

/** Field at (x, y), N/C (= V/m), as [Ex, Ey]. */
export function field(cs: Q[], x: number, y: number): [number, number] {
  let ex = 0, ey = 0;
  for (const c of cs) {
    const dx = x - c.x, dy = y - c.y, r = Math.max(1e-6, Math.hypot(dx, dy)), e = (K * c.q) / (r * r * r);
    ex += e * dx; ey += e * dy;
  }
  return [ex, ey];
}

/** Field from two potentials Δr apart along the line: E = −Δφ/Δr, V/m. */
export const fieldFromPotentials = (phi1: number, phi2: number, dr: number): number => -(phi2 - phi1) / dr;

/**
 * Traces the equipotential line through (x0, y0) inside the box [x1, y1, x2, y2]
 * (metres): steps along the direction perpendicular to E and corrects back to φ₀.
 */
export function equipotential(cs: Q[], x0: number, y0: number, box: [number, number, number, number], step = 0.001, max = 3000): [number, number][] {
  const phi0 = potential(cs, x0, y0);
  const run = (sign: number) => {
    const out: [number, number][] = [];
    let x = x0, y = y0;
    for (let i = 0; i < max; i++) {
      const [ex, ey] = field(cs, x, y), m = Math.hypot(ex, ey);
      if (m < 1e-9) break;
      x += (sign * -ey / m) * step; y += (sign * ex / m) * step;
      // pull back onto the line: move along E by (φ − φ₀)/|E|
      for (let k = 0; k < 2; k++) {
        const [fx, fy] = field(cs, x, y), fm = Math.hypot(fx, fy), d = (potential(cs, x, y) - phi0) / fm;
        x += (fx / fm) * d; y += (fy / fm) * d;
      }
      out.push([x, y]);
      if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) break;
      if (i > 20 && Math.hypot(x - x0, y - y0) < step * 1.5) { out.push([x0, y0]); return { pts: out, closed: true }; }
    }
    return { pts: out, closed: false };
  };
  const a = run(1);
  if (a.closed) return [[x0, y0], ...a.pts];
  const b = run(-1);
  return [...b.pts.reverse(), [x0, y0], ...a.pts];
}
