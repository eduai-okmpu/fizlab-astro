/** 10.1D-3 The rule of moments: a plank on a fulcrum balances when m1·g·d1 = m2·g·d2; an unknown mass is found from the balance. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Masses of the bricks that can be put on the plank, kg. */
export const MASSES = [0.5, 1, 1.5, 2, 2.5, 3];
/** Hidden masses of the mystery box, kg. */
export const MYSTERY = [0.75, 1.25, 1.5, 2.25, 2.5];

/** Moment of the weight of a mass m at distance d from the fulcrum, N·m: M = mgd. */
export const moment = (m: number, d: number, g = G): number => m * g * d;
/** Which way the plank tips: −1 left side down, 0 balanced, +1 right side down. */
export const tips = (Ml: number, Mr: number): -1 | 0 | 1 => (Math.abs(Ml - Mr) < 1e-9 ? 0 : Ml > Mr ? -1 : 1);
/** Unknown mass from a balance: mx = m·d/dx. */
export const unknownMass = (m: number, d: number, dx: number): number => (m * d) / dx;
/** Distance at which a mass m balances the moment M: d = M/(mg). */
export const balanceDistance = (M: number, m: number, g = G): number => M / (m * g);
/** Force on the fulcrum when balanced (plank weight not counted): N = (m1 + m2)g. */
export const support = (m1: number, m2: number, g = G): number => (m1 + m2) * g;
