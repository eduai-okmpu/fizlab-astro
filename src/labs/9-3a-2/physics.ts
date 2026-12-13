/** 9.3A-2 Work of a constant force and the change in kinetic energy of a glider (air track, no friction). */

/** Work of a constant force along the motion, J. */
export const work = (F: number, s: number): number => F * s;

/** Speed after a force F acts over a distance s on a mass m starting with speed v0. */
export const speedAfter = (F: number, s: number, m: number, v0 = 0): number => Math.sqrt(v0 * v0 + (2 * F * s) / m);

/** Kinetic energy, J. */
export const kinetic = (m: number, v: number): number => (m * v * v) / 2;

/** Time a flag of width d (m) blocks a light gate at speed v (m/s). */
export const gateTime = (d: number, v: number): number => d / v;

/** Speed from a light gate: v = d / Δt. */
export const speedFromGate = (d: number, dt: number): number => d / dt;

/** Time to cover s from rest under force F, s. */
export const pullTime = (F: number, s: number, m: number): number => Math.sqrt((2 * s * m) / F);

export const FLAG = 0.02; // m, width of the flag on the glider
export const MASSES = [0.2, 0.3, 0.5]; // kg
