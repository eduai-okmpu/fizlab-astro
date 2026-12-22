/**
 * Quality pass, worker M (grade 9: dynamics and conservation laws): a crisp
 * magnified scale window (ruler, spring balance, speedometer strip) drawn at
 * its own resolution instead of a blurred enlargement, a round dial face that
 * keeps thin lines inside a magnifier, a framed panel and a small value card.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Is v a whole multiple of step (to rounding)? */
export const onStep = (v: number, step: number): boolean => Math.abs(v / step - Math.round(v / step)) < 1e-6;

/** Values of the ticks between a and b (inclusive) on a scale with the given minor division. */
export function tickValues(a: number, b: number, minor: number): number[] {
  const out: number[] = [];
  for (let i = Math.ceil(a / minor - 1e-9); i * minor <= b + 1e-9; i++) out.push(Number((i * minor).toFixed(9)));
  return out;
}

/** Is the typed reading within half a division of the true value? */
export const withinHalf = (typed: number, truth: number, division: number): boolean => Math.abs(typed - truth) <= division / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);

/**
 * A magnified window on a linear scale: the box dst shows `span` units of the
 * scale around `center` (default: the reading), with ticks, numbers on major
 * ticks and the pointer at `value`. Horizontal scales grow to the right with
 * ticks hanging from the top; vertical ones grow downward (like a spring
 * balance) with ticks from the left edge. `reverse` makes values grow the
 * other way. The caption sits above the box; the looked-at spot in the scene
 * (`spot`) is outlined.
 */
export function zoomScale(c: C2, dst: [number, number, number, number], o: {
  value: number; span: number; minor: number; major: number; fmt: (v: number) => string;
  center?: number; vertical?: boolean; reverse?: boolean; label?: string; unit?: string;
  fill?: string; pointer?: 'line' | 'tri' | 'full'; every?: number; spot?: [number, number, number, number]; min?: number; max?: number;
}) {
  const [x, y, w, h] = dst, len = o.vertical ? h : w, px = len / o.span;
  const ctr = o.center ?? o.value, v0 = ctr - o.span / 2, v1 = ctr + o.span / 2;
  const lo = Math.max(v0, o.min ?? -Infinity), hi = Math.min(v1, o.max ?? Infinity);
  const sgn = o.reverse ? -1 : 1;
  const pos = (v: number) => (o.vertical ? y : x) + len / 2 + sgn * (v - ctr) * px;
  c.save();
  kit.box(c, x, y, w, h, o.fill ?? '#f6ecd0', D.line, 4);
  c.beginPath(); c.rect(x + 1, y + 1, w - 2, h - 2); c.clip();
  for (const v of tickValues(lo, hi, o.minor)) {
    const p = pos(v), maj = onStep(v, o.major), mid = !maj && onStep(v, o.major / 2);
    const L = (o.vertical ? w : h) * (maj ? 0.42 : mid ? 0.3 : 0.2);
    if (o.vertical) kit.line(c, x, p, x + L, p, D.ink, maj ? 2 : 1.3);
    else kit.line(c, p, y, p, y + L, D.ink, maj ? 2 : 1.3);
    if (maj || (o.every && onStep(v, o.every))) {
      if (o.vertical) kit.txt(c, o.fmt(v), x + L + 8, p, { size: 16, align: 'left', color: D.ink });
      else kit.txt(c, o.fmt(v), p, y + L + 14, { size: 16, color: D.ink });
    }
  }
  const pv = pos(o.value);
  if (o.pointer === 'tri') {
    c.fillStyle = D.red; c.beginPath();
    if (o.vertical) { c.moveTo(x + w - 4, pv - 9); c.lineTo(x + w - 4, pv + 9); c.lineTo(x + w * 0.52, pv); }
    else { c.moveTo(pv - 9, y + h - 4); c.lineTo(pv + 9, y + h - 4); c.lineTo(pv, y + h * 0.5); }
    c.closePath(); c.fill();
  } else if (o.pointer === 'full') {
    if (o.vertical) kit.line(c, x, pv, x + w, pv, D.red, 2); else kit.line(c, pv, y, pv, y + h, D.red, 2);
  } else {
    // a red mark over the ticks only, with a small arrowhead at the edge, so that it never hides a number
    c.fillStyle = D.red; c.beginPath();
    if (o.vertical) { kit.line(c, x, pv, x + w * 0.4, pv, D.red, 2.2); c.moveTo(x + 1, pv - 7); c.lineTo(x + 1, pv + 7); c.lineTo(x + 11, pv); }
    else { kit.line(c, pv, y, pv, y + h * 0.4, D.red, 2.2); c.moveTo(pv - 7, y + 1); c.lineTo(pv + 7, y + 1); c.lineTo(pv, y + 11); }
    c.closePath(); c.fill();
  }
  if (o.unit) kit.txt(c, o.unit, x + w - 6, y + h - 10, { size: 12, align: 'right', color: D.mute });
  c.restore();
  if (o.label) kit.txt(c, o.label, x + 2, y - 9, { size: 11, align: 'left', color: D.mute });
  if (o.spot) { c.strokeStyle = 'rgba(29,43,216,0.55)'; c.lineWidth = 1; c.setLineDash([4, 3]); c.strokeRect(...o.spot); c.setLineDash([]); }
}

