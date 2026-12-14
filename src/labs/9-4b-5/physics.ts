/**
 * 9.4B-5 A water-cooled research reactor (school point model): control rods,
 * a moderator, coolant flow and a negative temperature feedback set the
 * multiplication factor k; the thermal power is found from the coolant,
 * P = c·q·(T_out − T_in).
 */
export const C_W = 4200; // J/(kg·K), specific heat of water
export const T_IN = 40; // °C, coolant inlet temperature
export const ROD_WORTH = 0.1; // total reactivity of the control rods
export const ALPHA_T = 6e-5; // 1/K, temperature coefficient (negative feedback)
export const R_TH = 5e-5; // K/W, fuel temperature rise above the coolant per watt
export const LIFE = 0.04; // s, effective neutron generation time of the model (sped up)
export const SOURCE = 200; // W/s, start-up neutron source
export const P_NOM = 6e6; // W, nominal power
export const P_SCRAM = 12e6; // W, emergency protection trips above this power

/** Moderators: k with rods fully out at low temperature. Without a moderator fast neutrons are mostly lost. */
export const MODERATORS = [
  { id: 'water', kk: 'Су (H₂O)', en: 'Water (H₂O)', k0: 1.05 },
  { id: 'graphite', kk: 'Графит', en: 'Graphite', k0: 1.04 },
  { id: 'none', kk: 'Баяулатқышсыз', en: 'No moderator', k0: 0.55 },
];

/** Reactivity taken away by rods inserted a fraction x (0…1) of the core: the usual S-shaped worth curve. */
export const rodRho = (x: number): number => ROD_WORTH * (x - Math.sin(2 * Math.PI * x) / (2 * Math.PI));
/** Outlet temperature, °C, at power P (W) and coolant flow q (kg/s). */
export const outletT = (P: number, q: number): number => T_IN + P / (C_W * q);
/** Fuel temperature, °C: mean coolant temperature plus the rise across the fuel. */
export const fuelT = (P: number, q: number): number => T_IN + P / (2 * C_W * q) + R_TH * P;
/** Multiplication factor k for rod insertion x, power P (W), flow q (kg/s) and moderator k0. */
export const kOf = (k0: number, x: number, P: number, q: number): number => k0 - rodRho(x) - ALPHA_T * (fuelT(P, q) - T_IN);
/** One time step of the power: P grows as e^{(k−1)t/ℓ}, plus the neutron source. */
export const stepPower = (P: number, k: number, dt: number): number => P * Math.exp(((k - 1) * dt) / LIFE) + SOURCE * dt;
/** Steady power (W) where k = 1; 0 if the reactor is subcritical even when cold. */
export function steadyPower(k0: number, x: number, q: number): number {
  const ex = k0 - rodRho(x) - 1;
  return ex <= 0 ? 0 : ex / (ALPHA_T * (1 / (2 * C_W * q) + R_TH));
}
/** Thermal power from the coolant, W: P = c·q·(T_out − T_in). */
export const thermalPower = (q: number, tIn: number, tOut: number): number => C_W * q * (tOut - tIn);
