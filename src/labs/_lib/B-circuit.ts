/**
 * Shared drawing helpers for the grade 8 electricity labs (batch B):
 * schematic symbols (cell, resistor, lamp, key, meter, rheostat), wires with
 * moving charges, and analogue ammeters / voltmeters whose needle the student
 * reads. All take the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
export type Pt = [number, number];
const D = kit.COL;

/* ---------------- wires ---------------- */

/** A wire through the points. */
export function wire(c: C2, pts: Pt[], color: string = D.ink, w = 2) {
  if (pts.length < 2) return;
  c.strokeStyle = color; c.lineWidth = w; c.lineJoin = 'round'; c.setLineDash([]);
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) c.lineTo(p[0], p[1]);
  c.stroke();
}

/** A junction dot. */
export const node = (c: C2, x: number, y: number) => kit.circle(c, x, y, 3.5, D.ink, null);

/** Length of a polyline. */
export function polyLen(pts: Pt[]): number {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return s;
}

/** Point at distance s along a polyline. */
export function pointAt(pts: Pt[], s: number): Pt {
  for (let i = 1; i < pts.length; i++) {
    const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (s <= L || i === pts.length - 1) {
      const k = L ? Math.min(1, s / L) : 0;
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k];
    }
    s -= L;
  }
  return pts[pts.length - 1];
}

/**
 * Moving dots along a path to show the current (conventional direction).
 * `phase` grows with time × current; gap is the spacing in px.
 */
export function flow(c: C2, pts: Pt[], phase: number, color: string = 'rgba(214,69,53,0.85)', gap = 24) {
  const L = polyLen(pts);
  if (L < 1) return;
  const off = ((phase % gap) + gap) % gap;
  for (let s = off; s < L; s += gap) { const [x, y] = pointAt(pts, s); kit.circle(c, x, y, 2.6, color, null); }
}

/* ---------------- schematic symbols ---------------- */

/** A label beside a point, pushed out along the normal (nx, ny) and aligned so it never covers the symbol. */
export function label(c: C2, s: string, x: number, y: number, nx: number, ny: number, d = 22) {
  const align: CanvasTextAlign = nx > 0.5 ? 'left' : nx < -0.5 ? 'right' : 'center';
  kit.txt(c, s, x + nx * d, y + ny * d, { size: 13, align });
}

/** A meter scale number without trailing zeros: 0,5 and 1, not 0,50 and 1,00. */
export const tidy = (v: number, digits: number, lang: kit.Lang) => kit.num(v, digits, lang).replace(/([.,]\d*?)0+$/, '$1').replace(/[.,]$/, '');

