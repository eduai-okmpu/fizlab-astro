/** 8.1-4 With the mass fixed, the heat given grows in proportion to the temperature change: Q = c·m·Δt. */
export const POWER = 100; // W, electric heater
export const STEP = 30; // s, one heating interval

/** Liquids with specific heat capacity c, J/(kg·°C). */
export const LIQUIDS = [
  { id: 'water', kk: 'су', en: 'water', c: 4200, color: 'rgba(126,186,236,0.75)' },
  { id: 'oil', kk: 'күнбағыс майы', en: 'sunflower oil', c: 1700, color: 'rgba(238,198,92,0.75)' },
  { id: 'glycerin', kk: 'глицерин', en: 'glycerin', c: 2400, color: 'rgba(214,199,238,0.8)' },
];

/** Heat Q = c·m·Δt, J. */
export const heat = (c: number, m: number, dt: number): number => c * m * dt;

/** Temperature change after a heat Q, °C. */
export const deltaT = (Q: number, c: number, m: number): number => Q / (c * m);

/** Heat from the heater after a total time τ, J. */
export const heaterHeat = (tau: number, P = POWER): number => P * tau;
