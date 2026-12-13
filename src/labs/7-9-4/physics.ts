/** 7.9-4 A load hangs on a lever at a fixed arm; a spring balance pulls up at distance l from the pivot. */
export const G = 9.8;
export const LOADS = [0.1, 0.2, 0.3]; // kg
export const LOAD_ARM = 10; // cm

/** Force on the spring balance that holds the lever level, N. */
export const holdForce = (m: number, l: number, lLoad = LOAD_ARM): number => (m * G * lLoad) / l;
/** Moment, N·m, with the arm in cm. */
export const moment = (F: number, lCm: number): number => (F * lCm) / 100;
