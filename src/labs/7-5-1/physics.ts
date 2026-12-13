/** 7.5-1 Elastic deformation of a spring (Hooke's law): F = kx. */
export const G = 9.8; // N/kg

/** Three springs of unknown stiffness, N/m, and their natural length, cm. */
export const SPRINGS = [
  { k: 25, L0: 10 },
  { k: 40, L0: 8 },
  { k: 65, L0: 6 },
];

/** Weight of a load of m grams, N. */
export const weightN = (mg: number): number => (mg / 1000) * G;

/** Extension in cm under a force F (N) for a spring of stiffness k (N/m). */
export const extensionCm = (F: number, k: number): number => (F / k) * 100;

/** Stiffness from a force (N) and an extension (cm): k = F / x. */
export const stiffness = (F: number, xCm: number): number => F / (xCm / 100);

/** Least-squares slope through the origin of F against x (x in cm), giving k in N/m. */
export function fitK(pts: [number, number][]): number {
  let sxy = 0, sxx = 0;
  for (const [xCm, F] of pts) { const x = xCm / 100; sxy += x * F; sxx += x * x; }
  return sxx ? sxy / sxx : 0;
}
