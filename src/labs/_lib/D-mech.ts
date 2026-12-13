/**
 * Batch D (grade 9: kinematics, astronomy, dynamics): small drawing helpers
 * shared by these labs. Pure drawing, no state.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** A digital stopwatch: round body, button on top, LCD with the given text. */
export function stopwatch(c: C2, x: number, y: number, text: string, label = '', running = false) {
  c.fillStyle = D.metalDark; c.fillRect(x - 6, y - 58, 12, 10);
  kit.circle(c, x, y - 60, 7, '#c3c7cf', D.metalDark, 1.5);
  kit.circle(c, x, y, 50, '#eef0f3', D.line, 2);
  kit.circle(c, x, y, 42, '#f8f9fa', D.rule, 1);
  lcd(c, x, y, 74, text, 16);
  if (running) kit.circle(c, x + 30, y - 22, 4, D.red, null);
  if (label) kit.txt(c, label, x, y + 64, { size: 11, color: D.mute });
}

/** A dark LCD panel centred at (x, y) showing `text` in green digits. */
export function lcd(c: C2, x: number, y: number, w: number, text: string, size = 15, color = '#69db7c') {
  const h = size + 12;
  kit.box(c, x - w / 2, y - h / 2, w, h, '#212529', null, 5);
  kit.txt(c, text, x, y + 1, { size, color, weight: 700 });
}

/** A labelled readout panel: a caption above an LCD value. */
export function readout(c: C2, x: number, y: number, w: number, caption: string, value: string) {
  kit.box(c, x, y, w, 52, '#212529', null, 8);
  kit.txt(c, caption, x + w / 2, y + 14, { size: 11, color: '#adb5bd' });
  kit.txt(c, value, x + w / 2, y + 36, { size: 16, color: '#69db7c', weight: 700 });
}

/** A laboratory trolley with its bottom-left wheel line at (x, y). */
export function trolley(c: C2, x: number, y: number, w: number, h: number, color = '#4f7cc9', label = '') {
  kit.box(c, x, y - h - 8, w, h, color, D.line, 4);
  kit.circle(c, x + w * 0.22, y - 6, 6, '#495057', null);
  kit.circle(c, x + w * 0.78, y - 6, 6, '#495057', null);
  if (label) kit.txt(c, label, x + w / 2, y - h / 2 - 8, { size: 11, color: '#fff', weight: 600 });
}

/** A simple standing person, feet at (x, y), height h. */
export function person(c: C2, x: number, y: number, h: number, color = '#4a6fa5', face = 1) {
  const head = h * 0.13;
  c.strokeStyle = '#3d4048'; c.lineWidth = h * 0.05; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - h * 0.1, y); c.lineTo(x, y - h * 0.45); c.lineTo(x + h * 0.1, y); c.stroke();
  c.strokeStyle = color; c.lineWidth = h * 0.12;
  c.beginPath(); c.moveTo(x, y - h * 0.45); c.lineTo(x, y - h * 0.78); c.stroke();
  c.lineWidth = h * 0.05;
  c.beginPath(); c.moveTo(x, y - h * 0.72); c.lineTo(x + face * h * 0.22, y - h * 0.58); c.stroke();
  c.lineCap = 'butt';
  kit.circle(c, x, y - h + head, head, '#f0c8a8', '#c49a7a', 1);
}

/**
 * A small graph drawn on the canvas: box, axes, ticks and one or more
 * polylines. Returns the mapping functions so callers can add marks.
 */
export function plot(c: C2, o: {
  x: number; y: number; w: number; h: number; xr: [number, number]; yr: [number, number];
  xStep: number; yStep: number; xLabel: string; yLabel: string; fmt: (v: number) => string;
  lines?: { pts: [number, number][]; color: string; width?: number; dash?: number[] }[];
}) {
  const X = (v: number) => o.x + ((v - o.xr[0]) / (o.xr[1] - o.xr[0])) * o.w;
  const Y = (v: number) => o.y + o.h - ((v - o.yr[0]) / (o.yr[1] - o.yr[0])) * o.h;
  c.fillStyle = '#fff'; c.fillRect(o.x, o.y, o.w, o.h);
  for (let v = Math.ceil(o.xr[0] / o.xStep) * o.xStep; v <= o.xr[1] + 1e-9; v += o.xStep) {
    kit.line(c, X(v), o.y, X(v), o.y + o.h, D.rule, 1);
    kit.txt(c, o.fmt(v), X(v), o.y + o.h + 10, { size: 10, color: D.mute });
  }
  for (let v = Math.ceil(o.yr[0] / o.yStep) * o.yStep; v <= o.yr[1] + 1e-9; v += o.yStep) {
    kit.line(c, o.x, Y(v), o.x + o.w, Y(v), D.rule, 1);
    kit.txt(c, o.fmt(v), o.x - 4, Y(v), { size: 10, color: D.mute, align: 'right' });
  }
  const y0 = o.yr[0] <= 0 && o.yr[1] >= 0 ? Y(0) : o.y + o.h;
  kit.line(c, o.x, o.y + o.h, o.x, o.y, D.ink, 1.2);
  kit.line(c, o.x, y0, o.x + o.w, y0, D.ink, 1.2);
  kit.txt(c, o.yLabel, o.x + 4, o.y - 8, { size: 11, align: 'left', weight: 600 });
  kit.txt(c, o.xLabel, o.x + o.w, o.y + o.h + 22, { size: 11, align: 'right', weight: 600 });
  c.save(); c.beginPath(); c.rect(o.x, o.y - 2, o.w, o.h + 4); c.clip();
  for (const l of o.lines ?? []) {
    if (l.pts.length < 2) continue;
    c.strokeStyle = l.color; c.lineWidth = l.width ?? 2; c.setLineDash(l.dash ?? []);
    c.beginPath(); l.pts.forEach(([a, b], i) => (i ? c.lineTo(X(a), Y(b)) : c.moveTo(X(a), Y(b)))); c.stroke();
    c.setLineDash([]);
  }
  c.restore();
  return { X, Y };
}

/** A round dial gauge (spring scale face) showing value v on 0…max, centred at (x, y). */
export function dial(c: C2, x: number, y: number, r: number, v: number, max: number, minor: number, major: number, unit: string, fmt: (v: number) => string) {
  kit.circle(c, x, y, r + 6, '#dfe2e7', D.line, 1.5);
  kit.circle(c, x, y, r, '#fff', D.line, 1);
  const a0 = Math.PI * 0.75, span = Math.PI * 1.5;
  const n = Math.round(max / minor);
  for (let i = 0; i <= n; i++) {
    const val = i * minor, a = a0 + (val / max) * span, maj = Math.abs(val / major - Math.round(val / major)) < 1e-6;
    const L = maj ? 10 : 5;
    kit.line(c, x + (r - 2) * Math.cos(a), y + (r - 2) * Math.sin(a), x + (r - 2 - L) * Math.cos(a), y + (r - 2 - L) * Math.sin(a), D.line, maj ? 1.4 : 1);
    if (maj) kit.txt(c, fmt(val), x + (r - 22) * Math.cos(a), y + (r - 22) * Math.sin(a), { size: 10, color: D.mute });
  }
  const a = a0 + (Math.max(0, Math.min(v, max * 1.02)) / max) * span;
  kit.line(c, x, y, x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a), D.red, 2);
  kit.circle(c, x, y, 4, D.ink, null);
  kit.txt(c, unit, x, y + r * 0.45, { size: 11, color: D.mute });
}

/** Mark ✓ or ✗ for a check column. */
export const mark = (ok: boolean) => (ok ? '✓' : '✗');
