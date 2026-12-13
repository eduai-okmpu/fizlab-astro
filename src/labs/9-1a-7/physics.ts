/** 9.1A-7 A body on a turntable: uniform circular motion and centripetal acceleration. */
/** Period from the rotation frequency in revolutions per minute: T = 60/n. */
export const periodFromRpm = (rpm: number): number => 60 / rpm;
/** Period from the time of N turns: T = t/N. */
export const periodFrom = (t: number, N: number): number => t / N;
/** Linear speed on a circle of radius r: v = 2πr/T. */
export const speed = (r: number, T: number): number => (2 * Math.PI * r) / T;
/** Angular speed: ω = 2π/T. */
export const omega = (T: number): number => (2 * Math.PI) / T;
/** Centripetal acceleration: a = v²/r. */
export const centripetal = (v: number, r: number): number => (v * v) / r;
/** Centripetal acceleration from the radius and the period: a = 4π²r/T². */
export const centripetalRT = (r: number, T: number): number => (4 * Math.PI * Math.PI * r) / (T * T);
