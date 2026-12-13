/** 7.2-5 Volume of a body with a measuring cylinder: V = V₂ − V₁. */
export type BodyId = 'metal' | 'stone' | 'marbles';

export const BODIES: { id: BodyId; min: number; max: number; kk: string; en: string }[] = [
  { id: 'metal', min: 12, max: 26, kk: 'металл цилиндр', en: 'metal cylinder' },
  { id: 'stone', min: 15, max: 38, kk: 'тас', en: 'stone' },
  { id: 'marbles', min: 6, max: 14, kk: 'шыны шарик', en: 'glass marble' },
];

export const CYLINDERS = [
  { max: 100, c: 1, major: 10 },
  { max: 100, c: 2, major: 20 },
  { max: 250, c: 5, major: 50 },
];

/** Water level after the body is fully under water. */
export const levelWith = (V1: number, Vb: number): number => V1 + Vb;

/** Volume of the body from two readings. */
export const bodyVolume = (V1: number, V2: number): number => V2 - V1;

/** Would the water spill over the top? */
export const spills = (V1: number, Vb: number, max: number): boolean => V1 + Vb > max;