/** Direction helpers for a symbol drawn along a segment. */
function frame(x1: number, y1: number, x2: number, y2: number) {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  return { L, ux, uy, nx: -uy, ny: ux, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
}

/** A cell (or battery of n cells) between two points: long thin plate is +. `plusFirst` puts + at (x1, y1). */
export function cell(c: C2, x1: number, y1: number, x2: number, y2: number, o: { n?: number; label?: string; plusFirst?: boolean; side?: 1 | -1 } = {}) {
  const f = frame(x1, y1, x2, y2), n = o.n ?? 1, pitch = 12, half = ((n - 1) * pitch + 6) / 2;
  const dir = o.plusFirst === false ? -1 : 1;
  const a = f.mx - f.ux * half * dir, b = f.my - f.uy * half * dir;
  wire(c, [[x1, y1], [f.mx - f.ux * half, f.my - f.uy * half]]);
  wire(c, [[f.mx + f.ux * half, f.my + f.uy * half], [x2, y2]]);
  for (let i = 0; i < n; i++) {
    const px = a + f.ux * i * pitch * dir, py = b + f.uy * i * pitch * dir;
    kit.line(c, px + f.nx * 15, py + f.ny * 15, px - f.nx * 15, py - f.ny * 15, D.ink, 2);
    const qx = px + f.ux * 6 * dir, qy = py + f.uy * 6 * dir;
    kit.line(c, qx + f.nx * 7, qy + f.ny * 7, qx - f.nx * 7, qy - f.ny * 7, D.ink, 4.5);
    if (i < n - 1) kit.line(c, qx, qy, qx + f.ux * 6 * dir, qy + f.uy * 6 * dir, D.ink, 1.2, [2, 2]);
  }
  kit.txt(c, '+', a + f.nx * 22 - f.ux * 6 * dir, b + f.ny * 22 - f.uy * 6 * dir, { size: 13, weight: 700, color: D.red });
  const sd = -(o.side ?? 1);
  if (o.label) label(c, o.label, f.mx, f.my, f.nx * sd, f.ny * sd, 24);
}

/** A resistor (rectangle) between two points, with a label beside it. */
export function resistor(c: C2, x1: number, y1: number, x2: number, y2: number, lbl?: string, fill = '#fff', side: 1 | -1 = 1) {
  const f = frame(x1, y1, x2, y2), hl = 22, hw = 8;
  wire(c, [[x1, y1], [f.mx - f.ux * hl, f.my - f.uy * hl]]);
  wire(c, [[f.mx + f.ux * hl, f.my + f.uy * hl], [x2, y2]]);
  c.save(); c.translate(f.mx, f.my); c.rotate(Math.atan2(f.uy, f.ux));
  c.fillStyle = fill; c.fillRect(-hl, -hw, 2 * hl, 2 * hw);
  c.strokeStyle = D.ink; c.lineWidth = 2; c.strokeRect(-hl, -hw, 2 * hl, 2 * hw);
  c.restore();
  if (lbl) label(c, lbl, f.mx, f.my, f.nx * side, f.ny * side, 16);
}

/** A rheostat: a resistor crossed by an arrow; k (0…1) moves the arrow head. */
export function rheostat(c: C2, x1: number, y1: number, x2: number, y2: number, k: number, lbl?: string) {
  resistor(c, x1, y1, x2, y2);
  const f = frame(x1, y1, x2, y2), s = -18 + 36 * k;
  const hx = f.mx + f.ux * s, hy = f.my + f.uy * s;
  kit.arrow(c, hx - f.nx * 24 - f.ux * 10, hy - f.ny * 24 - f.uy * 10, hx - f.nx * 9, hy - f.ny * 9, D.ink, 1.8, 8);
  if (lbl) label(c, lbl, f.mx, f.my, f.nx, f.ny, 22);
}

/** A lamp symbol (circle with a cross) at a segment's middle; glow 0…1. */
export function lamp(c: C2, x1: number, y1: number, x2: number, y2: number, glow: number, lbl?: string, side: 1 | -1 = 1) {
  const f = frame(x1, y1, x2, y2), r = 13;
  wire(c, [[x1, y1], [f.mx - f.ux * r, f.my - f.uy * r]]);
  wire(c, [[f.mx + f.ux * r, f.my + f.uy * r], [x2, y2]]);
  glowAt(c, f.mx, f.my, glow, 36);
  kit.circle(c, f.mx, f.my, r, '#fff', D.ink, 2);
  const d = r * 0.7;
  kit.line(c, f.mx - d, f.my - d, f.mx + d, f.my + d, D.ink, 1.6);
  kit.line(c, f.mx - d, f.my + d, f.mx + d, f.my - d, D.ink, 1.6);
  if (lbl) label(c, lbl, f.mx, f.my, f.nx * side, f.ny * side, 20);
}

/** A soft yellow halo for a glowing lamp. */
export function glowAt(c: C2, x: number, y: number, glow: number, R = 40) {
  const g = Math.max(0, Math.min(1, glow));
  if (g < 0.02) return;
  const gr = c.createRadialGradient(x, y, 2, x, y, R);
  gr.addColorStop(0, `rgba(255,214,80,${0.85 * g})`);
  gr.addColorStop(1, 'rgba(255,214,80,0)');
  c.fillStyle = gr; c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.fill();
}

/** A switch (key) between two points. */
export function key(c: C2, x1: number, y1: number, x2: number, y2: number, closed: boolean, lbl?: string) {
  const f = frame(x1, y1, x2, y2), hl = 16;
  const ax = f.mx - f.ux * hl, ay = f.my - f.uy * hl, bx = f.mx + f.ux * hl, by = f.my + f.uy * hl;
  wire(c, [[x1, y1], [ax, ay]]); wire(c, [[bx, by], [x2, y2]]);
  kit.circle(c, ax, ay, 3, '#fff', D.ink, 1.5); kit.circle(c, bx, by, 3, '#fff', D.ink, 1.5);
  const ang = closed ? 0 : -0.5;
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const ex = ax + (f.ux * ca - f.uy * sa) * 2 * hl, ey = ay + (f.uy * ca + f.ux * sa) * 2 * hl;
  kit.line(c, ax, ay, ex, ey, D.ink, 2);
  if (lbl) label(c, lbl, f.mx, f.my, f.nx, f.ny, 22);
}

/** A meter symbol: circle with a letter (A, V, mA), drawn on a segment. */
export function meterSym(c: C2, x1: number, y1: number, x2: number, y2: number, letter: string, active = true, plusFirst = true) {
  const f = frame(x1, y1, x2, y2), r = 14;
  wire(c, [[x1, y1], [f.mx - f.ux * r, f.my - f.uy * r]]);
  wire(c, [[f.mx + f.ux * r, f.my + f.uy * r], [x2, y2]]);
  kit.circle(c, f.mx, f.my, r, active ? '#eef1ff' : '#fff', active ? D.ac : D.ink, 2);
  kit.txt(c, letter, f.mx, f.my + 1, { size: letter.length > 1 ? 11 : 14, weight: 700, color: active ? D.ac : D.ink });
  const s = plusFirst ? -1 : 1;
  kit.txt(c, '+', f.mx + f.ux * s * (r + 8) + f.nx * 10, f.my + f.uy * s * (r + 8) + f.ny * 10, { size: 11, weight: 700, color: D.red });
}

/* ---------------- analogue meters ---------------- */

export interface Scale { max: number; minor: number; major: number; digits?: number }
export interface MeterGeo { x: number; y: number; w: number; h: number }

const SWEEP = (50 * Math.PI) / 180;
const geo = (m: MeterGeo) => ({ cx: m.x + m.w / 2, cy: m.y + m.h - 30, R: Math.min(m.w * 0.42, m.h - 52) });

/** The needle angle (from vertical) for a value; pegs a little past the ends. */
export const needleAngle = (v: number, s: Scale) => -SWEEP + (2 * SWEEP * Math.max(-0.04, Math.min(1.04, v / s.max)));

/**
 * An analogue school meter: case, white face, arc scale with ticks, a needle,
 * the letter (A, V, mA) and its terminals. `value` is what it measures.
 */
export function meter(c: C2, m: MeterGeo, value: number, s: Scale, o: { letter: string; unit?: string; lang?: kit.Lang; title?: string } = { letter: 'A' }) {
  const { cx, cy, R } = geo(m), fmt = (v: number) => tidy(v, s.digits ?? 3, o.lang ?? 'en');
  kit.box(c, m.x, m.y, m.w, m.h, '#2f3440', '#1d2027', 10);
  kit.box(c, m.x + 8, m.y + 8, m.w - 16, m.h - 34, '#fbfaf5', '#9aa0ab', 6);
  // scale arc
  c.strokeStyle = D.ink; c.lineWidth = 1.2;
  c.beginPath(); c.arc(cx, cy, R, -Math.PI / 2 - SWEEP, -Math.PI / 2 + SWEEP); c.stroke();
  const n = Math.round(s.max / s.minor);
  for (let i = 0; i <= n; i++) {
    const v = i * s.minor, a = needleAngle(v, s);
    const isMaj = Math.abs(v / s.major - Math.round(v / s.major)) < 1e-6;
    const isMid = !isMaj && Math.abs((2 * v) / s.major - Math.round((2 * v) / s.major)) < 1e-6;
    const L = isMaj ? 11 : isMid ? 8 : 5;
    const sx = Math.sin(a), sy = -Math.cos(a);
    c.lineWidth = isMaj ? 1.4 : 1;
    c.beginPath(); c.moveTo(cx + sx * R, cy + sy * R); c.lineTo(cx + sx * (R + L), cy + sy * (R + L)); c.stroke();
    if (isMaj) kit.txt(c, fmt(v), cx + sx * (R + 20), cy + sy * (R + 20), { size: 10, color: D.ink });
  }
  kit.txt(c, o.letter, cx, cy - R * 0.42, { size: 22, weight: 700, color: D.ink });
  if (o.title) kit.txt(c, o.title, cx, m.y + 18, { size: 10, color: D.mute });
  // needle
  const a = needleAngle(value, s);
  kit.line(c, cx, cy, cx + Math.sin(a) * (R + 6), cy - Math.cos(a) * (R + 6), D.red, 1.6);
  kit.circle(c, cx, cy, 5, '#2f3440', null);
  // terminals
  const ty = m.y + m.h - 13;
  kit.circle(c, m.x + 24, ty, 6, '#c9ccd3', D.ink, 1.2); kit.txt(c, '+', m.x + 40, ty, { size: 12, weight: 700, color: '#ff8a7a' });
  kit.circle(c, m.x + m.w - 24, ty, 6, '#c9ccd3', D.ink, 1.2); kit.txt(c, '−', m.x + m.w - 40, ty, { size: 13, weight: 700, color: '#ffffff' });
  if (o.unit) kit.txt(c, o.unit, cx, ty, { size: 11, color: '#e8e9ee' });
}

/** The scene rectangle around a meter's needle tip, for a magnifier (kit.inset). */
export function needleSpot(m: MeterGeo, value: number, s: Scale): [number, number, number, number] {
  const { cx, cy, R } = geo(m), a = needleAngle(value, s);
  const x = cx + Math.sin(a) * (R + 6), y = cy - Math.cos(a) * (R + 6);
  return [x - 34, y - 16, 68, 34];
}

/** A meter plus its magnifier box underneath (or wherever `zoom` says). */
export function meterWithZoom(c: C2, m: MeterGeo, value: number, s: Scale, o: { letter: string; unit?: string; lang?: kit.Lang; title?: string }, zoom: [number, number, number, number], label: string) {
  meter(c, m, value, s, o);
  kit.inset(c, needleSpot(m, value, s), zoom, () => meter(c, m, value, s, o), label);
}

/** True when a reading is within half a division of the true value. */
export const readOk = (read: number, truth: number, minor: number) => Math.abs(read - truth) <= minor / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);

