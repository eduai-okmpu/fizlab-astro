/** 10.1B-4 Kinematics of rotation: a turntable; the time of N turns gives T, ν, ω, and for a point at radius r the speed v and the centripetal acceleration a. */

/** Nominal turntable speeds, revolutions per minute. */
export const RPM = [100 / 3, 45, 78];
/** Radii of the marked points, m. */
export const RADII = [0.05, 0.10, 0.15];

/** Period from the time t of N turns: T = t/N. */
export const period = (t: number, N: number): number => t / N;
/** Frequency from the period: ν = 1/T. */
export const freq = (T: number): number => 1 / T;
/** Angular speed: ω = 2π/T. */
export const omega = (T: number): number => (2 * Math.PI) / T;
/** Linear speed of a point at radius r: v = ωr. */
export const speed = (w: number, r: number): number => w * r;
/** Centripetal acceleration: a = ω²r = v²/r. */
export const centripetal = (w: number, r: number): number => w * w * r;
/** Period from revolutions per minute: T = 60/n. */
export const periodFromRpm = (rpm: number): number => 60 / rpm;
/** Angle turned in time t, rad: φ = ωt. */
export const angle = (w: number, t: number): number => w * t;
