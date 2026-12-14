/** 10.1E-1 Work of an elastic force and the change in kinetic energy of a cart it launches. */

/** Spring stiffnesses of the three launcher springs, N/m. */
export const SPRINGS = [50, 100, 150];
/** Cart masses, kg. */
export const MASSES = [0.2, 0.4, 0.6];
/** Width of the flag that crosses the light gate, m. */
export const FLAG = 0.05;

/** Elastic force of a spring compressed by x (m), N. */
export const springForce = (k: number, x: number): number => k * x;

/** Work of the elastic force while the spring straightens from compression x, J. */
export const springWork = (k: number, x: number): number => (k * x * x) / 2;

/** The same work from the largest force F and the compression x: A = Fx/2, J. */
export const workFromForce = (F: number, x: number): number => (F * x) / 2;

/** Speed of the cart (mass m) after the spring lets go, m/s (no friction). */
export const launchSpeed = (k: number, x: number, m: number): number => x * Math.sqrt(k / m);

/** Time the flag of width d (m) blocks the light gate at speed v, s. */
export const gateTime = (d: number, v: number): number => d / v;

/** Kinetic energy, J. */
export const kinetic = (m: number, v: number): number => (m * v * v) / 2;