/* ---------------- apparatus pictures ---------------- */

/** A small incandescent bulb on a holder at (x, y = base); glow 0…1. */
export function bulb(c: C2, x: number, y: number, glow: number) {
  glowAt(c, x, y - 34, glow, 60);
  kit.box(c, x - 22, y - 6, 44, 10, '#7b6a55', D.ink, 2);
  kit.box(c, x - 9, y - 18, 18, 13, '#b9bec7', D.metalDark, 2);
  c.fillStyle = glow > 0.05 ? `rgba(255,240,170,${0.35 + 0.5 * Math.min(1, glow)})` : 'rgba(235,240,248,0.85)';
  c.strokeStyle = D.glass; c.lineWidth = 1.5;
  c.beginPath(); c.arc(x, y - 36, 17, 0.75 * Math.PI, 0.25 * Math.PI); c.lineTo(x + 8, y - 18); c.lineTo(x - 8, y - 18); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = glow > 0.05 ? '#d9822b' : '#777'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(x - 5, y - 20); c.lineTo(x - 4, y - 38);
  for (let i = 0; i < 4; i++) c.lineTo(x - 3 + i * 2, y - (i % 2 ? 34 : 40));
  c.lineTo(x + 4, y - 38); c.lineTo(x + 5, y - 20); c.stroke();
}

