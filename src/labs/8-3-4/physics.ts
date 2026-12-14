/** 8.3-4 Efficiency of a heat engine: η = A/Q₁ = (Q₁ − Q₂)/Q₁, never above the ideal 1 − T₂/T₁. */
export const G = 9.8; // m/s²

/** Kelvin from degrees Celsius. */
export const toKelvin = (t: number): number => t + 273.15;

/** Efficiency η = A/Q₁. */
export const efficiency = (A: number, Q1: number): number => A / Q1;

/** Largest possible (ideal, Carnot) efficiency for heater t1 and cooler t2, °C. */
export const idealEfficiency = (t1: number, t2: number): number => 1 - toKelvin(t2) / toKelvin(t1);

/** Share of the ideal efficiency that the model engine reaches (friction, leaks). */
export const QUALITY = 0.45;

/** Efficiency of the model engine. */
export const modelEfficiency = (t1: number, t2: number, k = QUALITY): number => k * idealEfficiency(t1, t2);

/** Work done in lifting m kg by h metres, J: A = m·g·h. */
export const liftWork = (m: number, h: number): number => m * G * h;

/** Heat given to the cooler, J: Q₂ = Q₁ − A. */
export const heatToCooler = (Q1: number, A: number): number => Q1 - A;

/** Typical efficiencies of real engines, %. */
export const ENGINES = [
  { id: 'steam', kk: 'бу машинасы', en: 'steam engine', eta: 10 },
  { id: 'petrol', kk: 'бензин қозғалтқышы', en: 'petrol engine', eta: 30 },
  { id: 'diesel', kk: 'дизель', en: 'diesel engine', eta: 40 },
  { id: 'turbine', kk: 'бу турбинасы', en: 'steam turbine', eta: 35 },
];
