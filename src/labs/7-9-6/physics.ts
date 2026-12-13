/** 7.9-6 The golden rule of mechanics for ideal (frictionless, weightless) simple machines. */
export const G = 9.8;
export type Machine = 'lever' | 'pulleys' | 'plane';
export const MACHINES: Machine[] = ['lever', 'pulleys', 'plane'];
export const GAINS = [2, 3, 4];
export const LEVER_SHORT = 0.3; // m, the arm the load hangs on

/** Force needed with a gain in force k. */
export const effort = (m: number, k: number): number => (m * G) / k;
/** Distance the effort moves when the load rises by h. */
export const effortPath = (h: number, k: number): number => k * h;
export const usefulWork = (m: number, h: number): number => m * G * h;
export const effortWork = (m: number, h: number, k: number): number => effort(m, k) * effortPath(h, k);
/** Turn of the lever (radians) that lifts the load by h. */
export const leverAngle = (h: number, short = LEVER_SHORT): number => Math.asin(Math.min(1, h / short));
