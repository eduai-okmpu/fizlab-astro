/**
 * Batch K, grade 10 magnetism and induction: field symbols (dots and crosses),
 * digital displays, an oscilloscope screen, a side view of a wound coil and a
 * school electronic balance. All take the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** A field at right angles to the screen: dots (dir = +1, towards the viewer) or crosses (dir = −1) on a grid. */
export function fieldMarks(c: C2, x: number, y: number, w: number, h: number, dir: 1 | -1, step = 40, color = 'rgba(29,43,216,0.35)') {
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 1.4;
  for (let X = x + step / 2; X < x + w; X += step) {
    for (let Y = y + step / 2; Y < y + h; Y += step) {
      c.beginPath(); c.arc(X, Y, 6, 0, Math.PI * 2); c.stroke();
      if (dir > 0) { c.beginPath(); c.arc(X, Y, 1.8, 0, Math.PI * 2); c.fill(); }
      else { c.beginPath(); c.moveTo(X - 4, Y - 4); c.lineTo(X + 4, Y + 4); c.moveTo(X + 4, Y - 4); c.lineTo(X - 4, Y + 4); c.stroke(); }
    }
  }
}

/** One dot or cross symbol, e.g. a wire seen end-on. */
export function endOn(c: C2, x: number, y: number, r: number, dir: 1 | -1, fill = '#f4d7b5', color: string = D.ink) {
  kit.circle(c, x, y, r, fill, color, 1.8);
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 2;
  if (dir > 0) { c.beginPath(); c.arc(x, y, r * 0.28, 0, Math.PI * 2); c.fill(); }
  else { const k = r * 0.55; c.beginPath(); c.moveTo(x - k, y - k); c.lineTo(x + k, y + k); c.moveTo(x + k, y - k); c.lineTo(x - k, y + k); c.stroke(); }
}

/** A digital display (balance, teslameter): dark-green digits on a light panel. */
export function lcd(c: C2, x: number, y: number, w: number, h: number, text: string, unit = '') {
  kit.box(c, x, y, w, h, '#dfe8d8', D.line, 4);
  kit.txt(c, text, x + w - (unit ? 34 : 10), y + h / 2 + 1, { size: Math.min(24, h * 0.6), weight: 600, align: 'right', color: '#1f3b2a' });
  if (unit) kit.txt(c, unit, x + w - 8, y + h / 2 + 2, { size: 12, align: 'right', color: '#1f3b2a' });
}

/** An electronic balance with its pan at (x, top); returns the pan's top y. */
export function balance(c: C2, x: number, top: number, w: number, text: string, unit: string) {
  kit.box(c, x - w / 2 - 20, top + 14, w + 40, 64, '#e9eaee', D.line, 8);
  kit.box(c, x - w / 2, top, w, 10, '#c9ccd3', D.metalDark, 3);
  kit.box(c, x - 8, top + 10, 16, 6, '#9aa0ab', null, 0);
  lcd(c, x - 70, top + 28, 140, 36, text, unit);
  return top;
}

/** Oscilloscope screen geometry. */
export interface Scope { x: number; y: number; w: number; h: number; nx: number; ny: number }

/** Draws the bezel and graticule (nx × ny divisions, minor ticks on the centre lines). Returns px per division. */
export function scopeScreen(c: C2, s: Scope, label?: string) {
  kit.box(c, s.x - 14, s.y - 14, s.w + 28, s.h + 40, '#2f3440', '#1d2027', 10);
  kit.box(c, s.x, s.y, s.w, s.h, '#f4f8f2', '#8a9a88', 3);
  const dx = s.w / s.nx, dy = s.h / s.ny;
  for (let i = 1; i < s.nx; i++) kit.line(c, s.x + i * dx, s.y, s.x + i * dx, s.y + s.h, '#cfdccd', 1);
  for (let j = 1; j < s.ny; j++) kit.line(c, s.x, s.y + j * dy, s.x + s.w, s.y + j * dy, '#cfdccd', 1);
  const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
  c.strokeStyle = '#8a9a88'; c.lineWidth = 1;
  for (let i = 0; i <= s.nx * 5; i++) { const X = s.x + (i * dx) / 5; c.beginPath(); c.moveTo(X, cy - 3); c.lineTo(X, cy + 3); c.stroke(); }
  for (let j = 0; j <= s.ny * 5; j++) { const Y = s.y + (j * dy) / 5; c.beginPath(); c.moveTo(cx - 3, Y); c.lineTo(cx + 3, Y); c.stroke(); }
  if (label) kit.txt(c, label, s.x + s.w / 2, s.y + s.h + 14, { size: 11, color: '#e8e9ee' });
  return { dx, dy };
}

