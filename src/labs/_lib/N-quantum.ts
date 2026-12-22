/**
 * Shared helpers for batch N (grade 11, modules 11.3A–11.3C: light quanta,
 * atomic and nuclear physics): physical constants, a least-squares line,
 * a digital display and a spectrum strip. No imports, so physics files and
 * tests can use the pure part directly.
 */
type C2 = CanvasRenderingContext2D;

export const H = 6.62607015e-34; // J·s, Planck constant
export const C = 2.99792458e8; // m/s, speed of light
export const E = 1.602176634e-19; // C, elementary charge
export const ME = 9.1093837e-31; // kg, electron mass
export const HC = 1239.842; // eV·nm, h·c
export const U_MEV = 931.494; // MeV per atomic mass unit (u·c²)
export const M_H = 1.00782503; // u, hydrogen-1 atom
export const M_N = 1.00866492; // u, neutron
export const SIGMA = 5.670374e-8; // W/(m²·K⁴), Stefan–Boltzmann constant
export const KB = 1.380649e-23; // J/K, Boltzmann constant

/** Least-squares line y = a + b·x through points; returns { a, b }. */
export function fitLine(pts: [number, number][]): { a: number; b: number } {
  const n = pts.length;
  if (n < 2) return { a: n ? pts[0][1] : 0, b: 0 };
  let sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
  const d = n * sxx - sx * sx;
  if (Math.abs(d) < 1e-30) return { a: sy / n, b: 0 };
  const b = (n * sxy - sx * sy) / d;
  return { a: (sy - b * sx) / n, b };
}

/** Slope of the least-squares line through the origin y = k·x. */
export function fitOrigin(pts: [number, number][]): number {
  let sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sxx += x * x; sxy += x * y; }
  return sxx > 0 ? sxy / sxx : 0;
}

/** Whether a reading is within half a scale division of the true value. */
export const withinHalf = (read: number, truth: number, div: number): boolean => Math.abs(read - truth) <= div / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);

/** A digital display: dark window with green digits, a caption under it. */
export function lcd(c: C2, x: number, y: number, w: number, text: string, caption = '', o: { size?: number; h?: number; color?: string } = {}) {
  const h = o.h ?? 34, size = o.size ?? 17;
  c.fillStyle = '#e9ecf1'; c.strokeStyle = '#3d4048'; c.lineWidth = 1.5;
  c.beginPath(); c.roundRect(x - 6, y - 6, w + 12, h + 12 + (caption ? 16 : 0), 6); c.fill(); c.stroke();
  c.fillStyle = '#1f2a1f'; c.beginPath(); c.roundRect(x, y, w, h, 4); c.fill();
  c.font = `700 ${size}px "Golos Text", system-ui, sans-serif`; c.textAlign = 'right'; c.textBaseline = 'middle';
  c.fillStyle = o.color ?? '#8ef58e'; c.fillText(text, x + w - 8, y + h / 2);
  if (caption) {
    c.font = '400 11px "Golos Text", system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#62656f';
    c.fillText(caption, x + w / 2, y + h + 12);
  }
}

/**
 * A spectrum strip from lam0 to lam1 nm. `color(nm, alpha)` gives the colour
 * of light; `lines` are emission lines (nm, relative brightness 0…1);
 * `continuous` paints a rainbow background of that brightness.
 */
export function spectrumStrip(c: C2, o: {
  x: number; y: number; w: number; h: number; lam0: number; lam1: number;
  color: (nm: number, a: number) => string; lines?: { nm: number; I: number }[]; continuous?: number; width?: number;
}) {
  const X = (nm: number) => o.x + ((nm - o.lam0) / (o.lam1 - o.lam0)) * o.w;
  c.fillStyle = '#101216'; c.fillRect(o.x, o.y, o.w, o.h);
  if (o.continuous) for (let i = 0; i < o.w; i += 2) { const nm = o.lam0 + (i / o.w) * (o.lam1 - o.lam0); c.fillStyle = o.color(nm, o.continuous); c.fillRect(o.x + i, o.y, 2.2, o.h); }
  for (const l of o.lines ?? []) {
    if (l.nm < o.lam0 || l.nm > o.lam1) continue;
    c.fillStyle = o.color(l.nm, Math.min(1, 0.25 + 0.75 * l.I)); c.fillRect(X(l.nm) - (o.width ?? 1.5), o.y, 2 * (o.width ?? 1.5), o.h);
  }
  c.strokeStyle = '#3d4048'; c.lineWidth = 1.5; c.strokeRect(o.x, o.y, o.w, o.h);
  return X;
}
