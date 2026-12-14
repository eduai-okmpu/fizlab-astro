/** 10.1C-6 Conservation of angular momentum: a person on a turning platform pulls two dumbbells in; I falls, ω grows, L = Iω stays the same. */

/** Moment of inertia of the platform and the person without the dumbbells, kg·m². */
export const I0 = 2.0;
/** Mass of each dumbbell, kg. */
export const MD = 2.0;
/** Distance of the dumbbells from the axis with the arms stretched out, m. */
export const R_OUT = 0.8;

/** Moment of inertia with the dumbbells at distance r: I = I0 + 2·m·r². */
export const inertia = (r: number, i0 = I0, m = MD): number => i0 + 2 * m * r * r;
/** Angular momentum: L = Iω. */
export const momentum = (I: number, w: number): number => I * w;
/** Angular speed after I changes with L kept: ω = L/I. */
export const omegaAfter = (L: number, I: number): number => L / I;
/** Kinetic energy of rotation: E = Iω²/2 = L²/(2I). */
export const energy = (I: number, w: number): number => (I * w * w) / 2;
/** Period of one turn: T = 2π/ω. */
export const period = (w: number): number => (2 * Math.PI) / w;
/** Angular speed from the period: ω = 2π/T. */
export const omegaFrom = (T: number): number => (2 * Math.PI) / T;
/** Work the person does pulling the dumbbells in from r1 to r2 (the gain in kinetic energy), J. */
export const workIn = (L: number, r1: number, r2: number): number => (L * L) / (2 * inertia(r2)) - (L * L) / (2 * inertia(r1));
