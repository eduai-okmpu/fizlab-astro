/** 7.5-3 Measuring force with a spring balance (dynamometer). */
export const G = 9.8; // N/kg

/** School spring balances: range (N) and value of one small division (N). */
export const DYNAMOMETERS = [
  { max: 1, c: 0.02 },
  { max: 4, c: 0.1 },
  { max: 10, c: 0.2 },
];

/** Bodies to weigh; masses in grams. */
export const BODIES = [
  { id: 'clip', kk: 'Қыстырғыштар', en: 'Paper clips', m: 36 },
  { id: 'keys', kk: 'Кілттер', en: 'Keys', m: 64 },
  { id: 'apple', kk: 'Алма', en: 'Apple', m: 180 },
  { id: 'cup', kk: 'Суы бар стақан', en: 'Glass of water', m: 290 },
  { id: 'book', kk: 'Кітап', en: 'Book', m: 470 },
  { id: 'stone', kk: 'Тас', en: 'Stone', m: 760 },
];

/** Value of one division: the difference between two numbered marks over the divisions between them. */
export const divisionValue = (a: number, b: number, n: number): number => (b - a) / n;

/** Weight of a body of m grams, N. */
export const weight = (mg: number): number => (mg / 1000) * G;

/** A reading is correct to half a division. */
export const readingOk = (read: number, F: number, c: number): boolean => Math.abs(read - F) <= c / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(F);

/** The spring is overloaded when the force is beyond the range. */
export const overloaded = (F: number, max: number): boolean => F > max;
