/** 10.1C-5 The Amontons–Coulomb law: sliding friction F = μN does not depend on the contact area; a block is pulled by a spring balance. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Mass of the wooden block, kg (12 × 6 × 3 cm). */
export const BLOCK = 0.12;

/** Board surfaces under a wooden block: sliding μ and static μs. */
export const SURFACES = [
  { id: 'wood', kk: 'Ағаш тақтай', en: 'Wooden board', mu: 0.30, mus: 0.38, color: '#d9b77e' },
  { id: 'glass', kk: 'Шыны', en: 'Glass', mu: 0.18, mus: 0.24, color: '#d0ebff' },
  { id: 'paper', kk: 'Зімпара қағазы', en: 'Sandpaper', mu: 0.55, mus: 0.66, color: '#b0a089' },
];

/** Faces of the block it can lie on: contact area cm² and visible height px. */
export const FACES = [
  { id: 'big', kk: 'Үлкен жағымен (12 × 6 см)', en: 'On the large face (12 × 6 cm)', area: 72, h: 30 },
  { id: 'small', kk: 'Кіші жағымен (12 × 3 см)', en: 'On the small face (12 × 3 cm)', area: 36, h: 60 },
];

/** Normal force on a horizontal board: N = mg. */
export const normal = (m: number, g = G): number => m * g;
/** Sliding friction: F = μN (the same for any contact area). */
export const sliding = (mu: number, N: number): number => mu * N;
/** Greatest static friction: F = μsN. */
export const staticMax = (mus: number, N: number): number => mus * N;
/** Friction coefficient from a reading: μ = F/N. */
export const muFrom = (F: number, N: number): number => F / N;
/** Spring balance reading while pulling: rises at `rate` N/s until the static limit, then relaxes to μN with time constant tau. */
export function pullReading(t: number, mu: number, mus: number, N: number, rate = 1.5, tau = 0.25): { F: number; sliding: boolean; tStart: number } {
  const tStart = staticMax(mus, N) / rate;
  if (t < tStart) return { F: rate * t, sliding: false, tStart };
  return { F: sliding(mu, N) + (staticMax(mus, N) - sliding(mu, N)) * Math.exp(-(t - tStart) / tau), sliding: true, tStart };
}
