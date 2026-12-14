/**
 * 10.2C-1 Specific heat capacity by electrical heating: a heater of power
 * P = UI warms a metal block of mass m; with a small heat loss h(T − T₀)
 * the temperature is T = T₀ + P/h·(1 − e^(−ht/(mc))).
 */
export const R_HEATER = 3; // Ω, heater resistance
export const MASS = 1; // kg, block mass
export const LOSS = 0.04; // W/K, heat loss of the lagged block

/** Metal blocks with table values of c, J/(kg·K). */
export const METALS = [
  { id: 'al', kk: 'Алюминий', en: 'Aluminium', c: 900, color: '#c9ced6' },
  { id: 'fe', kk: 'Болат', en: 'Steel', c: 460, color: '#8d939e' },
  { id: 'cu', kk: 'Мыс', en: 'Copper', c: 385, color: '#d08a5a' },
  { id: 'br', kk: 'Жез', en: 'Brass', c: 380, color: '#d9b45a' },
];

/** Heater current, A, at voltage U. */
export const current = (U: number): number => U / R_HEATER;
/** Heater power P = UI, W. */
export const power = (U: number, I: number): number => U * I;
/** Block temperature, °C, after t s of heating with power P (W). */
export const temperature = (T0: number, P: number, t: number, c: number, m = MASS, h = LOSS): number =>
  T0 + (P / h) * (1 - Math.exp((-h * t) / (m * c)));
/** Specific heat from the energy given and the warming: c = UIt/(mΔT), J/(kg·K). */
export const specificHeat = (U: number, I: number, t: number, m: number, dT: number): number => (U * I * t) / (m * dT);
