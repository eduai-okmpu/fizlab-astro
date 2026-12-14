/**
 * Shared drawing helpers for the grade 10 electricity labs (batch J):
 * capacitor, diode, thermistor and transistor symbols, a digital multimeter,
 * a pictorial parallel-plate capacitor, and a least-squares line fit.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';
import * as B from './B-circuit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

function frame(x1: number, y1: number, x2: number, y2: number) {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  return { L, ux, uy, nx: -uy, ny: ux, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
}

/** A capacitor symbol (two plates) on a segment, with a label beside it. */
export function capSym(c: C2, x1: number, y1: number, x2: number, y2: number, lbl?: string, side: 1 | -1 = 1, gap = 6) {
  const f = frame(x1, y1, x2, y2), hw = 16;
  B.wire(c, [[x1, y1], [f.mx - f.ux * gap, f.my - f.uy * gap]]);
  B.wire(c, [[f.mx + f.ux * gap, f.my + f.uy * gap], [x2, y2]]);
  for (const s of [-1, 1]) {
    const px = f.mx + f.ux * gap * s, py = f.my + f.uy * gap * s;
    kit.line(c, px + f.nx * hw, py + f.ny * hw, px - f.nx * hw, py - f.ny * hw, D.ink, 3);
  }
  if (lbl) B.label(c, lbl, f.mx, f.my, f.nx * side, f.ny * side, 26);
}

/** A diode symbol on a segment: the triangle points from (x1, y1) (anode) to (x2, y2) (cathode). */
export function diodeSym(c: C2, x1: number, y1: number, x2: number, y2: number, lbl?: string, side: 1 | -1 = 1, fill = '#fff') {
  const f = frame(x1, y1, x2, y2), s = 12;
  B.wire(c, [[x1, y1], [f.mx - f.ux * s, f.my - f.uy * s]]);
  B.wire(c, [[f.mx + f.ux * s, f.my + f.uy * s], [x2, y2]]);
  c.fillStyle = fill; c.strokeStyle = D.ink; c.lineWidth = 2;
  c.beginPath();
  c.moveTo(f.mx - f.ux * s + f.nx * s, f.my - f.uy * s + f.ny * s);
  c.lineTo(f.mx - f.ux * s - f.nx * s, f.my - f.uy * s - f.ny * s);
  c.lineTo(f.mx + f.ux * s, f.my + f.uy * s); c.closePath(); c.fill(); c.stroke();
  kit.line(c, f.mx + f.ux * s + f.nx * s, f.my + f.uy * s + f.ny * s, f.mx + f.ux * s - f.nx * s, f.my + f.uy * s - f.ny * s, D.ink, 2.5);
  if (lbl) B.label(c, lbl, f.mx, f.my, f.nx * side, f.ny * side, 22);
}

/** A thermistor symbol: a resistor crossed by a bent line, with "t°". */
export function thermSym(c: C2, x1: number, y1: number, x2: number, y2: number, lbl?: string, side: 1 | -1 = 1) {
  B.resistor(c, x1, y1, x2, y2, undefined, '#fff');
  const f = frame(x1, y1, x2, y2);
  const ax = f.mx - f.ux * 26 - f.nx * 16, ay = f.my - f.uy * 26 - f.ny * 16;
  const bx = f.mx + f.ux * 22 + f.nx * 16, by = f.my + f.uy * 22 + f.ny * 16;
  kit.line(c, ax - f.ux * 10, ay - f.uy * 10, ax, ay, D.ink, 1.5);
  kit.line(c, ax, ay, bx, by, D.ink, 1.5);
  kit.txt(c, 't°', bx + f.nx * 8 + f.ux * 6, by + f.ny * 8 + f.uy * 6, { size: 11, weight: 600 });
  if (lbl) B.label(c, lbl, f.mx, f.my, -f.nx * side, -f.ny * side, 22);
}

/**
 * An npn transistor symbol in a circle at (x, y): base on the left,
 * collector up, emitter down. Returns the three terminal points.
 */
