/** 8.7-5 The image in a plane mirror: as far behind the mirror as the object is in front, the same size. Mirror along x = 0. */

/** Image of the point (x, y) in a mirror lying along x = 0. */
export const imageOf = (x: number, y: number): [number, number] => [-x, y];

/** Point on the mirror (x = 0) where light from the object (x, y) reflects into the eye (ex, ey); both in front (x > 0). */
export function bouncePoint(x: number, y: number, ex: number, ey: number): [number, number] {
  const [ix, iy] = imageOf(x, y), t = (0 - ix) / (ex - ix);
  return [0, iy + (ey - iy) * t];
}

/** Angles of incidence and reflection, degrees, at the bounce point for that object and eye. */
export function angles(x: number, y: number, ex: number, ey: number): [number, number] {
  const [, by] = bouncePoint(x, y, ex, ey);
  const a = (Math.atan2(Math.abs(y - by), x) * 180) / Math.PI, b = (Math.atan2(Math.abs(ey - by), ex) * 180) / Math.PI;
  return [a, b];
}

/** Angle, degrees, at the eye (ex, ey) between the directions to the points p and q (all in front-of-mirror coordinates, behind the mirror x < 0): the parallax between them. */
export function parallax(ex: number, ey: number, p: [number, number], q: [number, number]): number {
  const a = Math.atan2(p[1] - ey, p[0] - ex), b = Math.atan2(q[1] - ey, q[0] - ex);
  let d = ((a - b) * 180) / Math.PI;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}
