/** 11.2C-2 Relativistic velocity addition u = (u′ + v)/(1 + u′v/c²) against the classical u = u′ + v; speeds in units of c. */

/** Distance between the two gates on Earth, light-seconds (6·10⁵ km). */
export const GATES = 2;

/** Speed relative to Earth of a body moving at u′ relative to a ship that moves at v (all in units of c). */
export const addRel = (up: number, v: number): number => (up + v) / (1 + up * v);

/** The classical (Galilean) sum u = u′ + v. */
export const addClassic = (up: number, v: number): number => up + v;

/** Speed relative to the ship from the speed u relative to Earth: u′ = (u − v)/(1 − uv/c²). */
export const subRel = (u: number, v: number): number => (u - v) / (1 - u * v);

/** Time, s, for a body at speed u (units of c) to cover L light-seconds. */
export const flightTime = (L: number, u: number): number => L / u;

/** Speed, units of c, from the time t (s) to cover L light-seconds. */
export const speedFrom = (L: number, t: number): number => L / t;
