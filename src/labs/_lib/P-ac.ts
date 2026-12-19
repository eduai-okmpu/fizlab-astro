/**
 * Batch P, grade 11 alternating current and electromagnetic waves (11.1B-4…11.1C-4):
 * extra units, a two-trace oscilloscope, a power-line pylon, a transformer symbol,
 * a house, an aircraft, a radar screen and a wire grid seen from the front.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Unit symbols not in L-osc, in Kazakh and English. */
const UNITS = {
  uA: ['мкА', 'µA'], mm2: ['мм²', 'mm²'], kV: ['кВ', 'kV'], km: ['км', 'km'], us: ['мкс', 'µs'],
  Vdiv: ['В/бөл.', 'V/div'], usdiv: ['мкс/бөл.', 'µs/div'], msdiv: ['мс/бөл.', 'ms/div'], nF: ['нФ', 'nF'], kOhm: ['кОм', 'kΩ'],
} as const;

/** A unit symbol from this batch's table in the page language. */
export const pu = (k: keyof typeof UNITS, lang: kit.Lang): string => UNITS[k][lang === 'kk' ? 0 : 1];

/** Index of the smallest meter range whose top holds v (the last one if none does). */
export const fitRange = (v: number, ranges: readonly { max: number }[]): number => {
  const i = ranges.findIndex((r) => r.max >= v);
  return i < 0 ? ranges.length - 1 : i;
};

/** A small caption with a white background, centred. */
export const cap = (c: C2, s: string, x: number, y: number, color: string = D.ink, size = 12, weight = 400) =>
  kit.txt(c, s, x, y, { size, color, weight, bg: 'rgba(255,255,255,0.85)' });

/** A steel lattice pylon of height h standing at (x, y = ground); returns the y of its cross-arm. */
export function pylon(c: C2, x: number, y: number, h: number) {
  const top = y - h, arm = top + h * 0.18;
  c.strokeStyle = D.metalDark; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(x - h * 0.18, y); c.lineTo(x - 3, top); c.lineTo(x + 3, top); c.lineTo(x + h * 0.18, y); c.stroke();
  c.lineWidth = 1;
  for (let k = 1; k < 6; k++) {
    const y1 = top + (h * (k - 1)) / 5, y2 = top + (h * k) / 5;
    const w1 = 3 + (h * 0.15 * (k - 1)) / 5, w2 = 3 + (h * 0.15 * k) / 5;
    c.beginPath(); c.moveTo(x - w1, y1); c.lineTo(x + w2, y2); c.moveTo(x + w1, y1); c.lineTo(x - w2, y2); c.stroke();
  }
  kit.line(c, x - h * 0.22, arm, x + h * 0.22, arm, D.metalDark, 2.2);
  for (const s of [-1, 1]) kit.line(c, x + s * h * 0.2, arm, x + s * h * 0.2, arm + 8, '#8aa0b8', 3);
  return arm + 8;
}

/** A transformer symbol: two overlapping circles at (x, y), radius r, with a caption under it. */
export function transformerSym(c: C2, x: number, y: number, r: number, label = '') {
  kit.circle(c, x - r * 0.55, y, r, 'rgba(255,255,255,0.9)', D.ink, 2);
  c.strokeStyle = D.ink; c.lineWidth = 2; c.beginPath(); c.arc(x + r * 0.55, y, r, 0, Math.PI * 2); c.stroke();
  if (label) kit.txt(c, label, x, y + r + 14, { size: 11, color: D.mute });
}

/** A small house at (x, y = ground), width w; lit windows glow with `glow` (0…1). */
export function house(c: C2, x: number, y: number, w: number, glow: number) {
  const h = w * 0.7;
  kit.box(c, x - w / 2, y - h, w, h, '#efe6d6', D.line, 2);
  c.fillStyle = '#b5553f'; c.strokeStyle = D.line; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(x - w / 2 - 6, y - h); c.lineTo(x, y - h - w * 0.45); c.lineTo(x + w / 2 + 6, y - h); c.closePath(); c.fill(); c.stroke();
  const g = Math.max(0, Math.min(1, glow));
  for (const s of [-1, 1]) kit.box(c, x + s * w * 0.22 - w * 0.12, y - h * 0.72, w * 0.24, h * 0.3, `rgba(255,${200 + 30 * g},${80 + 40 * (1 - g)},${0.15 + 0.85 * g})`, D.line, 1);
}

