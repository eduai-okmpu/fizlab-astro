/**
 * Quality pass, worker K (grade 10: magnetic field and induction): a ring
 * current drawn in perspective with its direction, a framed panel with a
 * title, a digital timer, a data-logger graph window and a cylinder magnet.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** A light panel with a title at its top-left, for grouping a part of the scene. */
export function panel(c: C2, x: number, y: number, w: number, h: number, title = '') {
  kit.box(c, x, y, w, h, '#fafbfc', D.rule, 8);
  if (title) kit.txt(c, title, x + 10, y + 14, { size: 12, weight: 600, align: 'left', color: D.mute });
}

/**
 * A current loop seen slightly from above: an ellipse round (cx, cy) with an
 * arrowhead on its front (lower) arc. dir = +1: the front arrow points right
 * (anticlockwise seen from above, field up); −1: left. `a` is the opacity.
 */
export function ringCurrent(c: C2, cx: number, cy: number, rx: number, ry: number, dir: 1 | -1, a = 1, color: string = D.red, lw = 2) {
  if (a <= 0.02) return;
  c.save(); c.globalAlpha = Math.min(1, a);
  c.strokeStyle = color; c.lineWidth = lw;
  c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.stroke();
  const x = cx, y = cy + ry, s = dir * Math.max(5, lw * 3);
  c.fillStyle = color; c.beginPath();
  c.moveTo(x + s, y); c.lineTo(x - s * 0.6, y - s * 0.55 * dir); c.lineTo(x - s * 0.6, y + s * 0.55 * dir); c.closePath(); c.fill();
  c.restore();
}

/** A digital timer (light gates' stopwatch): a case, a title, a display with seconds. */
export function timerBox(c: C2, x: number, y: number, w: number, title: string, text: string, unit: string, running: boolean) {
  kit.box(c, x, y, w, 92, '#e9eaee', D.line, 8);
  kit.txt(c, title, x + w / 2, y + 14, { size: 11, color: D.mute });
  kit.box(c, x + 12, y + 26, w - 24, 44, '#dfe8d8', D.line, 4);
  kit.txt(c, text, x + w - 48, y + 49, { size: 26, weight: 600, align: 'right', color: running ? '#8a2a1f' : '#1f3b2a' });
  kit.txt(c, unit, x + w - 20, y + 51, { size: 13, align: 'right', color: '#1f3b2a' });
  kit.circle(c, x + 22, y + 80, 4, running ? D.red : '#9aa0ab', null);
  for (const k of [0, 1]) kit.circle(c, x + w - 40 + k * 20, y + 80, 5, '#c9ccd3', D.ink, 1.2);
}

/** Graph window geometry: the box and its ranges. */
export interface Win { x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number }
export const wx = (p: Win, v: number) => p.x + ((v - p.x0) / (p.x1 - p.x0)) * p.w;
export const wy = (p: Win, v: number) => p.y + (1 - (v - p.y0) / (p.y1 - p.y0)) * p.h;

/** A round step (1, 2 or 5 × 10ⁿ) giving about n intervals over a span. */
export function niceStep(span: number, n = 5): number {
  const raw = span / n, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
}

/** Axes with a grid and numbered ticks for a graph window (works for negative y too). */
export function axes(c: C2, p: Win, o: { xl: string; yl: string; lang: kit.Lang; dx?: number; dy?: number }) {
  kit.box(c, p.x, p.y, p.w, p.h, '#fff', D.rule, 2);
  const dx = o.dx ?? niceStep(p.x1 - p.x0), dy = o.dy ?? niceStep(p.y1 - p.y0, 4);
  const dig = (s: number) => Math.max(0, Math.min(3, -Math.floor(Math.log10(s) + 1e-9)));
  for (let v = Math.ceil(p.x0 / dx - 1e-9) * dx; v <= p.x1 + 1e-9; v += dx) {
    const X = wx(p, v);
    kit.line(c, X, p.y, X, p.y + p.h, '#eceef2', 1);
    kit.txt(c, kit.num(v, dig(dx), o.lang), X, p.y + p.h + 10, { size: 10, color: D.mute });
  }
  for (let v = Math.ceil(p.y0 / dy - 1e-9) * dy; v <= p.y1 + 1e-9; v += dy) {
    const Y = wy(p, v);
    kit.line(c, p.x, Y, p.x + p.w, Y, Math.abs(v) < 1e-9 ? '#9aa0ab' : '#eceef2', 1);
    kit.txt(c, kit.num(Math.abs(v) < 1e-12 ? 0 : v, dig(dy), o.lang), p.x - 5, Y, { size: 10, color: D.mute, align: 'right' });
  }
  kit.txt(c, o.xl, p.x + p.w, p.y + p.h + 24, { size: 11, align: 'right', color: D.ink });
  kit.txt(c, o.yl, p.x + 4, p.y - 9, { size: 11, align: 'left', color: D.ink });
}

