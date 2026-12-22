/** 9.2A-8 Artificial satellites: a body launched horizontally at height h; the orbit depends on the speed (v₁ = √(GM/(R + h)), v₂ = √2·v₁). */

/** Gravitational parameter of the Earth GM, m³/s². */
export const GM = 3.986e14;
/** Radius of the Earth, m. */
export const R_E = 6.371e6;
/** Speeds closer than this (m/s) to v₁ or v₂ count as a circle or a parabola. */
export const TOL = 50;

export type Shape = 'crash' | 'ellipse' | 'circle' | 'escape';

/** First cosmic velocity at height h (m): v₁ = √(GM/(R + h)). */
export const v1 = (h: number): number => Math.sqrt(GM / (R_E + h));
/** Second cosmic (escape) velocity at height h: v₂ = √(2GM/(R + h)). */
export const v2 = (h: number): number => Math.sqrt((2 * GM) / (R_E + h));
/** Period of an orbit with semi-major axis a (m): T = 2π√(a³/GM). */
export const period = (a: number): number => 2 * Math.PI * Math.sqrt((a * a * a) / GM);
/** Period of a circular orbit at height h: T = 2π(R + h)/v₁. */
export const circlePeriod = (h: number): number => (2 * Math.PI * (R_E + h)) / v1(h);

/** Orbit of a horizontal launch at height h with speed v: semi-major axis a, eccentricity e, nearest and farthest distances from the centre (m). */
export function orbit(h: number, v: number): { a: number; e: number; rMin: number; rMax: number } {
  const r0 = R_E + h, eps = (v * v) / 2 - GM / r0, e = Math.abs((r0 * v * v) / GM - 1);
  if (eps >= 0) return { a: Infinity, e, rMin: r0, rMax: Infinity };
  const a = -GM / (2 * eps), other = 2 * a - r0;
  return { a, e, rMin: Math.min(r0, other), rMax: Math.max(r0, other) };
}

/** Kind of path: falls back to the Earth, ellipse, circle, or escapes (parabola or hyperbola). */
export function shape(h: number, v: number): Shape {
  if (v >= v2(h) - TOL) return 'escape';
  if (Math.abs(v - v1(h)) <= TOL) return 'circle';
  return orbit(h, v).rMin < R_E ? 'crash' : 'ellipse';
}

/** One RK4 step of the motion in the Earth's field: state [x, y, vx, vy] (m, m/s), time step dt (s). */
export function step(s: [number, number, number, number], dt: number): [number, number, number, number] {
  const f = (q: number[]) => { const r3 = Math.hypot(q[0], q[1]) ** 3; return [q[2], q[3], (-GM * q[0]) / r3, (-GM * q[1]) / r3]; };
  const k1 = f(s), k2 = f(s.map((v, i) => v + (dt / 2) * k1[i])), k3 = f(s.map((v, i) => v + (dt / 2) * k2[i])), k4 = f(s.map((v, i) => v + dt * k3[i]));
  return s.map((v, i) => v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) as [number, number, number, number];
}
/** Orbital speed from a measured period of a circular orbit at height h (m): v = 2π(R + h)/T. */
export const speedFromPeriod = (h: number, T: number): number => (2 * Math.PI * (R_E + h)) / T;
/** A clock reading rounded to whole divisions of size div (same units as t). */
export const clockReading = (t: number, div = 1): number => Math.round(t / div) * div;
