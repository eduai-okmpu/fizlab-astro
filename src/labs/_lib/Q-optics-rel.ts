/**
 * Batch Q (grade 11: lenses, optical instruments, the prism, special
 * relativity): a thin-lens ray tracer for drawings, an eye, a stopwatch dial,
 * an arc protractor, a light clock, a two-pan balance, nuclei and numbers in
 * powers of ten for the canvas.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/**
 * Points of a paraxial ray through thin lenses on the axis y = ax: it starts at (x0, y0) with slope m (dy/dx)
 * and leaves each lens with slope m − (y − ax)/F (F in px, positive for a converging lens); ends at x = xEnd.
 */
export function trace(x0: number, y0: number, m: number, lenses: { x: number; F: number }[], xEnd: number, ax: number): [number, number][] {
  const pts: [number, number][] = [[x0, y0]];
  let x = x0, y = y0;
  for (const l of lenses) {
    if (l.x <= x || l.x >= xEnd) continue;
    y += m * (l.x - x); x = l.x; pts.push([x, y]);
    m -= (y - ax) / l.F;
  }
  pts.push([xEnd, y + m * (xEnd - x)]);
  return pts;
}

/** Draws a polyline of points as a light ray (solid or dashed). */
export function polyRay(c: C2, pts: [number, number][], color = '#e8590c', w = 1.5, dash?: number[]) {
  c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash ?? []);
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}

/** An eye seen from the side, looking to the left, its pupil at (x, y). */
export function eye(c: C2, x: number, y: number, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#fff'; c.strokeStyle = D.line; c.lineWidth = 1.5;
  c.beginPath(); c.ellipse(16, 0, 18, 15, 0, 0, Math.PI * 2); c.fill(); c.stroke();
  kit.circle(c, 2, 0, 6, '#5b7fa6', null); kit.circle(c, 0, 0, 3, D.ink, null);
  c.strokeStyle = D.mute; c.beginPath(); c.arc(16, 0, 24, Math.PI * 0.72, Math.PI * 1.28); c.stroke();
  c.restore();
}

/** A stopwatch dial: one turn is `full` seconds, `minor`-second ticks, numbers every `major`; the hand shows sec. */
export function dial(c: C2, x: number, y: number, r: number, sec: number, o: { full?: number; minor?: number; major?: number; unit?: string; small?: number } = {}) {
  const full = o.full ?? 60, minor = o.minor ?? 0.5, major = o.major ?? 5;
  kit.box(c, x - 8, y - r - 20, 16, 10, D.metalDark, null, 2);
  kit.circle(c, x, y, r + 8, '#dfe2e8', D.line, 2);
  kit.circle(c, x, y, r, '#fff', D.line, 1);
  c.strokeStyle = D.ink;
  const n = Math.round(full / minor);
  for (let i = 0; i < n; i++) {
    const v = i * minor, a = (v / full) * Math.PI * 2 - Math.PI / 2;
    const isMaj = Math.abs(v / major - Math.round(v / major)) < 1e-9, isOne = Math.abs(v - Math.round(v)) < 1e-9;
    const L = isMaj ? 11 : isOne ? 7 : 4;
    c.lineWidth = isMaj ? 1.4 : 0.8;
    c.beginPath(); c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.lineTo(x + Math.cos(a) * (r - L), y + Math.sin(a) * (r - L)); c.stroke();
    if (isMaj) kit.txt(c, String(Math.round(v)), x + Math.cos(a) * (r - 22), y + Math.sin(a) * (r - 22), { size: Math.max(9, r / 9), color: D.mute });
  }
  if (o.unit) kit.txt(c, o.unit, x, y + r * 0.4, { size: 11, color: D.mute });
  const a = ((sec % full) / full) * Math.PI * 2 - Math.PI / 2;
  kit.line(c, x - Math.cos(a) * 12, y - Math.sin(a) * 12, x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4), D.red, 1.6);
  kit.circle(c, x, y, 4, D.red, null);
  if (o.small !== undefined) kit.txt(c, String(Math.floor(sec / full)), x, y - r * 0.38, { size: 12, weight: 700, bg: '#eef0f4' });
}

/**
 * An arc protractor about (x, y) of radius r: ticks every degree from angle a0 (rad, canvas) turning by `dir`
 * (+1 clockwise on screen) up to `deg` degrees, numbers every 10°.
 */