/** Plots f(x) inside a window from x = a to b with n points, clipped to the window. */
export function plot(c: C2, p: Win, f: (x: number) => number, a: number, b: number, color: string, n = 400, lw = 2) {
  c.save(); c.beginPath(); c.rect(p.x, p.y, p.w, p.h); c.clip();
  c.strokeStyle = color; c.lineWidth = lw; c.beginPath();
  let pen = false;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n, y = f(x);
    if (!Number.isFinite(y)) { pen = false; continue; }
    pen ? c.lineTo(wx(p, x), wy(p, y)) : c.moveTo(wx(p, x), wy(p, y));
    pen = true;
  }
  c.stroke(); c.restore();
}

/** Plots a list of points [x, y] as a line, clipped to the window. */
export function plotPts(c: C2, p: Win, pts: [number, number][], color: string, lw = 2) {
  if (pts.length < 2) return;
  c.save(); c.beginPath(); c.rect(p.x, p.y, p.w, p.h); c.clip();
  c.strokeStyle = color; c.lineWidth = lw; c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(wx(p, x), wy(p, y)) : c.moveTo(wx(p, x), wy(p, y))));
  c.stroke(); c.restore();
}

/** A cylinder magnet standing upright, centre (x, y), size w × h; `northDown` puts the red N half at the bottom. */
export function cylMagnet(c: C2, x: number, y: number, w: number, h: number, northDown: boolean, size = 11) {
  const top = northDown ? '#3b6fd8' : D.red, bot = northDown ? D.red : '#3b6fd8';
  kit.box(c, x - w / 2, y - h / 2, w, h / 2, top, null, 2);
  kit.box(c, x - w / 2, y, w, h / 2, bot, null, 2);
  c.strokeStyle = D.ink; c.lineWidth = 1.4; c.strokeRect(x - w / 2, y - h / 2, w, h);
  kit.txt(c, northDown ? 'S' : 'N', x, y - h / 4, { size, weight: 700, color: '#fff' });
  kit.txt(c, northDown ? 'N' : 'S', x, y + h / 4, { size, weight: 700, color: '#fff' });
}

/**
 * Field lines of a uniformly magnetised cylinder (radius r, length len, px), seen in a plane through its
 * axis: the two faces carry magnetic "charge" spread over discs. The north face is at x = xN, the axis
 * at y = ay, the magnet lies to the left of xN. Lines start on the north face and stop at the south face
 * or the box [x0, x1, y0, y1]. Returns polylines in px.
 */
export function faceLines(r: number, len: number, box: [number, number, number, number], xN: number, ay: number, starts = [0.2, 0.45, 0.7, 0.92]): [number, number][][] {
  const pts: [number, number, number, number][] = []; // x, y, z (out of the plane), sign
  const rings = [[0, 1], [0.2, 6], [0.4, 10], [0.6, 14], [0.8, 18], [0.97, 22]] as const, soft = (0.08 * r) ** 2;
  for (const [fx, q] of [[xN, 1], [xN - len, -1]] as const)
    for (const [k, n] of rings) for (let j = 0; j < n; j++) { const a = (2 * Math.PI * j) / n; pts.push([fx, ay + k * r * Math.cos(a), k * r * Math.sin(a), (q * (k === 0 ? 0.05 : k * 0.2)) / n]); }
  const field = (x: number, y: number): [number, number] => {
    let bx = 0, by = 0;
    for (const [px, py, pz, q] of pts) {
      const dx = x - px, dy = y - py, r2 = dx * dx + dy * dy + pz * pz + soft, k = q / (r2 * Math.sqrt(r2));
      bx += k * dx; by += k * dy;
    }
    return [bx, by];
  };
  const out: [number, number][][] = [];
  for (const s of starts) for (const side of [-1, 1]) {
    const y0 = ay + side * s * r, x0 = xN + 0.25 * Math.min(r, len);
    let x = x0, y = y0;
    const ln: [number, number][] = [[xN, y0], [x0, y0]];
    for (let i = 0; i < 4000; i++) {
      const [bx, by] = field(x, y), m = Math.hypot(bx, by) || 1;
      x += (bx / m) * 1.5; y += (by / m) * 1.5;
      ln.push([x, y]);
      if (x < box[0] || x > box[1] || y < box[2] || y > box[3]) break;
      if (x < xN - 1 && x > xN - len + 1 && Math.abs(y - ay) < r) break; // back into the magnet
      if (Math.abs(x - (xN - len)) < 2 && Math.abs(y - ay) < r) break;
    }
    out.push(ln);
  }
  return out;
}
