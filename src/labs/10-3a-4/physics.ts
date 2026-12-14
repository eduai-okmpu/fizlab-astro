/**
 * 10.3A-4 Gauss's theorem: the flux of E through any closed surface equals
 * the enclosed charge divided by ε₀, Φ = q_enc/ε₀. The charges lie in the
 * plane through the centre of a sphere (radius R) or a cube (half side R).
 */
export const EPS0 = 8.8541878128e-12; // F/m
export const K = 1 / (4 * Math.PI * EPS0);

export type Shape = 'sphere' | 'cube';
export interface Q { x: number; y: number; q: number } // m, m, C

/** Signed distance from the surface: negative inside, positive outside (m). */
export function gap(shape: Shape, cx: number, cy: number, R: number, x: number, y: number): number {
  if (shape === 'sphere') return Math.hypot(x - cx, y - cy) - R;
  const dx = Math.abs(x - cx) - R, dy = Math.abs(y - cy) - R;
  return dx > 0 || dy > 0 ? Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) : Math.max(dx, dy);
}

export const inside = (shape: Shape, cx: number, cy: number, R: number, x: number, y: number) => gap(shape, cx, cy, R, x, y) < 0;

/** Charge inside the surface, C. */
export const enclosed = (cs: Q[], shape: Shape, cx: number, cy: number, R: number) =>
  cs.reduce((s, c) => s + (inside(shape, cx, cy, R, c.x, c.y) ? c.q : 0), 0);

/** Flux from Gauss's theorem, V·m. */
export const flux = (cs: Q[], shape: Shape, cx: number, cy: number, R: number) => enclosed(cs, shape, cx, cy, R) / EPS0;

/** E at a point (x, y, z) of space from the charges in the plane z = 0, V/m. */
export function field3(cs: Q[], x: number, y: number, z: number): [number, number, number] {
  let ex = 0, ey = 0, ez = 0;
  for (const c of cs) {
    const dx = x - c.x, dy = y - c.y, r = Math.hypot(dx, dy, z), e = (K * c.q) / (r * r * r);
    ex += e * dx; ey += e * dy; ez += e * z;
  }
  return [ex, ey, ez];
}

/** The same flux found by adding E·n dA over the surface (midpoint rule, n cells per unit), V·m. */
export function fluxNumeric(cs: Q[], shape: Shape, cx: number, cy: number, R: number, n = 200): number {
  let s = 0;
  if (shape === 'sphere') {
    const du = 2 / n, dp = Math.PI / n;
    for (let i = 0; i < n; i++) {
      const u = -1 + (i + 0.5) * du, sn = Math.sqrt(1 - u * u);
      for (let j = 0; j < 2 * n; j++) {
        const p = (j + 0.5) * dp, nx = sn * Math.cos(p), ny = sn * Math.sin(p);
        const [ex, ey, ez] = field3(cs, cx + R * nx, cy + R * ny, R * u);
        s += (ex * nx + ey * ny + ez * u) * R * R * du * dp;
      }
    }
    return s;
  }
  const h = (2 * R) / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const a = -R + (i + 0.5) * h, b = -R + (j + 0.5) * h;
    for (const sg of [1, -1]) {
      s += sg * field3(cs, cx + sg * R, cy + a, b)[0] * h * h;
      s += sg * field3(cs, cx + a, cy + sg * R, b)[1] * h * h;
      s += sg * field3(cs, cx + a, cy + b, sg * R)[2] * h * h;
    }
  }
  return s;
}

/** ε₀ from a measured flux and the enclosed charge. */
export const eps0From = (qEnc: number, phi: number) => qEnc / phi;
