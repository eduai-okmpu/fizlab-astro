/**
 * 10.2D-1 Air humidity with a condensation hygrometer: the polished cup is
 * cooled until dew appears; at the dew point t_d the vapour in the air is
 * saturated, so φ = p_s(t_d)/p_s(t)·100 %.
 */
export const M_WATER = 0.018015; // kg/mol
export const R = 8.314; // J/(mol·K)

/** Saturated water vapour pressure at t °C, kPa (Magnus formula). */
export const satPressure = (t: number): number => 0.6112 * Math.exp((17.62 * t) / (243.12 + t));

/** Relative humidity, %, from the air temperature t and the dew point td. */
export const humidity = (t: number, td: number): number => (satPressure(td) / satPressure(t)) * 100;

/** Dew point, °C, of air at t °C with relative humidity φ % (inverse Magnus). */
export const dewPoint = (t: number, phi: number): number => {
  const g = Math.log(phi / 100) + (17.62 * t) / (243.12 + t);
  return (243.12 * g) / (17.62 - g);
};

/** Absolute humidity (vapour density), g/m³, from the vapour pressure p (kPa) at t °C. */
export const vapourDensity = (p: number, t: number): number => (p * 1000 * M_WATER * 1000) / (R * (t + 273.15));

/** The table on the wall: saturated vapour pressure, kPa to 2 decimals, at whole degrees. */
export const tableValue = (t: number): number => Math.round(satPressure(t) * 100) / 100;
export const TABLE_T = Array.from({ length: 32 }, (_, i) => i);
