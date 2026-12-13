/** 7.7-2 Work of gravity and of friction along different paths. Points are [x, y] in metres. */
export type Pt = [number, number];
export const G = 9.8;

export const pathLength = (pts: Pt[]): number => {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return L;
};

/** Point at distance l along the path. */
export function pointAt(pts: Pt[], l: number): Pt {
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (l <= d || i === pts.length - 1) {
      const k = d === 0 ? 0 : Math.min(1, l / d);
      return [pts[i - 1][0] + k * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + k * (pts[i][1] - pts[i - 1][1])];
    }
    l -= d;
  }
  return pts[pts.length - 1];
}

/** Work of gravity: depends only on the start and end heights, A = mg(h₁ − h₂). */
export const gravityWork = (m: number, pts: Pt[]): number => m * G * (pts[0][1] - pts[pts.length - 1][1]);

/** Work of friction on a flat table: always negative, A = −F·L. */
export const frictionWork = (F: number, pts: Pt[]): number => -F * pathLength(pts);

export const MASS = 0.5; // kg
export const MU = 0.4;

export const GRAVITY_PATHS: { key: string; pts: Pt[] }[] = [
  { key: 'vertical', pts: [[0, 0.5], [0, 0]] },
  { key: 'steep', pts: [[0, 0.5], [0.5, 0]] },
  { key: 'gentle', pts: [[0, 0.5], [0.866, 0]] },
  { key: 'stairs', pts: [[0, 0.5], [0, 0.25], [0.3, 0.25], [0.3, 0]] },
  { key: 'back', pts: [[0, 0.5], [0, 0], [0, 0.5]] },
];

export const TABLE_PATHS: { key: string; pts: Pt[] }[] = [
  { key: 'straight', pts: [[0, 0], [0.8, 0]] },
  { key: 'corner', pts: [[0, 0], [0, 0.2], [0.8, 0.2], [0.8, 0]] },
  { key: 'zigzag', pts: [[0, 0], [0.2, 0.3], [0.4, 0], [0.6, 0.3], [0.8, 0]] },
  { key: 'back', pts: [[0, 0], [0.8, 0], [0, 0]] },
];