/**
 * A round dial face (spring scale, speedometer) centred at (x, y): the scale
 * runs clockwise from angle a0 through `sweep` radians for 0…max. `k` is a
 * magnifier's scale, so lines and numbers keep their size on screen.
 */
export function dialFace(c: C2, x: number, y: number, r: number, v: number, o: {
  max: number; minor: number; major: number; fmt: (v: number) => string; unit?: string; a0?: number; sweep?: number; k?: number; face?: string;
}) {
  const k = o.k ?? 1, a0 = o.a0 ?? Math.PI * 0.75, sweep = o.sweep ?? Math.PI * 1.5;
  kit.circle(c, x, y, r + 7, '#dfe2e7', D.line, 1.6 / k);
  kit.circle(c, x, y, r, o.face ?? '#fff', D.line, 1 / k);
  for (const val of tickValues(0, o.max, o.minor)) {
    const a = a0 + (val / o.max) * sweep, maj = onStep(val, o.major), mid = !maj && onStep(val, o.major / 2);
    const L = maj ? r * 0.13 : mid ? r * 0.09 : r * 0.055;
    kit.line(c, x + (r - 2 / k) * Math.cos(a), y + (r - 2 / k) * Math.sin(a), x + (r - L) * Math.cos(a), y + (r - L) * Math.sin(a), D.ink, (maj ? 1.6 : 1) / Math.max(1, k * 0.8));
    if (maj) kit.txt(c, o.fmt(val), x + r * 0.7 * Math.cos(a), y + r * 0.7 * Math.sin(a), { size: k > 1 ? 15 / k : Math.max(9, r * 0.15), color: D.ink });
  }
  if (o.unit) kit.txt(c, o.unit, x, y + r * 0.42, { size: k > 1 ? 13 / k : Math.max(9, r * 0.14), color: D.mute });
  const a = a0 + (Math.max(-o.max * 0.02, Math.min(v, o.max * 1.03)) / o.max) * sweep;
  kit.line(c, x, y, x + r * 0.9 * Math.cos(a), y + r * 0.9 * Math.sin(a), D.red, 2.2 / Math.max(1, k * 0.7));
  kit.circle(c, x, y, Math.max(2, r * 0.05), D.ink, null);
}

/** Where the needle tip of `dialFace` is, as a square scene box of side s (for a magnifier). */
export function needleBox(x: number, y: number, r: number, v: number, max: number, s: number, a0 = Math.PI * 0.75, sweep = Math.PI * 1.5): [number, number, number, number] {
  const a = a0 + (Math.max(0, Math.min(v, max)) / max) * sweep, R = r * 0.82;
  return [x + R * Math.cos(a) - s / 2, y + R * Math.sin(a) - s / 2, s, s];
}

/** A light panel with a small grey title at its top-left. */
export function panel(c: C2, x: number, y: number, w: number, h: number, title = '') {
  kit.box(c, x, y, w, h, '#fbfcfd', D.rule, 8);
  if (title) kit.txt(c, title, x + 10, y + 14, { size: 11, align: 'left', color: D.mute });
}

/** A small framed value: caption above, value large below; centred at x, top at y. */
export function valueBox(c: C2, x: number, y: number, w: number, caption: string, value: string, color: string = D.ink) {
  kit.box(c, x - w / 2, y, w, 46, '#fbfcfd', D.rule, 6);
  kit.txt(c, caption, x, y + 13, { size: 11, color: D.mute });
  kit.txt(c, value, x, y + 32, { size: 16, weight: 700, color });
}

/**
 * A spring balance lying along +x from (x, y) (copy of E-waves hDyn with a
 * number format, so the Kazakh page gets decimal commas). Returns the hook x.
 */
export function hBalance(c: C2, x: number, y: number, F: number, max: number, o: { minor: number; major: number; len: number; unit: string; fmt: (v: number) => string }) {
  const len = o.len;
  kit.box(c, x, y - 18, len + 30, 36, '#f2f3f6', D.line, 6);
  c.fillStyle = '#fff'; c.fillRect(x + 12, y - 10, len + 6, 18);
  const px = len / max;
  kit.scale(c, { x: x + 15, y: y + 8, from: 0, to: max, px, minor: o.minor, major: o.major, side: 1, tick: 7, size: 9, fmt: o.fmt });
  const xp = x + 15 + Math.min(F, max * 1.02) * px;
  c.fillStyle = D.red; c.beginPath(); c.moveTo(xp, y + 10); c.lineTo(xp - 5, y + 16); c.lineTo(xp + 5, y + 16); c.closePath(); c.fill();
  c.strokeStyle = D.metalDark; c.lineWidth = 2;
  c.beginPath(); c.arc(x - 6, y, 5, 0, Math.PI * 2); c.stroke();
  const hook = x + len + 30;
  c.beginPath(); c.moveTo(hook, y); c.lineTo(hook + 12, y); c.stroke();
  kit.txt(c, o.unit, x + len + 22, y - 12, { size: 9, color: D.mute });
  return hook + 12;
}
