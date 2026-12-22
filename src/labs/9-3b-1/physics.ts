/** 9.3B-1 A simple pendulum: finding g from the period. */

/** Period of small oscillations T = 2π√(l/g), s. */
export const period0 = (l: number, g: number): number => 2 * Math.PI * Math.sqrt(l / g);

/** Period at amplitude θ₀ (rad), with the first corrections for large swings. */
export const period = (l: number, g: number, th0: number): number => period0(l, g) * (1 + th0 ** 2 / 16 + (11 * th0 ** 4) / 3072);

/** g from the length and the period: g = 4π²l / T². */
export const gFrom = (l: number, T: number): number => (4 * Math.PI ** 2 * l) / (T * T);

/** One RK4 step of θ'' = −(g/l)·sin θ. */
export function step(s: { th: number; w: number }, dt: number, l: number, g: number): void {
  const f = (th: number) => -(g / l) * Math.sin(th);
  const k1t = s.w, k1w = f(s.th);
  const k2t = s.w + (k1w * dt) / 2, k2w = f(s.th + (k1t * dt) / 2);
  const k3t = s.w + (k2w * dt) / 2, k3w = f(s.th + (k2t * dt) / 2);
  const k4t = s.w + k3w * dt, k4w = f(s.th + k3t * dt);
  s.th += ((k1t + 2 * k2t + 2 * k3t + k4t) * dt) / 6;
  s.w += ((k1w + 2 * k2w + 2 * k3w + k4w) * dt) / 6;
}

export const PLANETS = [
  { id: 'earth', kk: 'Жер', en: 'Earth', g: 9.81 },
  { id: 'moon', kk: 'Ай', en: 'Moon', g: 1.62 },
  { id: 'mars', kk: 'Марс', en: 'Mars', g: 3.71 },
  { id: 'jupiter', kk: 'Юпитер', en: 'Jupiter', g: 24.79 },
];

/** The next thread length after lengthening (dir = +1) or shortening (dir = −1) by 10…20 cm (r in 0…1), kept in 0,30…1,90 m and whole centimetres. */
export function nextLength(l: number, dir: 1 | -1, r: number): number {
  const d = 0.1 + 0.1 * r;
  let v = l + dir * d;
  if (v > 1.9) v = l - d;
  if (v < 0.3) v = l + d;
  return Math.round(Math.min(1.9, Math.max(0.3, v)) * 100) / 100;
}

/** Phase of the swing (rad) from the angle and the angular velocity: grows by 2π each full oscillation. */
export const phase = (th: number, w: number, l: number, g: number): number => Math.atan2(-w / Math.sqrt(g / l), th);
