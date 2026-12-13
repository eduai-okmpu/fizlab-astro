/** 7.3-5 Distance (path length) and displacement on a street grid. */
export type Pt = [number, number];

/** Length of the path along all its pieces. */
export function pathLength(pts: Pt[]): number {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return s;
}

/** Size of the displacement: straight line from the first point to the last. */
export function displacement(pts: Pt[]): number {
  if (pts.length < 2) return 0;
  const a = pts[0], b = pts[pts.length - 1];
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

/** Two crossings are neighbours when they are one block apart along a street. */
export const neighbours = (a: Pt, b: Pt): boolean => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