/** An aircraft seen from above, pointing along angle a (rad, 0 = right), size s px. */
export function aircraft(c: C2, x: number, y: number, a: number, s: number, color: string = D.ink) {
  c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = color;
  c.beginPath();
  c.moveTo(s, 0); c.lineTo(s * 0.6, -s * 0.12); c.lineTo(s * 0.1, -s * 0.12); c.lineTo(-s * 0.2, -s * 0.8); c.lineTo(-s * 0.4, -s * 0.8);
  c.lineTo(-s * 0.25, -s * 0.12); c.lineTo(-s * 0.7, -s * 0.12); c.lineTo(-s * 0.9, -s * 0.4); c.lineTo(-s, -s * 0.4); c.lineTo(-s * 0.9, 0);
  c.lineTo(-s, s * 0.4); c.lineTo(-s * 0.9, s * 0.4); c.lineTo(-s * 0.7, s * 0.12); c.lineTo(-s * 0.25, s * 0.12); c.lineTo(-s * 0.4, s * 0.8);
  c.lineTo(-s * 0.2, s * 0.8); c.lineTo(s * 0.1, s * 0.12); c.lineTo(s * 0.6, s * 0.12); c.closePath(); c.fill();
  c.restore();
}

/** The round screen of a radar (plan view) at (cx, cy), radius R: light face, range rings every `ring` of `rings`, a bearing scale. */
export function radarScreen(c: C2, cx: number, cy: number, R: number, rings: number, ringLabel: (k: number) => string) {
  kit.circle(c, cx, cy, R + 16, '#2f3440', '#1d2027', 2);
  kit.circle(c, cx, cy, R, '#f1f7ee', '#8a9a88', 1.5);
  for (let k = 1; k <= rings; k++) {
    c.strokeStyle = '#c3d3c0'; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, (R * k) / rings, 0, Math.PI * 2); c.stroke();
    kit.txt(c, ringLabel(k), cx + 4, cy - (R * k) / rings + 8, { size: 9, color: '#5d7a5a', align: 'left' });
  }
  for (let d = 0; d < 360; d += 30) {
    const a = (d * Math.PI) / 180;
    kit.line(c, cx, cy, cx + R * Math.sin(a), cy - R * Math.cos(a), '#d7e3d4', 1);
    kit.txt(c, String(d), cx + (R + 8) * Math.sin(a), cy - (R + 8) * Math.cos(a), { size: 9, color: '#e8e9ee' });
  }
}

/** The rotating beam of a radar screen at bearing b (rad from north, clockwise), with a fading trail. */
export function radarSweep(c: C2, cx: number, cy: number, R: number, b: number) {
  for (let k = 0; k < 24; k++) {
    const a0 = b - (k + 1) * 0.03, a1 = b - k * 0.03;
    c.fillStyle = `rgba(47,138,74,${0.28 * (1 - k / 24)})`;
    c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, a0 - Math.PI / 2, a1 - Math.PI / 2); c.closePath(); c.fill();
  }
  kit.line(c, cx, cy, cx + R * Math.sin(b), cy - R * Math.cos(b), D.green, 2);
}

/** A grid of parallel metal wires in a round frame, seen along the beam, the wires at `deg` from the vertical. */
export function wireGrid(c: C2, x: number, y: number, r: number, deg: number, label = '') {
  kit.circle(c, x, y, r + 7, '#dfe2e8', D.line, 1.5);
  kit.circle(c, x, y, r, '#fbfbfc', D.metalDark, 1);
  const a = (deg * Math.PI) / 180, ux = Math.sin(a), uy = -Math.cos(a);
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  for (let s = -r; s <= r; s += 8) kit.line(c, x - uy * s - ux * r, y + ux * s - uy * r, x - uy * s + ux * r, y + ux * s + uy * r, D.metalDark, 1.6);
  c.restore();
  if (label) kit.txt(c, label, x, y + r + 18, { size: 11, color: D.mute });
}

/** A double-headed arrow through (x, y) of half-length r at `deg` from the vertical: the direction in which E oscillates. */
export function eArrow(c: C2, x: number, y: number, r: number, deg: number, color: string = D.red) {
  if (r < 2) { kit.circle(c, x, y, 3, color, null); return; }
  const a = (deg * Math.PI) / 180, ux = Math.sin(a) * r, uy = -Math.cos(a) * r;
  kit.arrow(c, x, y, x + ux, y + uy, color, 2.5, 9);
  kit.arrow(c, x, y, x - ux, y - uy, color, 2.5, 9);
}
