/**
 * Batch L, grade 11 oscillations and waves (11.1A–11.1C): units in both
 * languages, a data-logger graph panel, a signal generator, antennas (dipole
 * and horn), a tuning fork, a rotating phasor and a click cursor.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Unit symbols that differ between Kazakh and English. */
const UNITS = {
  Hz: ['Гц', 'Hz'], kHz: ['кГц', 'kHz'], MHz: ['МГц', 'MHz'], GHz: ['ГГц', 'GHz'],
  s: ['с', 's'], ms: ['мс', 'ms'], us: ['мкс', 'µs'],
  m: ['м', 'm'], cm: ['см', 'cm'], mm: ['мм', 'mm'], km: ['км', 'km'],
  kg: ['кг', 'kg'], g: ['г', 'g'], N: ['Н', 'N'], Nm: ['Н/м', 'N/m'], J: ['Дж', 'J'], mJ: ['мДж', 'mJ'],
  V: ['В', 'V'], kV: ['кВ', 'kV'], mV: ['мВ', 'mV'], A: ['А', 'A'], mA: ['мА', 'mA'], uA: ['мкА', 'µA'],
  Ohm: ['Ом', 'Ω'], W: ['Вт', 'W'], kW: ['кВт', 'kW'], MW: ['МВт', 'MW'],
  F: ['Ф', 'F'], uF: ['мкФ', 'µF'], pF: ['пФ', 'pF'], H: ['Гн', 'H'], mH: ['мГн', 'mH'], uH: ['мкГн', 'µH'],
  ms1: ['м/с', 'm/s'], kmh: ['км/сағ', 'km/h'], div: ['бөл.', 'div'], deg: ['°', '°'],
} as const;
export type UnitKey = keyof typeof UNITS;

/** A unit symbol in the page language. */
export const u = (k: UnitKey, lang: kit.Lang): string => UNITS[k][lang === 'kk' ? 0 : 1];

/** Graph panel geometry: the plotting box and the ranges of its axes. */
export interface Plot { x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number }

/** Pixel x of a value on the plot. */
export const px = (p: Plot, v: number) => p.x + ((v - p.x0) / (p.x1 - p.x0)) * p.w;
/** Pixel y of a value on the plot. */
export const py = (p: Plot, v: number) => p.y + (1 - (v - p.y0) / (p.y1 - p.y0)) * p.h;
/** Value on the x axis under a pixel x. */
export const vx = (p: Plot, X: number) => p.x0 + ((X - p.x) / p.w) * (p.x1 - p.x0);

/**
 * A data-logger screen: white panel, minor and major grid lines, numbered
 * axes and their captions. `mx`, `my` are the major steps, `nx`, `ny` the
 * number of minor lines per major step.
 */
export function plotPanel(c: C2, p: Plot, o: { mx: number; my: number; nx?: number; ny?: number; xl: string; yl: string; lang: kit.Lang; dx?: number; dy?: number }) {
  kit.box(c, p.x - 46, p.y - 22, p.w + 62, p.h + 54, '#f7f8fa', D.line, 6);
  c.fillStyle = '#fff'; c.fillRect(p.x, p.y, p.w, p.h);
  const nx = o.nx ?? 5, ny = o.ny ?? 5;
  const grid = (from: number, to: number, step: number, f: (v: number, major: boolean) => void, n: number) => {
    const k = Math.round((to - from) / (step / n));
    for (let i = 0; i <= k; i++) { const v = from + (i * step) / n; f(v, Math.abs(v / step - Math.round(v / step)) < 1e-6); }
  };
  grid(p.x0, p.x1, o.mx, (v, M) => kit.line(c, px(p, v), p.y, px(p, v), p.y + p.h, M ? '#c9ced8' : '#eceef2', 1), nx);
  grid(p.y0, p.y1, o.my, (v, M) => kit.line(c, p.x, py(p, v), p.x + p.w, py(p, v), M ? '#c9ced8' : '#eceef2', 1), ny);
  grid(p.x0, p.x1, o.mx, (v, M) => { if (M) kit.txt(c, kit.num(v, o.dx ?? 1, o.lang), px(p, v), p.y + p.h + 11, { size: 10, color: D.mute }); }, 1);
  grid(p.y0, p.y1, o.my, (v, M) => { if (M) kit.txt(c, kit.num(v, o.dy ?? 0, o.lang), p.x - 5, py(p, v), { size: 10, color: D.mute, align: 'right' }); }, 1);
  if (p.y0 < 0 && p.y1 > 0) kit.line(c, p.x, py(p, 0), p.x + p.w, py(p, 0), '#8b919c', 1.2);
  c.strokeStyle = D.line; c.lineWidth = 1.4; c.strokeRect(p.x, p.y, p.w, p.h);
  kit.txt(c, o.xl, p.x + p.w, p.y + p.h + 25, { size: 11, align: 'right', color: D.ink });
  kit.txt(c, o.yl, p.x - 40, p.y - 12, { size: 11, align: 'left', color: D.ink });
}