/** Digital stopwatch face showing t seconds. */
export function stopwatch(c: C2, x: number, y: number, t: number, lang: kit.Lang, running: boolean) {
  kit.circle(c, x, y, 34, '#f2f3f6', D.line, 2);
  kit.box(c, x - 5, y - 44, 10, 8, '#b9bec7', D.line, 2);
  kit.box(c, x - 26, y - 11, 52, 22, '#dfe8d8', D.line, 3);
  kit.txt(c, kit.num(t, 1, lang), x, y, { size: 13, weight: 600, color: running ? D.red : D.ink });
  kit.txt(c, lang === 'kk' ? 'с' : 's', x, y + 22, { size: 10, color: D.mute });
}

/** The usual right-hand pair: ammeter and voltmeter with magnifiers under them. */
export const METER_A: MeterGeo = { x: 452, y: 14, w: 200, h: 160 };
export const METER_V: MeterGeo = { x: 682, y: 14, w: 200, h: 160 };
export function meterPair(c: C2, lang: kit.Lang, I: number, sA: Scale, U: number, sV: Scale, o: { aLetter?: string; aUnit?: string; zoom: string; top?: number }) {
  const dy = (o.top ?? 14) - 14;
  const A = { ...METER_A, y: METER_A.y + dy }, V = { ...METER_V, y: METER_V.y + dy };
  meterWithZoom(c, A, I, sA, { letter: o.aLetter ?? 'A', unit: o.aUnit ?? (lang === 'kk' ? 'А' : 'A'), lang }, [A.x, A.y + 172, 200, 88], o.zoom);
  meterWithZoom(c, V, U, sV, { letter: 'V', unit: lang === 'kk' ? 'В' : 'V', lang }, [V.x, V.y + 172, 200, 88], o.zoom);
}

