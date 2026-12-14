/**
 * Batch I (grade 10: thermodynamics, liquids and solids, electrostatics):
 * drawing helpers shared by these labs. Pure drawing, no state.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Deterministic pseudo-random numbers in [0, 1) for steady pictures. */
export const hash = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** Gas molecules jiggling inside a rectangle; speed grows with the temperature T (K). */
export function molecules(c: C2, x: number, y: number, w: number, h: number, n: number, T: number, t: number, color = '#4f7cc9') {
  const v = Math.sqrt(Math.max(T, 1) / 300) * 0.35;
  c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const px = (hash(i) + t * v * (0.6 + hash(i + 50))) % 2, py = (hash(i + 100) + t * v * (0.5 + hash(i + 150))) % 2;
    const fx = px < 1 ? px : 2 - px, fy = py < 1 ? py : 2 - py;
    c.beginPath(); c.arc(x + 4 + fx * (w - 8), y + 4 + fy * (h - 8), 2.6, 0, Math.PI * 2); c.fill();
  }
}

/**
 * A vertical gas cylinder with a piston. The gas fills from `bottom` up to
 * `pistonY`. Returns the piston's top y.
 */
export function gasCylinder(c: C2, o: { x: number; w: number; top: number; bottom: number; pistonY: number; T: number; t: number; n?: number; gas?: string; rod?: boolean; locked?: boolean }) {
  const l = o.x - o.w / 2, ph = 16;
  const k = kit.clamp((o.T - 250) / 450, 0, 1);
  c.fillStyle = o.gas ?? `rgba(${Math.round(kit.lerp(200, 250, k))},${Math.round(kit.lerp(225, 205, k))},${Math.round(kit.lerp(250, 190, k))},0.9)`;
  c.fillRect(l, o.pistonY, o.w, o.bottom - o.pistonY);
  molecules(c, l, o.pistonY, o.w, o.bottom - o.pistonY, o.n ?? 26, o.T, o.t);
  kit.box(c, l + 1, o.pistonY - ph, o.w - 2, ph, '#9aa1ad', D.metalDark, 2);
  if (o.rod !== false) kit.box(c, o.x - 5, o.top - 24, 10, o.pistonY - ph - o.top + 24, '#c3c7cf', D.metalDark, 2);
  c.strokeStyle = D.ink; c.lineWidth = 3;
  c.beginPath(); c.moveTo(l - 2, o.top); c.lineTo(l - 2, o.bottom + 2); c.lineTo(l + o.w + 2, o.bottom + 2); c.lineTo(l + o.w + 2, o.top); c.stroke();
  if (o.locked) {
    kit.box(c, l - 14, o.pistonY - ph - 4, 12, 6, D.red, null, 1); kit.box(c, l + o.w + 2, o.pistonY - ph - 4, 12, 6, D.red, null, 1);
  }
  return o.pistonY - ph;
}

/** A point charge as a coloured ball with its sign: red for +, blue for −. */
export function charge(c: C2, x: number, y: number, q: number, r = 13, label?: string) {
  const pos = q >= 0;
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.15, x, y, r);
  g.addColorStop(0, pos ? '#ffb3a8' : '#a9c4ff'); g.addColorStop(1, pos ? '#d64535' : '#2f5fd0');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1; c.stroke();
  kit.txt(c, pos ? '+' : '−', x, y + 0.5, { size: Math.round(r * 1.3), weight: 700, color: '#fff' });
  if (label) kit.txt(c, label, x, y - r - 10, { size: 12, weight: 600, bg: 'rgba(255,255,255,0.8)' });
}

/** A field arrow from (x, y) along (ex, ey) whose length grows with the logarithm of the size. */
export function logArrow(c: C2, x: number, y: number, ex: number, ey: number, ref: number, maxLen: number, color: string = D.ac, w = 2) {
  const m = Math.hypot(ex, ey);
  if (m <= 0 || !Number.isFinite(m)) return;
  const L = kit.clamp(maxLen * (0.35 + 0.3 * Math.log10(m / ref)), 6, maxLen);
  kit.arrow(c, x, y, x + (ex / m) * L, y + (ey / m) * L, color, w, Math.min(9, L * 0.5));
}

