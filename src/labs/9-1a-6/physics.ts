/** 9.1A-6 Free fall from rest, photographed with a strobe lamp. No air resistance. */
export const PLANETS = [
  { id: 'earth', kk: 'Жер', en: 'Earth', g: 9.81 },
  { id: 'moon', kk: 'Ай', en: 'Moon', g: 1.62 },
  { id: 'mars', kk: 'Марс', en: 'Mars', g: 3.71 },
  { id: 'jupiter', kk: 'Юпитер', en: 'Jupiter', g: 24.79 },
];

/** Distance fallen from rest after time t: s = gt²/2. */
export const fallen = (g: number, t: number): number => (g * t * t) / 2;
/** Speed after time t from rest: v = gt. */
export const speedAt = (g: number, t: number): number => g * t;
/** Free-fall acceleration from a distance and a time from rest: g = 2s/t². */
export const gFrom = (s: number, t: number): number => (2 * s) / (t * t);
/** Distances covered in successive equal intervals τ: they grow as 1 : 3 : 5 : … (n-th interval = gτ²(2n − 1)/2). */
export const nthInterval = (g: number, tau: number, n: number): number => (g * tau * tau * (2 * n - 1)) / 2;
/** Time to fall a height h: t = √(2h/g). */
export const fallTime = (g: number, h: number): number => Math.sqrt((2 * h) / g);