/**
 * A slide rheostat seen from the front: a ceramic tube wound with wire, a
 * rod on top and a slider at k (0…1 from left to right). Returns the slider x.
 */
export function rheostatPic(c: C2, x: number, y: number, w: number, k: number, lbl?: string): number {
  kit.box(c, x - 14, y - 30, 12, 64, '#5c6370', D.ink, 2);
  kit.box(c, x + w + 2, y - 30, 12, 64, '#5c6370', D.ink, 2);
  kit.box(c, x, y, w, 26, '#efe6d2', D.line, 13);
  c.strokeStyle = '#b8742f'; c.lineWidth = 1.2;
  for (let X = x + 6; X < x + w - 4; X += 4) { c.beginPath(); c.moveTo(X, y + 1); c.lineTo(X + 2, y + 25); c.stroke(); }
  kit.line(c, x - 4, y - 18, x + w + 4, y - 18, D.metalDark, 4);
  const sx = x + 6 + (w - 12) * Math.max(0, Math.min(1, k));
  kit.box(c, sx - 10, y - 26, 20, 16, '#2f3440', D.ink, 3);
  kit.line(c, sx, y - 10, sx, y + 2, D.metalDark, 3);
  kit.circle(c, x - 8, y + 26, 4, '#c9ccd3', D.ink, 1.2); kit.circle(c, x + w + 8, y - 22, 4, '#c9ccd3', D.ink, 1.2);
  if (lbl) kit.txt(c, lbl, x + w / 2, y + 44, { size: 12, color: D.mute });
  return sx;
}

/* ---------------- electrostatics (8.4) ---------------- */

/** A dial scale from min to max (min may be negative, for a centre-zero meter). */
export interface Range { min: number; max: number; minor: number; major: number; digits?: number }

const dialAngle = (v: number, s: Range) => {
  const p = (v - s.min) / (s.max - s.min);
  return -SWEEP + 2 * SWEEP * Math.max(-0.03, Math.min(1.03, p));
};