/** A curve y = f(x) on a plot, clipped to its box; non-finite values leave a gap. */
export function plotFn(c: C2, p: Plot, f: (x: number) => number, color: string, w = 2, from = p.x0, to = p.x1, n = 400) {
  c.save(); c.beginPath(); c.rect(p.x, p.y, p.w, p.h); c.clip();
  c.strokeStyle = color; c.lineWidth = w; c.beginPath();
  let pen = false;
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n, y = f(x);
    if (!Number.isFinite(y)) { pen = false; continue; }
    pen ? c.lineTo(px(p, x), py(p, y)) : c.moveTo(px(p, x), py(p, y));
    pen = true;
  }
  c.stroke(); c.restore();
}

/** A vertical cursor on a plot at value x, with its label above the box. */
export function cursor(c: C2, p: Plot, x: number, color: string, label: string) {
  if (x < p.x0 || x > p.x1) return;
  const X = px(p, x);
  kit.line(c, X, p.y, X, p.y + p.h, color, 1.5, [5, 3]);
  kit.txt(c, label, X, p.y - 9, { size: 11, weight: 600, color });
}

/** A signal generator: case, a dial knob, a digital display and two output terminals. Box from (x, y), size w × 110. */
export function generator(c: C2, x: number, y: number, w: number, title: string, text: string, unit: string, knob = 0) {
  kit.box(c, x, y, w, 110, '#e9eaee', D.line, 8);
  kit.txt(c, title, x + w / 2, y + 14, { size: 11, color: D.mute });
  kit.box(c, x + 12, y + 26, w - 24, 34, '#dfe8d8', D.line, 4);
  kit.txt(c, text, x + w - 50, y + 44, { size: 18, weight: 600, align: 'right', color: '#1f3b2a' });
  kit.txt(c, unit, x + w - 18, y + 45, { size: 12, align: 'right', color: '#1f3b2a' });
  const kx = x + 34, ky = y + 84;
  kit.circle(c, kx, ky, 16, '#3d4048', D.ink, 1.5);
  kit.line(c, kx, ky, kx + 13 * Math.cos(knob - Math.PI / 2), ky + 13 * Math.sin(knob - Math.PI / 2), '#fff', 2.5);
  kit.circle(c, x + w - 46, ky, 6, '#c9ccd3', D.ink, 1.2); kit.circle(c, x + w - 20, ky, 6, '#d64535', D.ink, 1.2);
}

/** A tuning fork standing on a resonator box, prongs up, base at (x, y); `swing` (px) bends the prongs. */
export function fork(c: C2, x: number, y: number, swing = 0, label = '') {
  kit.box(c, x - 40, y, 80, 22, D.wood, D.woodDark, 3);
  kit.line(c, x, y, x, y - 30, D.metalDark, 5);
  c.strokeStyle = D.metalDark; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 10, y - 30); c.quadraticCurveTo(x - 10, y - 40, x - 10 - swing, y - 110); c.stroke();
  c.beginPath(); c.moveTo(x + 10, y - 30); c.quadraticCurveTo(x + 10, y - 40, x + 10 + swing, y - 110); c.stroke();
  c.beginPath(); c.moveTo(x - 10, y - 32); c.quadraticCurveTo(x, y - 24, x + 10, y - 32); c.stroke();
  c.lineCap = 'butt';
  if (label) kit.txt(c, label, x, y + 11, { size: 11, weight: 600 });
}

