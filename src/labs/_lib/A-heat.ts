/**
 * Drawing helpers shared by the grade 8 heat labs (batch A): a liquid-in-glass
 * thermometer, an electronic balance, a calorimeter, a beaker, a spirit lamp,
 * a hot plate, a stopwatch, bubbles and steam.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

export interface ThermoOpts {
  x: number; top: number; bottom: number; t: number;
  min?: number; max?: number; minor?: number; major?: number;
  label?: string; unit?: string; fluid?: string; fmt?: (v: number) => string;
}

/** Thermometer column position for temperature t. */
export const thermoY = (o: ThermoOpts, t: number): number => {
  const min = o.min ?? 0, max = o.max ?? 100;
  return o.bottom - ((kit.clamp(t, min - 2, max + 1) - min) / (max - min)) * (o.bottom - o.top);
};

/** A vertical liquid-in-glass thermometer with a readable scale. Scale value min is at `bottom`. */
export function thermometer(c: C2, o: ThermoOpts) {
  const min = o.min ?? 0, max = o.max ?? 100, minor = o.minor ?? 1, major = o.major ?? 10;
  const px = (o.bottom - o.top) / (max - min);
  kit.box(c, o.x - 8, o.top - 14, 16, o.bottom - o.top + 26, '#fbfbfd', '#8a8d97', 8);
  kit.circle(c, o.x, o.bottom + 18, 10, o.fluid ?? D.red, '#8a8d97', 1.4);
  const y = thermoY(o, o.t);
  c.fillStyle = o.fluid ?? D.red; c.fillRect(o.x - 2.5, y, 5, o.bottom + 12 - y);
  kit.scale(c, { x: o.x + 8, y: o.bottom, from: min, to: max, px, minor, major, vertical: true, side: 1, tick: 9, size: 10, fmt: o.fmt });
  if (o.unit !== '') kit.txt(c, o.unit ?? '°C', o.x - 10, o.top - 6, { size: 10, color: D.mute, align: 'right' });
  if (o.label) kit.txt(c, o.label, o.x, o.top - 26, { size: 13, weight: 600 });
}

/** A magnified view of the thermometer around its reading. */
export function thermoZoom(c: C2, o: ThermoOpts, dst: [number, number, number, number], label: string) {
  const y = thermoY(o, o.t), h = Math.max(28, (dst[3] / dst[2]) * 64);
  kit.inset(c, [o.x - 18, y - h / 2, 64, h], dst, () => thermometer(c, { ...o, label: undefined }), label);
}

/** An electronic balance; `text` is the reading on its display. Returns the y of the pan's top. */
export function balance(c: C2, x: number, y: number, text: string, unit = 'g', w = 150) {
  kit.box(c, x - w / 2, y, w, 40, '#e9ebf0', D.line, 6);
  kit.box(c, x - 46, y + 9, 72, 22, '#22303a', null, 3);
  kit.txt(c, text, x + 20, y + 20, { size: 14, weight: 600, color: '#7ef2a8', align: 'right' });
  kit.txt(c, unit, x + 38, y + 20, { size: 11, color: D.mute, align: 'center' });
  kit.box(c, x - 6, y - 8, 12, 8, D.metalDark, null, 1);
  kit.box(c, x - w / 2 + 12, y - 12, w - 24, 5, D.metal, D.metalDark, 2);
  return y - 12;
}

/** A glass beaker with liquid up to height `level` (px). Returns its top y. */
export function beaker(c: C2, x: number, bottom: number, w: number, h: number, level: number, color: string = D.water) {
  const l = x - w / 2, top = bottom - h;
  if (level > 0.5) {
    c.fillStyle = color; c.fillRect(l, bottom - Math.min(level, h), w, Math.min(level, h));
  }
  c.strokeStyle = D.glass; c.lineWidth = 2; c.beginPath();
  c.moveTo(l - 5, top - 2); c.lineTo(l, top); c.lineTo(l, bottom); c.lineTo(l + w, bottom); c.lineTo(l + w, top); c.stroke();
  return top;
}

