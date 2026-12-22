/**
 * Quality pass, worker R (grade 8: direct current and electromagnetism):
 * a peak marker for dial meters, a coil drawn as a wound cylinder (back and
 * front halves, so a magnet can slide through it), a paper clip, iron filings
 * that crowd near the poles, a beaker, a Hall probe and a strip of recent
 * values. All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';
import * as B from './B-circuit';
import { fieldAt, rng, type Pole } from './C-magnet';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;
const SWEEP = (50 * Math.PI) / 180;
const geo = (m: B.MeterGeo) => ({ cx: m.x + m.w / 2, cy: m.y + m.h - 30, R: Math.min(m.w * 0.42, m.h - 52) });

/** Angle of a dial needle (from vertical, radians) for value v on range s, as B.dial draws it. */
export const dialAng = (v: number, s: B.Range): number => -SWEEP + 2 * SWEEP * Math.max(-0.03, Math.min(1.03, (v - s.min) / (s.max - s.min)));

/** A short thick mark on the scale of a B.dial / B.meter at value v (a "maximum" pointer). */
export function peakMark(c: C2, m: B.MeterGeo, v: number, s: B.Range, color: string = D.ac) {
  const { cx, cy, R } = geo(m), a = dialAng(v, s), sx = Math.sin(a), sy = -Math.cos(a);
  kit.line(c, cx + sx * (R - 14), cy + sy * (R - 14), cx + sx * (R - 3), cy + sy * (R - 3), color, 3.5);
}

/** The two terminals of a B.meter / B.dial case (left, right), for wiring. */
export const terminals = (m: B.MeterGeo): [B.Pt, B.Pt] => [[m.x + 24, m.y + m.h - 13], [m.x + m.w - 24, m.y + m.h - 13]];

/**
 * A coil wound on a light former, axis horizontal, centre (x, y), length len,
 * radius r, n visible turns. Draw part 'back' before what passes through the
 * coil and part 'front' after it.
 */
export function solenoid(c: C2, x: number, y: number, len: number, r: number, n: number, part: 'back' | 'front', wire = '#b5651d') {
  const x0 = x - len / 2, ry = r, rx = Math.max(4, r * 0.28);
  if (part === 'back') {
    c.fillStyle = 'rgba(236,222,196,0.75)'; c.fillRect(x0, y - ry, len, 2 * ry);
    c.strokeStyle = 'rgba(150,110,60,0.5)'; c.lineWidth = 1;
    c.beginPath(); c.ellipse(x0, y, rx, ry, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(181,101,29,0.45)'; c.lineWidth = 1.6;
    for (let k = 0; k < n; k++) { const xk = x0 + ((k + 0.5) * len) / n; c.beginPath(); c.ellipse(xk, y, rx, ry, 0, Math.PI / 2, (3 * Math.PI) / 2); c.stroke(); }
    return;
  }
  c.strokeStyle = wire; c.lineWidth = n > 24 ? 1.8 : 2.4;
  for (let k = 0; k < n; k++) { const xk = x0 + ((k + 0.5) * len) / n; c.beginPath(); c.ellipse(xk, y, rx, ry, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); }
  c.strokeStyle = 'rgba(150,110,60,0.9)'; c.lineWidth = 1.4;
  c.beginPath(); c.ellipse(x0 + len, y, rx, ry, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(x0, y - ry); c.lineTo(x0 + len, y - ry); c.moveTo(x0, y + ry); c.lineTo(x0 + len, y + ry); c.stroke();
}

/** A paper clip, top at (x, y), turned by angle a about its top; `k` is a drawing scale. */
export function paperClip(c: C2, x: number, y: number, a = 0, k = 1) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k);
  c.strokeStyle = '#7d8490'; c.lineWidth = 1.8; c.lineCap = 'round';
  c.beginPath(); c.roundRect(-4.5, 0, 9, 24, 4.5); c.stroke();
  c.beginPath(); c.moveTo(-2, 21); c.lineTo(-2, 6); c.arc(0, 6, 2, Math.PI, 0); c.lineTo(2, 17); c.stroke();
  c.restore();
}

