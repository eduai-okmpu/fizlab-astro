/**
 * Quality pass, worker J (grade 10: capacitors, direct current, current in
 * different media): an analogue meter with a magnifier whose caption sits
 * above the frame, a centre-zero dial with the same, a framed panel with a
 * title, a pictorial electrode plate, an LCD box with a caption and a
 * least-squares line through the origin.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';
import * as B from './B-circuit';
import { zoom } from './QA-A';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** An analogue meter with a magnifier box `dst` on its needle; the caption is written above the box. */
export function meterZ(c: C2, m: B.MeterGeo, value: number, s: B.Scale, o: { letter: string; unit?: string; lang?: kit.Lang; title?: string }, dst: [number, number, number, number], label: string) {
  const v = Math.max(-s.max * 0.04, Math.min(s.max * 1.04, value));
  B.meter(c, m, v, s, o);
  zoom(c, B.needleSpot(m, v, s), dst, () => B.meter(c, m, v, s, o), label);
}

/** A dial (any range, e.g. centre zero) with a magnifier box `dst`; the caption is written above the box. */
export function dialZ(c: C2, m: B.MeterGeo, value: number, s: B.Range, o: { letter: string; unit?: string; lang?: kit.Lang; title?: string }, dst: [number, number, number, number], label: string) {
  const span = s.max - s.min, v = Math.max(s.min - span * 0.03, Math.min(s.max + span * 0.03, value));
  B.dial(c, m, v, s, o);
  zoom(c, B.dialSpot(m, v, s), dst, () => B.dial(c, m, v, s, o), label);
}

/** A light framed panel with a small grey title at its top-left. */
export function panel(c: C2, x: number, y: number, w: number, h: number, title = '') {
  kit.box(c, x, y, w, h, '#fbfcfd', D.rule, 8);
  if (title) kit.txt(c, title, x + 10, y + 14, { size: 11, align: 'left', color: D.mute });
}

/** A dark LCD value with a small caption above it, centred at (x, y). */
export function lcdBox(c: C2, x: number, y: number, w: number, caption: string, value: string, color = '#7ef2a8') {
  kit.box(c, x - w / 2, y - 22, w, 50, '#eceef2', D.line, 6);
  kit.txt(c, caption, x, y - 11, { size: 10, color: D.mute });
  kit.box(c, x - w / 2 + 8, y - 2, w - 16, 24, '#22303a', null, 4);
  kit.txt(c, value, x, y + 10, { size: 14, weight: 700, color });
}

/** A metal electrode plate (pictorial) from (x, top) down to bottom, `w` thick, with a terminal screw on top. */
export function electrode(c: C2, x: number, top: number, bottom: number, w: number, fill = '#c87533', stroke = '#8a4b1c') {
  kit.box(c, x - w / 2, top, w, bottom - top, fill, stroke, 1.5);
  kit.circle(c, x, top - 6, 5, '#c9ccd3', D.ink, 1.2);
}

/** Least-squares slope b of a line y = b·x through the origin (null if no x ≠ 0). */
export function slope0(pts: [number, number][]): number | null {
  let sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sxx += x * x; sxy += x * y; }
  return sxx > 1e-15 ? sxy / sxx : null;
}

/** A centred caption on a white backing so that it stays readable over wires. */
export function tag(c: C2, s: string, x: number, y: number, color: string = D.ink, size = 12, weight = 400, align: CanvasTextAlign = 'center') {
  kit.txt(c, s, x, y, { size, color, weight, align, bg: 'rgba(255,255,255,0.9)' });
}

/** The usual right-hand pair (ammeter at x 452, voltmeter at x 682), each with its magnifier underneath and the caption above it. */
export function meterPairZ(c: C2, lang: kit.Lang, I: number, sA: B.Scale, U: number, sV: B.Scale, o: { aLetter?: string; aUnit?: string; vLetter?: string; zoom: string; top?: number }) {
  const y = o.top ?? 14;
  const A = { ...B.METER_A, y }, V = { ...B.METER_V, y };
  meterZ(c, A, I, sA, { letter: o.aLetter ?? 'A', unit: o.aUnit ?? (lang === 'kk' ? 'А' : 'A'), lang }, [A.x, y + 186, 200, 76], o.zoom);
  meterZ(c, V, U, sV, { letter: o.vLetter ?? 'V', unit: lang === 'kk' ? 'В' : 'V', lang }, [V.x, y + 186, 200, 76], o.zoom);
}

