/** 8.7-4 Two mirrors at an angle (the heart of a kaleidoscope): the object and its images make a symmetric pattern. */
export const RAD = Math.PI / 180;
/** Mirror angles (degrees) for which 360/θ is an even whole number. */
export const ANGLES = [90, 60, 45, 36, 30] as const;

/** Number of images in two mirrors at θ degrees: N = 360/θ − 1. */
export const imageCount = (theta: number): number => Math.round(360 / theta) - 1;

/** Point (x, y) reflected in the line through the origin at angle phi (rad). */
export function reflectPt(x: number, y: number, phi: number): [number, number] {
  const c = Math.cos(2 * phi), s = Math.sin(2 * phi);
  return [x * c + y * s, x * s - y * c];
}

/** An image: where it is and the mirrors (0: along the x axis, 1: at angle θ) in the order the light meets them. */
export interface Img { x: number; y: number; seq: (0 | 1)[] }

/** All images of a point between two mirrors through the origin, at angles 0 and θ (degrees). */
export function images(x: number, y: number, theta: number): Img[] {
  const lines = [0, theta * RAD], out: Img[] = [], queue: Img[] = [{ x, y, seq: [] }];
  const seen = (p: [number, number]) => Math.hypot(p[0] - x, p[1] - y) < 1e-6 * (1 + Math.hypot(x, y)) || out.some((q) => Math.hypot(q.x - p[0], q.y - p[1]) < 1e-6 * (1 + Math.hypot(x, y)));
  while (queue.length && out.length < 40) {
    const cur = queue.shift()!;
    for (const m of [0, 1] as const) {
      if (cur.seq.length && cur.seq[cur.seq.length - 1] === m) continue;
      const p = reflectPt(cur.x, cur.y, lines[m]);
      if (seen(p)) continue;
      const im = { x: p[0], y: p[1], seq: [...cur.seq, m] };
      out.push(im); queue.push(im);
    }
  }
  return out;
}

/**
 * Path of light from the object P to the eye E that makes image `im`, found by unfolding:
 * aim from the eye at the image, then fold back at each mirror. Mirrors are `len` long from the origin.
 * Returns the points from P to E, or null if a bounce would fall off a mirror.
 */
export function rayPath(P: [number, number], E: [number, number], im: Img, theta: number, len: number): [number, number][] | null {
  const lines = [0, theta * RAD];
  const imgs: [number, number][] = [P];
  for (const m of im.seq) { const q = imgs[imgs.length - 1]; imgs.push(reflectPt(q[0], q[1], lines[m])); }
  const pts: [number, number][] = [E];
  let from = E;
  for (let k = im.seq.length - 1; k >= 0; k--) {
    const target = imgs[k + 1], phi = lines[im.seq[k]], ux = Math.cos(phi), uy = Math.sin(phi);
    const dx = target[0] - from[0], dy = target[1] - from[1], den = dx * uy - dy * ux;
    if (Math.abs(den) < 1e-12) return null;
    const t = (-from[0] * uy + from[1] * ux) / den, s = (-from[0] * dy + from[1] * dx) / den;
    if (t <= 0 || t >= 1 || s < 0 || s > len) return null;
    from = [from[0] + dx * t, from[1] + dy * t];
    pts.push(from);
  }
  pts.push(P);
  return pts.reverse();
}
