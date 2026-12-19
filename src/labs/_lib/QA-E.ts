/**
 * Quality pass, worker E (grade 11: modulation, particles, stars): measuring
 * cursors and a magnifier for an oscilloscope screen, a bubble-chamber
 * photograph with a ruler and a protractor, and a spectrometer graph with a
 * cursor. All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** An oscilloscope screen: its box and the number of divisions across and up. */
export interface Screen { x: number; y: number; w: number; h: number; nx: number; ny: number }

/** Pixel y of a value (in divisions up from the centre line) on a screen. */
export const scrY = (s: Screen, div: number): number => s.y + s.h / 2 - (div * s.h) / s.ny;
/** Value in divisions up from the centre line at pixel y. */
export const scrDiv = (s: Screen, y: number): number => ((s.y + s.h / 2 - y) * s.ny) / s.h;

/**
 * A horizontal measuring cursor across a screen at `div` divisions above the
 * centre: a dashed line and a small tab with its name at the right edge.
 * `lw` is the line width (smaller inside a magnifier, which scales it up).
 */
export function hCursor(c: C2, s: Screen, div: number, color: string, name: string, lw = 1.4) {
  const y = scrY(s, div);
  if (y < s.y - 1 || y > s.y + s.h + 1) return;
  c.save(); c.beginPath(); c.rect(s.x, s.y, s.w, s.h); c.clip();
  kit.line(c, s.x, y, s.x + s.w, y, color, lw, [6 * lw / 1.4, 4 * lw / 1.4]);
  c.restore();
  if (lw >= 1) {
    kit.box(c, s.x + s.w + 2, y - 8, 22, 16, color, null, 3);
    kit.txt(c, name, s.x + s.w + 13, y, { size: 11, weight: 700, color: '#fff' });
  }
}

/** A trace y(u) in divisions drawn only for u from u0 to u1, with n samples (for a magnified piece of a fast signal). */
export function traceIn(c: C2, s: Screen, f: (u: number) => number, u0: number, u1: number, n: number, color: string, lw: number) {
  c.save(); c.beginPath(); c.rect(s.x, s.y, s.w, s.h); c.clip();
  c.strokeStyle = color; c.lineWidth = lw; c.beginPath();
  for (let i = 0; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n, Y = scrY(s, f(u)), X = s.x + u * s.w;
    i ? c.lineTo(X, Y) : c.moveTo(X, Y);
  }
  c.stroke(); c.restore();
}

/** The face of a screen (background, grid, the centre axes with fifth-of-a-division ticks) drawn with thin lines of width lw. */
export function screenFace(c: C2, s: Screen, lw = 1) {
  c.fillStyle = '#f4f8f2'; c.fillRect(s.x, s.y, s.w, s.h);
  const dx = s.w / s.nx, dy = s.h / s.ny, cx = s.x + s.w / 2, cy = s.y + s.h / 2;
  for (let i = 1; i < s.nx; i++) kit.line(c, s.x + i * dx, s.y, s.x + i * dx, s.y + s.h, '#cfdccd', lw);
  for (let j = 1; j < s.ny; j++) kit.line(c, s.x, s.y + j * dy, s.x + s.w, s.y + j * dy, '#cfdccd', lw);
  for (let j = 0; j <= s.ny * 5; j++) kit.line(c, cx - 3, s.y + (j * dy) / 5, cx + 3, s.y + (j * dy) / 5, '#8a9a88', lw);
  for (let i = 0; i <= s.nx * 5; i++) kit.line(c, s.x + (i * dx) / 5, cy - 3, s.x + (i * dx) / 5, cy + 3, '#8a9a88', lw);
}

/**
 * A magnifier: the scene rectangle src (x, y, w, h) shown enlarged in dst;
 * `fn(k)` paints in scene coordinates and gets the scale k so that it can
 * keep its lines thin. The caption sits just above the frame.
 */
export function magnifier(c: C2, src: [number, number, number, number], dst: [number, number, number, number], fn: (k: number) => void, label = '') {
  const [sx, sy, sw, sh] = src, [dx, dy, dw, dh] = dst, k = Math.min(dw / sw, dh / sh);
  c.save();
  c.fillStyle = '#fff'; c.fillRect(dx, dy, dw, dh);
  c.beginPath(); c.rect(dx, dy, dw, dh); c.clip();
  c.translate(dx - sx * k + (dw - sw * k) / 2, dy - sy * k + (dh - sh * k) / 2);
  c.scale(k, k);
  fn(k);
  c.restore();
  c.strokeStyle = D.line; c.lineWidth = 1.5; c.strokeRect(dx, dy, dw, dh);
  c.strokeStyle = 'rgba(29,43,216,0.55)'; c.lineWidth = 1; c.setLineDash([4, 3]); c.strokeRect(sx, sy, sw, sh); c.setLineDash([]);
  if (label) kit.txt(c, label, dx + 2, dy - 9, { size: 11, align: 'left', color: D.mute });
}

/** A dark strip of a digital readout with coloured items spread evenly across it. */
export function readoutStrip(c: C2, x: number, y: number, w: number, items: [string, string][], h = 24) {
  kit.box(c, x, y, w, h, '#1f2a1f', '#1d2027', 4);
  const step = w / items.length;
  items.forEach(([t, col], i) => kit.txt(c, t, x + step * (i + 0.5), y + h / 2 + 1, { size: 13, weight: 700, color: col }));
}

// ── bubble-chamber photograph ──

/** Text turned by angle rot (radians) about its centre. */
export function rtxt(c: C2, s: string, x: number, y: number, rot: number, size: number, color: string = D.ink, weight = 400) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.font = kit.FONT(size, weight); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color;
  c.fillText(s, 0, 0); c.restore();
}