/** A small graph of recorded points (and an optional line through them) in a framed box at (x, y, w, h). */
export function miniPlot(c: C2, o: { x: number; y: number; w: number; h: number; xr: [number, number]; yr: [number, number]; xStep: number; yStep: number; xLabel: string; yLabel: string; lang: kit.Lang; dx?: number; dy?: number; title?: string; sets: { pts: [number, number][]; color: string; line?: [number, number][]; solid?: boolean }[] }) {
  panel(c, o.x - 44, o.y - 26, o.w + 58, o.h + 56);
  if (o.title) kit.txt(c, o.title, o.x + o.w, o.y - 12, { size: 11, align: 'right', color: D.mute });
  const X = (v: number) => o.x + ((v - o.xr[0]) / (o.xr[1] - o.xr[0])) * o.w, Y = (v: number) => o.y + o.h - ((v - o.yr[0]) / (o.yr[1] - o.yr[0])) * o.h;
  for (let v = o.xr[0]; v <= o.xr[1] + 1e-9; v += o.xStep) { kit.line(c, X(v), o.y, X(v), o.y + o.h, D.rule, 1); kit.txt(c, kit.num(v, o.dx ?? 0, o.lang), X(v), o.y + o.h + 10, { size: 10, color: D.mute }); }
  for (let v = o.yr[0]; v <= o.yr[1] + 1e-9; v += o.yStep) { kit.line(c, o.x, Y(v), o.x + o.w, Y(v), D.rule, 1); kit.txt(c, kit.num(v, o.dy ?? 0, o.lang), o.x - 5, Y(v), { size: 10, color: D.mute, align: 'right' }); }
  kit.line(c, o.x, o.y + o.h, o.x + o.w, o.y + o.h, D.ink, 1.2); kit.line(c, o.x, o.y, o.x, o.y + o.h, D.ink, 1.2);
  kit.txt(c, o.xLabel, o.x + o.w, o.y + o.h + 22, { size: 10, align: 'right' });
  kit.txt(c, o.yLabel, o.x + 4, o.y - 10, { size: 10, align: 'left' });
  c.save(); c.beginPath(); c.rect(o.x, o.y - 2, o.w + 2, o.h + 4); c.clip();
  for (const s of o.sets) {
    if (s.line && s.line.length > 1) { c.strokeStyle = s.color; c.lineWidth = s.solid ? 2 : 1.4; c.setLineDash(s.solid ? [] : [5, 4]); c.beginPath(); s.line.forEach(([a, b], i) => (i ? c.lineTo(X(a), Y(b)) : c.moveTo(X(a), Y(b)))); c.stroke(); c.setLineDash([]); }
    for (const [a, b] of s.pts) kit.circle(c, X(a), Y(b), 3.5, s.color, null);
  }
  c.restore();
  return { X, Y };
}

/* ── a compact dial for narrow meters (three in a row) ── */
const SW = (50 * Math.PI) / 180;
const cgeo = (m: B.MeterGeo) => ({ cx: m.x + m.w / 2, cy: m.y + m.h - 30, R: Math.min(m.w * 0.33, m.h - 58) });
const cang = (v: number, s: B.Range) => -SW + 2 * SW * Math.max(-0.03, Math.min(1.03, (v - s.min) / (s.max - s.min)));

/** Like B.dial, but with a smaller arc and numbers, so that a 140 px wide meter keeps every number on its face. */
export function dialC(c: C2, m: B.MeterGeo, value: number, s: B.Range, o: { letter: string; unit?: string; lang?: kit.Lang }) {
  const { cx, cy, R } = cgeo(m), fmt = (v: number) => (v > 0 && s.min < 0 ? '+' : '') + B.tidy(v, s.digits ?? 3, o.lang ?? 'en');
  kit.box(c, m.x, m.y, m.w, m.h, '#2f3440', '#1d2027', 10);
  kit.box(c, m.x + 7, m.y + 7, m.w - 14, m.h - 32, '#fbfaf5', '#9aa0ab', 6);
  c.strokeStyle = D.ink; c.lineWidth = 1.2;
  c.beginPath(); c.arc(cx, cy, R, -Math.PI / 2 - SW, -Math.PI / 2 + SW); c.stroke();
  const n = Math.round((s.max - s.min) / s.minor);
  for (let i = 0; i <= n; i++) {
    const v = s.min + i * s.minor, a = cang(v, s);
    const isMaj = Math.abs(v / s.major - Math.round(v / s.major)) < 1e-6;
    const isMid = !isMaj && Math.abs((2 * v) / s.major - Math.round((2 * v) / s.major)) < 1e-6;
    const L = isMaj ? 9 : isMid ? 6.5 : 4, sx = Math.sin(a), sy = -Math.cos(a);
    c.lineWidth = isMaj ? 1.3 : 0.9;
    c.beginPath(); c.moveTo(cx + sx * R, cy + sy * R); c.lineTo(cx + sx * (R + L), cy + sy * (R + L)); c.stroke();
    if (isMaj) kit.txt(c, fmt(Math.abs(v) < 1e-9 ? 0 : v), cx + sx * (R + 17), cy + sy * (R + 17), { size: 9 });
  }
  kit.txt(c, o.letter, cx, cy - R * 0.4, { size: 15, weight: 700 });
  const a = cang(value, s);
  kit.line(c, cx, cy, cx + Math.sin(a) * (R + 5), cy - Math.cos(a) * (R + 5), D.red, 1.5);
  kit.circle(c, cx, cy, 4.5, '#2f3440', null);
  if (o.unit) kit.txt(c, o.unit, cx, m.y + m.h - 12, { size: 11, color: '#e8e9ee' });
}