export function npnSym(c: C2, x: number, y: number, r = 26) {
  kit.circle(c, x, y, r, '#fff', D.ink, 1.6);
  const bx = x - 7;
  kit.line(c, bx, y - 14, bx, y + 14, D.ink, 3.5);
  B.wire(c, [[x - r - 20, y], [bx, y]]);
  kit.line(c, bx, y - 6, x + 10, y - r + 4, D.ink, 2);
  kit.arrow(c, bx, y + 6, x + 10, y + r - 4, D.ink, 2, 9);
  B.wire(c, [[x + 10, y - r + 4], [x + 10, y - r - 20]]);
  B.wire(c, [[x + 10, y + r - 4], [x + 10, y + r + 20]]);
  return { base: [x - r - 20, y] as B.Pt, col: [x + 10, y - r - 20] as B.Pt, emit: [x + 10, y + r + 20] as B.Pt };
}

/** An LED (diode in a circle) with arrows of light whose brightness is glow 0…1. */
export function ledSym(c: C2, x1: number, y1: number, x2: number, y2: number, glow: number, lbl?: string) {
  const f = frame(x1, y1, x2, y2);
  B.glowAt(c, f.mx, f.my, glow, 34);
  diodeSym(c, x1, y1, x2, y2, lbl, 1, glow > 0.05 ? `rgba(255,120,90,${0.3 + 0.7 * Math.min(1, glow)})` : '#fff');
  for (const k of [-5, 5]) kit.arrow(c, f.mx + f.nx * 16 + f.ux * k, f.my + f.ny * 16 + f.uy * k, f.mx + f.nx * 30 + f.ux * (k + 8), f.my + f.ny * 30 + f.uy * (k + 8), D.orange, 1.3, 6);
}

/**
 * A digital multimeter: body, LCD with the reading and unit, a dial and
 * a caption (the mode, e.g. "Ω" or "µF"). Size 130 × 170 from (x, y).
 */
export function multimeter(c: C2, x: number, y: number, reading: string, unit: string, caption = '') {
  kit.box(c, x, y, 130, 170, '#f0c419', '#b48a0c', 12);
  kit.box(c, x + 10, y + 12, 110, 46, '#cfd8c4', '#5c6370', 4);
  kit.txt(c, reading, x + 92, y + 36, { size: 20, weight: 700, color: '#1f2a1c', align: 'right' });
  kit.txt(c, unit, x + 112, y + 44, { size: 11, weight: 600, color: '#1f2a1c', align: 'right' });
  kit.circle(c, x + 65, y + 100, 24, '#2f3440', D.ink, 1.5);
  kit.line(c, x + 65, y + 100, x + 65, y + 80, '#fff', 3);
  if (caption) kit.txt(c, caption, x + 65, y + 70, { size: 10, weight: 600, color: '#3a2f05' });
  kit.circle(c, x + 30, y + 148, 6, D.red, D.ink, 1); kit.circle(c, x + 100, y + 148, 6, '#2f3440', D.ink, 1);
  kit.txt(c, 'COM', x + 100, y + 134, { size: 9, color: '#3a2f05' });
}

/**
 * A pictorial parallel-plate capacitor seen from the side: two plates of
 * length `len` px, `gap` px apart, centred at (x, y); `fill` tints the dielectric;
 * `q` (0…1) sets how many + and − signs sit on the plates.
 */
export function plates(c: C2, x: number, y: number, len: number, gap: number, fill: string | null, q: number) {
  const top = y - gap / 2, bot = y + gap / 2;
  if (fill) { c.fillStyle = fill; c.fillRect(x - len / 2, top, len, gap); }
  kit.box(c, x - len / 2 - 4, top - 8, len + 8, 8, D.metal, D.metalDark, 1);
  kit.box(c, x - len / 2 - 4, bot, len + 8, 8, D.metal, D.metalDark, 1);
  const n = Math.round(Math.max(0, Math.min(1, q)) * 12);
  for (let i = 0; i < n; i++) {
    const px = x - len / 2 + ((i + 0.5) * len) / n;
    kit.txt(c, '+', px, top - 16, { size: 13, weight: 700, color: D.red });
    kit.txt(c, '−', px, bot + 18, { size: 14, weight: 700, color: D.ac });
  }
}

/** Least-squares straight line y = a + b·x through the points (needs ≥ 2 distinct x). */
export function fitLine(pts: [number, number][]): { a: number; b: number } | null {
  const n = pts.length;
  if (n < 2) return null;
  let sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
  const den = n * sxx - sx * sx;
  if (Math.abs(den) < 1e-12) return null;
  const b = (n * sxy - sx * sy) / den;
  return { a: (sy - b * sx) / n, b };
}
