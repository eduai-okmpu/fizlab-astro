/** 11.1A-3 Damped oscillations of a load on a spring with a vane moving in air or a liquid. */
export const K = 20; // N/m, stiffness of the spring
export const A0 = 5; // cm, initial displacement

/** Media the vane moves in, with the resistance coefficient b (F = −bv), kg/s. */
export const MEDIA = [
  { id: 'air', kk: 'ауа', en: 'air', b: 0.03, color: 'rgba(255,255,255,0)' },
  { id: 'water', kk: 'су', en: 'water', b: 0.2, color: 'rgba(126,186,236,0.55)' },
  { id: 'oil', kk: 'машина майы', en: 'motor oil', b: 0.6, color: 'rgba(235,190,80,0.55)' },
  { id: 'glycerol', kk: 'глицерин', en: 'glycerol', b: 6, color: 'rgba(225,215,170,0.75)' },
] as const;

/** Damping coefficient β = b/(2m), 1/s. */
export const beta = (b: number, m: number): number => b / (2 * m);

/** Natural angular frequency ω₀ = √(k/m), rad/s. */
export const omega0 = (k: number, m: number): number => Math.sqrt(k / m);

/** Angular frequency of damped oscillations ω = √(ω₀² − β²), rad/s; 0 when there are no oscillations. */
export const omegaD = (k: number, m: number, b: number): number => Math.sqrt(Math.max(0, k / m - beta(b, m) ** 2));

/** Critical resistance coefficient b = 2√(km), kg/s: above it the motion is aperiodic. */
export const critical = (k: number, m: number): number => 2 * Math.sqrt(k * m);

/** Displacement x(t) after release from x = A at rest (any damping), same units as A. */
export function displacement(A: number, k: number, m: number, b: number, t: number): number {
  const be = beta(b, m), w0 = omega0(k, m);
  if (be < w0 - 1e-9) { const w = Math.sqrt(w0 * w0 - be * be); return A * Math.exp(-be * t) * (Math.cos(w * t) + (be / w) * Math.sin(w * t)); }
  if (be > w0 + 1e-9) {
    const g = Math.sqrt(be * be - w0 * w0), r1 = -be + g, r2 = -be - g;
    return A * ((r1 * Math.exp(r2 * t) - r2 * Math.exp(r1 * t)) / (r1 - r2));
  }
  return A * (1 + be * t) * Math.exp(-be * t);
}

/** Period of damped oscillations T = 2π/ω, s (Infinity if aperiodic). */
export const periodD = (k: number, m: number, b: number): number => { const w = omegaD(k, m, b); return w > 0 ? (2 * Math.PI) / w : Infinity; };

/** Amplitude of the n-th maximum Aₙ = A₀·e^(−βnT). */
export const nthMax = (A: number, k: number, m: number, b: number, n: number): number => A * Math.exp(-beta(b, m) * n * periodD(k, m, b));

/** Logarithmic decrement λ = βT. */
export const decrement = (k: number, m: number, b: number): number => beta(b, m) * periodD(k, m, b);

/** β from two amplitudes a time t apart: β = ln(A₀/Aₙ)/t. */
export const betaFrom = (A0: number, An: number, t: number): number => Math.log(A0 / An) / t;
