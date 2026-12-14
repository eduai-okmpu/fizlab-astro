/**
 * 11.2B-2 Total internal reflection and the optical fibre: the critical angle sin α₀ = n₂/n₁, the acceptance angle
 * sin θmax = √(n₁² − n₂²), and a 2D ray traced through a fibre made of straight pieces and bends.
 */
export const RAD = Math.PI / 180;

/** Core and cladding pairs. */
export const FIBRES = [
  { id: 'glass', kk: 'Шыны талшық (1,48 / 1,46)', en: 'Glass fibre (1.48 / 1.46)', n1: 1.48, n2: 1.46 },
  { id: 'plastic', kk: 'Пластик талшық (1,49 / 1,40)', en: 'Plastic fibre (1.49 / 1.40)', n1: 1.49, n2: 1.4 },
  { id: 'rod', kk: 'Ауадағы шыны таяқша (1,52 / 1,00)', en: 'Glass rod in air (1.52 / 1.00)', n1: 1.52, n2: 1 },
] as const;

/** Critical angle, degrees, for light in n1 meeting a boundary with n2 < n1. */
export const critical = (n1: number, n2: number): number => Math.asin(n2 / n1) / RAD;

/** Acceptance angle in air, degrees: sin θmax = √(n1² − n2²) (90° if that is ≥ 1). */
export function acceptance(n1: number, n2: number): number {
  const na = Math.sqrt(n1 * n1 - n2 * n2);
  return na >= 1 ? 90 : Math.asin(na) / RAD;
}

/** Acceptance angle from a measured critical angle: sin θmax = n1·cos α₀. */
export function acceptanceFrom(a0: number, n1: number): number {
  const s = n1 * Math.cos(a0 * RAD);
  return s >= 1 ? 90 : Math.asin(s) / RAD;
}

/** Angle of refraction, degrees, going from n1 into n2 at incidence a; null for total internal reflection. */
export function refractDeg(a: number, n1: number, n2: number): number | null {
  const s = (n1 / n2) * Math.sin(a * RAD);
  return s > 1 ? null : Math.asin(s) / RAD;
}

type P = [number, number];
export type Wall = { kind: 'seg'; a: P; b: P; end?: boolean } | { kind: 'arc'; c: P; r: number; a0: number; sweep: number };
export type Piece = { line: number } | { turn: number; R: number };

/** Walls of a fibre of core width w whose axis starts at `start` heading along angle h (rad) and follows the pieces. */
export function fibreWalls(start: P, h: number, w: number, pieces: Piece[]): { walls: Wall[]; axis: P[] } {
  const walls: Wall[] = [], axis: P[] = [start];
  let [x, y] = start;
  for (const pc of pieces) {
    const nx = -Math.sin(h), ny = Math.cos(h);
    if ('line' in pc) {
      const ex = x + pc.line * Math.cos(h), ey = y + pc.line * Math.sin(h);
      for (const s of [-1, 1]) walls.push({ kind: 'seg', a: [x + s * nx * w / 2, y + s * ny * w / 2], b: [ex + s * nx * w / 2, ey + s * ny * w / 2] });
      x = ex; y = ey; axis.push([x, y]);
    } else {
      const s = Math.sign(pc.turn), cx = x + s * pc.R * nx, cy = y + s * pc.R * ny, a0 = Math.atan2(y - cy, x - cx), d = pc.turn * RAD;
      for (const k of [-1, 1]) walls.push({ kind: 'arc', c: [cx, cy], r: pc.R + k * w / 2, a0, sweep: d });
      for (let i = 1; i <= 16; i++) axis.push([cx + pc.R * Math.cos(a0 + (d * i) / 16), cy + pc.R * Math.sin(a0 + (d * i) / 16)]);
      x = cx + pc.R * Math.cos(a0 + d); y = cy + pc.R * Math.sin(a0 + d); h += d;
    }
  }
  const nx = -Math.sin(h), ny = Math.cos(h);
  walls.push({ kind: 'seg', a: [x - nx * w / 2, y - ny * w / 2], b: [x + nx * w / 2, y + ny * w / 2], end: true });
  return { walls, axis };
}

const within = (phi: number, a0: number, sweep: number) => {
  const T = 2 * Math.PI, d = sweep >= 0 ? (((phi - a0) % T) + T) % T : (((a0 - phi) % T) + T) % T;
  return d <= Math.abs(sweep) + 1e-9;
};

/** Where a ray p + t·u first meets a wall (t > 1e-6): distance, unit normal at the hit, and the wall. */
function hit(p: P, u: P, walls: Wall[]): { t: number; n: P; w: Wall } | null {
  let best: { t: number; n: P; w: Wall } | null = null;
  for (const w of walls) {
    if (w.kind === 'seg') {
      const ex = w.b[0] - w.a[0], ey = w.b[1] - w.a[1], det = u[0] * -ey - u[1] * -ex;
      if (Math.abs(det) < 1e-12) continue;
      const ax = w.a[0] - p[0], ay = w.a[1] - p[1];
      const t = (ax * -ey - ay * -ex) / det, s = (u[0] * ay - u[1] * ax) / det;
      if (t > 1e-6 && s >= -1e-9 && s <= 1 + 1e-9 && (!best || t < best.t)) { const L = Math.hypot(ex, ey); best = { t, n: [-ey / L, ex / L], w }; }
    } else {
      const dx = p[0] - w.c[0], dy = p[1] - w.c[1], b = u[0] * dx + u[1] * dy, cc = dx * dx + dy * dy - w.r * w.r, disc = b * b - cc;
      if (disc < 0) continue;
      for (const t of [-b - Math.sqrt(disc), -b + Math.sqrt(disc)]) {
        if (t <= 1e-6 || (best && t >= best.t)) continue;
        const hx = p[0] + t * u[0] - w.c[0], hy = p[1] + t * u[1] - w.c[1];
        if (within(Math.atan2(hy, hx), w.a0, w.sweep)) { best = { t, n: [hx / w.r, hy / w.r], w }; break; }
      }
    }
  }
  return best;
}

/**
 * Trace a ray inside the core (index n1, cladding n2) from p along unit u.
 * Returns the points of its path, how it ended and the number of reflections.
 */
export function traceFibre(walls: Wall[], p: P, u: P, n1: number, n2: number, maxHits = 400): { pts: P[]; fate: 'end' | 'escape' | 'lost'; hits: number; out: P | null } {
  const pts: P[] = [p];
  let q: P = p, d: P = u, hits = 0;
  while (hits < maxHits) {
    const h = hit(q, d, walls);
    if (!h) return { pts, fate: 'lost', hits, out: null };
    q = [q[0] + h.t * d[0], q[1] + h.t * d[1]]; pts.push(q);
    if (h.w.kind === 'seg' && h.w.end) return { pts, fate: 'end', hits, out: d };
    let n = h.n;
    if (n[0] * d[0] + n[1] * d[1] > 0) n = [-n[0], -n[1]];
    const cosi = -(n[0] * d[0] + n[1] * d[1]), sini = Math.sqrt(Math.max(0, 1 - cosi * cosi));
    if (sini * n1 / n2 < 1) {
      const r = n1 / n2, k = 1 - r * r * (1 - cosi * cosi), f = r * cosi - Math.sqrt(k);
      return { pts, fate: 'escape', hits, out: [r * d[0] + f * n[0], r * d[1] + f * n[1]] };
    }
    d = [d[0] + 2 * cosi * n[0], d[1] + 2 * cosi * n[1]];
    hits++;
  }
  return { pts, fate: 'lost', hits, out: null };
}
