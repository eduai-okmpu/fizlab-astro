/**
 * Quality pass F (grade 11 atomic and nuclear physics): drawing helpers for the
 * reworked labs 11-3B-2 (grating goniometer with a vernier) and 11-3C-4
 * (cloud chamber tracks measured with a ruler).
 */
import * as kit from '../../kit';
type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/**
 * The magnified view of a goniometer's angle scale and vernier. The view moves with
 * the telescope: the vernier stays put, its zero at x + zero, and the main scale
 * (divisions of 0.5°, numbers every 1°) slides under it. The vernier has 10 divisions
 * over 9 main divisions, so it reads to 0.05°; its even marks carry 0, 0.1 … 0.5.
 */
export function vernier(c: C2, x: number, y: number, w: number, deg: number, o: { px?: number; zero?: number; fmt: (v: number, d: number) => string }) {
  const P = o.px ?? 60, vz = x + (o.zero ?? 80), yb = y + 46;
  c.save();
  c.beginPath(); c.rect(x, y, w, 100); c.clip();
  // main scale plate (the table) and vernier plate (on the telescope arm)
  const g1 = c.createLinearGradient(0, y, 0, yb); g1.addColorStop(0, '#e9ebef'); g1.addColorStop(1, '#f7f8fa');
  c.fillStyle = g1; c.fillRect(x, y, w, yb - y);
  const g2 = c.createLinearGradient(0, yb, 0, y + 100); g2.addColorStop(0, '#fbfaf4'); g2.addColorStop(1, '#e6e3d6');
  c.fillStyle = g2; c.fillRect(vz - 26, yb, 9 * 0.5 * P + 52, 54);
  kit.line(c, x, yb, x + w, yb, D.line, 1);
  const a0 = Math.floor((deg - (vz - x) / P) * 2) / 2, a1 = deg + (x + w - vz) / P;
  for (let a = a0; a <= a1 + 1e-9; a += 0.5) {
    const X = Math.round(vz + (a - deg) * P) + 0.5, whole = Math.abs(a - Math.round(a)) < 1e-6;
    kit.line(c, X, yb, X, yb - (whole ? 18 : 11), D.ink, 1);
    if (whole && a >= 0) kit.txt(c, String(Math.round(a)), X, yb - 28, { size: 13, weight: 600 });
  }
  for (let k = 0; k <= 10; k++) {
    const X = Math.round(vz + k * 0.45 * P) + 0.5;
    kit.line(c, X, yb, X, yb + (k % 2 ? 11 : 17), k ? D.ink : D.red, k ? 1 : 1.6);
    if (k % 2 === 0) kit.txt(c, k ? o.fmt(k * 0.05, 1) : '0', X, yb + 30, { size: 11, color: k ? D.ink : D.red, weight: k ? 400 : 700 });
  }
  c.restore();
  c.strokeStyle = D.line; c.lineWidth = 1.5; c.strokeRect(x, y, w, 100);
}

/** A rotated school ruler whose zero is at (x, y), lying along the canvas angle a (rad), cm marks and half-cm ticks; its numbers stay upright. */
export function rulerAlong(c: C2, x: number, y: number, a: number, cm: number, px: number, o: { off?: number; fine?: boolean } = {}) {
  const off = o.off ?? 6;
  c.save(); c.translate(x, y); c.rotate(a);
  c.fillStyle = 'rgba(243,227,185,0.88)'; c.strokeStyle = D.woodDark; c.lineWidth = 1;
  c.fillRect(-10, off, cm * px + 20, 22); c.strokeRect(-10, off, cm * px + 20, 22);
  const step = o.fine ? 0.1 : 0.5;
  for (let v = 0; v <= cm + 1e-9; v += step) {
    const r = Math.round(v * 10), X = v * px;
    kit.line(c, X, off, X, off + (r % 10 === 0 ? 9 : r % 5 === 0 ? 6 : 4), D.ink, r % 10 === 0 ? 1 : 0.7);
    if (r % 10 === 0 && (r / 10) % (px < 18 ? 2 : 1) === 0) {
      c.save(); c.translate(X, off + 16); c.rotate(-a); kit.txt(c, String(r / 10), 0, 0, { size: 9 }); c.restore();
    }
  }
  c.restore();
}

/** A droplet track from (x0, y0) to (x1, y1) in a cloud chamber: thick, slightly ragged, thinning over its last `tail` px; the last droplet sits exactly at (x1, y1). */
export function track(c: C2, x0: number, y0: number, x1: number, y1: number, seed: number, o: { w?: number; grow?: number; alpha?: number; tail?: number } = {}) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, w = o.w ?? 2.6, g = Math.min(1, o.grow ?? 1);
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const n = Math.max(8, Math.round(L / (w * 0.6))), tf = Math.min(0.5, (o.tail ?? 0.15 * L) / L);
  for (let i = 0; i <= n * g; i++) {
    const f = i / n, wd = w * (f < 1 - tf ? 1 : 0.35 + (0.65 * (1 - f)) / tf);
    const j = (rnd() - 0.5) * w * 0.6, px = x0 + ux * L * f - uy * j, py = y0 + uy * L * f + ux * j;
    c.fillStyle = `rgba(245,247,250,${(o.alpha ?? 0.85) * (0.55 + 0.45 * rnd())})`;
    c.beginPath(); c.arc(px, py, wd * (0.5 + 0.5 * rnd()), 0, Math.PI * 2); c.fill();
  }
}