export function arcScale(c: C2, x: number, y: number, r: number, a0: number, deg: number, dir: 1 | -1 = 1) {
  c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 16;
  c.beginPath(); c.arc(x, y, r - 6, a0, a0 + dir * deg * (Math.PI / 180), dir < 0); c.stroke();
  c.strokeStyle = D.ink;
  for (let d = 0; d <= deg; d++) {
    const t = a0 + dir * d * (Math.PI / 180), L = d % 10 === 0 ? 10 : d % 5 === 0 ? 7 : 4;
    c.lineWidth = d % 10 === 0 ? 1 : 0.6;
    c.beginPath(); c.moveTo(x + Math.cos(t) * r, y + Math.sin(t) * r); c.lineTo(x + Math.cos(t) * (r - L), y + Math.sin(t) * (r - L)); c.stroke();
    if (d % 10 === 0) kit.txt(c, String(d), x + Math.cos(t) * (r + 9), y + Math.sin(t) * (r + 9), { size: 8, color: D.mute });
  }
}

/** A light clock: two mirrors `h` apart around (x, y) and a photon at phase p (0…1 there and back). */
export function lightClock(c: C2, x: number, y: number, h: number, p: number) {
  kit.box(c, x - 14, y - h / 2 - 6, 28, 5, '#d6e6f5', '#5d7896', 1);
  kit.box(c, x - 14, y + h / 2 + 1, 28, 5, '#d6e6f5', '#5d7896', 1);
  kit.line(c, x - 14, y - h / 2 - 6, x - 14, y + h / 2 + 6, D.mute, 1);
  const q = p % 1, py = y + h / 2 - (q < 0.5 ? q * 2 : 2 - q * 2) * h;
  kit.circle(c, x, py, 4, '#f5b800', '#c78a00', 1);
}

/** A two-pan balance on a stand at (x, y) (pivot), beam half-length L, tilted by `tilt` rad (left pan lower for tilt > 0), pans `hang` below the beam. Returns the pan centres. */
export function balance(c: C2, x: number, y: number, L: number, tilt: number, hang = 70, stand = 120): { l: [number, number]; r: [number, number] } {
  kit.box(c, x - 5, y, 10, stand, D.metal, D.metalDark, 2);
  kit.box(c, x - 50, y + stand - 2, 100, 12, D.metalDark, null, 3);
  const dx = Math.cos(tilt) * L, dy = Math.sin(tilt) * L;
  kit.line(c, x - dx, y + dy, x + dx, y - dy, D.metalDark, 5);
  kit.circle(c, x, y, 6, D.metal, D.metalDark, 1.5);
  const pans = { l: [x - dx, y + dy + hang] as [number, number], r: [x + dx, y - dy + hang] as [number, number] };
  for (const [px, py] of [pans.l, pans.r]) {
    kit.line(c, px, py - hang, px - 40, py, D.mute, 1); kit.line(c, px, py - hang, px + 40, py, D.mute, 1);
    c.fillStyle = '#dfe2e8'; c.strokeStyle = D.metalDark; c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(px, py, 46, 7, 0, 0, Math.PI * 2); c.fill(); c.stroke();
  }
  const pa = -tilt * 6;
  kit.line(c, x, y, x + Math.sin(pa) * 50, y + Math.cos(pa) * 50, D.red, 2);
  return pans;
}

/** A nucleus of p protons and n neutrons as a tight cluster of balls (radius r each) about (x, y). */
export function nucleus(c: C2, x: number, y: number, p: number, n: number, r = 6) {
  const N = p + n, R = r * 0.95 * Math.sqrt(N);
  for (let i = 0; i < N; i++) {
    const k = (i + 0.5) / N, a = i * 2.39996, d = R * Math.sqrt(k) * (N > 1 ? 0.85 : 0);
    const proton = Math.floor(((i + 1) * p) / N) > Math.floor((i * p) / N);
    kit.circle(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r, proton ? '#e66a5c' : '#8fa3bf', D.line, 0.8);
  }
}

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** A number as "a·10ⁿ" with a decimal comma in Kazakh, for canvas text (plain form for 0.01 ≤ |v| < 10 000). */
export function sci(v: number, digits: number, lang: kit.Lang): string {
  if (!Number.isFinite(v)) return '—';
  if (v === 0 || (Math.abs(v) >= 0.01 && Math.abs(v) < 1e4)) return kit.num(v, digits, lang);
  let e = Math.floor(Math.log10(Math.abs(v))), m = v / 10 ** e;
  if (Math.abs(Number(m.toFixed(digits))) >= 10) { m /= 10; e += 1; }
  const ex = String(Math.abs(e)).split('').map((d) => SUP[Number(d)]).join('');
  return `${kit.num(m, digits, lang)}·10${e < 0 ? '⁻' : ''}${ex}`;
}
