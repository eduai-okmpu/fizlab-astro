/** 9.2A-3 Measuring free-fall acceleration with a simple pendulum: T = 2π√(l/g), so g = 4π²l/T². */

/** Places with their free-fall acceleration g, m/s². */
export const PLACES = [
  { id: 'astana', kk: 'Астана', en: 'Astana', g: 9.811 },
  { id: 'almaty', kk: 'Алматы', en: 'Almaty', g: 9.802 },
  { id: 'equator', kk: 'Экватор', en: 'Equator', g: 9.780 },
  { id: 'pole', kk: 'Солтүстік полюс', en: 'North Pole', g: 9.832 },
  { id: 'mars', kk: 'Марс', en: 'Mars', g: 3.71 },
  { id: 'moon', kk: 'Ай', en: 'Moon', g: 1.62 },
];

/** Period of small oscillations of a simple pendulum: T = 2π√(l/g). */
export const period = (l: number, g: number): number => 2 * Math.PI * Math.sqrt(l / g);
/** Free-fall acceleration from the length and the period: g = 4π²l/T². */
export const gFrom = (l: number, T: number): number => (4 * Math.PI * Math.PI * l) / (T * T);
/** Period from the time t of N full oscillations: T = t/N. */
export const periodFrom = (t: number, N: number): number => t / N;
/** g from the slope k of the straight line T² = k·l: g = 4π²/k. */
export const gFromSlope = (k: number): number => (4 * Math.PI * Math.PI) / k;
/** Slope of the best line through the origin for (l, T²) points: k = Σ l·T² / Σ l². */
export function slope(pts: [number, number][]): number {
  let a = 0, b = 0;
  for (const [l, T2] of pts) { a += l * T2; b += l * l; }
  return b ? a / b : 0;
}
/** Angle of the pendulum (same units as θ₀) at time t after release from θ₀: θ = θ₀ cos(2πt/T). */
export const angle = (th0: number, T: number, t: number): number => th0 * Math.cos((2 * Math.PI * t) / T);
/** Relative error in percent: |a − b|/b · 100. */
export const errorPct = (a: number, b: number): number => (Math.abs(a - b) / b) * 100;
