/**
 * Batch M (grade 11: wave optics, geometric optics, relativity): colours of
 * wavelengths, intensity patterns on a screen, a screen ruler, polaroids,
 * lasers and a spaceship.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
export type RGB = [number, number, number];
const D = kit.COL;

/** Linear RGB (0…1) of monochromatic light of wavelength nm; dimmer towards the ends of the visible range. */
export function nmRgb(nm: number): RGB {
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) { r = (440 - nm) / 60; b = 1; }
  else if (nm >= 440 && nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm >= 490 && nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm >= 510 && nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm >= 580 && nm < 645) { r = 1; g = (645 - nm) / 65; }
  else if (nm >= 645 && nm <= 780) { r = 1; }
  const k = nm < 380 || nm > 780 ? 0 : nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (780 - nm)) / 80 : 1;
  return [r * k, g * k, b * k];
}

/** CSS colour of a light intensity triple (values above 1 are clipped), with a mild gamma so dim light stays visible. */
export function rgbCss(c: RGB, k = 1, alpha = 1): string {
  const f = (v: number) => Math.round(255 * Math.pow(kit.clamp(v * k, 0, 1), 0.7));
  return `rgba(${f(c[0])},${f(c[1])},${f(c[2])},${alpha})`;
}

/** CSS colour of wavelength nm, at full brightness. */
export function nmColor(nm: number, alpha = 1): string {
  const [r, g, b] = nmRgb(nm), m = Math.max(r, g, b, 1e-6);
  return rgbCss([r / m * 0.92, g / m * 0.92, b / m * 0.92], 1, alpha);
}

const SAMPLES: number[] = [];
for (let nm = 400; nm <= 700; nm += 10) SAMPLES.push(nm);
const WHITE = SAMPLES.reduce<RGB>((s, nm) => { const q = nmRgb(nm); return [s[0] + q[0], s[1] + q[1], s[2] + q[2]]; }, [0, 0, 0]);

/** Colour seen when white light (400–700 nm) has relative intensity f(nm) at each wavelength; f ≡ 1 gives white (1, 1, 1). */
export function whiteMix(f: (nm: number) => number): RGB {
  const s: RGB = [0, 0, 0];
  for (const nm of SAMPLES) { const q = nmRgb(nm), v = f(nm); s[0] += q[0] * v; s[1] += q[1] * v; s[2] += q[2] * v; }
  return [s[0] / WHITE[0], s[1] / WHITE[1], s[2] / WHITE[2]];
}

/** Single-slit factor (sin x / x)². */
export const sinc2 = (x: number): number => (Math.abs(x) < 1e-9 ? 1 : (Math.sin(x) / x) ** 2);

/**
 * A screen in a darkened box seen face-on: column u (0…1 across) gets colour f(u).
 * Draws w/step columns.
 */
export function strip(c: C2, x: number, y: number, w: number, h: number, f: (u: number) => RGB, step = 1) {
  c.fillStyle = '#17191e'; c.fillRect(x, y, w, h);
  for (let i = 0; i < w; i += step) {
    c.fillStyle = rgbCss(f((i + step / 2) / w));
    c.fillRect(x + i, y, step + 0.4, h);
  }
  c.strokeStyle = D.line; c.lineWidth = 1.5; c.strokeRect(x, y, w, h);
}

/** A screen ruler under a pattern: from…to mm, px per mm, ticks every mm, numbers every `major` mm. */
export function mmRuler(c: C2, x: number, y: number, from: number, to: number, px: number, major = 5, minor = 1) {
  kit.box(c, x - 6, y, (to - from) * px + 12, 30, '#f3e3b9', D.woodDark, 2);
  kit.scale(c, { x, y, from, to, px, minor, major, side: -1, tick: 11, size: 10, fmt: (v) => String(Math.round(v)).replace('-', '−') });
}

/** Front view of a polaroid in a frame at (x, y), radius r, its transmission axis at `deg` from the vertical. */
export function polaroid(c: C2, x: number, y: number, r: number, deg: number, label = '') {
  kit.circle(c, x, y, r + 7, '#dfe2e8', D.line, 1.5);
  kit.circle(c, x, y, r, 'rgba(120,110,90,0.25)', D.metalDark, 1);
  const a = (deg * Math.PI) / 180, ux = Math.sin(a), uy = -Math.cos(a);
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  for (let s = -r; s <= r; s += 6) kit.line(c, x + uy * s - ux * r, y - ux * s - uy * r, x + uy * s + ux * r, y - ux * s + uy * r, 'rgba(90,80,60,0.25)', 1);
  c.restore();
  kit.line(c, x - ux * (r + 9), y - uy * (r + 9), x + ux * (r + 9), y + uy * (r + 9), D.red, 2.2);
  if (label) kit.txt(c, label, x, y + r + 18, { size: 11, color: D.mute });
}

/** A laser on a stand, beam leaving to the right at (x, y), aperture glowing in colour `col`. */
export function laserBox(c: C2, x: number, y: number, col: string, label = '') {
  kit.box(c, x - 70, y - 12, 66, 24, '#3d4048', D.ink, 4);
  kit.box(c, x - 6, y - 6, 6, 12, '#a7adb7', D.ink, 1);
  kit.circle(c, x - 58, y, 3, col, null);
  kit.box(c, x - 50, y + 12, 10, 14, D.metalDark, null, 1);
  kit.box(c, x - 62, y + 26, 34, 5, D.metal, D.metalDark, 1);
  if (label) kit.txt(c, label, x - 37, y + 42, { size: 11, color: D.mute });
}

/** A spaceship pointing right, centre (x, y), length `len` px, height `h` px. */
export function ship(c: C2, x: number, y: number, len: number, h: number, body = '#dfe4ec', stripe = D.ac) {
  const x0 = x - len / 2, x1 = x + len / 2, nose = Math.min(len * 0.25, h * 1.2);
  c.fillStyle = body; c.strokeStyle = D.line; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(x0, y - h / 2); c.lineTo(x1 - nose, y - h / 2); c.quadraticCurveTo(x1, y - h / 4, x1, y);
  c.quadraticCurveTo(x1, y + h / 4, x1 - nose, y + h / 2); c.lineTo(x0, y + h / 2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = stripe; c.fillRect(x0 + 4, y - 2, Math.max(0, len - nose - 8), 4);
  c.fillStyle = D.metalDark; c.beginPath(); c.moveTo(x0, y - h / 2); c.lineTo(x0 - Math.min(14, len * 0.1), y - h / 2 - 8); c.lineTo(x0 + Math.min(20, len * 0.15), y - h / 2); c.fill();
  c.beginPath(); c.moveTo(x0, y + h / 2); c.lineTo(x0 - Math.min(14, len * 0.1), y + h / 2 + 8); c.lineTo(x0 + Math.min(20, len * 0.15), y + h / 2); c.fill();
}