/** A dial instrument like `meter`, but for any range, e.g. −60…+60 nC on an electrometer or ±40 mN on a force sensor. */
export function dial(c: C2, m: MeterGeo, value: number, s: Range, o: { letter: string; unit?: string; lang?: kit.Lang; title?: string }) {
  const { cx, cy, R } = geo(m), fmt = (v: number) => (v > 0 && s.min < 0 ? '+' : '') + tidy(v, s.digits ?? 3, o.lang ?? 'en');
  kit.box(c, m.x, m.y, m.w, m.h, '#2f3440', '#1d2027', 10);
  kit.box(c, m.x + 8, m.y + 8, m.w - 16, m.h - 34, '#fbfaf5', '#9aa0ab', 6);
  c.strokeStyle = D.ink; c.lineWidth = 1.2;
  c.beginPath(); c.arc(cx, cy, R, -Math.PI / 2 - SWEEP, -Math.PI / 2 + SWEEP); c.stroke();
  const n = Math.round((s.max - s.min) / s.minor);
  for (let i = 0; i <= n; i++) {
    const v = s.min + i * s.minor, a = dialAngle(v, s);
    const isMaj = Math.abs(v / s.major - Math.round(v / s.major)) < 1e-6;
    const isMid = !isMaj && Math.abs((2 * v) / s.major - Math.round((2 * v) / s.major)) < 1e-6;
    const L = isMaj ? 11 : isMid ? 8 : 5, sx = Math.sin(a), sy = -Math.cos(a);
    c.lineWidth = isMaj ? 1.4 : 1;
    c.beginPath(); c.moveTo(cx + sx * R, cy + sy * R); c.lineTo(cx + sx * (R + L), cy + sy * (R + L)); c.stroke();
    if (isMaj) kit.txt(c, fmt(Math.abs(v) < 1e-9 ? 0 : v), cx + sx * (R + 21), cy + sy * (R + 21), { size: 10 });
  }
  kit.txt(c, o.letter, cx, cy - R * 0.42, { size: o.letter.length > 2 ? 13 : 18, weight: 700 });
  if (o.title) kit.txt(c, o.title, cx, m.y + 18, { size: 10, color: D.mute });
  const a = dialAngle(value, s);
  kit.line(c, cx, cy, cx + Math.sin(a) * (R + 6), cy - Math.cos(a) * (R + 6), D.red, 1.6);
  kit.circle(c, cx, cy, 5, '#2f3440', null);
  if (o.unit) kit.txt(c, o.unit, cx, m.y + m.h - 13, { size: 11, color: '#e8e9ee' });
}

/** The scene rectangle around a dial's needle tip, for a magnifier. */
export function dialSpot(m: MeterGeo, value: number, s: Range): [number, number, number, number] {
  const { cx, cy, R } = geo(m), a = dialAngle(value, s);
  const x = cx + Math.sin(a) * (R + 6), y = cy - Math.cos(a) * (R + 6);
  return [x - 34, y - 16, 68, 34];
}

/** "+" or "−" signs scattered over a disc of radius r: one sign per `per` coulombs, at most `max`. */
export function signs(c: C2, x: number, y: number, r: number, q: number, per: number, max = 14) {
  const n = Math.min(max, Math.round(Math.abs(q) / per));
  const ch = q > 0 ? '+' : '−', col = q > 0 ? D.red : D.ac;
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996, d = r * 0.78 * Math.sqrt((i + 0.5) / Math.max(n, 1));
    kit.txt(c, ch, x + Math.cos(a) * d, y + Math.sin(a) * d, { size: 13, weight: 700, color: col });
  }
}

/** A small charged ball with signs on it. */
export function chargedBall(c: C2, x: number, y: number, r: number, q: number, per: number, fill = '#e7e9ee') {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, '#ffffff'); g.addColorStop(1, fill);
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = D.line; c.lineWidth = 1.4; c.stroke();
  signs(c, x, y, r, q, per, Math.max(1, Math.round(r / 3)));
}
