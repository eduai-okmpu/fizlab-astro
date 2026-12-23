/** 10.1C-1 A block slides from rest down an inclined chute: a = g(sin α − μ cos α); the friction coefficient is found from the measured acceleration. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Degrees to radians. */
export const rad = (deg: number): number => (deg * Math.PI) / 180;

/** Blocks sliding on a wooden chute: sliding (μ) and static (μs) friction coefficients. */
export const BLOCKS = [
  { id: 'wood', kk: 'Ағаш білеуше', en: 'Wooden block', mu: 0.30, mus: 0.36, color: '#c8a272' },
  { id: 'al', kk: 'Алюминий білеуше', en: 'Aluminium block', mu: 0.22, mus: 0.27, color: '#c9ced6' },
  { id: 'pl', kk: 'Пластмасса білеуше', en: 'Plastic block', mu: 0.16, mus: 0.20, color: '#74c0fc' },
];

/** Whether a block at rest starts to slide: tan α > μs. */
export const slides = (deg: number, mus: number): boolean => Math.tan(rad(deg)) > mus;
/** Acceleration of a sliding block: a = g(sin α − μ cos α), 0 if it does not slide. */
export const accel = (deg: number, mu: number, mus = mu, g = G): number =>
  slides(deg, mus) ? Math.max(0, g * (Math.sin(rad(deg)) - mu * Math.cos(rad(deg)))) : 0;
/** Acceleration from distance and time from rest: a = 2s/t². */
export const accelFrom = (s: number, t: number): number => (2 * s) / (t * t);
/** Time to slide a distance s from rest: t = √(2s/a). */
export const timeTo = (s: number, a: number): number => Math.sqrt((2 * s) / a);
/** Friction coefficient from the measured acceleration: μ = tan α − a/(g cos α). */
export const muFrom = (deg: number, a: number, g = G): number => Math.tan(rad(deg)) - a / (g * Math.cos(rad(deg)));
/** The smallest angle (deg) at which a block starts to slide: tan α₀ = μs. */
export const startAngle = (mus: number): number => (Math.atan(mus) * 180) / Math.PI;
/** Friction force on a block of mass m (N): μmg cos α when sliding, mg sin α when it holds still. */
export const friction = (m: number, deg: number, mu: number, mus = mu, g = G): number =>
  slides(deg, mus) ? mu * m * g * Math.cos(rad(deg)) : m * g * Math.sin(rad(deg));
