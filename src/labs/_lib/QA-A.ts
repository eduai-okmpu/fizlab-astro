/**
 * Quality pass, worker A (grade 11, oscillations and AC): a magnifier whose
 * caption sits outside the picture, an AC meter with its "~" mark clear of
 * the scale, charges that swing back and forth along a wire, a phasor
 * diagram panel and a zoomed graph window with numbered axes.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';
import { meter, pointAt, polyLen, type MeterGeo, type Scale, type Pt } from './B-circuit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** A magnifier like kit.inset, but its caption is written just above the frame, never over the scale. */
export function zoom(c: C2, src: [number, number, number, number], dst: [number, number, number, number], fn: () => void, label = '') {
  kit.inset(c, src, dst, fn);
  if (label) kit.txt(c, label, dst[0] + 2, dst[1] - 8, { size: 11, align: 'left', color: D.mute });
}

/** An analogue AC meter: the usual meter with a "~" mark under its letter. */
export function meterAC(c: C2, m: MeterGeo, value: number, s: Scale, letter: string, unit: string, lang: kit.Lang) {
  meter(c, m, value, s, { letter, unit, lang });
  const R = Math.min(m.w * 0.42, m.h - 52), cy = m.y + m.h - 30;
  kit.txt(c, '~', m.x + m.w / 2, cy - R * 0.42 + 20, { size: 16, weight: 600, color: D.ink });
}

/**
 * Alternating current in a wire: dots `gap` px apart that swing back and
 * forth along the path by up to `amp` px (amp grows with the current).
 * `ph` is the phase of the swing in radians.
 */
export function acFlow(c: C2, pts: Pt[], ph: number, amp: number, color: string = 'rgba(214,69,53,0.85)', gap = 26) {
  const L = polyLen(pts);
  if (L < 1 || amp < 0.3) return;
  const off = amp * Math.sin(ph);
  for (let s = gap / 2; s < L; s += gap) {
    const q = s + off;
    if (q < 0 || q > L) continue;
    const [x, y] = pointAt(pts, q);
    kit.circle(c, x, y, 2.6, color, null);
  }
}

/**
 * A phasor diagram in a framed panel (x, y, w, h): the voltage along +x, the
 * current turned by φ (counter-clockwise = the current leads), the arc of φ
 * and a caption under it.
 */
export function phasorPanel(c: C2, x: number, y: number, w: number, h: number, phi: number, o: { title: string; caption: string; iLen?: number; uColor?: string; iColor?: string }) {
  kit.box(c, x, y, w, h, '#fbfcfd', D.line, 6);
  kit.txt(c, o.title, x + w / 2, y + 13, { size: 11, color: D.mute });
  const r = Math.min(w * 0.36, h / 2 - 26), cx = x + w / 2 - r * 0.4, cy = y + h / 2 + 2;
  kit.line(c, x + 10, cy, x + w - 10, cy, D.rule, 1);
  kit.line(c, cx, y + 24, cx, y + h - 24, D.rule, 1);
  const uc = o.uColor ?? D.green, ic = o.iColor ?? D.red, il = r * (o.iLen ?? 0.75);
  if (Math.abs(phi) > 0.05) {
    c.strokeStyle = D.violet; c.lineWidth = 1.4; c.beginPath();
    c.arc(cx, cy, r * 0.38, Math.min(0, -phi), Math.max(0, -phi)); c.stroke();
    const m = -phi / 2;
    kit.txt(c, 'φ', cx + r * 0.52 * Math.cos(m), cy + r * 0.52 * Math.sin(m), { size: 13, weight: 600, color: D.violet });
  }
  kit.arrow(c, cx, cy, cx + r, cy, uc, 2.6, 10);
  kit.txt(c, 'U', cx + r + 9, cy - 9, { size: 13, weight: 700, color: uc });
  const ix = cx + il * Math.cos(phi), iy = cy - il * Math.sin(phi);
  kit.arrow(c, cx, cy, ix, iy, ic, 2.6, 10);
  const near = Math.abs(phi) < 0.2;
  kit.txt(c, 'I', near ? ix - 4 : ix + 12, near ? iy + 13 : iy + (phi > 0 ? 6 : -6), { size: 13, weight: 700, color: ic });
  kit.txt(c, o.caption, x + w / 2, y + h - 11, { size: 11, weight: 600, color: D.ink });
}

/** Geometry of a zoomed graph window: the box and the ranges of its axes. */
export interface Win { x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number }

/**
 * A zoomed graph window with its own numbered grid: major steps mx, my and
 * nx, ny minor lines per major step, then f(x) drawn across it (non-finite values draw nothing).
 */
export function zoomGraph(c: C2, p: Win, f: (x: number) => number, o: { mx: number; my: number; nx: number; ny: number; dx: number; dy: number; lang: kit.Lang; color: string; xl: string; yl: string; title?: string }) {
  kit.box(c, p.x - 44, p.y - 24, p.w + 58, p.h + 52, '#f7f8fa', D.line, 6);
  c.fillStyle = '#fff'; c.fillRect(p.x, p.y, p.w, p.h);
  const X = (v: number) => p.x + ((v - p.x0) / (p.x1 - p.x0)) * p.w, Y = (v: number) => p.y + (1 - (v - p.y0) / (p.y1 - p.y0)) * p.h;
  const lines = (a: number, b: number, step: number, n: number, draw: (v: number, major: boolean) => void) => {
    const s = step / n;
    for (let k = Math.ceil(a / s - 1e-9); k * s <= b + 1e-9; k++) { const v = k * s; draw(v, Math.abs(v / step - Math.round(v / step)) < 1e-6); }
  };
  lines(p.x0, p.x1, o.mx, o.nx, (v, M) => kit.line(c, X(v), p.y, X(v), p.y + p.h, M ? '#b9c0cc' : '#e6e8ed', 1));
  lines(p.y0, p.y1, o.my, o.ny, (v, M) => kit.line(c, p.x, Y(v), p.x + p.w, Y(v), M ? '#b9c0cc' : '#e6e8ed', 1));
  lines(p.x0, p.x1, o.mx, 1, (v) => kit.txt(c, kit.num(v, o.dx, o.lang), X(v), p.y + p.h + 11, { size: 10, color: D.mute }));
  lines(p.y0, p.y1, o.my, 1, (v) => kit.txt(c, kit.num(v, o.dy, o.lang), p.x - 5, Y(v), { size: 10, color: D.mute, align: 'right' }));
  c.save(); c.beginPath(); c.rect(p.x, p.y, p.w, p.h); c.clip();
  c.strokeStyle = o.color; c.lineWidth = 2.2; c.beginPath();
  let pen = false;
  for (let i = 0; i <= 300; i++) {
    const v = p.x0 + ((p.x1 - p.x0) * i) / 300, fv = f(v);
    if (!Number.isFinite(fv)) { pen = false; continue; }
    pen ? c.lineTo(X(v), Y(fv)) : c.moveTo(X(v), Y(fv));
    pen = true;
  }
  c.stroke(); c.restore();
  c.strokeStyle = D.line; c.lineWidth = 1.3; c.strokeRect(p.x, p.y, p.w, p.h);
  kit.txt(c, o.xl, p.x + p.w, p.y + p.h + 24, { size: 10, align: 'right', color: D.ink });
  kit.txt(c, o.yl, p.x - 40, p.y - 13, { size: 10, align: 'left', color: D.ink });
  if (o.title) kit.txt(c, o.title, p.x + p.w, p.y - 13, { size: 11, align: 'right', color: D.mute });
}