/** A light square grid with a numbered edge every `major` cells (cell size `px`, one cell = `unit`). */
export function grid(c: C2, x: number, y: number, w: number, h: number, px: number, o: { major?: number; label?: (i: number) => string } = {}) {
  c.fillStyle = '#fbfcfe'; c.fillRect(x, y, w, h);
  const maj = o.major ?? 5;
  for (let i = 0; i * px <= w + 0.1; i++) kit.line(c, x + i * px, y, x + i * px, y + h, i % maj ? '#eef0f4' : '#dde0e7', 1);
  for (let j = 0; j * px <= h + 0.1; j++) kit.line(c, x, y + j * px, x + w, y + j * px, j % maj ? '#eef0f4' : '#dde0e7', 1);
  if (o.label) {
    for (let i = 0; i * px <= w + 0.1; i += maj) kit.txt(c, o.label(i), x + i * px, y + h + 10, { size: 10, color: D.mute });
    for (let j = 0; j * px <= h + 0.1; j += maj) kit.txt(c, o.label(j), x - 6, y + h - j * px, { size: 10, color: D.mute, align: 'right' });
  }
  c.strokeStyle = D.line; c.lineWidth = 1; c.strokeRect(x, y, w, h);
}

/** A wide horizontal heat arrow (for Q into or out of a body), labelled. */
export function heatArrow(c: C2, x1: number, y1: number, x2: number, y2: number, color: string, label: string, w = 10) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 4) return;
  c.save(); c.translate(x1, y1); c.rotate(a);
  c.fillStyle = color; c.beginPath();
  c.moveTo(0, -w / 2); c.lineTo(L - w * 1.4, -w / 2); c.lineTo(L - w * 1.4, -w * 1.1); c.lineTo(L, 0);
  c.lineTo(L - w * 1.4, w * 1.1); c.lineTo(L - w * 1.4, w / 2); c.lineTo(0, w / 2); c.closePath(); c.fill();
  c.restore();
  if (label) kit.txt(c, label, (x1 + x2) / 2, (y1 + y2) / 2 - w - 8, { size: 12, weight: 600, color, bg: 'rgba(255,255,255,0.8)' });
}

/** An energy bar (for Q, A, ΔU) standing on `base`, signed: negative values hang below. */
export function energyBar(c: C2, x: number, base: number, w: number, v: number, px: number, color: string, label: string, value: string, maxH = 120) {
  const h = kit.clamp(v * px, -maxH, maxH);
  c.fillStyle = color; c.fillRect(x - w / 2, h >= 0 ? base - h : base, w, Math.abs(h));
  c.strokeStyle = D.line; c.lineWidth = 1; c.strokeRect(x - w / 2, h >= 0 ? base - h : base, w, Math.abs(h));
  kit.txt(c, label, x, base + maxH + 16, { size: 13, weight: 600 });
  kit.txt(c, value, x, h >= 0 ? base - h - 10 : base - 10, { size: 11, color: D.ink });
}

/** A thermal reservoir block (hot or cold) with its temperature written on it. */
export function reservoir(c: C2, x: number, y: number, w: number, h: number, hot: boolean, title: string, temp: string) {
  kit.box(c, x, y, w, h, hot ? '#f8d3c8' : '#cfe0f6', hot ? '#c0503c' : '#3d6fb8', 6);
  kit.txt(c, title, x + w / 2, y + h / 2 - 9, { size: 12, weight: 600, color: hot ? '#9c3424' : '#244f8f' });
  kit.txt(c, temp, x + w / 2, y + h / 2 + 10, { size: 12, color: D.ink });
}

/** Drag on a canvas: `grab(x, y)` says whether to start, `move(x, y)` follows the pointer, `drop()` ends (logical units). */
export function drag(st: kit.Stage, grab: (x: number, y: number) => boolean, move: (x: number, y: number) => void, drop?: () => void) {
  let on = false;
  st.canvas.style.touchAction = 'none';
  st.canvas.addEventListener('pointerdown', (e) => {
    const [x, y] = st.point(e);
    if (!grab(x, y)) return;
    on = true; try { st.canvas.setPointerCapture(e.pointerId); } catch { /* old browser */ } move(x, y);
  });
  st.canvas.addEventListener('pointermove', (e) => { if (on) { const [x, y] = st.point(e); move(x, y); } });
  const end = () => { if (on) { on = false; drop?.(); } };
  st.canvas.addEventListener('pointerup', end);
  st.canvas.addEventListener('pointercancel', end);
}
