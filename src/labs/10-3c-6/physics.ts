/** 10.3C-6 The Joule–Lenz law: heat from a heater coil in a calorimeter, Q = I²Rt, compared with the heat taken by the water. */
export const C_WATER = 4200; // J/(kg·K)
export const C_CAL = 46; // J/K, aluminium cup 50 g × 920 J/(kg·K)
export const T0 = 20; // °C, starting temperature
export const RS = [2, 4, 6]; // Ω, heater coils
export const MASSES = [100, 150, 200]; // g of water

/** Heat given out by a conductor: Q = I²Rt, J. */
export const jouleHeat = (I: number, R: number, t: number): number => I * I * R * t;
/** Power of the heater, W. */
export const power = (I: number, R: number): number => I * I * R;
/** Heat capacity of the water and cup, J/K (m in kg). */
export const heatCap = (m: number): number => C_WATER * m + C_CAL;
/** Temperature after heating for t seconds with no losses, °C. */
export const tempAt = (I: number, R: number, t: number, m: number, t0 = T0): number => t0 + jouleHeat(I, R, t) / heatCap(m);
/** Heat taken by the water and the cup for a temperature rise dT, J. */
export const heatTaken = (m: number, dT: number): number => heatCap(m) * dT;

/** Heat-loss coefficient of the calorimeter to the room air, W/K. */
export const K_LOSS = 0.12;
/** Temperature after heating for t seconds when the calorimeter loses K·(T − t0) watts to the room, °C. */
export const tempLoss = (I: number, R: number, t: number, m: number, k = K_LOSS, t0 = T0): number =>
  t0 + (power(I, R) / k) * (1 - Math.exp((-k * t) / heatCap(m)));
