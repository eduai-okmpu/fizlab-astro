/** 7.5-2 Sliding friction: F = μN, where N = mg for a block on a level surface. */
export const G = 9.8; // N/kg

/** Coefficient of sliding friction of a wooden block on each surface. */
export const SURFACES = [
  { id: 'wood', kk: 'ағаш', en: 'wood', mu: 0.3, color: '#d9b27c' },
  { id: 'glass', kk: 'шыны', en: 'glass', mu: 0.2, color: '#d7eef5' },
  { id: 'lino', kk: 'линолеум', en: 'linoleum', mu: 0.4, color: '#b8c4a0' },
  { id: 'sand', kk: 'зімпара қағазы', en: 'sandpaper', mu: 0.6, color: '#b49a74' },
];

/** Force pressing the block on the surface (N) for a load of m grams. */
export const normalForce = (mg: number): number => (mg / 1000) * G;

/** Sliding friction force, N. It does not depend on the contact area. */
export const friction = (mu: number, N: number): number => mu * N;

/** The pull needed to start the block moving is a little larger (static friction). */
export const startPull = (mu: number, N: number): number => 1.25 * mu * N;

/** Coefficient of friction from a measured force: μ = F / N. */
export const coefficient = (F: number, N: number): number => F / N;
