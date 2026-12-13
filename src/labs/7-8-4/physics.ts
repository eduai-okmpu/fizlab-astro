/** 7.8-4 Conservation of mechanical energy with a pendulum and a light gate at the bottom. */
export const G = 9.8;
export const L = 1; // m, length of the thread
export const D = 0.02; // m, diameter of the ball
/** Speed at the bottom after release from height h (no losses): mgh = mv²/2. */
export const bottomSpeed = (h: number, kept = 1): number => Math.sqrt(2 * G * h * kept);
/** Time the ball blocks the light gate, s. */
export const gateTime = (v: number, d = D): number => d / v;
export const speedFromGate = (t: number, d = D): number => d / t;
export const potential = (m: number, h: number): number => m * G * h;
export const kinetic = (m: number, v: number): number => (m * v * v) / 2;
/** Release angle for a release height h. */
export const releaseAngle = (h: number, len = L): number => Math.acos(1 - h / len);
