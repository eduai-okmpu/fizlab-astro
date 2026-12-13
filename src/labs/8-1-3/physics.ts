/** 8.1-3 Heat needed to warm water by the same Δt grows in proportion to the mass: Q = c·m·Δt. */
export const C_WATER = 4200; // J/(kg·°C)
export const POWER = 250; // W, electric immersion heater

/** Heat Q = c·m·Δt, J. */
export const heat = (c: number, m: number, dt: number): number => c * m * dt;

/** Temperature after the heater of power P has worked for τ seconds (no heat lost). */
export const tempAfter = (t0: number, tau: number, m: number, P = POWER, c = C_WATER): number => t0 + (P * tau) / (c * m);

/** Time, s, the heater needs to warm m kg by dt. */
export const timeFor = (m: number, dt: number, P = POWER, c = C_WATER): number => (c * m * dt) / P;

/** Heat given by the heater, Q = P·τ, J. */
export const heaterHeat = (tau: number, P = POWER): number => P * tau;
