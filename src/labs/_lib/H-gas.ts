/**
 * Shared helpers for batch H (grade 10: conservation laws, fluids, kinetic
 * theory, gas laws): a box of gas particles with 3D velocities drawn in 2D,
 * a round pressure gauge (manometer), a syringe, a piston cylinder, a
 * histogram and a least-squares line.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

export { K_B, R_GAS, AMU, gauss, Gas, type Particle } from '../10-2a-2/physics';

/** A round pressure gauge (Bourdon manometer) centred at (x, y): needle at v on min…max over a 270° arc. */
export function gauge(c: C2, x: number, y: number, r: number, v: number, o: { min?: number; max: number; minor: number; major: number; unit: string; lang: kit.Lang; digits?: number; title?: string }) {
  const min = o.min ?? 0;
  const ang = (u: number) => Math.PI * 0.75 + 1.5 * Math.PI * ((kit.clamp(u, min - (o.max - min) * 0.01, o.max * 1.01) - min) / (o.max - min));
  kit.circle(c, x, y, r + 7, '#d0d4db', D.metalDark, 2);
  kit.circle(c, x, y, r, '#fff', D.line, 1.4);
  const n = Math.round((o.max - min) / o.minor);
  for (let i = 0; i <= n; i++) {
    const u = min + i * o.minor, a = ang(u);
    const maj = Math.abs(u / o.major - Math.round(u / o.major)) < 1e-6;
    const mid = !maj && Math.abs((2 * u) / o.major - Math.round((2 * u) / o.major)) < 1e-6;
    const r1 = r - (maj ? 11 : mid ? 8 : 5);
    kit.line(c, x + r1 * Math.cos(a), y + r1 * Math.sin(a), x + (r - 1) * Math.cos(a), y + (r - 1) * Math.sin(a), D.ink, maj ? 1.5 : 0.8);
    if (maj) kit.txt(c, kit.num(u, o.digits ?? 0, o.lang), x + (r - 22) * Math.cos(a), y + (r - 22) * Math.sin(a), { size: 10 });
  }
  const a = ang(v);
  kit.line(c, x - 10 * Math.cos(a), y - 10 * Math.sin(a), x + (r - 7) * Math.cos(a), y + (r - 7) * Math.sin(a), D.red, 2.2);
  kit.circle(c, x, y, 4, D.red, null);
  kit.txt(c, o.unit, x, y + r * 0.42, { size: 11, color: D.mute });
  if (o.title) kit.txt(c, o.title, x, y - r - 18, { size: 12, weight: 600 });
}

/** The small square around the gauge needle's tip, for a magnifier. */
export function gaugeSpot(x: number, y: number, r: number, v: number, min: number, max: number): [number, number, number, number] {
  const a = Math.PI * 0.75 + 1.5 * Math.PI * ((kit.clamp(v, min, max) - min) / (max - min));
  const tx = x + (r - 10) * Math.cos(a), ty = y + (r - 10) * Math.sin(a);
  return [tx - 24, ty - 18, 48, 36];
}

/**
 * A horizontal syringe: barrel from x to x + len (0…max mL), nozzle on the left,
 * plunger face at volume v; the rod is as long as the barrel. Returns the plunger face x.
 */
export function syringe(c: C2, x: number, y: number, len: number, max: number, v: number, o: { minor: number; major: number; unit: string; gas?: string }) {
  const px = len / max, hh = 26, face = x + v * px;
  c.fillStyle = o.gas ?? 'rgba(200,220,245,0.55)'; c.fillRect(x, y - hh, v * px, 2 * hh);
  kit.box(c, face, y - hh + 2, 10, 2 * hh - 4, '#4a4f5a', null, 2);
  kit.box(c, face + 10, y - 5, len, 10, '#d5d8de', D.metalDark, 2);
  kit.box(c, face + 10 + len, y - 26, 10, 52, '#b9bec7', D.metalDark, 2);
  c.strokeStyle = D.glass; c.lineWidth = 2; c.strokeRect(x, y - hh, len + 4, 2 * hh);
  kit.box(c, x + len + 4, y - hh - 10, 8, 2 * hh + 20, '#e3e5ea', D.glass, 2);
  kit.box(c, x - 26, y - 5, 26, 10, '#e3e5ea', D.glass, 2);
  kit.scale(c, { x, y: y - hh, from: 0, to: max, px, minor: o.minor, major: o.major, side: -1, tick: 9, size: 10 });
  kit.txt(c, o.unit, x + len - 4, y + hh - 10, { size: 10, color: D.mute, align: 'right' });
  return face;
}

/** A vertical cylinder with a piston: inner box x…x+w, bottom at `bottom`, gas column height hGas px. Returns the gas top y. */
export function pistonCylinder(c: C2, x: number, bottom: number, w: number, hMax: number, hGas: number, gas = 'rgba(200,220,245,0.5)') {
  const top = bottom - hGas;
  c.fillStyle = gas; c.fillRect(x, top, w, hGas);
  kit.box(c, x + 2, top - 16, w - 4, 16, '#8d939e', D.metalDark, 2);
  kit.box(c, x + w / 2 - 5, top - 16 - (top - (bottom - hMax) + 30), 10, top - (bottom - hMax) + 30, '#c3c7cf', D.metalDark, 1);
  c.strokeStyle = D.glass; c.lineWidth = 3; c.beginPath();
  c.moveTo(x, bottom - hMax - 10); c.lineTo(x, bottom); c.lineTo(x + w, bottom); c.lineTo(x + w, bottom - hMax - 10); c.stroke();
  return top;
}

/** Bars of a histogram: counts[i] for bins of equal width across x…x+w, scaled so `peak` reaches height h. */
export function histogram(c: C2, x: number, base: number, w: number, h: number, counts: number[], peak: number, color = 'rgba(29,43,216,0.35)') {
  const bw = w / counts.length;
  c.fillStyle = color;
  counts.forEach((n, i) => { const hh = Math.min(h, (n / (peak || 1)) * h); c.fillRect(x + i * bw + 0.5, base - hh, bw - 1, hh); });
}

export { fitLine } from '../10-2a-2/physics';

/** The ✓ / ✗ mark of a check. */
export const mark = (ok: boolean) => (ok ? '✓' : '✗');
