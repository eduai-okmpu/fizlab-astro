/** 9.1A-3 Problems on straight-line uniformly accelerated motion, generated with round numbers. */
export type Kind = 'a' | 's' | 'brake' | 'v' | 't';
export const KINDS: Kind[] = ['a', 's', 'brake', 'v', 't'];

export interface Problem { kind: Kind; v0: number; v: number; a: number; t: number; s: number; answer: number }

/** Acceleration from the start and end speeds and the time: a = (v − v0)/t. */
export const accel = (v0: number, v: number, t: number): number => (v - v0) / t;
/** Distance: s = v0·t + at²/2. */
export const dist = (v0: number, a: number, t: number): number => v0 * t + (a * t * t) / 2;
/** Speed after a distance s: v = √(v0² + 2as). */
export const speedAfter = (v0: number, a: number, s: number): number => Math.sqrt(Math.max(0, v0 * v0 + 2 * a * s));
/** Braking distance to a stop with deceleration of size b: s = v0²/(2b). */
export const brakeDist = (v0: number, b: number): number => (v0 * v0) / (2 * b);
/** Speed at time t: v = v0 + at. */
export const speedAt = (v0: number, a: number, t: number): number => v0 + a * t;

const pick = <T>(xs: T[], r: () => number): T => xs[Math.floor(r() * xs.length) % xs.length];

/** Make one problem of the given kind; every given value is a round number. */
export function makeProblem(kind: Kind, r: () => number = Math.random): Problem {
  const v0 = pick([0, 2, 4, 5, 6, 8, 10], r);
  if (kind === 'brake') {
    const u = pick([10, 12, 15, 20, 25], r), b = pick([2, 2.5, 4, 5], r), t = u / b;
    return { kind, v0: u, v: 0, a: -b, t, s: brakeDist(u, b), answer: brakeDist(u, b) };
  }
  const a = pick([0.5, 1, 1.5, 2, 2.5, 3], r), t = pick([2, 4, 5, 6, 8, 10], r);
  const v = speedAt(v0, a, t), s = dist(v0, a, t);
  const answer = kind === 'a' ? a : kind === 's' ? s : kind === 'v' ? v : t;
  return { kind, v0, v, a, t, s, answer };
}

/** Position, speed of a body at time τ in the problem's motion (stops at the end of the motion). */
export function motionAt(p: Problem, tau: number): [number, number] {
  const T = Math.min(tau, p.t);
  return [dist(p.v0, p.a, T), speedAt(p.v0, p.a, T)];
}

/** Is an answer within 1 % (or 0.01) of the right value? */
export const isRight = (ans: number, right: number): boolean => Math.abs(ans - right) <= Math.max(0.01, Math.abs(right) * 0.01);
