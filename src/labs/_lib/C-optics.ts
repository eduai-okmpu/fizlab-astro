/**
 * Batch C, ray optics: light rays, a laser, an optical disc (protractor),
 * lenses, mirrors, a candle and an arrow object, an optical bench rail,
 * and the vector laws of reflection and refraction.
 */
import * as kit from '../../kit';
type C2 = CanvasRenderingContext2D;

export const RAD = Math.PI / 180;
export const LASER = '#e0322b';

/** A light ray from (x1, y1) to (x2, y2); with `mid` an arrowhead halfway shows the direction. */
export function ray(c: C2, x1: number, y1: number, x2: number, y2: number, o: { color?: string; w?: number; alpha?: number; mid?: boolean; dash?: number[] } = {}) {
  const col = o.color ?? LASER;
  c.save(); c.globalAlpha = o.alpha ?? 1;
  kit.line(c, x1, y1, x2, y2, col, o.w ?? 2.2, o.dash);
  if (o.mid !== false && Math.hypot(x2 - x1, y2 - y1) > 30) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1);
    c.fillStyle = col; c.beginPath(); c.moveTo(mx + Math.cos(a) * 7, my + Math.sin(a) * 7);
    c.lineTo(mx + Math.cos(a + 2.6) * 7, my + Math.sin(a + 2.6) * 7); c.lineTo(mx + Math.cos(a - 2.6) * 7, my + Math.sin(a - 2.6) * 7); c.closePath(); c.fill();
  }
  c.restore();
}

/** A laser pointer whose beam leaves (x, y) along angle a. */
export function laser(c: C2, x: number, y: number, a: number) {
  c.save(); c.translate(x, y); c.rotate(a);
  kit.box(c, -54, -9, 50, 18, '#3d4048', kit.COL.ink, 4);
  kit.box(c, -8, -5, 8, 10, '#a7adb7', kit.COL.ink, 1);
  kit.circle(c, -40, 0, 3, LASER, null);
  c.restore();
}

/**
 * An optical disc: a circle of radius r around (x, y), ticks every degree,
 * numbers every 10° counted from the dashed normal (the vertical line), 0…90 in each quarter.
 */
export function disc(c: C2, x: number, y: number, r: number, o: { normal?: number; labels?: boolean } = {}) {
  const n0 = o.normal ?? -Math.PI / 2;
  kit.circle(c, x, y, r + 14, 'rgba(255,255,255,0.9)', kit.COL.line, 1.5);
  c.strokeStyle = kit.COL.ink;
  for (let d = 0; d < 360; d++) {
    const t = n0 + d * RAD, L = d % 10 === 0 ? 12 : d % 5 === 0 ? 8 : 4;
    c.lineWidth = d % 10 === 0 ? 1.2 : 0.7;
    c.beginPath(); c.moveTo(x + Math.cos(t) * (r + 14), y + Math.sin(t) * (r + 14)); c.lineTo(x + Math.cos(t) * (r + 14 - L), y + Math.sin(t) * (r + 14 - L)); c.stroke();
    if (o.labels !== false && d % 10 === 0) {
      const v = d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d;
      kit.txt(c, String(v), x + Math.cos(t) * (r - 8), y + Math.sin(t) * (r - 8), { size: 10, color: kit.COL.mute });
    }
  }
  kit.line(c, x + Math.cos(n0) * (r + 14), y + Math.sin(n0) * (r + 14), x - Math.cos(n0) * (r + 14), y - Math.sin(n0) * (r + 14), kit.COL.mute, 1, [6, 4]);
}

/** A thin lens at x on the axis y, half-height h: converging (convex) or diverging (concave). */
export function lens(c: C2, x: number, y: number, h: number, kind: 'conv' | 'div') {
  c.fillStyle = 'rgba(170,205,240,0.45)'; c.strokeStyle = '#4b7fb8'; c.lineWidth = 1.6;
  c.beginPath();
  if (kind === 'conv') { c.moveTo(x, y - h); c.quadraticCurveTo(x + 18, y, x, y + h); c.quadraticCurveTo(x - 18, y, x, y - h); }
  else { c.moveTo(x - 9, y - h); c.lineTo(x + 9, y - h); c.quadraticCurveTo(x + 1, y, x + 9, y + h); c.lineTo(x - 9, y + h); c.quadraticCurveTo(x - 1, y, x - 9, y - h); }
  c.fill(); c.stroke();
}

