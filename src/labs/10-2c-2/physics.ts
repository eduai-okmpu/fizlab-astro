/**
 * 10.2C-2 Molar heat capacities of metals by the method of mixtures. A sample
 * heated in boiling water is dropped into a calorimeter; the heat balance gives
 * c, and C = cM is close to 3R for all metals (the Dulong–Petit law).
 */
export const R = 8.314; // J/(mol·K)
export const C_WATER = 4200; // J/(kg·K)
export const C_CUP = 900; // J/(kg·K), aluminium inner cup
export const M_WATER = 0.15; // kg
export const M_CUP = 0.05; // kg
export const M_SAMPLE = 0.2; // kg
export const T_HOT = 100; // °C, boiling water

/** Metals: molar mass M, g/mol, and molar heat capacity C at 25 °C, J/(mol·K). */
export const METALS = [
  { id: 'al', kk: 'Алюминий', en: 'Aluminium', M: 26.98, C: 24.2, color: '#c9ced6' },
  { id: 'fe', kk: 'Темір', en: 'Iron', M: 55.85, C: 25.1, color: '#8d939e' },
  { id: 'cu', kk: 'Мыс', en: 'Copper', M: 63.55, C: 24.44, color: '#d08a5a' },
  { id: 'zn', kk: 'Мырыш', en: 'Zinc', M: 65.38, C: 25.39, color: '#b7c0c8' },
  { id: 'ag', kk: 'Күміс', en: 'Silver', M: 107.87, C: 25.35, color: '#dfe3e8' },
  { id: 'sn', kk: 'Қалайы', en: 'Tin', M: 118.71, C: 27.11, color: '#c4c9cf' },
  { id: 'pb', kk: 'Қорғасын', en: 'Lead', M: 207.2, C: 26.65, color: '#7d838d' },
];

/** Specific heat c = C/M, J/(kg·K), from molar heat capacity C (J/(mol·K)) and M (g/mol). */
export const specific = (C: number, M: number): number => (C / M) * 1000;
/** Molar heat capacity C = cM, J/(mol·K), from c (J/(kg·K)) and M (g/mol). */
export const molar = (c: number, M: number): number => (c * M) / 1000;
/** Heat capacity of the calorimeter with its water, J/K. */
export const calHeatCap = (mw = M_WATER, mk = M_CUP): number => C_WATER * mw + C_CUP * mk;
/** Final temperature θ, °C, after a sample (c, m, t2) is dropped into the calorimeter at t1. */
export const finalTemp = (c: number, m: number, t2: number, t1: number, K = calHeatCap()): number => (c * m * t2 + K * t1) / (c * m + K);
/** Specific heat of the sample from the heat balance, J/(kg·K). */
export const specificFrom = (t1: number, theta: number, t2 = T_HOT, m = M_SAMPLE, K = calHeatCap()): number => (K * (theta - t1)) / (m * (t2 - theta));
