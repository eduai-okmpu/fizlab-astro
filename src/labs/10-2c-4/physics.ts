/**
 * 10.2C-4 Work done by a gas is the area under its curve on the p–V diagram.
 * Volumes in litres and pressures in kilopascals: 1 kPa·L = 1 J.
 */
export const GAMMA = 1.4; // air, adiabatic exponent

export type Proc = 'p' | 'T' | 'L' | 'S';
export interface Path { proc: Proc; V1: number; V2: number; p1: number; p2: number }

/** Pressure, kPa, at volume V (L) along the path from (V1, p1). */
export function pAt(o: Path, V: number): number {
  if (o.proc === 'p') return o.p1;
  if (o.proc === 'T') return (o.p1 * o.V1) / V;
  if (o.proc === 'S') return o.p1 * (o.V1 / V) ** GAMMA;
  return o.V2 === o.V1 ? o.p1 : o.p1 + ((o.p2 - o.p1) * (V - o.V1)) / (o.V2 - o.V1);
}

/** Final pressure, kPa: set by the process (only the linear path takes p2 as given). */
export const endPressure = (o: Path): number => pAt(o, o.V2);

/** Exact work of the gas, J (positive on expansion, negative on compression). */
export function work(o: Path): number {
  const { V1, V2, p1 } = o;
  if (o.proc === 'p') return p1 * (V2 - V1);
  if (o.proc === 'T') return p1 * V1 * Math.log(V2 / V1);
  if (o.proc === 'S') return (p1 * V1 - endPressure(o) * V2) / (GAMMA - 1);
  return ((p1 + o.p2) / 2) * (V2 - V1);
}

/** Area under the path by the trapezium rule with n strips (what counting cells approximates), J. */
export function areaNumeric(o: Path, n = 400): number {
  let s = 0;
  const h = (o.V2 - o.V1) / n;
  for (let i = 0; i < n; i++) s += ((pAt(o, o.V1 + i * h) + pAt(o, o.V1 + (i + 1) * h)) / 2) * h;
  return s;
}

/** Highest pressure on the path, kPa. */
export const maxPressure = (o: Path): number => Math.max(o.p1, endPressure(o));

/** Work as the sum of trapezium strips under measured points (V in L, p in kPa, in the order taken), J. */
export function trapezoid(pts: [number, number][]): number {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += ((pts[i][1] + pts[i - 1][1]) / 2) * (pts[i][0] - pts[i - 1][0]);
  return s;
}

/** Scales of the manometer (kPa) and of the volume scale on the cylinder (L). */
export const GAUGE = { max: 400, minor: 5, major: 50 };
export const VSCALE = { max: 8, minor: 0.1, major: 1 };