/** A plane mirror from (x1, y1) to (x2, y2), hatched on the side `back` (+1: left of the direction 1→2). */
export function mirror(c: C2, x1: number, y1: number, x2: number, y2: number, back: 1 | -1 = 1) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = uy * back, ny = -ux * back;
  c.strokeStyle = kit.COL.mute; c.lineWidth = 1;
  for (let s = 4; s < L; s += 9) { c.beginPath(); c.moveTo(x1 + ux * s, y1 + uy * s); c.lineTo(x1 + ux * s + nx * 8 - ux * 6, y1 + uy * s + ny * 8 - uy * 6); c.stroke(); }
  kit.line(c, x1, y1, x2, y2, '#5d7896', 4);
  kit.line(c, x1, y1, x2, y2, '#d6e6f5', 1.5);
}

/** An arrow standing on the axis at x, from y0 up to y0 − h (h < 0 points down); dashed for a virtual image. */
export function objArrow(c: C2, x: number, y0: number, h: number, color: string, dashed = false) {
  if (Math.abs(h) < 2) return;
  kit.line(c, x, y0, x, y0 - h, color, 3, dashed ? [5, 4] : undefined);
  const s = Math.sign(h), hd = Math.min(10, Math.abs(h) * 0.5);
  c.fillStyle = color; c.beginPath(); c.moveTo(x, y0 - h); c.lineTo(x - 6, y0 - h + s * hd); c.lineTo(x + 6, y0 - h + s * hd); c.closePath(); c.fill();
}

/** A candle on the axis: base at (x, y0), height h px; flame flickers with t. */
export function candle(c: C2, x: number, y0: number, h: number, t = 0, lit = true) {
  kit.box(c, x - 7, y0 - h, 14, h, '#f3ead2', '#b9a77a', 2);
  kit.line(c, x, y0 - h, x, y0 - h - 5, '#333', 1.5);
  if (lit) flame(c, x, y0 - h - 5, 1 + 0.06 * Math.sin(t * 9));
}

/** A candle flame whose wick top is at (x, y); `k` scales it, negative k draws it upside down. */
export function flame(c: C2, x: number, y: number, k = 1, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.translate(x, y); c.scale(Math.abs(k), k);
  c.fillStyle = 'rgba(255,170,40,0.95)'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(9, -8, 0, -24); c.quadraticCurveTo(-9, -8, 0, 0); c.fill();
  c.fillStyle = 'rgba(255,235,140,0.95)'; c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(4, -7, 0, -15); c.quadraticCurveTo(-4, -7, 0, -2); c.fill();
  c.restore();
}

/** An optical bench rail along y from x0, `cm` centimetres long, `px` px per cm; numbers every 10 cm. */
export function bench(c: C2, x0: number, y: number, cm: number, px: number) {
  kit.box(c, x0 - 10, y, cm * px + 20, 24, '#e9eaee', kit.COL.line, 3);
  kit.scale(c, { x: x0, y, from: 0, to: cm, px, minor: 1, major: 10, side: -1, tick: 9, size: 10 });
}

/** Unit direction after reflection of (dx, dy) from a surface with unit normal (nx, ny). */
export function reflect(dx: number, dy: number, nx: number, ny: number): [number, number] {
  const k = 2 * (dx * nx + dy * ny);
  return [dx - k * nx, dy - k * ny];
}

/** Unit direction after refraction from index n1 into n2 (Snell's law), or null for total internal reflection. Normal points towards the incoming ray. */
export function refract(dx: number, dy: number, nx: number, ny: number, n1: number, n2: number): [number, number] | null {
  const cosi = -(dx * nx + dy * ny), r = n1 / n2, k = 1 - r * r * (1 - cosi * cosi);
  if (k < 0) return null;
  const f = r * cosi - Math.sqrt(k);
  return [r * dx + f * nx, r * dy + f * ny];
}

/** Share of light reflected at a boundary n1 → n2 (Fresnel, unpolarised), angle of incidence a (rad). */
export function reflectance(n1: number, n2: number, a: number): number {
  const s = (n1 / n2) * Math.sin(a);
  if (s >= 1) return 1;
  const b = Math.asin(s), ci = Math.cos(a), ct = Math.cos(b);
  const rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct), rp = (n1 * ct - n2 * ci) / (n1 * ct + n2 * ci);
  return (rs * rs + rp * rp) / 2;
}
