/** 10.4A-6 Mass spectrograph (velocity selector + semicircle in a field, x = 2mv/(qB)) and cyclotron (f = qB/(2πm), E = (qBR)²/(2m)). */
export const E = 1.602e-19; // C
export const U_AMU = 1.6605e-27; // kg
export const B1 = 0.1; // T, field of the velocity selector
export const DEE_R = 0.5; // m, radius of the cyclotron dees
export const MEV = 1.602e-13; // J

/** Ion mixtures for the spectrograph: isotope masses in u, charge +e. */
export const MIXES = [
  { id: 'ne', kk: 'Неон (²⁰Ne⁺, ²²Ne⁺)', en: 'Neon (²⁰Ne⁺, ²²Ne⁺)', m: [19.992, 21.991] },
  { id: 'cl', kk: 'Хлор (³⁵Cl⁺, ³⁷Cl⁺)', en: 'Chlorine (³⁵Cl⁺, ³⁷Cl⁺)', m: [34.969, 36.966] },
  { id: 'li', kk: 'Литий (⁶Li⁺, ⁷Li⁺)', en: 'Lithium (⁶Li⁺, ⁷Li⁺)', m: [6.015, 7.016] },
];

/** Particles for the cyclotron: mass (kg) and charge (C). */
export const PARTICLES = [
  { id: 'p', kk: 'Протон', en: 'Proton', m: 1.6726e-27, q: E },
  { id: 'd', kk: 'Дейтрон', en: 'Deuteron', m: 3.3436e-27, q: E },
  { id: 'a', kk: 'Альфа-бөлшек', en: 'Alpha particle', m: 6.6447e-27, q: 2 * E },
];

/** Speed passed by crossed fields: v = E/B, m/s. */
export const selectorSpeed = (Ef: number, B = B1): number => Ef / B;

/** Distance from the slit to the spot on the plate, m: x = 2r = 2mv/(qB). */
export const spot = (mU: number, v: number, B: number, q = E): number => (2 * mU * U_AMU * v) / (q * B);

/** Mass found from a spot position, u: m = qBx/(2v). */
export const massFrom = (x: number, v: number, B: number, q = E): number => (q * B * x) / (2 * v) / U_AMU;

/** Cyclotron frequency, Hz: f = qB/(2πm). */
export const cycFreq = (q: number, m: number, B: number): number => (q * B) / (2 * Math.PI * m);

/** Largest kinetic energy at radius R, J: E = (qBR)²/(2m). */
export const maxEnergy = (q: number, m: number, B: number, R = DEE_R): number => (q * B * R) ** 2 / (2 * m);

/** Number of gap crossings (half-turns) to reach the largest energy with a gap voltage U. */
export const halfTurns = (q: number, m: number, B: number, U: number, R = DEE_R): number => Math.ceil(maxEnergy(q, m, B, R) / (q * U));
