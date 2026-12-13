/**
 * Shared helpers for batch F (grade 9, modules 9.4A–9.4C: atom, nucleus,
 * physics and the environment): meters, a Geiger counter, nucleons,
 * visible-light colours, plot frames, a seeded random generator and a
 * pointer drag helper for card-sorting activities.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Seeded pseudo-random numbers in [0, 1) (mulberry32), so tests are repeatable. */
export function rng(seed = 1): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A Poisson-distributed whole number with mean m (Knuth for small m, normal for large). */
export function poisson(m: number, r: () => number = Math.random): number {
  if (m <= 0) return 0;
  if (m > 60) {
    const u = Math.max(1e-12, r()), v = r();
    return Math.max(0, Math.round(m + Math.sqrt(m) * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)));
  }
  const L = Math.exp(-m);
  let k = 0, p = 1;
  do { k++; p *= r(); } while (p > L);
  return k - 1;
}

/** Approximate colour of visible light of wavelength nm (outside 380–750 nm: grey/violet-ish). */
export function wavelengthColor(nm: number, alpha = 1): string {
  let r = 0, g = 0, b = 0;
  if (nm < 380) { r = 0.45; g = 0.3; b = 0.75; }
  else if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else if (nm <= 750) { r = 1; }
  else { r = 0.55; g = 0.25; b = 0.25; }
  const k = nm >= 380 && nm < 420 ? 0.4 + (0.6 * (nm - 380)) / 40 : nm > 700 && nm <= 750 ? 0.4 + (0.6 * (750 - nm)) / 50 : 1;
  const f = (v: number) => Math.round(255 * Math.pow(Math.max(0, v) * k, 0.8));
  return `rgba(${f(r)},${f(g)},${f(b)},${alpha})`;
}

/** Colour of a hot body at temperature T (K), roughly as the eye sees it. */
export function tempColor(T: number): string {
  const t = T / 100;
  let r: number, g: number, b: number;
  if (t <= 66) { r = 255; g = 99.47 * Math.log(Math.max(t, 1)) - 161.1; b = t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305.0; }
  else { r = 329.7 * Math.pow(t - 60, -0.1332); g = 288.1 * Math.pow(t - 60, -0.0755); b = 255; }
  const c = (v: number) => Math.round(Math.max(0, Math.min(255, v)));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

/**
 * Analog meter with a needle (ammeter, voltmeter, power meter). The scale
 * runs from `min` to `max` over ±55° about the vertical. Returns nothing.
 */
export function meter(c: C2, o: {
  x: number; y: number; w?: number; value: number; min?: number; max: number; minor: number; major: number;
  unit: string; label?: string; fmt?: (v: number) => string; color?: string;
}) {
  const w = o.w ?? 150, h = w * 0.72, min = o.min ?? 0;
  kit.box(c, o.x - w / 2, o.y - h / 2, w, h, '#f7f7f9', D.line, 8);
  const px = o.x, py = o.y + h * 0.32, R = w * 0.4, A = (55 * Math.PI) / 180;
  const ang = (v: number) => -A + ((v - min) / (o.max - min)) * 2 * A;
  c.strokeStyle = D.line; c.lineWidth = 1;
  c.beginPath(); c.arc(px, py, R, -Math.PI / 2 - A, -Math.PI / 2 + A); c.stroke();
  const n = Math.round((o.max - min) / o.minor);
  for (let i = 0; i <= n; i++) {
    const v = min + i * o.minor, a = ang(v) - Math.PI / 2;
    const maj = Math.abs(v / o.major - Math.round(v / o.major)) < 1e-6;
    const L = maj ? 9 : 5;
    c.beginPath(); c.moveTo(px + Math.cos(a) * R, py + Math.sin(a) * R); c.lineTo(px + Math.cos(a) * (R - L), py + Math.sin(a) * (R - L)); c.stroke();
    if (maj) kit.txt(c, o.fmt ? o.fmt(v) : String(Math.round(v * 100) / 100), px + Math.cos(a) * (R - 19), py + Math.sin(a) * (R - 19), { size: 10, color: D.mute });
  }
  const v = Math.max(min - (o.max - min) * 0.03, Math.min(o.max + (o.max - min) * 0.03, o.value));
  const a = ang(v) - Math.PI / 2;
  kit.line(c, px, py, px + Math.cos(a) * (R + 4), py + Math.sin(a) * (R + 4), o.color ?? D.red, 2);
  kit.circle(c, px, py, 4, D.ink, null);
  kit.txt(c, o.unit, px, py - R * 0.42, { size: 13, weight: 600 });
  if (o.label) kit.txt(c, o.label, o.x, o.y + h / 2 + 12, { size: 12, color: D.mute });
}

/** Geiger counter: a tube on a cable and a box with a digital display. */
export function geiger(c: C2, o: { x: number; y: number; count: string; label: string; tubeX: number; tubeY: number; flash?: number }) {
  // tube (horizontal, window on the left)
  kit.box(c, o.tubeX, o.tubeY - 9, 92, 18, '#c9ced6', D.metalDark, 9);
  kit.box(c, o.tubeX - 4, o.tubeY - 7, 8, 14, '#7a7f89', null, 2);
  c.strokeStyle = '#333'; c.lineWidth = 2; c.beginPath();
  c.moveTo(o.tubeX + 92, o.tubeY); c.bezierCurveTo(o.tubeX + 140, o.tubeY, o.x - 30, o.y + 70, o.x, o.y + 40); c.stroke();
  kit.box(c, o.x - 70, o.y - 40, 140, 80, '#e9ecf1', D.line, 8);
  kit.box(c, o.x - 56, o.y - 28, 112, 34, '#1f2a1f', null, 4);
  kit.txt(c, o.count, o.x + 48, o.y - 11, { size: 20, weight: 700, color: '#8ef58e', align: 'right' });
  kit.circle(c, o.x - 50, o.y + 22, 5, (o.flash ?? 0) > 0 ? '#ff5a3c' : '#7a2c22', D.line, 1);
  kit.txt(c, o.label, o.x + 6, o.y + 22, { size: 11, color: D.mute });
}

/** One nucleon: proton (red, "+") or neutron (grey). */
export function nucleon(c: C2, x: number, y: number, r: number, proton: boolean) {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, proton ? '#ff9a8a' : '#e2e4e8');
  g.addColorStop(1, proton ? '#c83a2a' : '#8a909b');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 0.8; c.stroke();
  if (proton && r >= 5) kit.txt(c, '+', x, y + 0.5, { size: Math.round(r * 1.3), color: '#fff', weight: 700 });
}

