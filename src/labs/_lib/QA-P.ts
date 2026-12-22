/**
 * Quality pass, worker P (grade 8: heat and states of matter): a crisp
 * thermometer magnifier drawn at its own resolution, the spot it looks at, a
 * power supply with wires, an immersion heater, a calorimeter on a balance and
 * small reading checks. All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';
import * as A from './A-heat';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** ✓ or ✗ for a table's check column. */
export const mark = (ok: boolean): string => (ok ? '✓' : '✗');

/** True when a typed reading is within half a scale division of the true value. */
export const withinHalf = (typed: number, truth: number, division: number): boolean => Math.abs(typed - truth) <= division / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);

/** Is v a whole multiple of step (to rounding)? */
const onStep = (v: number, step: number): boolean => Math.abs(v / step - Math.round(v / step)) < 1e-6;

/** The scene box around the top of a thermometer's column (for the dashed outline of a magnifier). */
export function thermoSpot(o: A.ThermoOpts, w = 44, h = 34): [number, number, number, number] {
  const y = A.thermoY(o, o.t);
  return [o.x - 14, y - h / 2, w, h];
}

/**
 * A magnified window on a liquid-in-glass thermometer: a piece of the tube
 * with its red column, ticks every `minor`, longer ones at `major` and half of
 * it, numbers every `every` (default `major`). `span` degrees fill the height,
 * centred on the reading. The caption is written just above the frame; the
 * looked-at spot in the scene (`spot`) is outlined with a dashed box.
 */
export function thermoLoupe(c: C2, dst: [number, number, number, number], o: {
  t: number; minor: number; major: number; span: number; fmt: (v: number) => string;
  every?: number; label?: string; unit?: string; min?: number; max?: number; spot?: [number, number, number, number]; fluid?: string;
}) {
  const [x, y, w, h] = dst, px = h / o.span, ctr = o.t;
  const Y = (v: number) => y + h / 2 - (v - ctr) * px;
  const tx = x + Math.min(46, w * 0.28), tw = 22;
  c.save();
  kit.box(c, x, y, w, h, '#ffffff', D.line, 5);
  c.beginPath(); c.rect(x + 1, y + 1, w - 2, h - 2); c.clip();
  // tube and column
  c.fillStyle = '#f4f6f9'; c.fillRect(tx, y, tw, h);
  kit.line(c, tx, y, tx, y + h, '#8a8d97', 1.6); kit.line(c, tx + tw, y, tx + tw, y + h, '#8a8d97', 1.6);
  c.fillStyle = o.fluid ?? D.red; c.fillRect(tx + tw / 2 - 4, Y(o.t), 8, y + h - Y(o.t) + 2);
  // ticks and numbers
  const lo = Math.max(ctr - o.span / 2 - o.minor, o.min ?? -Infinity), hi = Math.min(ctr + o.span / 2 + o.minor, o.max ?? Infinity);
  const every = o.every ?? o.major;
  for (let i = Math.ceil(lo / o.minor - 1e-9); i * o.minor <= hi + 1e-9; i++) {
    const v = Number((i * o.minor).toFixed(9)), yy = Y(v);
    const maj = onStep(v, o.major), mid = !maj && onStep(v, o.major / 2);
    const L = maj ? 26 : mid ? 18 : 11;
    kit.line(c, tx + tw, yy, tx + tw + L, yy, D.ink, maj ? 2 : 1.2);
    if (onStep(v, every)) kit.txt(c, o.fmt(v), tx + tw + 34, yy, { size: 15, align: 'left', color: D.ink, weight: maj ? 600 : 400 });
  }
  if (o.unit) kit.txt(c, o.unit, x + 8, y + h - 12, { size: 12, align: 'left', color: D.mute });
  c.restore();
  if (o.label) kit.txt(c, o.label, x + 2, y - 9, { size: 11, align: 'left', color: D.mute });
  if (o.spot) { c.strokeStyle = 'rgba(29,43,216,0.55)'; c.lineWidth = 1; c.setLineDash([4, 3]); c.strokeRect(...o.spot); c.setLineDash([]); }
}

