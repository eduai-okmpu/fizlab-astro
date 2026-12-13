/** 8.1-5 Burning fuels under a beaker of water: useful heat c·m·Δt against the heat of combustion q·m. */
export const C_WATER = 4200; // J/(kg·°C)

/**
 * Fuels: specific heat of combustion q, J/kg (school tables), how fast the burner
 * burns it, g/s, and the share of its heat that reaches the water in this set-up.
 */
export const FUELS = [
  { id: 'alcohol', kk: 'спирт (спирт шамы)', en: 'alcohol (spirit lamp)', q: 2.7e7, rate: 0.04, share: 0.35 },
  { id: 'kerosene', kk: 'керосин (білтелі шам)', en: 'kerosene (wick lamp)', q: 4.6e7, rate: 0.03, share: 0.25 },
  { id: 'dry', kk: 'құрғақ отын (таблетка)', en: 'solid fuel tablet', q: 3.0e7, rate: 0.05, share: 0.3 },
  { id: 'wood', kk: 'құрғақ ағаш (жаңқа)', en: 'dry wood splints', q: 1.0e7, rate: 0.15, share: 0.15 },
];

/** Heat released by burning dm grams of fuel, J: Q = q·m. */
export const fuelHeat = (q: number, dmG: number): number => q * dmG / 1000;

/** Heat taken by the water, J: Q = c·m·Δt. */
export const usefulHeat = (mw: number, dt: number, c = C_WATER): number => c * mw * dt;

/** Efficiency of the heater, %: η = Q_useful / Q_fuel · 100%. */
export const efficiency = (Qu: number, Qf: number): number => (Qu / Qf) * 100;

/** Water temperature after dm grams of fuel burned with a given share of heat reaching m kg of water. */
export const waterTemp = (t0: number, dmG: number, q: number, share: number, mw: number, c = C_WATER): number =>
  t0 + (share * fuelHeat(q, dmG)) / (c * mw);
