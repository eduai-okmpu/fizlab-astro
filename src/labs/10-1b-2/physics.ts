/** 10.1B-2 A ball launched from ground level at angle α: range against angle, with and without air resistance. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Drag constant k = ρC·S/(2m) of a light ball (tennis-ball size), 1/m. */
export const K_AIR = 0.02;
/** Degrees to radians. */
export const rad = (deg: number): number => (deg * Math.PI) / 180;

/** Range on level ground without air: L = v0² sin 2α / g. */
export const range = (v0: number, deg: number, g = G): number => (v0 * v0 * Math.sin(2 * rad(deg))) / g;
/** Flight time without air: t = 2 v0 sin α / g. */
export const flightTime = (v0: number, deg: number, g = G): number => (2 * v0 * Math.sin(rad(deg))) / g;
/** Greatest height without air: H = v0² sin²α / (2g). */
export const maxHeight = (v0: number, deg: number, g = G): number => (v0 * Math.sin(rad(deg))) ** 2 / (2 * g);
/** Launch speed from a measured range: v0 = √(gL / sin 2α). */
export const speedFrom = (L: number, deg: number, g = G): number => Math.sqrt((g * L) / Math.sin(2 * rad(deg)));

/**
 * Flight with quadratic air drag a = −k|v|v − g (k = 0 gives the ideal parabola),
 * stepped with small time steps. Returns the path points [t, x, y], the range and the time.
 */
export function fly(v0: number, deg: number, k = 0, g = G, dt = 0.002) {
  let x = 0, y = 0, vx = v0 * Math.cos(rad(deg)), vy = v0 * Math.sin(rad(deg)), t = 0;
  const pts: [number, number, number][] = [[0, 0, 0]];
  for (let i = 0; i < 200000; i++) {
    const acc = (ux: number, uy: number): [number, number] => { const s = Math.hypot(ux, uy); return [-k * s * ux, -k * s * uy - g]; };
    // midpoint (RK2) step
    const [ax1, ay1] = acc(vx, vy);
    const mx = vx + ax1 * dt / 2, my = vy + ay1 * dt / 2;
    const [ax2, ay2] = acc(mx, my);
    const nx = x + mx * dt, ny = y + my * dt;
    vx += ax2 * dt; vy += ay2 * dt;
    if (ny < 0 && t > 0) { const f = y / (y - ny); x += (nx - x) * f; t += dt * f; pts.push([t, x, 0]); break; }
    x = nx; y = ny; t += dt;
    if (i % 10 === 0) pts.push([t, x, y]);
  }
  return { pts, range: x, time: t };
}

/** The launch angle (deg, step 0.5°) giving the greatest range for a given drag. */
export function bestAngle(v0: number, k = 0): number {
  let best = 45, L = -1;
  for (let a = 20; a <= 50; a += 0.5) { const r = fly(v0, a, k, G, 0.004).range; if (r > L) { L = r; best = a; } }
  return best;
}
