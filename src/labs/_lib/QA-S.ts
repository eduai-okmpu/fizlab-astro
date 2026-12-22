/**
 * Quality pass, worker S (grade 8 light): a magnifier aimed at a point,
 * straight-line fits for the charts, an optical bench with pointers and
 * candles, a light spot on a screen, and small drawing pieces shared by the
 * reworked labs 8-7-1 … 8-7-11.
 */
import * as kit from '../../kit';
import { magnifier } from './QA-E';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Whether a typed reading is within half a scale division of the true value. */
export const withinHalf = (typed: number, truth: number, division: number): boolean => Math.abs(typed - truth) <= division / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);

/**
 * A magnifier k times around the scene point (px, py), drawn into dst with its
 * caption above the frame. `fn(k)` paints the scene in scene coordinates.
 */
export function zoomAt(c: C2, px: number, py: number, k: number, dst: [number, number, number, number], fn: (k: number) => void, label = '') {
  const [, , dw, dh] = dst, sw = dw / k, sh = dh / k;
  magnifier(c, [px - sw / 2, py - sh / 2, sw, sh], dst, fn, label);
}

/** Slope of the best straight line through the origin y = kx (least squares); null without data. */
export function fitOrigin(pts: [number, number][]): number | null {
  let sxy = 0, sxx = 0;
  for (const [x, y] of pts) { sxy += x * y; sxx += x * x; }
  return sxx > 1e-12 ? sxy / sxx : null;
}

/** Best straight line y = a + bx through the points (least squares): [a, b]; null for fewer than two distinct x. */
export function linFit(pts: [number, number][]): [number, number] | null {
  const n = pts.length;
  if (n < 2) return null;
  let sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
  const den = n * sxx - sx * sx;
  if (Math.abs(den) < 1e-12) return null;
  const b = (n * sxy - sx * sy) / den;
  return [(sy - b * sx) / n, b];
}

/** Mean of a list of numbers (NaN for an empty list). */
export const mean = (v: number[]): number => (v.length ? v.reduce((s, x) => s + x, 0) / v.length : NaN);

/**
 * An optical bench: a grey rail from x0 along +x at height y (its top edge),
 * `cm` long, `px` px per cm, millimetre-free scale with a tick every
 * centimetre and numbers every 10 cm (or every `every` cm).
 */
export function rail(c: C2, x0: number, y: number, cm: number, px: number, every = 10) {
  kit.box(c, x0 - 12, y, cm * px + 24, 26, '#eceef2', D.line, 3);
  for (let v = 0; v <= cm + 1e-9; v++) {
    const X = x0 + v * px, L = v % 10 === 0 ? 11 : v % 5 === 0 ? 8 : 5;
    kit.line(c, X, y, X, y + L, D.ink, v % 10 === 0 ? 1.1 : 0.8);
    if (v % every === 0) kit.txt(c, String(v), X, y + 18, { size: 10, color: D.ink });
  }
}

/** A holder on the bench at x: a rod from y up to top, a foot on the rail at railY and a red pointer at the scale. */
export function holder(c: C2, x: number, top: number, railY: number) {
  kit.box(c, x - 3, top, 6, railY - 8 - top, D.metal, D.metalDark, 1);
  kit.box(c, x - 14, railY - 10, 28, 9, D.metalDark, null, 2);
  pointer(c, x, railY);
}

/** A small red triangle pointing down at the scale mark x on a rail whose top is y. */
export function pointer(c: C2, x: number, y: number) {
  c.fillStyle = D.red; c.beginPath(); c.moveTo(x, y + 1); c.lineTo(x - 5, y - 7); c.lineTo(x + 5, y - 7); c.closePath(); c.fill();
}

/** A candle with its flame: base at (x, y0) on the axis side, body h px; k < 0 draws it upside down (an image). */
export function candlePic(c: C2, x: number, y0: number, h: number, t: number, k = 1, alpha = 1) {
  const s = Math.abs(k), dir = Math.sign(k) || 1, bodyH = h * s, top = y0 - dir * bodyH;
  c.save(); c.globalAlpha = alpha;
  c.fillStyle = '#f3ead2'; c.strokeStyle = '#b9a77a'; c.lineWidth = 1.4;
  c.beginPath(); c.rect(x - 7 * s, Math.min(y0, top), 14 * s, bodyH); c.fill(); c.stroke();
  kit.line(c, x, top, x, top - dir * 3 * s, '#333', 1.4 * Math.max(0.6, s));
  const f = k * (1 + 0.05 * Math.sin(t * 9));
  c.translate(x, top - dir * 2 * s); c.scale(Math.abs(f), f);
  c.fillStyle = 'rgba(255,170,40,0.95)'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(9, -8, 0, -24); c.quadraticCurveTo(-9, -8, 0, 0); c.fill();
  c.fillStyle = 'rgba(255,235,140,0.95)'; c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(4, -7, 0, -15); c.quadraticCurveTo(-4, -7, 0, -2); c.fill();
  c.restore();
}

/**
 * The picture a screen catches: `paint(dx, dy, alpha)` draws a sharp image
 * shifted by (dx, dy); with a blur radius rb (px) it is drawn several times
 * round a ring, faint, so the image looks smeared.
 */
export function blurred(rb: number, paint: (dx: number, dy: number, alpha: number) => void) {
  if (rb < 0.6) { paint(0, 0, 1); return; }
  const n = 18, al = Math.max(0.05, 0.42 / (1 + rb / 6));
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, r = rb * (i % 2 ? 0.55 : 1);
    paint(r * Math.cos(a), r * Math.sin(a), al);
  }
}

/** A framed caption box: a light panel with a small grey title at its top left. */
export function frame(c: C2, x: number, y: number, w: number, h: number, title = '', fill = '#fbfbf8') {
  kit.box(c, x, y, w, h, fill, D.line, 5);
  if (title) kit.txt(c, title, x + 8, y + 12, { size: 11, align: 'left', color: D.mute, bg: 'rgba(251,251,248,0.85)' });
}

/** A side-view eye looking along +x (dir 1) or −x (dir −1), its pupil at (x, y). */
export function eyeSide(c: C2, x: number, y: number, dir: 1 | -1 = 1, s = 1) {
  c.save(); c.translate(x, y); c.scale(dir * s, s);
  c.fillStyle = '#fff'; c.strokeStyle = D.ink; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-2, -12, 6, 0); c.quadraticCurveTo(-2, 12, -16, 0); c.fill(); c.stroke();
  kit.circle(c, 0, 0, 4.2, '#3b2a1a', null);
  c.restore();
}