/** A rotating vector (phasor) from (cx, cy) of length r at angle a (rad, counter-clockwise), with its label at the tip. */
export function phasor(c: C2, cx: number, cy: number, r: number, a: number, color: string, label = '') {
  const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
  kit.arrow(c, cx, cy, x, y, color, 2.5, 10);
  if (label) kit.txt(c, label, x + 12 * Math.cos(a), y - 12 * Math.sin(a), { size: 12, weight: 600, color });
}

/** A half-wave dipole aerial centred at (x, y), length L px, at angle a (rad from vertical), with a feed gap. */
export function dipole(c: C2, x: number, y: number, L: number, a = 0, color: string = D.metalDark) {
  const s = Math.sin(a), co = Math.cos(a), g = 5;
  kit.line(c, x + s * g, y - co * g, x + s * L / 2, y - co * L / 2, color, 4);
  kit.line(c, x - s * g, y + co * g, x - s * L / 2, y + co * L / 2, color, 4);
  kit.circle(c, x + s * g, y - co * g, 2.5, D.ink, null); kit.circle(c, x - s * g, y + co * g, 2.5, D.ink, null);
}

/** A microwave horn whose mouth faces direction `dir` (+1 right, −1 left), throat at (x, y), size s. */
export function horn(c: C2, x: number, y: number, dir: 1 | -1, s = 1, fill = '#c9ced6') {
  kit.box(c, dir > 0 ? x - 40 * s : x, y - 12 * s, 40 * s, 24 * s, '#596070', D.ink, 3);
  c.fillStyle = fill; c.strokeStyle = D.ink; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(x, y - 12 * s); c.lineTo(x + dir * 56 * s, y - 34 * s); c.lineTo(x + dir * 56 * s, y + 34 * s); c.lineTo(x, y + 12 * s); c.closePath(); c.fill(); c.stroke();
}

/** Returns true for a pointer that went down inside a rectangle. */
export const inside = (x: number, y: number, r: [number, number, number, number]) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3];

/** A Lorentz resonance factor 0…1: 1 at x = x0, ½ at x0 ± half. */
export const peak = (x: number, x0: number, half: number) => 1 / (1 + ((x - x0) / half) ** 2);

/** Scope screen geometry, as in K-mag: x, y, w, h and the numbers of divisions. */
export interface Screen { x: number; y: number; w: number; h: number; nx: number; ny: number }

/** A dense trace on a scope screen: f(u) in divisions up from the centre for u = 0…1; `n` samples (use many for fast signals). */
export function denseTrace(c: C2, s: Screen, f: (u: number) => number, color: string, n = 1000, w = 1.8) {
  const dy = s.h / s.ny, cy = s.y + s.h / 2;
  c.save(); c.beginPath(); c.rect(s.x, s.y, s.w, s.h); c.clip();
  c.strokeStyle = color; c.lineWidth = w; c.beginPath();
  for (let i = 0; i <= n; i++) {
    const uu = i / n, v = f(uu);
    const Y = cy - (Number.isFinite(v) ? v : 0) * dy;
    i ? c.lineTo(s.x + uu * s.w, Y) : c.moveTo(s.x + uu * s.w, Y);
  }
  c.stroke(); c.restore();
}

/** A capacitor symbol on a wire segment: two plates across the middle, an optional arrow for a variable one, a label beside it. */
export function capacitor(c: C2, x1: number, y1: number, x2: number, y2: number, label = '', variable = false) {
  const Lh = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / Lh, uy = (y2 - y1) / Lh, nx = -uy, ny = ux;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, g = 5, p = 16;
  kit.line(c, x1, y1, mx - ux * g, my - uy * g, D.ink, 2); kit.line(c, mx + ux * g, my + uy * g, x2, y2, D.ink, 2);
  for (const s of [-1, 1]) kit.line(c, mx + s * ux * g + nx * p, my + s * uy * g + ny * p, mx + s * ux * g - nx * p, my + s * uy * g - ny * p, D.ink, 3);
  if (variable) kit.arrow(c, mx - nx * 22 - ux * 16, my - ny * 22 - uy * 16, mx + nx * 22 + ux * 16, my + ny * 22 + uy * 16, D.ink, 1.6, 8);
  if (label) kit.txt(c, label, mx + nx * 30, my + ny * 30, { size: 13, align: Math.abs(nx) > 0.5 ? (nx > 0 ? 'left' : 'right') : 'center' });
}
