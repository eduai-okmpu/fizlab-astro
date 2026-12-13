/** 7.5-4 The force of gravity is proportional to mass: F = mg. */
export const G = 9.8; // N/kg near the Earth's surface

/** Bodies made of different materials; the force of gravity depends only on the mass. */
export const KINDS = [
  { id: 'iron', kk: 'темір цилиндрлер', en: 'iron cylinders', color: '#8d939e' },
  { id: 'wood', kk: 'ағаш білеушелер', en: 'wooden blocks', color: '#c8964f' },
  { id: 'sand', kk: 'құм салынған қапшықтар', en: 'bags of sand', color: '#d9c38f' },
];

/** Force of gravity on a body of m grams, N. */
export const gravity = (mg: number): number => (mg / 1000) * G;

/** g from a measured force (N) and mass (g): g = F / m. */
export const gFrom = (F: number, mg: number): number => F / (mg / 1000);

/** Least-squares slope through the origin of F against m (m in kg). */
export function fitSlope(pts: [number, number][]): number {
  let sxy = 0, sxx = 0;
  for (const [m, F] of pts) { sxy += m * F; sxx += m * m; }
  return sxx ? sxy / sxx : 0;
}
