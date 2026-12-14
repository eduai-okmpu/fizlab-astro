/** 8.2-1 Specific latent heat of fusion of ice by the method of mixtures (calorimeter's heat capacity neglected). */
export const C_WATER = 4200; // J/(kg·°C)
export const LAMBDA_ICE = 3.4e5; // J/kg, school table value (3,4·10⁵)

/** Final temperature after ice at 0 °C (mi kg) melts in water (mw kg, t1 °C); below 0 means not all of it melts. */
export const finalTemp = (mw: number, t1: number, mi: number, lambda = LAMBDA_ICE, c = C_WATER): number =>
  (c * mw * t1 - lambda * mi) / (c * (mw + mi));

/** Latent heat from the heat balance c·mw·(t1 − θ) = λ·mi + c·mi·(θ − 0). */
export const latentHeat = (mw: number, t1: number, mi: number, theta: number, c = C_WATER): number =>
  (c * mw * (t1 - theta) - c * mi * theta) / mi;

/** Heat needed to melt m kg of ice at 0 °C, Q = λ·m. */
export const meltHeat = (m: number, lambda = LAMBDA_ICE): number => lambda * m;

/** Largest mass of ice at 0 °C that the warm water can melt completely, kg. */
export const maxIce = (mw: number, t1: number, lambda = LAMBDA_ICE, c = C_WATER): number => (c * mw * t1) / lambda;