/** A thermometer and its magnifier in one call: the scale, the outlined spot and the zoomed window. */
export function thermoWithLoupe(c: C2, o: A.ThermoOpts, dst: [number, number, number, number], label: string, lang: kit.Lang, z: { span?: number; every?: number; digits?: number } = {}) {
  A.thermometer(c, o);
  thermoLoupe(c, dst, {
    t: o.t, minor: o.minor ?? 1, major: o.major ?? 10, span: z.span ?? (o.minor ?? 1) * 12, every: z.every,
    fmt: (v) => kit.num(v, z.digits ?? 0, lang), label, unit: o.unit ?? '°C', min: o.min, max: o.max, spot: thermoSpot(o),
  });
}

/**
 * A bench power supply at (x, y) (top-left, 130 × 78) with a lamp, a switch
 * and a power label; red and black leads run from its terminals to (hx, hy).
 */
export function supply(c: C2, x: number, y: number, on: boolean, label: string, caption: string, hx: number, hy: number) {
  const r: [number, number] = [x + 104, y + 58], b: [number, number] = [x + 82, y + 58];
  for (const [p, col, dx] of [[b, '#2b2d33', -6], [r, D.red, 6]] as const) {
    c.strokeStyle = col; c.lineWidth = 2.6; c.beginPath(); c.moveTo(p[0], p[1]);
    c.bezierCurveTo(p[0] + 40, p[1] - 10, hx + dx - 40, hy - 70, hx + dx, hy); c.stroke();
  }
  kit.box(c, x, y, 130, 78, '#eceef2', D.line, 7);
  kit.txt(c, caption, x + 65, y - 12, { size: 12, color: D.mute });
  kit.box(c, x + 12, y + 12, 80, 28, '#22303a', null, 4);
  kit.txt(c, label, x + 52, y + 26, { size: 14, weight: 700, color: on ? '#7ef2a8' : '#5d6b73' });
  kit.circle(c, x + 112, y + 24, 7, on ? '#ff5a3c' : '#9a9da6', D.line, 1.2);
  kit.circle(c, b[0], b[1], 6, '#2b2d33', null); kit.circle(c, r[0], r[1], 6, D.red, null);
  kit.box(c, x + 14, y + 50, 26, 16, on ? '#5fae74' : '#c9ccd3', D.line, 3);
}

/**
 * An electronic balance with a calorimeter on it, an immersion heater coil
 * through the lid and a stirrer. Returns the inner box of the cup and the
 * point where the heater's leads enter.
 */
export function heaterCalorimeter(c: C2, x: number, balY: number, o: { w: number; h: number; level: number; color: string; on: boolean; T: number; mass: string; unit: string }) {
  const pan = A.balance(c, x, balY, o.mass, o.unit, o.w + 70);
  const inner = A.calorimeter(c, x, pan, o.w, o.h, o.level, o.color);
  const hx = x - o.w * 0.22, coilTop = inner.bottom - 46, lid = pan - o.h - 16;
  kit.line(c, hx, lid - 12, hx, coilTop, D.metalDark, 5);
  kit.box(c, hx - 9, lid - 26, 18, 16, '#3d4048', null, 3);
  c.strokeStyle = o.on ? '#d64535' : D.metalDark; c.lineWidth = 3.2; c.beginPath();
  for (let i = 0; i <= 48; i++) { const yy = coilTop + (i / 48) * 34, xx = hx + 15 * Math.sin(i * 0.78); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
  c.stroke();
  if (o.on) A.bubbles(c, hx - 16, hx + 16, inner.bottom - o.level, inner.bottom - 8, o.T, 0.22);
  return { inner, lead: [hx, lid - 26] as [number, number], lid };
}

/** A label with a small coloured dot before it, left-aligned at (x, y). */
export function legendDot(c: C2, x: number, y: number, color: string, s: string, size = 12) {
  kit.circle(c, x + 5, y, 5, color, null);
  kit.txt(c, s, x + 15, y, { size, align: 'left', color: D.ink });
}

/** A white strip behind a thermometer's scale numbers, so they stay readable over a calorimeter wall. */
export function scaleBack(c: C2, o: A.ThermoOpts, w = 34) {
  kit.box(c, o.x + 7, o.top - 8, w, o.bottom - o.top + 16, 'rgba(255,255,255,0.92)', null, 4);
}