/** A calorimeter: outer jacket, inner aluminium cup with liquid, lid. Returns the inner box. */
export function calorimeter(c: C2, x: number, bottom: number, w: number, h: number, level: number, color: string = D.water, lid = true) {
  kit.box(c, x - w / 2 - 14, bottom - h - 8, w + 28, h + 8, '#e4e6eb', D.line, 6);
  const l = x - w / 2, top = bottom - h + 4;
  c.fillStyle = '#fbfbfc'; c.fillRect(l, top, w, h - 10);
  if (level > 0.5) { c.fillStyle = color; c.fillRect(l, bottom - 6 - Math.min(level, h - 10), w, Math.min(level, h - 10)); }
  c.strokeStyle = D.metalDark; c.lineWidth = 2; c.strokeRect(l, top, w, h - 10);
  if (lid) kit.box(c, x - w / 2 - 18, bottom - h - 16, w + 36, 9, '#c8a272', D.woodDark, 2);
  return { left: l, right: l + w, top, bottom: bottom - 6 };
}

/** A flame of height h with its base at (x, y). */
export function flame(c: C2, x: number, y: number, h: number, T: number, w = 8) {
  const k = 1 + 0.08 * Math.sin(T * 13) + 0.05 * Math.sin(T * 7.3);
  c.fillStyle = 'rgba(255,170,40,0.85)'; c.beginPath(); c.ellipse(x, y - h * k / 2, w, h * k / 2, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(70,110,235,0.75)'; c.beginPath(); c.ellipse(x, y - h * 0.22, w * 0.45, h * 0.22, 0, 0, Math.PI * 2); c.fill();
}

/** A spirit lamp standing on `bottom`; returns the y of the flame base. */
export function spiritLamp(c: C2, x: number, bottom: number, lit: boolean, T: number, fuel = 0.6) {
  c.fillStyle = 'rgba(214,226,240,0.85)'; c.beginPath(); c.ellipse(x, bottom - 20, 30, 20, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(190,215,240,0.9)'; c.fillRect(x - 26, bottom - 20 + 18 * (1 - fuel), 52, 18 * fuel);
  c.strokeStyle = D.glass; c.lineWidth = 1.6; c.beginPath(); c.ellipse(x, bottom - 20, 30, 20, 0, 0, Math.PI * 2); c.stroke();
  kit.box(c, x - 7, bottom - 50, 14, 12, D.metal, D.metalDark, 2);
  kit.line(c, x, bottom - 50, x, bottom - 56, '#f4eedc', 3);
  if (lit) flame(c, x, bottom - 56, 34, T);
  return bottom - 56;
}

/** An electric hot plate with its top at y. */
export function hotplate(c: C2, x: number, y: number, w: number, on: boolean, T: number) {
  kit.box(c, x - w / 2, y, w, 22, '#3d4048', null, 4);
  c.fillStyle = on ? `rgba(235,80,50,${0.6 + 0.25 * Math.sin(T * 6)})` : '#6b6e76';
  c.fillRect(x - w / 2 + 10, y + 3, w - 20, 5);
  kit.circle(c, x + w / 2 - 14, y + 15, 3, on ? '#ff5a3c' : '#9a9da6', null);
}

/** A tripod ring and gauze over a burner: top at y. */
export function stand(c: C2, x: number, y: number, w: number, bottom: number) {
  kit.line(c, x - w / 2 + 6, y, x - w / 2 - 6, bottom, D.metalDark, 3);
  kit.line(c, x + w / 2 - 6, y, x + w / 2 + 6, bottom, D.metalDark, 3);
  kit.box(c, x - w / 2, y, w, 5, '#b8bcc4', D.metalDark, 1);
}

/** An analog stopwatch at (x, y) with radius r showing `s` seconds; a small dial counts minutes. */
export function stopwatch(c: C2, x: number, y: number, r: number, s: number, unitS = 's') {
  kit.box(c, x - 7, y - r - 14, 14, 10, '#b9bec7', D.metalDark, 2);
  kit.circle(c, x, y, r + 4, '#d0d4db', D.metalDark, 2);
  kit.circle(c, x, y, r, '#fff', D.line, 1.5);
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * Math.PI * 2, maj = k % 5 === 0, r1 = maj ? r - 9 : r - 5;
    kit.line(c, x + r1 * Math.sin(a), y - r1 * Math.cos(a), x + (r - 1) * Math.sin(a), y - (r - 1) * Math.cos(a), D.ink, maj ? 1.6 : 0.8);
    if (k % 10 === 0) kit.txt(c, String(k), x + (r - 19) * Math.sin(a), y - (r - 19) * Math.cos(a), { size: 10 });
  }
  const mr = r * 0.26, mx = x, my = y + r * 0.42;
  kit.circle(c, mx, my, mr, '#f5f6f8', D.mute, 1);
  for (let k = 0; k < 15; k++) { const a = (k / 15) * Math.PI * 2; kit.line(c, mx + (mr - 3) * Math.sin(a), my - (mr - 3) * Math.cos(a), mx + mr * Math.sin(a), my - mr * Math.cos(a), D.mute, 0.8); }
  const am = ((s / 60) % 15) / 15 * Math.PI * 2;
  kit.line(c, mx, my, mx + (mr - 3) * Math.sin(am), my - (mr - 3) * Math.cos(am), D.ink, 1.4);
  const a = ((s % 60) / 60) * Math.PI * 2;
  kit.line(c, x - 10 * Math.sin(a), y + 10 * Math.cos(a), x + (r - 6) * Math.sin(a), y - (r - 6) * Math.cos(a), D.red, 2);
  kit.circle(c, x, y, 3.5, D.red, null);
  kit.txt(c, unitS, x, y - r * 0.38, { size: 10, color: D.mute });
}

/** Rising bubbles in a liquid between x0 and x1, from yBot up to the surface yTop. */
export function bubbles(c: C2, x0: number, x1: number, yTop: number, yBot: number, T: number, k: number) {
  if (k <= 0) return;
  const n = Math.round(4 + 14 * k);
  c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 1.3;
  for (let i = 0; i < n; i++) {
    const ph = (T * (0.6 + (i % 5) * 0.15) + i * 0.137) % 1;
    const x = x0 + ((i * 37) % 100) / 100 * (x1 - x0) + 3 * Math.sin(T * 5 + i);
    const y = yBot - ph * (yBot - yTop);
    const r = 1.5 + 3.5 * k * ph;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  }
}

/** Steam wisps above a surface at (x, y), strength k in 0…1. */
export function steam(c: C2, x: number, y: number, T: number, k: number, w = 60) {
  if (k <= 0) return;
  c.strokeStyle = `rgba(140,145,155,${0.5 * k})`; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const ph = (T * 0.8 + i / 3) % 1, xx = x - w / 2 + (i * w) / 2, yy = y - 10 - ph * 46;
    c.globalAlpha = Math.sin(ph * Math.PI);
    c.beginPath(); c.moveTo(xx, yy + 18); c.bezierCurveTo(xx - 8, yy + 10, xx + 8, yy + 6, xx, yy - 4); c.stroke();
  }
  c.globalAlpha = 1;
}

/** Water colour from cold blue to warm red. */
export function waterColor(T: number, a = 0.8): string {
  const p = kit.clamp((T - 10) / 80, 0, 1);
  const r = kit.lerp(126, 236, p), g = kit.lerp(186, 128, p), b = kit.lerp(236, 116, p);
  return `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a})`;
}

/** Does a typed reading match the true value within half a division? */
export const readOk = (typed: number, truth: number, division: number): boolean => Math.abs(typed - truth) <= division / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);