/** dialC with a magnifier box `dst` on the needle tip; the caption is written above the box. */
export function dialCZ(c: C2, m: B.MeterGeo, value: number, s: B.Range, o: { letter: string; unit?: string; lang?: kit.Lang }, dst: [number, number, number, number], label: string) {
  const span = s.max - s.min, v = Math.max(s.min - span * 0.03, Math.min(s.max + span * 0.03, value));
  dialC(c, m, v, s, o);
  const { cx, cy, R } = cgeo(m), a = cang(v, s), x = cx + Math.sin(a) * (R + 5), y = cy - Math.cos(a) * (R + 5);
  zoom(c, [x - 26, y - 13, 52, 26], dst, () => dialC(c, m, v, s, o), label);
}

/** A digital multimeter like J.multimeter (130 × 170 from (x, y)), but the unit sits after the digits, so that "кОм" or "мкФ" never runs into them. */
export function dmm(c: C2, x: number, y: number, reading: string, unit: string, caption = '') {
  kit.box(c, x, y, 130, 170, '#f0c419', '#b48a0c', 12);
  kit.box(c, x + 10, y + 12, 110, 46, '#cfd8c4', '#5c6370', 4);
  kit.txt(c, reading, x + 80, y + 36, { size: 20, weight: 700, color: '#1f2a1c', align: 'right' });
  kit.txt(c, unit, x + 84, y + 40, { size: 11, weight: 600, color: '#1f2a1c', align: 'left' });
  kit.circle(c, x + 65, y + 100, 24, '#2f3440', D.ink, 1.5);
  kit.line(c, x + 65, y + 100, x + 65, y + 80, '#fff', 3);
  if (caption) kit.txt(c, caption, x + 65, y + 70, { size: 10, weight: 600, color: '#3a2f05' });
  kit.circle(c, x + 30, y + 148, 6, D.red, D.ink, 1); kit.circle(c, x + 100, y + 148, 6, '#2f3440', D.ink, 1);
  kit.txt(c, 'COM', x + 100, y + 134, { size: 9, color: '#3a2f05' });
}

/** Where the reading of a micrometer drawn at (x, y) with `px` per mm can be seen: a rectangle for a magnifier. */
export const microSpot = (x: number, y: number, d: number, px = 40): [number, number, number, number] => [x + 60, y - 28, d * px + 46, 52];

/**
 * A micrometer seen from the front, gripping a wire of diameter d (mm):
 * frame and anvil on the left, the sleeve with millimetre marks above the
 * datum line and half-millimetre marks below it, and the thimble with 50
 * divisions (0.01 mm each). `px` is the length of 1 mm on the sleeve.
 */
export function micrometer(c: C2, x: number, y: number, d: number, px = 40) {
  const sl = x + 70, th = 34, tw = 64;
  // U-shaped frame, anvil and spindle with the wire between them
  c.strokeStyle = '#4b5160'; c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 44); c.lineTo(sl - 10, y + 44); c.stroke(); c.lineCap = 'butt';
  kit.box(c, x + 4, y - 7, 14, 14, D.metal, D.metalDark, 1);
  const gap = Math.max(2, d * 14);
  kit.circle(c, x + 18 + gap / 2, y, gap / 2, '#9aa0ab', D.ink, 1);
  kit.box(c, x + 18 + gap, y - 6, sl - (x + 18 + gap), 12, D.metal, D.metalDark, 1);
  // sleeve with its scale
  const tx = sl + d * px;
  kit.box(c, sl - 8, y - 12, tx - sl + 12, 24, '#e6e8ec', D.metalDark, 2);
  c.save(); c.beginPath(); c.rect(sl - 8, y - 40, tx - sl + 10, 60); c.clip();
  kit.line(c, sl - 8, y, tx, y, D.ink, 1);
  for (let k = 0; k <= 6; k++) {
    const X = sl + (k * px) / 2, up = k % 2 === 0;
    if (X > tx + 2) break;
    kit.line(c, X, y, X, up ? y - 9 : y + 7, D.ink, 1.2);
    if (up) kit.txt(c, String(k / 2), X, y - 18, { size: 10, color: D.ink });
  }
  c.restore();
  // thimble: its edge is at the reading on the sleeve; divisions run round it
  kit.box(c, tx, y - th / 2, tw, th, '#d3d7de', D.metalDark, 3);
  kit.box(c, tx + tw, y - th / 2 + 4, 26, th - 8, '#c3c7cf', D.metalDark, 3);
  const v = (d * 100) % 50, sp = 5.5;
  c.save(); c.beginPath(); c.rect(tx, y - th / 2 + 1, tw, th - 2); c.clip();
  for (let k = Math.floor(v) - 4; k <= Math.ceil(v) + 4; k++) {
    const Y = y - (k - v) * sp, n = ((k % 50) + 50) % 50, big = n % 5 === 0;
    kit.line(c, tx, Y, tx + (big ? 12 : 7), Y, D.ink, 1);
    if (big) kit.txt(c, String(n), tx + 16, Y, { size: 9, align: 'left', color: D.ink });
  }
  c.restore();
}
