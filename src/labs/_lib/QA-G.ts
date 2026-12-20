/**
 * Quality pass, worker G (grade 10 mechanics and statics): a clean spring
 * balance at any angle (numbers, ticks and spring kept apart), vertical and
 * horizontal rulers whose text keeps its size inside a magnifier, a framed
 * card for values, a free-body diagram and a protractor arc.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;
export type Pt = [number, number];

/** Is v a whole multiple of step (to rounding)? */
export const onStep = (v: number, step: number): boolean => Math.abs(v / step - Math.round(v / step)) < 1e-6;

/** Ticks of a scale from `from` to `to`: [value, kind] where kind is 2 major, 1 middle, 0 minor. */
export function ticks(from: number, to: number, minor: number, major: number): [number, 0 | 1 | 2][] {
  const n = Math.round((to - from) / minor), out: [number, 0 | 1 | 2][] = [];
  for (let i = 0; i <= n; i++) {
    const v = Number((from + i * minor).toFixed(9));
    out.push([v, onStep(v, major) ? 2 : onStep(v, major / 2) ? 1 : 0]);
  }
  return out;
}

/**
 * A flat spring balance lying along the canvas angle `a`: its hook is at
 * (x, y), its body points away from the hook and its ring (the fixed end) is
 * at the far end. The scale runs from 0 next to the ring towards the hook;
 * the spring sits in its own slot under the scale, so numbers, ticks and
 * spring never overlap. Numbers stay upright. `k` is a magnifier's scale (thin lines).
 */
export function springBalance(c: C2, x: number, y: number, a: number, F: number, o: {
  max: number; minor: number; major: number; len?: number; fmt: (v: number) => string; unit?: string; k?: number; color?: string;
}) {
  const len = o.len ?? 160, k = o.k ?? 1, ux = Math.cos(a), uy = Math.sin(a);
  // keep the scale side (−s) on the upper side of the picture whatever the angle
  const flip = ux < -1e-6 ? -1 : 1;
  const nx = -uy * flip, ny = ux * flip;
  const P = (d: number, s: number): Pt => [x + ux * d + nx * s, y + uy * d + ny * s];
  const start = 26, d0 = start + 12 + len, end = d0 + 30, px = len / o.max;
  const poly = (pts: Pt[], fill: string, stroke: string | null, w = 1.5) => {
    c.beginPath(); pts.forEach(([X, Y], i) => (i ? c.lineTo(X, Y) : c.moveTo(X, Y))); c.closePath();
    c.fillStyle = fill; c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = w / k; c.stroke(); }
  };
  const dp = d0 - Math.min(Math.max(F, 0), o.max * 1.04) * px;
  // hook and the rod from the hook to the pointer
  kit.line(c, x, y, ...P(dp, 4), D.metalDark, 2 / k);
  kit.circle(c, x, y, 4, '#fff', D.metalDark, 2 / k);
  // body and its window
  poly([P(start, -17), P(end, -17), P(end, 17), P(start, 17)], o.color ?? '#e9edf3', D.line);
  poly([P(start + 6, -13), P(end - 6, -13), P(end - 6, 13), P(start + 6, 13)], '#fff', D.rule, 1);
  // spring in the lower slot: from the ring end to the pointer
  zigzag(c, P(end - 8, 7), P(dp, 7), 10, 5.5, '#9aa1ad', 1.4 / Math.max(1, k * 0.7));
  // scale: ticks hang from the middle line, numbers above them
  kit.line(c, ...P(d0 + 2, 0), ...P(d0 - o.max * px - 2, 0), D.line, 0.8 / k);
  for (const [v, kind] of ticks(0, o.max, o.minor, o.major)) {
    const d = d0 - v * px, L = kind === 2 ? 6 : kind === 1 ? 4.5 : 3;
    kit.line(c, ...P(d, 0), ...P(d, -L), D.ink, (kind === 2 ? 1 : 0.7) / Math.max(1, k * 0.6));
    if (kind === 2) kit.txt(c, o.fmt(v), ...P(d, k > 1 ? -8 : -9.5), { size: k > 1 ? 13 / k : 7.5, color: D.ink });
  }
  // pointer: a red triangle on the middle line, on the spring's free end
  c.fillStyle = D.red; c.beginPath();
  c.moveTo(...P(dp, 0)); c.lineTo(...P(dp - 2.6, 5)); c.lineTo(...P(dp + 2.6, 5)); c.closePath(); c.fill();
  // ring at the far end
  const ring = P(end + 9, 0);
  kit.line(c, ...P(end, 0), ...ring, D.metalDark, 2 / k);
  kit.circle(c, ring[0], ring[1], 5, '#fff', D.metalDark, 2 / k);
  if (o.unit) kit.txt(c, o.unit, ...P(d0 + 17, k > 1 ? -8 : -9.5), { size: k > 1 ? 12 / k : 7.5, color: D.mute });
  return { far: ring, pointer: P(dp, 0), zero: P(d0, 0), at: P };
}

/** A spring drawn as a zigzag from p to q: n coils, half-width w, line width lw. */
export function zigzag(c: C2, p: Pt, q: Pt, n: number, w: number, color: string, lw: number) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
  if (L < 1) return;
  const ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, lead = Math.min(4, L * 0.1), body = L - 2 * lead;
  c.strokeStyle = color; c.lineWidth = lw; c.beginPath(); c.moveTo(...p); c.lineTo(p[0] + ux * lead, p[1] + uy * lead);
  for (let i = 1; i < 2 * n; i++) {
    const s = lead + (body * i) / (2 * n), side = i % 2 ? 1 : -1;
    c.lineTo(p[0] + ux * s - uy * side * w, p[1] + uy * s + ux * side * w);
  }
  c.lineTo(q[0] - ux * lead, q[1] - uy * lead); c.lineTo(...q); c.stroke();
}

