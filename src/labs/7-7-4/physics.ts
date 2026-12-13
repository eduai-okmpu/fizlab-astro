/** 7.7-4 Work done lifting a load at constant speed: the pull equals the weight, A = Fh = mgh. */
export const G = 9.8;
export const weight = (mKg: number): number => mKg * G;
export const liftWork = (F: number, h: number): number => F * h;
export const liftPower = (A: number, t: number): number => A / t;
export const SPEED = 0.2; // m/s
export const MASSES = [100, 200, 300, 400, 500]; // g
