/** 10.1C-7 The parallel axis theorem: a rod (or disc) swings about axes at distance d from its centre of mass; I = Ic + md² is found from the period. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;

/** Bodies: mass kg, size m (rod length or disc radius), Ic about the centre, hole distances d, m. */
export const BODIES = [
  { id: 'rod', kk: 'Металл сызғыш (l = 1 м)', en: 'Metal bar (l = 1 m)', m: 0.40, size: 1.0, Ic: (0.40 * 1.0 * 1.0) / 12, holes: [0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45] },
  { id: 'disc', kk: 'Диск (R = 15 см)', en: 'Disc (R = 15 cm)', m: 1.0, size: 0.15, Ic: (1.0 * 0.15 * 0.15) / 2, holes: [0.03, 0.06, 0.09, 0.12] },
];

/** Moment of inertia of a thin rod about its centre: Ic = ml²/12. */
export const rodIc = (m: number, l: number): number => (m * l * l) / 12;
/** Moment of inertia of a uniform disc about its centre: Ic = mR²/2. */
export const discIc = (m: number, R: number): number => (m * R * R) / 2;
/** Steiner's (parallel axis) theorem: I = Ic + md². */
export const steiner = (Ic: number, m: number, d: number): number => Ic + m * d * d;
/** Period of a physical pendulum for small swings: T = 2π√(I/(mgd)). */
export const period = (I: number, m: number, d: number, g = G): number => 2 * Math.PI * Math.sqrt(I / (m * g * d));
/** Moment of inertia about the pivot from the period: I = T²mgd/(4π²). */
export const inertiaFrom = (T: number, m: number, d: number, g = G): number => (T * T * m * g * d) / (4 * Math.PI * Math.PI);
/** Least-squares straight line y = a·x + b through the points. */
export function fitLine(pts: [number, number][]): { a: number; b: number } {
  const n = pts.length;
  if (n < 2) return { a: 0, b: n ? pts[0][1] : 0 };
  const sx = pts.reduce((s, p) => s + p[0], 0), sy = pts.reduce((s, p) => s + p[1], 0);
  const sxx = pts.reduce((s, p) => s + p[0] * p[0], 0), sxy = pts.reduce((s, p) => s + p[0] * p[1], 0);
  const den = n * sxx - sx * sx;
  if (Math.abs(den) < 1e-15) return { a: 0, b: sy / n };
  const a = (n * sxy - sx * sy) / den;
  return { a, b: (sy - a * sx) / n };
}
/** The distance d (m) that gives the shortest period: d = √(Ic/m). */
export const fastestD = (Ic: number, m: number): number => Math.sqrt(Ic / m);
