/** 8.7-3 A periscope: two plane mirrors turn a ray twice; tracing rays through mirror segments. */
export const RAD = Math.PI / 180;

/** A flat segment: a mirror reflects, a wall absorbs. */
export interface Seg { x1: number; y1: number; x2: number; y2: number; mirror: boolean }

/** Direction after reflection from a mirror line at angle phi (rad) to the x axis. */
export function reflectDir(dx: number, dy: number, phi: number): [number, number] {
  const ux = Math.cos(phi), uy = Math.sin(phi), k = 2 * (dx * ux + dy * uy);
  return [k * ux - dx, k * uy - dy];
}

/** Angle of incidence, degrees, of a ray (dx, dy) on a mirror line at angle phi. */
export function incidence(dx: number, dy: number, phi: number): number {
  const L = Math.hypot(dx, dy), s = Math.abs(dx * Math.cos(phi) + dy * Math.sin(phi)) / L;
  return 90 - Math.acos(Math.min(1, s)) / RAD;
}

/** Follows a ray from (x, y) along (dx, dy) through segments; returns the points of the path, the end direction and the mirror angles of incidence. */
export function trace(x: number, y: number, dx: number, dy: number, segs: Seg[], far = 2000, maxHits = 8) {
  const pts: [number, number][] = [[x, y]], angles: number[] = [];
  let stopped = false;
  for (let k = 0; k < maxHits; k++) {
    let best = far, hit: Seg | null = null;
    for (const s of segs) {
      const ex = s.x2 - s.x1, ey = s.y2 - s.y1, den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-12) continue;
      const t = ((s.x1 - x) * ey - (s.y1 - y) * ex) / den, u = ((s.x1 - x) * dy - (s.y1 - y) * dx) / den;
      if (t > 1e-6 && u >= 0 && u <= 1 && t < best) { best = t; hit = s; }
    }
    x += dx * best; y += dy * best; pts.push([x, y]);
    if (!hit) break;
    if (!hit.mirror) { stopped = true; break; }
    const phi = Math.atan2(hit.y2 - hit.y1, hit.x2 - hit.x1);
    angles.push(incidence(dx, dy, phi));
    [dx, dy] = reflectDir(dx, dy, phi);
  }
  return { pts, dir: [dx, dy] as [number, number], angles, stopped };
}

/** Angle by which two mirrors turn a ray in total, degrees: twice the angle between the mirrors. */
export const turnByTwo = (phi1: number, phi2: number): number => (2 * Math.abs(phi1 - phi2)) % 360;

/** Elevation, degrees, of the ray leaving a periscope (up positive) for a horizontal ray coming in, with mirror tilts p1 (top) and p2 (bottom) to the horizontal: 2(p1 − p2). */
export const deviation = (p1: number, p2: number): number => 2 * (p1 - p2);

/** Elevation, degrees, of a direction (dx, dy) on the canvas (y down) travelling to the left: up positive. */
export const elevation = (dx: number, dy: number): number => Math.atan2(-dy, -dx) / RAD;