/** Packs n nucleons (z protons) into a roughly round cluster around (x, y). */
export function nucleus(c: C2, x: number, y: number, z: number, n: number, r: number) {
  const A = z + n;
  const pts: [number, number][] = [];
  for (let i = 0; i < A; i++) {
    const rr = r * 0.95 * Math.sqrt((i + 0.5) / Math.max(A, 1)) * Math.sqrt(A) * 0.55, a = i * 2.39996;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  // spread protons evenly through the cluster
  const isP = (i: number) => Math.floor(((i + 1) * z) / A) > Math.floor((i * z) / A);
  for (let i = A - 1; i >= 0; i--) nucleon(c, pts[i][0], pts[i][1], r, isP(i));
}

/**
 * Frame of a plot: axes, ticks, grid and labels. Returns functions mapping
 * data to canvas coordinates.
 */
export function plotFrame(c: C2, o: {
  x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number;
  xStep: number; yStep?: number; xLabel: string; yLabel: string; fmtX?: (v: number) => string; fmtY?: (v: number) => string;
}) {
  const X = (v: number) => o.x + ((v - o.x0) / (o.x1 - o.x0)) * o.w;
  const Y = (v: number) => o.y + o.h - ((v - o.y0) / (o.y1 - o.y0)) * o.h;
  c.fillStyle = '#fff'; c.fillRect(o.x, o.y, o.w, o.h);
  c.lineWidth = 1;
  for (let v = Math.ceil(o.x0 / o.xStep) * o.xStep; v <= o.x1 + 1e-9; v += o.xStep) {
    kit.line(c, X(v), o.y, X(v), o.y + o.h, D.rule, 1);
    kit.txt(c, o.fmtX ? o.fmtX(v) : String(Math.round(v * 1000) / 1000), X(v), o.y + o.h + 12, { size: 11, color: D.mute });
  }
  if (o.yStep) for (let v = Math.ceil(o.y0 / o.yStep) * o.yStep; v <= o.y1 + 1e-9; v += o.yStep) {
    kit.line(c, o.x, Y(v), o.x + o.w, Y(v), D.rule, 1);
    kit.txt(c, o.fmtY ? o.fmtY(v) : String(Math.round(v * 1000) / 1000), o.x - 6, Y(v), { size: 11, color: D.mute, align: 'right' });
  }
  kit.line(c, o.x, o.y, o.x, o.y + o.h, D.ink, 1.5);
  kit.line(c, o.x, o.y + o.h, o.x + o.w, o.y + o.h, D.ink, 1.5);
  kit.txt(c, o.xLabel, o.x + o.w, o.y + o.h + 28, { size: 12, align: 'right' });
  kit.txt(c, o.yLabel, o.x + 4, o.y - 10, { size: 12, align: 'left' });
  return { X, Y };
}

/**
 * Pointer dragging on a stage: `pick(x, y)` returns the thing under the
 * pointer (or null); `move` gets the new position; `drop` the final one.
 */
export function dragger<T>(st: kit.Stage, o: { pick: (x: number, y: number) => T | null; move: (t: T, x: number, y: number) => void; drop: (t: T, x: number, y: number) => void }) {
  let cur: T | null = null;
  const cv = st.canvas;
  cv.style.touchAction = 'none';
  cv.addEventListener('pointerdown', (e) => {
    const [x, y] = st.point(e);
    cur = o.pick(x, y);
    if (cur !== null) { try { cv.setPointerCapture(e.pointerId); } catch { /* old browser */ } o.move(cur, x, y); }
  });
  cv.addEventListener('pointermove', (e) => { if (cur === null) return; const [x, y] = st.point(e); o.move(cur, x, y); });
  const end = (e: PointerEvent) => { if (cur === null) return; const [x, y] = st.point(e); const t = cur; cur = null; o.drop(t, x, y); };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', () => { cur = null; });
}

/** Fisher–Yates shuffle (returns a new array). */
export function shuffle<T>(a: T[], r: () => number = Math.random): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
