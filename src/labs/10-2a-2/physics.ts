/**
 * 10.2A-2 The Maxwell distribution of molecular speeds, and the particle
 * model of a gas that the kinetic-theory and gas-law labs share.
 */

/** Boltzmann constant, J/K. */
export const K_B = 1.380649e-23;
/** Universal gas constant, J/(mol·K). */
export const R_GAS = 8.314;
/** Atomic mass unit, kg. */
export const AMU = 1.66054e-27;

/** A normal random number (mean 0, deviation 1), Box–Muller. */
export function gauss(): number {
  const u = 1 - Math.random(), v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export interface Particle { x: number; y: number; vx: number; vy: number; vz: number }

/**
 * Gas particles in a w × h px box. Velocities are real (m/s), with three
 * components; the box shows x and y. `k` turns m/s into px/s on screen.
 * Collisions between particles exchange momentum along a random 3D axis,
 * keeping energy and momentum, so any start relaxes to Maxwell's law.
 */
export class Gas {
  ps: Particle[] = [];
  /** Σ 2|vx| (m/s) of hits on the right wall since the last reset. */
  hits = 0;
  r = 3;
  w: number;
  h: number;
  k: number;
  constructor(w: number, h: number, k: number) { this.w = w; this.h = h; this.k = k; }

  /** Adds or removes particles to reach n; new ones get a Maxwell velocity with deviation sigma (m/s per axis). */
  setCount(n: number, sigma: number) {
    while (this.ps.length > n) this.ps.pop();
    while (this.ps.length < n) {
      this.ps.push({ x: this.r + Math.random() * (this.w - 2 * this.r), y: this.r + Math.random() * (this.h - 2 * this.r), vx: gauss() * sigma, vy: gauss() * sigma, vz: gauss() * sigma });
    }
  }

  /** Gives every particle the same speed v in a random direction. */
  monoSpeed(v: number) {
    for (const p of this.ps) {
      const z = 2 * Math.random() - 1, a = 2 * Math.PI * Math.random(), s = Math.sqrt(1 - z * z);
      p.vx = v * s * Math.cos(a); p.vy = v * s * Math.sin(a); p.vz = v * z;
    }
  }

  /** Multiplies all speeds by f (heating or cooling). */
  scale(f: number) { for (const p of this.ps) { p.vx *= f; p.vy *= f; p.vz *= f; } }

  /** Mean square speed, (m/s)². */
  meanSq(): number {
    if (!this.ps.length) return 0;
    let s = 0;
    for (const p of this.ps) s += p.vx * p.vx + p.vy * p.vy + p.vz * p.vz;
    return s / this.ps.length;
  }

  speeds(): number[] { return this.ps.map((p) => Math.hypot(p.vx, p.vy, p.vz)); }

  /** Moves the particles for dt seconds; collide = particles hit each other. */
  step(dt: number, collide = true) {
    const { w, h, r, k } = this;
    for (const p of this.ps) {
      p.x += p.vx * k * dt; p.y += p.vy * k * dt;
      if (p.x < r) { p.x = r; p.vx = Math.abs(p.vx); }
      if (p.x > w - r) { p.x = w - r; if (p.vx > 0) { this.hits += 2 * p.vx; p.vx = -p.vx; } }
      if (p.y < r) { p.y = r; p.vy = Math.abs(p.vy); }
      if (p.y > h - r) { p.y = h - r; p.vy = -Math.abs(p.vy); }
    }
    if (!collide) return;
    const n = this.ps.length, d2 = 4 * r * r;
    for (let i = 0; i < n; i++) {
      const a = this.ps[i];
      for (let j = i + 1; j < n; j++) {
        const b = this.ps[j], dx = b.x - a.x, dy = b.y - a.y;
        if (dx * dx + dy * dy > d2 || dx * (b.vx - a.vx) + dy * (b.vy - a.vy) >= 0) continue;
        // random axis in 3D, oriented so the particles approach along it
        const z = 2 * Math.random() - 1, t = 2 * Math.PI * Math.random(), s = Math.sqrt(1 - z * z);
        let nx = s * Math.cos(t), ny = s * Math.sin(t), nz = z;
        let g = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny + (a.vz - b.vz) * nz;
        if (g < 0) { nx = -nx; ny = -ny; nz = -nz; g = -g; }
        a.vx -= g * nx; a.vy -= g * ny; a.vz -= g * nz;
        b.vx += g * nx; b.vy += g * ny; b.vz += g * nz;
      }
    }
  }

  /** Draws the particles with the box's top-left corner at (x0, y0). Faster ones are redder. */
  draw(c: CanvasRenderingContext2D, x0: number, y0: number, vRef: number, color?: string) {
    for (const p of this.ps) {
      const s = Math.hypot(p.vx, p.vy, p.vz) / (vRef || 1);
      const col = color ?? `hsl(${Math.round(220 - Math.min(1, s / 2) * 220)},70%,50%)`;
      c.fillStyle = col; c.beginPath(); c.arc(x0 + p.x, y0 + p.y, this.r, 0, Math.PI * 2); c.fill();
    }
  }
}

/** Least-squares line y = a + b·x through points; null for fewer than two distinct x. */
export function fitLine(pts: [number, number][]): { a: number; b: number } | null {
  const n = pts.length;
  if (n < 2) return null;
  let sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
  const d = n * sxx - sx * sx;
  if (Math.abs(d) < 1e-12) return null;
  const b = (n * sxy - sx * sy) / d;
  return { a: (sy - b * sx) / n, b };
}


/** Gases for the speed distribution: molar mass, g/mol. */
export const GASES = [
  { id: 'He', kk: 'гелий', en: 'helium', M: 4.003 },
  { id: 'N2', kk: 'азот', en: 'nitrogen', M: 28.01 },
  { id: 'Ar', kk: 'аргон', en: 'argon', M: 39.95 },
  { id: 'Xe', kk: 'ксенон', en: 'xenon', M: 131.3 },
];

/** Mass of one molecule, kg, from the molar mass in g/mol. */
export const molecularMass = (M: number): number => M * AMU;

/** Maxwell distribution of speeds: probability density f(v), s/m, for molecule mass m (kg) at temperature T (K). */
export function maxwell(v: number, T: number, m: number): number {
  const a = m / (2 * K_B * T);
  return 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v);
}

/** Most probable speed √(2kT/m), m/s. */
export const mostProbable = (T: number, m: number): number => Math.sqrt((2 * K_B * T) / m);

/** Mean speed √(8kT/(πm)), m/s. */
export const meanSpeed = (T: number, m: number): number => Math.sqrt((8 * K_B * T) / (Math.PI * m));

/** Root-mean-square speed √(3kT/m), m/s. */
export const rmsSpeed = (T: number, m: number): number => Math.sqrt((3 * K_B * T) / m);

/** Temperature that matches a mean square speed of molecules of mass m: T = m⟨v²⟩/(3k), K. */
export const temperatureOf = (meanSq: number, m: number): number => (m * meanSq) / (3 * K_B);

/** Counts of speeds in `bins` bins of width w starting at 0 (speeds beyond the last bin are dropped). */
export function binCounts(speeds: number[], bins: number, w: number): number[] {
  const out = new Array(bins).fill(0);
  for (const s of speeds) { const i = Math.floor(s / w); if (i >= 0 && i < bins) out[i]++; }
  return out;
}
