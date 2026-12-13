/** 7.7-1 Work from a force–displacement graph: the work is the area under the graph. */
export type Pt = [number, number]; // [x in m, F in N]
export type Kind = 'const' | 'rise' | 'step' | 'fall';

/** The graph of F against x for a pull of length s. */
export function profile(kind: Kind, s: number, F1: number, F2: number): Pt[] {
  if (kind === 'const') return [[0, F1], [s, F1]];
  if (kind === 'rise') return [[0, 0], [s, F1]];
  if (kind === 'step') return [[0, F1], [s / 2, F1], [s / 2, F2], [s, F2]];
  return [[0, F1], [s / 2, F1], [s, 0]];
}

/** Area under a broken-line graph (sum of trapezoids), J. */
export function area(pts: Pt[]): number {
  let A = 0;
  for (let i = 1; i < pts.length; i++) A += ((pts[i][0] - pts[i - 1][0]) * (pts[i][1] + pts[i - 1][1])) / 2;
  return A;
}

/** Force at position x (straight lines between the points; after a jump, the later value). */
export function forceAt(pts: Pt[], x: number): number {
  for (let i = pts.length - 1; i > 0; i--) {
    const [x0, f0] = pts[i - 1], [x1, f1] = pts[i];
    if (x >= x0 && x <= x1 && x1 > x0) return f0 + ((f1 - f0) * (x - x0)) / (x1 - x0);
  }
  return x <= pts[0][0] ? pts[0][1] : pts[pts.length - 1][1];
}

/** The graph cut at x (to shade the work done so far). */
export function upTo(pts: Pt[], x: number): Pt[] {
  const out: Pt[] = [];
  for (const p of pts) if (p[0] <= x) out.push(p);
  out.push([x, forceAt(pts, x)]);
  return out;
}
