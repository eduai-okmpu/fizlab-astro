/** 7.9-5 Fixed and movable pulleys (frictionless, light rope). The movable pulley has its own mass. */
export const G = 9.8;
export const BLOCK = 0.04; // kg, mass of the movable pulley
export const LOADS = [0.1, 0.2, 0.3, 0.4, 0.5]; // kg
export type Mode = 'fixed' | 'movable';

/** Pull on the rope, N. */
export const ropeForce = (mode: Mode, m: number, block = BLOCK): number => (mode === 'fixed' ? m * G : ((m + block) * G) / 2);
/** How far the rope end moves when the load rises by h. */
export const ropeTravel = (mode: Mode, h: number): number => (mode === 'fixed' ? h : 2 * h);
/** Gain in force P/F. */
export const forceGain = (mode: Mode, m: number, block = BLOCK): number => (m * G) / ropeForce(mode, m, block);
