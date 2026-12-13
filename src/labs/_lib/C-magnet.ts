/**
 * Batch C, magnetism: bar and horseshoe magnets, iron-filing patterns drawn
 * as short strokes along a pole-model field, compasses with degree dials,
 * and a pointer-drag helper. Field values are in tesla, lengths in metres.
 */
import * as kit from '../../kit';
type C2 = CanvasRenderingContext2D;

/** A magnetic "charge" (pole) at (x, y) m with strength q, A·m (N > 0, S < 0). */
export interface Pole { x: number; y: number; q: number }
const K = 1e-7; // μ0/4π, T·m/A

/** Field of a set of poles at (x, y), T. */
export function fieldAt(poles: Pole[], x: number, y: number): [number, number] {
  let bx = 0, by = 0;
  for (const p of poles) {
    const dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 1e-8, r = Math.sqrt(r2);
    const k = (K * p.q) / (r2 * r);
    bx += k * dx; by += k * dy;
  }
  return [bx, by];
}

/** The two poles of a bar magnet: centre (x, y), pole separation len, axis angle a (N end towards a), moment m A·m². */
export function barPoles(x: number, y: number, len: number, a: number, m: number): Pole[] {
  const q = m / len, ux = Math.cos(a) * len / 2, uy = Math.sin(a) * len / 2;
  return [{ x: x + ux, y: y + uy, q }, { x: x - ux, y: y - uy, q: -q }];
}

/** A painted bar magnet, centre (x, y) px, N half red towards angle a. */
export function drawBar(c: C2, x: number, y: number, len: number, w: number, a = 0, labels = true) {
  c.save(); c.translate(x, y); c.rotate(a);
  c.fillStyle = '#3b6fd8'; c.fillRect(-len / 2, -w / 2, len / 2, w);
  c.fillStyle = '#d64535'; c.fillRect(0, -w / 2, len / 2, w);
  c.strokeStyle = kit.COL.ink; c.lineWidth = 1.5; c.strokeRect(-len / 2, -w / 2, len, w);
  if (labels) {
    c.rotate(-a);
    const ex = Math.cos(a) * len * 0.33, ey = Math.sin(a) * len * 0.33;
    kit.txt(c, 'N', ex, ey, { size: 15, weight: 700, color: '#fff' });
    kit.txt(c, 'S', -ex, -ey, { size: 15, weight: 700, color: '#fff' });
  }
  c.restore();
}

/** A horseshoe magnet opening downward: legs at x ± gap/2, pole faces at yPole; left leg N. */
export function drawHorseshoe(c: C2, x: number, yPole: number, gap: number, h: number, w = 26) {
  const r = gap / 2 + w / 2, top = yPole - h;
  c.lineWidth = w; c.lineCap = 'butt';
  c.strokeStyle = '#8d939e'; c.beginPath(); c.arc(x, top + r, r, Math.PI, 0); c.stroke();
  c.strokeStyle = '#d64535'; c.beginPath(); c.moveTo(x - r, top + r); c.lineTo(x - r, yPole); c.stroke();
  c.strokeStyle = '#3b6fd8'; c.beginPath(); c.moveTo(x + r, top + r); c.lineTo(x + r, yPole); c.stroke();
  kit.txt(c, 'N', x - r, yPole - 14, { size: 14, weight: 700, color: '#fff' });
  kit.txt(c, 'S', x + r, yPole - 14, { size: 14, weight: 700, color: '#fff' });
}

/** Small deterministic random numbers, so filings do not jump between frames. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/**
 * Iron filings: `n` short strokes on random spots in the box, each along the
 * field there. `toM` turns px into metres; spots where `skip` is true (inside a
 * magnet) are left empty. Returns stroke lists in three shades, ready to draw.
 */
export function filings(poles: Pole[], box: [number, number, number, number], toM: number, n: number, skip: (x: number, y: number) => boolean, seed = 7) {
  const r = rng(seed), out: number[][] = [[], [], []];
  const [x0, y0, w, h] = box;
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * w, y = y0 + r() * h;
    if (skip(x, y)) continue;
    const [bx, by] = fieldAt(poles, x * toM, y * toM), B = Math.hypot(bx, by);
    if (B < 2e-5) continue;
    const L = 3 + Math.min(4, Math.log10(B / 2e-5) * 1.6), ux = (bx / B) * L, uy = (by / B) * L;
    const shade = B > 1e-3 ? 0 : B > 1.5e-4 ? 1 : 2;
    out[shade].push(x - ux, y - uy, x + ux, y + uy);
  }
  return out;
}

/** Draws the strokes made by `filings`. */
export function drawFilings(c: C2, f: number[][], fade = 1) {
  const a = [0.85, 0.6, 0.35];
  c.lineWidth = 1.3; c.lineCap = 'round';
  f.forEach((s, k) => {
    c.strokeStyle = `rgba(60,62,70,${a[k] * fade})`; c.beginPath();
    for (let i = 0; i < s.length; i += 4) { c.moveTo(s[i], s[i + 1]); c.lineTo(s[i + 2], s[i + 3]); }
    c.stroke();
  });
}

