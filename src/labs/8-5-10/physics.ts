/** 8.5-10 Efficiency of an immersion heater: water in an aluminium calorimeter cup. */
export const C_WATER = 4200; // J/(kg·K)
export const C_AL = 920; // J/(kg·K)
export const M_CUP = 0.05; // kg, aluminium inner cup
export const R_HEATER = 5; // Ω
export const H_LOSS = 0.25; // W/K, heat lost to the air per kelvin above room temperature

/** Current through the heater at voltage U, A. */
export const heaterI = (U: number, R = R_HEATER): number => U / R;
/** Temperature after heating for dt seconds with power P (water mass m, room temperature T0), °C. */
export function heatStep(T: number, P: number, m: number, dt: number, T0: number): number {
  return T + ((P - H_LOSS * (T - T0)) * dt) / (C_WATER * m + C_AL * M_CUP);
}
/** Heat taken by the water: Q = c m (T₂ − T₁), J. */
export const usefulHeat = (m: number, T1: number, T2: number, c = C_WATER): number => c * m * (T2 - T1);
/** Work of the current: A = U I t, J. */
export const work = (U: number, I: number, t: number): number => U * I * t;
/** Efficiency η = Q/A, as a fraction. */
export const efficiency = (Q: number, A: number): number => Q / A;
