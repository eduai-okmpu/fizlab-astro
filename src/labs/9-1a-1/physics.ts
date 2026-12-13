/** 9.1A-1 A ball rolls from rest down a tilted chute: uniformly accelerated motion. */
export const G = 9.81; // m/s²
const rad = Math.PI / 180;

/** Acceleration of a solid ball rolling without slipping down a chute tilted by α degrees: a = 5/7·g·sin α. */
export const rollAccel = (deg: number): number => (5 / 7) * G * Math.sin(deg * rad);
/** Time to roll a distance s from rest with acceleration a: t = √(2s/a). */
export const timeFor = (s: number, a: number): number => Math.sqrt((2 * s) / a);
/** Acceleration found from a distance and a time from rest: a = 2s/t². */
export const accelFrom = (s: number, t: number): number => (2 * s) / (t * t);
/** Distance covered from rest after time t: s = at²/2. */
export const distance = (a: number, t: number): number => (a * t * t) / 2;
/** Speed after time t from rest: v = at. */
export const speed = (a: number, t: number): number => a * t;
