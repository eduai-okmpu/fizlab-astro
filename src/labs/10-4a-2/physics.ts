/** 10.4A-2 Current balance: the Ampère force on a straight wire in the gap of a magnet, F = B·I·L, read as a change in the mass shown by a balance under the magnet. */
export const G = 9.81; // m/s²
export const M0 = 152.37; // g, the magnet with its yoke on the balance

/** Magnets with their (hidden) induction in the gap, T. */
export const MAGNETS = [
  { id: 'm1', kk: '№ 1 магнит', en: 'Magnet No. 1', B: 0.062 },
  { id: 'm2', kk: '№ 2 магнит', en: 'Magnet No. 2', B: 0.095 },
  { id: 'm3', kk: '№ 3 магнит', en: 'Magnet No. 3', B: 0.14 },
];

/** Ampère force on a wire of length L (m) at right angles to B (T) with current I (A), N. */
export const ampere = (B: number, I: number, L: number): number => B * I * L;

/** What the balance shows, g: the force on the wire pushes the magnet down (dir = +1) or lifts it (dir = −1). Rounded to 0.01 g. */
export const reading = (B: number, I: number, L: number, dir: 1 | -1, tare = 0): number =>
  Math.round((M0 + (dir * ampere(B, I, L) * 1000) / G - tare) * 100) / 100;

/** Force found from the change of the reading Δm (g), N. */
export const forceFromMass = (dm: number): number => (Math.abs(dm) / 1000) * G;

/** Induction found from a measured force, T: B = F/(I·L). */
export const inductionFrom = (F: number, I: number, L: number): number => F / (I * L);