/**
 * A vertical ruler whose numbers grow downwards: the tick edge at x (ticks go
 * to the left), `top` is the value `from`, px per unit. Numbers every `every`
 * units, written `size` px high on screen whatever the magnifier scale k.
 */
export function vRuler(c: C2, x: number, top: number, from: number, to: number, px: number, o: {
  minor: number; major: number; every: number; fmt: (v: number) => string; size?: number; k?: number; w?: number;
}) {
  const k = o.k ?? 1, w = o.w ?? 34, size = (o.size ?? 10) / k;
  kit.box(c, x - w, top - 6, w, (to - from) * px + 12, '#f6ecd0', D.woodDark, 2);
  for (const [v, kind] of ticks(from, to, o.minor, o.major)) {
    const yy = top + (v - from) * px, L = kind === 2 ? 11 : kind === 1 ? 8 : 5;
    kit.line(c, x, yy, x - L, yy, D.ink, (kind === 2 ? 1 : 0.7) / Math.max(1, k * 0.5));
    if (onStep(v, o.every)) kit.txt(c, o.fmt(v), x - 13 - (k > 1 ? 3 / k : 0), yy, { size, color: D.ink, align: 'right' });
  }
}

/**
 * A horizontal tape whose values grow to the right: from (x, y) along +x, ticks
 * hang down from its top edge; numbers every `every` units, `size` px on screen.
 */
export function hTape(c: C2, x: number, y: number, from: number, to: number, px: number, o: {
  minor: number; major: number; every: number; fmt: (v: number) => string; size?: number; k?: number; h?: number; fill?: string; edge?: string;
}) {
  const k = o.k ?? 1, h = o.h ?? 26, size = (o.size ?? 10) / k;
  kit.box(c, x - 8, y, (to - from) * px + 16, h, o.fill ?? '#fff3bf', o.edge ?? '#d9a400', 2);
  for (const [v, kind] of ticks(from, to, o.minor, o.major)) {
    const xx = x + (v - from) * px, L = kind === 2 ? 11 : kind === 1 ? 8 : 5;
    kit.line(c, xx, y, xx, y + L, D.ink, (kind === 2 ? 1 : 0.7) / Math.max(1, k * 0.5));
    if (onStep(v, o.every)) kit.txt(c, o.fmt(v), xx, y + 13 + size * 0.6, { size, color: D.ink });
  }
}

/** A framed card with an optional title above its lines; lines are [text, colour?, bold?]. Returns its height. */
export function infoCard(c: C2, x: number, y: number, w: number, lines: (string | [string, string?, boolean?])[], o: { title?: string; size?: number; gap?: number } = {}) {
  const size = o.size ?? 13, gap = o.gap ?? size + 9, top = o.title ? 24 : 8, h = top + lines.length * gap + 6;
  kit.box(c, x, y, w, h, '#fbfcfd', D.rule, 6);
  if (o.title) kit.txt(c, o.title, x + 12, y + 13, { size: 11, color: D.mute, align: 'left' });
  lines.forEach((l, i) => {
    const [s, col, b] = typeof l === 'string' ? [l, undefined, false] : l;
    kit.txt(c, s, x + 12, y + top + gap / 2 + i * gap, { size, align: 'left', color: col ?? D.ink, weight: b ? 600 : 400 });
  });
  return h;
}

/** A force arrow from (x, y) by (dx, dy) with its name placed just beyond the tip. */
export function force(c: C2, x: number, y: number, dx: number, dy: number, color: string, name: string, o: { w?: number; size?: number; off?: number } = {}) {
  const L = Math.hypot(dx, dy);
  if (L < 2) return;
  kit.arrow(c, x, y, x + dx, y + dy, color, o.w ?? 2.4, 9);
  const off = o.off ?? 13;
  kit.txt(c, name, x + dx + (dx / L) * off, y + dy + (dy / L) * off, { size: o.size ?? 13, weight: 700, color });
}

/** An arc for an angle at (x, y) from canvas angle a0 to a1 with its label at radius r + 16. */
export function angleArc(c: C2, x: number, y: number, r: number, a0: number, a1: number, label: string, color: string = D.violet) {
  c.strokeStyle = color; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); c.stroke();
  const m = (a0 + a1) / 2;
  kit.txt(c, label, x + (r + 15) * Math.cos(m), y + (r + 15) * Math.sin(m), { size: 12, weight: 600, color });
}

/** A horizontal bar gauge: caption on the left, a bar for value/max and the value text on the right. */
export function bar(c: C2, x: number, y: number, w: number, caption: string, value: number, max: number, text: string, color: string, capW = 70) {
  kit.txt(c, caption, x, y + 7, { size: 12, align: 'left', color: D.ink });
  const bx = x + capW, bw = w - capW - 74;
  kit.box(c, bx, y, bw, 14, '#f1f3f5', D.rule, 3);
  const f = Math.max(0, Math.min(1, value / max));
  if (f > 0.004) kit.box(c, bx, y, bw * f, 14, color, null, 3);
  kit.txt(c, text, bx + bw + 8, y + 7, { size: 12, align: 'left', weight: 600 });
}