/** A compass: needle pointing (N end, red) along angle a (radians, canvas). With `dial`, a degree ring 0° up, every 2°. */
export function compass(c: C2, x: number, y: number, r: number, a: number, o: { dial?: boolean; letters?: boolean; lang?: kit.Lang } = {}) {
  kit.circle(c, x, y, r, '#fbfbfc', kit.COL.line, 2);
  if (o.dial) {
    for (let d = 0; d < 360; d += 2) {
      const t = (d - 90) * Math.PI / 180, L = d % 10 === 0 ? 0.16 : d % 5 === 0 ? 0.1 : 0.06;
      kit.line(c, x + Math.cos(t) * r * (0.96 - L), y + Math.sin(t) * r * (0.96 - L), x + Math.cos(t) * r * 0.96, y + Math.sin(t) * r * 0.96, kit.COL.line, d % 10 ? 0.6 : 1);
      if (d % 30 === 0 && r > 40) kit.txt(c, String(d > 180 ? 360 - d : d), x + Math.cos(t) * r * 0.68, y + Math.sin(t) * r * 0.68, { size: Math.max(8, r / 7), color: kit.COL.mute });
    }
  } else if (o.letters !== false) {
    kit.txt(c, o.lang === 'kk' ? 'С' : 'N', x, y - r * 0.72, { size: Math.max(9, r / 4), color: kit.COL.mute, weight: 600 });
  }
  const L = r * 0.82, w = Math.max(2.5, r * 0.1), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  c.fillStyle = '#d64535'; c.beginPath(); c.moveTo(x + ux * L, y + uy * L); c.lineTo(x + nx * w, y + ny * w); c.lineTo(x - nx * w, y - ny * w); c.closePath(); c.fill();
  c.fillStyle = '#3b6fd8'; c.beginPath(); c.moveTo(x - ux * L, y - uy * L); c.lineTo(x + nx * w, y + ny * w); c.lineTo(x - nx * w, y - ny * w); c.closePath(); c.fill();
  kit.circle(c, x, y, Math.max(2, r * 0.06), kit.COL.ink, null);
}

/** A round dial meter (ammeter, teslameter): value v on 0…max, minor divisions, unit label. Returns needle tip. */
export function dialMeter(c: C2, x: number, y: number, r: number, v: number, o: { min?: number; max: number; minor: number; major: number; unit: string; lang: kit.Lang; digits?: number; color?: string }) {
  const min = o.min ?? 0, a0 = Math.PI * 1.2, a1 = Math.PI * 1.8;
  const ang = (u: number) => a0 + ((kit.clamp(u, min - (o.max - min) * 0.02, o.max * 1.02) - min) / (o.max - min)) * (a1 - a0);
  kit.box(c, x - r - 10, y - r - 12, 2 * r + 20, r * 1.15 + 26, '#f7f7f9', kit.COL.line, 8);
  const n = Math.round((o.max - min) / o.minor);
  for (let i = 0; i <= n; i++) {
    const u = min + i * o.minor, t = ang(u), maj = Math.abs(u / o.major - Math.round(u / o.major)) < 1e-6;
    const L = maj ? 10 : 5;
    kit.line(c, x + Math.cos(t) * (r - L), y + Math.sin(t) * (r - L), x + Math.cos(t) * r, y + Math.sin(t) * r, kit.COL.ink, maj ? 1.3 : 0.8);
    if (maj) kit.txt(c, kit.numShort(u, o.digits ?? 1, o.lang), x + Math.cos(t) * (r - 20), y + Math.sin(t) * (r - 20), { size: 10, color: kit.COL.mute });
  }
  const t = ang(v), tip: [number, number] = [x + Math.cos(t) * (r - 4), y + Math.sin(t) * (r - 4)];
  kit.line(c, x, y, tip[0], tip[1], o.color ?? kit.COL.red, 2);
  kit.circle(c, x, y, 4, kit.COL.ink, null);
  kit.txt(c, o.unit, x, y - r * 0.45, { size: 13, weight: 600 });
  return tip;
}

/**
 * Drag on a canvas: `grab(x, y)` says whether to start, `move(x, y)` follows the
 * pointer, `drop()` ends. Coordinates are logical (stage units).
 */
export function drag(st: kit.Stage, grab: (x: number, y: number) => boolean, move: (x: number, y: number) => void, drop?: () => void) {
  let on = false;
  st.canvas.style.touchAction = 'none';
  st.canvas.addEventListener('pointerdown', (e) => {
    const [x, y] = st.point(e);
    if (!grab(x, y)) return;
    on = true; st.canvas.setPointerCapture?.(e.pointerId); move(x, y);
  });
  st.canvas.addEventListener('pointermove', (e) => { if (on) { const [x, y] = st.point(e); move(x, y); } });
  const end = () => { if (on) { on = false; drop?.(); } };
  st.canvas.addEventListener('pointerup', end);
  st.canvas.addEventListener('pointercancel', end);
}
