/**
 * Batch G (grade 10 mechanics): drawing helpers shared by these labs.
 * Pure drawing, no state.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;
export type Pt = [number, number];

/**
 * A flat spring balance lying along direction `a` (radians, canvas angle):
 * its hook is at (x, y) and its body points away from the hook. The body is
 * fixed at the far end, so the pointer moves towards the hook as F grows.
 * Numbers stay upright whatever the angle.
 */
export function flatDyn(c: C2, x: number, y: number, a: number, F: number, o: {
  max: number; minor: number; major: number; len?: number; fmt: (v: number) => string; unit?: string;
}) {
  const len = o.len ?? 160, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  const P = (d: number, s: number): Pt => [x + ux * d + nx * s, y + uy * d + ny * s];
  const start = 28, end = start + len + 36, d0 = start + 18 + len, px = len / o.max;
  const poly = (pts: Pt[], fill: string, stroke: string | null) => {
    c.beginPath(); pts.forEach(([X, Y], i) => (i ? c.lineTo(X, Y) : c.moveTo(X, Y))); c.closePath();
    c.fillStyle = fill; c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.6; c.stroke(); }
  };
  kit.line(c, x, y, ...P(start + 6, 0), D.metalDark, 2);
  kit.circle(c, x, y, 4, '#fff', D.metalDark, 2);
  poly([P(start, -16), P(end, -16), P(end, 16), P(start, 16)], '#f2f3f6', D.line);
  poly([P(start + 10, -11), P(end - 8, -11), P(end - 8, 3), P(start + 10, 3)], '#fff', null);
  const dp = d0 - Math.min(F, o.max * 1.03) * px;
  kit.spring(c, ...P(dp, -4), ...P(end - 10, -4), 9, 6, '#adb5bd');
  const n = Math.round(o.max / o.minor);
  for (let i = 0; i <= n; i++) {
    const v = i * o.minor, d = d0 - v * px;
    const maj = Math.abs(v / o.major - Math.round(v / o.major)) < 1e-6;
    const mid = !maj && Math.abs((2 * v) / o.major - Math.round((2 * v) / o.major)) < 1e-6;
    const L = maj ? 9 : mid ? 6 : 4;
    kit.line(c, ...P(d, 3), ...P(d, 3 - L), D.line, 1);
    if (maj) kit.txt(c, o.fmt(v), ...P(d, 10), { size: 9, color: D.mute });
  }
  const [tx, ty] = P(dp, 4);
  c.fillStyle = D.red; c.beginPath(); c.moveTo(...P(dp, 3)); c.lineTo(...P(dp - 4, -6)); c.lineTo(...P(dp + 4, -6)); c.closePath(); c.fill();
  kit.line(c, tx, ty, ...P(start + 6, 0), D.red, 1);
  const [ex, ey] = P(end + 9, 0);
  kit.line(c, ...P(end, 0), ex, ey, D.metalDark, 2);
  kit.circle(c, ex, ey, 5, '#fff', D.metalDark, 2);
  if (o.unit) kit.txt(c, o.unit, ...P(end - 18, 10), { size: 9, color: D.mute });
  return { far: [ex, ey] as Pt, pointer: P(dp, -2), at: P };
}

/**
 * An inclined board: lower end at (xb, yb) on the floor, rising to the left
 * at angle a (rad) over L px. Returns a point at distance s px from the top
 * along the surface and `up` px above it, plus the top point.
 */
export function incline(c: C2, xb: number, yb: number, L: number, a: number, o: { t?: number; color?: string; marks?: number; label?: string } = {}) {
  const t = o.t ?? 12, cs = Math.cos(a), sn = Math.sin(a);
  const top: Pt = [xb - L * cs, yb - L * sn];
  const at = (s: number, up = 0): Pt => [top[0] + cs * s + sn * up, top[1] + sn * s - cs * up];
  const q = [at(0), at(L), at(L, -t), at(0, -t)];
  kit.box(c, top[0] - 26, yb - 4, 34, 8, D.metalDark, null, 2);
  kit.box(c, top[0] - 12, at(0, -t)[1], 8, yb - at(0, -t)[1], '#868e96', null, 1);
  c.beginPath(); q.forEach(([X, Y], i) => (i ? c.lineTo(X, Y) : c.moveTo(X, Y))); c.closePath();
  c.fillStyle = o.color ?? D.wood; c.fill(); c.strokeStyle = D.woodDark; c.lineWidth = 1.5; c.stroke();
  if (o.marks) for (let s = 0; s <= L + 0.5; s += o.marks) kit.line(c, ...at(s), ...at(s, -5), D.woodDark, 1);
  // angle arc at the lower end
  c.strokeStyle = D.ac; c.lineWidth = 1.3; c.beginPath(); c.arc(xb, yb, 54, Math.PI, Math.PI + a, false); c.stroke();
  if (o.label) kit.txt(c, o.label, xb - 72, yb - 12 - 10 * Math.min(1, a * 3), { size: 12, color: D.ac, align: 'right' });
  return { at, top };
}

/** Draws something tilted by angle a about the point (x, y): fn paints with (0, 0) at that point and +x along the slope. */
export function tilted(c: C2, x: number, y: number, a: number, fn: () => void) {
  c.save(); c.translate(x, y); c.rotate(a); fn(); c.restore();
}

/** A stand with a horizontal arm: post at x from the floor y up to top, arm to the right by `arm` px. */
export function stand(c: C2, x: number, floor: number, top: number, arm: number) {
  kit.box(c, x - 40, floor - 10, 110, 10, D.metalDark, null, 2);
  kit.box(c, x - 4, top, 8, floor - top - 10, '#adb5bd', D.metalDark, 2);
  kit.box(c, x - 4, top, arm + 8, 8, '#adb5bd', D.metalDark, 2);
}

/** A rotating marker on an ellipse: a disc of radii rx, ry centred at (x, y), seen from the side. */
export function discSide(c: C2, x: number, y: number, rx: number, ry: number, fill = '#e9ecef', thick = 10) {
  c.fillStyle = '#ced4da'; c.beginPath(); c.ellipse(x, y + thick, rx, ry, 0, 0, Math.PI * 2); c.fill();
  c.fillRect(x - rx, y, 2 * rx, thick);
  c.fillStyle = fill; c.strokeStyle = D.line; c.lineWidth = 1.5;
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke();
}
