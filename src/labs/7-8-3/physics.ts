/** 7.8-3 Energy of a compressed spring: E = kx²/2 = Fx/2, turned into the height of a ball, mgh. */
export const G = 9.8;
export const BALL = 0.02; // kg
export const SPRINGS = [100, 200, 300]; // N/m
export const springForce = (k: number, xCm: number): number => (k * xCm) / 100;
export const springEnergy = (k: number, xCm: number): number => (k * (xCm / 100) ** 2) / 2;
/** The same from the force and the compression: area of the triangle under F(x). */
export const energyFromForce = (F: number, xCm: number): number => (F * xCm) / 100 / 2;
/** Height the ball reaches, m (no air resistance). */
export const riseHeight = (k: number, xCm: number, m = BALL): number => springEnergy(k, xCm) / (m * G);
