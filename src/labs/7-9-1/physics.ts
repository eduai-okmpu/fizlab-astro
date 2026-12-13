/** 7.9-1 Centre of mass of a flat plate: area-weighted centroid of a polygon; a plate hung from a pin turns until its centre of mass is right under the pin. */
export type P = [number, number];

export interface Shape { key: string; pts: P[]; holes: P[] }

/** Shapes in cm, x to the right, y upward from the bottom-left corner. */
export const SHAPES: Shape[] = [
  { key: 'L', pts: [[0, 0], [12, 0], [12, 4], [4, 4], [4, 14], [0, 14]], holes: [[1, 13], [11, 1], [3, 7]] },
  { key: 'tri', pts: [[0, 0], [14, 0], [4, 12]], holes: [[1.5, 0.8], [12.3, 0.8], [4, 10.6]] },
  { key: 'plate', pts: [[0, 0], [13, 0], [15, 7], [7, 13], [1, 9]], holes: [[1, 1], [13.8, 6.4], [7, 11.8]] },
];

/** Signed area (positive when the points go anticlockwise). */
export function area(pts: P[]): number {
  let s = 0;
  for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; s += x1 * y2 - x2 * y1; }
  return s / 2;
}

/** Centre of mass of a uniform flat plate. */
export function centroid(pts: P[]): P {
  let cx = 0, cy = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length], k = x1 * y2 - x2 * y1;
    cx += (x1 + x2) * k; cy += (y1 + y2) * k;
  }
  const a = area(pts);
  return [cx / (6 * a), cy / (6 * a)];
}

/**
 * The angle (radians) to turn the plate, drawn with y downward, so that the centre of mass
 * hangs straight below the pin at `hole`.
 */
export function hangAngle(hole: P, c: P): number {
  const vx = c[0] - hole[0], vy = -(c[1] - hole[1]);
  return Math.PI / 2 - Math.atan2(vy, vx);
}

/** Where two lines cross; each line is given by two points. Null if parallel. */
export function cross(a1: P, a2: P, b1: P, b2: P): P | null {
  const d = (a2[0] - a1[0]) * (b2[1] - b1[1]) - (a2[1] - a1[1]) * (b2[0] - b1[0]);
  if (Math.abs(d) < 1e-12) return null;
  const t = ((b1[0] - a1[0]) * (b2[1] - b1[1]) - (b1[1] - a1[1]) * (b2[0] - b1[0])) / d;
  return [a1[0] + t * (a2[0] - a1[0]), a1[1] + t * (a2[1] - a1[1])];
}