/**
 * Iron filings that crowd where the field is strong, as real filings do:
 * a spot is kept with a chance that grows with B. Returns stroke lists in
 * three shades, drawn by C-magnet's drawFilings.
 */
export function filingsDense(poles: Pole[], box: [number, number, number, number], toM: number, n: number, skip: (x: number, y: number) => boolean, seed = 7) {
  const r = rng(seed), out: number[][] = [[], [], []];
  const [x0, y0, w, h] = box;
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * w, y = y0 + r() * h, keep = r();
    if (skip(x, y)) continue;
    const [bx, by] = fieldAt(poles, x * toM, y * toM), Bm = Math.hypot(bx, by);
    if (Bm < 1.5e-5 || keep > Math.min(1, 0.18 + Math.sqrt(Bm / 4e-4))) continue;
    const L = 3 + Math.min(4, Math.log10(Bm / 1.5e-5) * 1.6), ux = (bx / Bm) * L, uy = (by / Bm) * L;
    const shade = Bm > 1e-3 ? 0 : Bm > 1.5e-4 ? 1 : 2;
    out[shade].push(x - ux, y - uy, x + ux, y + uy);
  }
  return out;
}

/** A glass beaker, bottom centre (x, bottom), with liquid up to `level` px from the bottom (colour `fill`). */
export function beaker(c: C2, x: number, bottom: number, w: number, h: number, level: number, fill: string = D.water) {
  const l = x - w / 2, r = x + w / 2;
  c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(l, bottom - h, w, h);
  c.fillStyle = fill; c.fillRect(l + 2, bottom - level, w - 4, level - 2);
  kit.line(c, l + 2, bottom - level, r - 2, bottom - level, D.waterLine, 1.4);
  c.strokeStyle = D.glass; c.lineWidth = 2;
  c.beginPath(); c.moveTo(l - 6, bottom - h - 2); c.lineTo(l, bottom - h + 4); c.lineTo(l, bottom); c.lineTo(r, bottom); c.lineTo(r, bottom - h); c.stroke();
  for (let i = 1; i <= 4; i++) kit.line(c, r - 14, bottom - (h * i) / 5, r - 4, bottom - (h * i) / 5, 'rgba(61,64,72,0.5)', 1);
}

/** A Hall probe: a dark rod from (x1, y) to (x2, y) with its sensing tip (yellow) at x1 and a cable at x2. */
export function hallProbe(c: C2, x1: number, y: number, x2: number, label = '') {
  const l = Math.min(x1, x2), w = Math.abs(x2 - x1);
  kit.box(c, l, y - 5, w, 10, '#5b616b', D.ink, 4);
  kit.box(c, x1 - (x1 < x2 ? 6 : 6), y - 7, 12, 14, '#d9a400', D.ink, 2);
  if (label) kit.txt(c, label, l + w / 2, y + 18, { size: 11, color: D.mute });
}

/** A smooth cable (Bezier) from p to q sagging by `sag` px. */
export function cable(c: C2, p: B.Pt, q: B.Pt, sag = 30, color = '#2c2f36', w = 2) {
  c.strokeStyle = color; c.lineWidth = w;
  c.beginPath(); c.moveTo(p[0], p[1]);
  c.bezierCurveTo(p[0], p[1] + sag, q[0], q[1] + sag, q[0], q[1]); c.stroke();
}

/** Small caption on a light backing, so that it stays readable over lines and filings. */
export function label(c: C2, s: string, x: number, y: number, o: { size?: number; color?: string; align?: CanvasTextAlign; weight?: number } = {}) {
  kit.txt(c, s, x, y, { size: o.size ?? 11, color: o.color ?? D.mute, align: o.align ?? 'center', weight: o.weight, bg: 'rgba(255,255,255,0.88)' });
}