/** Draws y(u) on a scope, u from 0 to 1 across the screen, y in divisions up from the centre (or from the bottom with `fromBottom`); non-finite values leave a gap. */
export function scopeTrace(c: C2, s: Scope, f: (u: number) => number, color = '#2b8a3e', fromBottom = false) {
  const dy = s.h / s.ny, base = fromBottom ? s.y + s.h : s.y + s.h / 2;
  c.save(); c.beginPath(); c.rect(s.x, s.y, s.w, s.h); c.clip();
  c.strokeStyle = color; c.lineWidth = 2.2; c.beginPath();
  let pen = false;
  for (let i = 0; i <= 300; i++) {
    const u = i / 300, v = f(u);
    if (!Number.isFinite(v)) { pen = false; continue; }
    const Y = base - v * dy;
    pen ? c.lineTo(s.x + u * s.w, Y) : c.moveTo(s.x + u * s.w, Y);
    pen = true;
  }
  c.stroke(); c.restore();
}

/** Side view of a coil wound on a former, from (x, y) with size w × h and n visible turns. */
export function coilSide(c: C2, x: number, y: number, w: number, h: number, n: number, wire = '#b5651d', former = 'rgba(240,226,200,0.9)') {
  kit.box(c, x - 6, y - 4, w + 12, h + 8, former, D.woodDark, 3);
  c.strokeStyle = wire; c.lineWidth = Math.max(1.2, Math.min(3, (w / n) * 0.6));
  for (let k = 0; k < n; k++) {
    const X = x + ((k + 0.5) * w) / n;
    c.beginPath(); c.moveTo(X - 2, y); c.lineTo(X + 2, y + h); c.stroke();
  }
}

/** A small label with a white background, left-aligned. */
export const tag = (c: C2, s: string, x: number, y: number, color: string = D.ink, size = 13) =>
  kit.txt(c, s, x, y, { size, align: 'left', color, bg: 'rgba(255,255,255,0.85)' });

/** A damped needle: moves the angle a (with speed w) towards target; returns [a, w]. */
export function needleStep(a: number, w: number, target: number, dt: number, k = 30, b = 3): [number, number] {
  const n = Math.max(1, Math.ceil(dt / 0.005)), h = dt / n;
  for (let i = 0; i < n; i++) { w += (-k * Math.sin(a - target) - b * w) * h; a += w * h; }
  return [a, w];
}

/** An inductor symbol (a row of bumps) on a horizontal wire from x1 to x2 at y; `core` adds the two lines of an iron core. */
export function inductor(c: C2, x1: number, x2: number, y: number, core = false, bumps = 5) {
  const w = 16 * bumps, a = (x1 + x2) / 2 - w / 2;
  c.strokeStyle = D.ink; c.lineWidth = 2; c.setLineDash([]);
  c.beginPath(); c.moveTo(x1, y); c.lineTo(a, y);
  for (let i = 0; i < bumps; i++) c.arc(a + 8 + i * 16, y, 8, Math.PI, 0);
  c.moveTo(a + w, y); c.lineTo(x2, y); c.stroke();
  if (core) { kit.line(c, a, y - 13, a + w, y - 13, D.ink, 2); kit.line(c, a, y - 18, a + w, y - 18, D.ink, 2); }
}
