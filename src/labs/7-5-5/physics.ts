/**
 * 7.5-5 How different materials stretch. Extensions in cm, forces in N.
 * Up to its elastic limit a body goes back to its length when the load is removed;
 * beyond the limit part of the stretch stays (plastic deformation).
 */
export interface Material { id: string; kk: string; en: string; k: number; limit: number; plastic: number; rubber?: boolean; color: string }

export const MATERIALS: Material[] = [
  { id: 'spring', kk: 'болат серіппе', en: 'steel spring', k: 40, limit: 6, plastic: 4, color: '#6c757d' },
  { id: 'rubber', kk: 'резеңке бау', en: 'rubber band', k: 0, limit: 8, plastic: 0, rubber: true, color: '#d9480f' },
  { id: 'nylon', kk: 'капрон жіп', en: 'nylon line', k: 250, limit: 4, plastic: 2.5, color: '#2f6fdf' },
  { id: 'copper', kk: 'мыс сым', en: 'copper wire', k: 1500, limit: 3, plastic: 1.5, color: '#c87533' },
];

/** Elastic part of the extension at force F. A rubber band is soft at first and gets stiffer. */
export function elastic(m: Material, F: number): number {
  if (m.rubber) return 10 * (1 - Math.exp(-F / 2)) + 0.6 * F;
  return (F / m.k) * 100;
}

/** Extension that stays after the largest force so far, Fmax, is removed. */
export const residual = (m: Material, Fmax: number): number => Math.max(0, Fmax - m.limit) * m.plastic;

/** Extension under a force F when the largest force so far was Fmax (F ≤ Fmax). */
export const extension = (m: Material, F: number, Fmax: number): number => elastic(m, F) + residual(m, Math.max(F, Fmax));

/** Is the stretch proportional to the force (Hooke's law) at this force? */
export const obeysHooke = (m: Material, F: number): boolean => !m.rubber && F <= m.limit;
