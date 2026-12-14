/** 10.1C-2 A ball rolls without slipping down an incline: a = g sin α/(1 + I/(mr²)); the moment of inertia is found from the measured acceleration. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Degrees to radians. */
export const rad = (deg: number): number => (deg * Math.PI) / 180;

/** Rolling bodies: mass kg, radius m, k = I/(mr²) from theory. */
export const BODIES = [
  { id: 'ball', kk: 'Болат шар', en: 'Steel ball', m: 0.224, r: 0.019, k: 2 / 5, color: '#adb5bd' },
  { id: 'shell', kk: 'Қуыс шар (жұқа қабық)', en: 'Hollow ball (thin shell)', m: 0.058, r: 0.033, k: 2 / 3, color: '#ffd43b' },
  { id: 'cyl', kk: 'Тұтас цилиндр', en: 'Solid cylinder', m: 0.302, r: 0.020, k: 1 / 2, color: '#91a7ff' },
  { id: 'ring', kk: 'Жұқа қабырғалы түтік', en: 'Thin-walled tube', m: 0.120, r: 0.025, k: 1, color: '#ff8787' },
];

/** Acceleration of a body rolling without slipping: a = g sin α/(1 + k), k = I/(mr²). */
export const accel = (deg: number, k: number, g = G): number => (g * Math.sin(rad(deg))) / (1 + k);
/** Acceleration from distance and time from rest: a = 2s/t². */
export const accelFrom = (s: number, t: number): number => (2 * s) / (t * t);
/** Time to roll a distance s from rest: t = √(2s/a). */
export const timeTo = (s: number, a: number): number => Math.sqrt((2 * s) / a);
/** k = I/(mr²) from the measured acceleration: k = g sin α/a − 1. */
export const kFrom = (deg: number, a: number, g = G): number => (g * Math.sin(rad(deg))) / a - 1;
/** Moment of inertia, kg·m²: I = k·m·r². */
export const inertia = (k: number, m: number, r: number): number => k * m * r * r;
/** Moment of inertia of a solid ball: I = 2mr²/5. */
export const ballInertia = (m: number, r: number): number => (2 / 5) * m * r * r;
/** Share of the kinetic energy that goes into rotation: k/(1 + k). */
export const rotShare = (k: number): number => k / (1 + k);