/**
 * A rotating magnifier (loupe): the scene point (cx, cy) goes to the centre of
 * dst, the scene is enlarged k = dst width / sw times and turned by rot.
 * `fn(k)` paints in scene coordinates. The looked-at area is outlined in the scene.
 */
export function loupe(c: C2, cx: number, cy: number, sw: number, rot: number, dst: [number, number, number, number], fn: (k: number) => void, label = '') {
  const [dx, dy, dw, dh] = dst, k = dw / sw, sh = dh / k;
  c.save();
  c.fillStyle = '#fff'; c.fillRect(dx, dy, dw, dh);
  c.beginPath(); c.rect(dx, dy, dw, dh); c.clip();
  c.translate(dx + dw / 2, dy + dh / 2); c.scale(k, k); c.rotate(rot); c.translate(-cx, -cy);
  fn(k);
  c.restore();
  c.strokeStyle = D.line; c.lineWidth = 1.5; c.strokeRect(dx, dy, dw, dh);
  c.save(); c.translate(cx, cy); c.rotate(-rot);
  c.strokeStyle = 'rgba(29,43,216,0.6)'; c.lineWidth = 1; c.setLineDash([3, 2]); c.strokeRect(-sw / 2, -sh / 2, sw, sh); c.setLineDash([]);
  c.restore();
  if (label) kit.txt(c, label, dx + 2, dy - 9, { size: 11, align: 'left', color: D.mute });
}

/** A bubble track along the points: dots (dense for a slow heavy particle) or, inside a loupe (k > 2), a thin line. */
export function bubbles(c: C2, pts: [number, number][], o: { color?: string; dense?: boolean; k?: number } = {}) {
  if (pts.length < 2) return;
  const k = o.k ?? 1, col = o.color ?? '#2b2f36';
  c.save();
  c.strokeStyle = col; c.lineCap = 'round';
  if (k > 2) { c.lineWidth = (o.dense ? 2.6 : 1.6) / k; c.setLineDash([]); } else { c.lineWidth = o.dense ? 2.8 : 1.9; c.setLineDash(o.dense ? [0.5, 2.2] : [0.5, 3.6]); }
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  c.restore();
}

/**
 * A see-through ruler laid with its measuring edge from (x, y) in direction
 * a (screen radians), zero at (x, y), marks every millimetre from −from to
 * len cm, ppc pixels per cm. Its numbers read upright when the ruler points up
 * in a loupe; at k < 3 only the centimetre marks are drawn.
 */
export function edgeRuler(c: C2, x: number, y: number, a: number, ppc: number, from: number, len: number, k = 1) {
  const ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, wid = 0.9 * ppc;
  const P = (d: number, n = 0): [number, number] => [x + ux * d * ppc + nx * n, y + uy * d * ppc + ny * n];
  c.save();
  c.fillStyle = 'rgba(255,250,225,0.72)'; c.strokeStyle = 'rgba(150,130,70,0.8)'; c.lineWidth = 1 / k;
  const q = [P(-from), P(len), P(len, wid), P(-from, wid)];
  c.beginPath(); q.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.closePath(); c.fill(); c.stroke();
  const fine = k >= 3;
  for (let mm = -Math.round(from * 10); mm <= len * 10; mm++) {
    if (!fine && mm % 10) continue;
    const L = (mm % 10 === 0 ? 0.42 : mm % 5 === 0 ? 0.3 : 0.18) * ppc, [x1, y1] = P(mm / 10), [x2, y2] = P(mm / 10, L);
    kit.line(c, x1, y1, x2, y2, D.ink, (mm % 10 === 0 ? 1.2 : 0.8) / k);
    if (fine && mm % 10 === 0) { const [tx, ty] = P(mm / 10, 0.62 * ppc); rtxt(c, String(mm / 10), tx, ty, a + Math.PI / 2, 10 / k, D.ink); }
  }
  c.restore();
}

/**
 * A see-through half-round protractor centred at (x, y), radius r: zero along
 * the screen angle a0, degrees growing clockwise on screen up to 180. Fine
 * marks (every degree, numbers every 10°) appear at k ≥ 3, where its numbers
 * read upright when the scale is turned to the top of a loupe.
 */
export function protractorK(c: C2, x: number, y: number, r: number, a0: number, k = 1) {
  const band = Math.min(24, r * 0.36), fine = k >= 3;
  c.save();
  c.fillStyle = 'rgba(255,250,225,0.55)'; c.strokeStyle = 'rgba(150,130,70,0.75)'; c.lineWidth = 1 / k;
  c.beginPath(); c.arc(x, y, r, a0, a0 + Math.PI); c.arc(x, y, r - band, a0 + Math.PI, a0, true); c.closePath(); c.fill(); c.stroke();
  for (let d = 0; d <= 180; d++) {
    if (!fine && d % 10) continue;
    const t = a0 + (d * Math.PI) / 180, L = d % 10 === 0 ? 7 : d % 5 === 0 ? 5 : 3.2;
    kit.line(c, x + Math.cos(t) * r, y + Math.sin(t) * r, x + Math.cos(t) * (r - L), y + Math.sin(t) * (r - L), D.ink, (d % 10 === 0 ? 1 : 0.6) / k);
    if (fine && d % 10 === 0) rtxt(c, String(d), x + Math.cos(t) * (r - 11.5), y + Math.sin(t) * (r - 11.5), t + Math.PI / 2, 9.5 / k, D.ink);
  }
  kit.line(c, x, y, x + Math.cos(a0) * r, y + Math.sin(a0) * r, 'rgba(150,130,70,0.6)', 1 / k);
  c.restore();
}
