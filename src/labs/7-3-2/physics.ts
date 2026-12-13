/** 7.3-2 Speed of uniform motion: v = s / t. */
export const speed = (s: number, t: number): number => s / t;
export const timeFor = (s: number, v: number): number => s / v;
export const distance = (v: number, t: number): number => v * t;
/** Stopwatches show hundredths of a second. */
export const readTime = (t: number): number => Math.round(t * 100) / 100;
