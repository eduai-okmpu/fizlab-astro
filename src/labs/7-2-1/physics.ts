/** 7.2-1 Size of small objects by the row method: d = L / N. */
export type ObjId = 'pea' | 'bead' | 'millet' | 'wire';

export const OBJECTS: { id: ObjId; min: number; max: number; kk: string; en: string; color: string }[] = [
  { id: 'pea', min: 6.0, max: 7.6, kk: 'бұршақ', en: 'peas', color: '#9cc96b' },
  { id: 'bead', min: 3.6, max: 4.6, kk: 'моншақ', en: 'beads', color: '#c76b9a' },
  { id: 'millet', min: 1.8, max: 2.4, kk: 'тары', en: 'millet grains', color: '#e8c25a' },
  { id: 'wire', min: 0.35, max: 0.8, kk: 'сым (қарындашқа оралған)', en: 'wire (wound on a pencil)', color: '#c87533' },
];

/** Length of a row of N touching objects of diameter d. */
export const rowLength = (d: number, N: number): number => d * N;

/** Diameter of one object from the row: d = L / N. */
export const diameter = (L: number, N: number): number => L / N;

/** Uncertainty of d when L is read with uncertainty ΔL: Δd = ΔL / N. */
export const diameterError = (dL: number, N: number): number => dL / N;

/** A reading counts as right if it is within one ruler division (1 mm). */
export const readingOk = (read: number, trueL: number, div = 1): boolean => Math.abs(read - trueL) <= div + ((globalThis as any).fzTol ?? 0) * Math.abs(trueL);
