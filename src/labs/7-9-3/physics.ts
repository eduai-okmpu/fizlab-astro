/** 7.9-3 Efficiency of an inclined plane: a block pulled up a board at constant speed. */
export const G = 9.8;
export const L = 0.8; // m, board length
export const MASSES = [0.2, 0.3, 0.4]; // kg, block with weights
export const SURFACES = [
  { key: 'wood', mu: 0.3 },
  { key: 'cart', mu: 0.04 },
];

/** Force along the board needed to pull the block up at constant speed. */
export function pullForce(m: number, h: number, mu: number, len = L): number {
  const s = h / len, c = Math.sqrt(1 - s * s);
  return m * G * (s + mu * c);
}
export const usefulWork = (m: number, h: number): number => m * G * h;
export const totalWork = (F: number, len = L): number => F * len;
/** Efficiency, %. */
export const efficiency = (m: number, h: number, mu: number, len = L): number => (usefulWork(m, h) / totalWork(pullForce(m, h, mu, len), len)) * 100;
