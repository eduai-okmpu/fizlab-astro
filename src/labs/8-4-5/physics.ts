/** 8.4-5 Electric field of point charges: field strength, field lines and the force on a test charge. */
export const K = 8.99e9; // N·m²/C²
export const Q_TEST = 0.1e-9; // C, the test charge

/** A point charge at (x, y) in metres. */
export interface Charge { x: number; y: number; q: number }

/** Field strength of one point charge at distance r, N/C. */
export const pointField = (q: number, r: number): number => (K * Math.abs(q)) / (r * r);

/** Field vector (Ex, Ey) of all charges at (x, y), N/C. */
export function field(qs: Charge[], x: number, y: number): [number, number] {
  let ex = 0, ey = 0;
  for (const c of qs) {
    const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
    if (r < 1e-6) continue;
    const e = (K * c.q) / r2;
    ex += (e * dx) / r; ey += (e * dy) / r;
  }
  return [ex, ey];
}
/** Magnitude of a vector. */
export const mag = (v: [number, number]): number => Math.hypot(v[0], v[1]);
/** Force on a charge q placed in the field E, N. */
export const forceOn = (q: number, E: [number, number]): [number, number] => [q * E[0], q * E[1]];

/**
 * A field line traced from (x, y) along the field (dir = 1) or against it
 * (dir = −1) in steps of `ds` metres. Stops near a charge or outside the box
 * [x0, y0, x1, y1].
 */
export function trace(qs: Charge[], x: number, y: number, dir: 1 | -1, ds: number, box: [number, number, number, number], stopR: number, maxSteps = 600): [number, number][] {
  const pts: [number, number][] = [[x, y]];
  const unit = (px: number, py: number): [number, number] => { const [ex, ey] = field(qs, px, py), m = Math.hypot(ex, ey) || 1; return [(dir * ex) / m, (dir * ey) / m]; };
  for (let i = 0; i < maxSteps; i++) {
    const [ax, ay] = unit(x, y);
    const [bx, by] = unit(x + (ax * ds) / 2, y + (ay * ds) / 2);
    x += bx * ds; y += by * ds;
    pts.push([x, y]);
    if (x < box[0] || y < box[1] || x > box[2] || y > box[3]) break;
    if (qs.some((c) => Math.hypot(x - c.x, y - c.y) < stopR)) break;
  }
  return pts;
}
