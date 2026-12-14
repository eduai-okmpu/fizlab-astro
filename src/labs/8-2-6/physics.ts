/**
 * 8.2-6 Relative humidity with a psychrometer. The wet bulb is cooled by
 * evaporation; the psychrometer equation e = e_s(t_w) − A·p·(t − t_w) gives
 * the vapour pressure, and φ = e / e_s(t)·100 %.
 */
export const A_PSY = 6.62e-4; // 1/°C, psychrometer coefficient (ventilated)
export const P_ATM = 1013; // hPa

/** Saturated vapour pressure over water at t °C, hPa (Magnus formula). */
export const satPressure = (t: number): number => 6.112 * Math.exp((17.62 * t) / (243.12 + t));

/** Relative humidity, %, from the dry-bulb t and the wet-bulb tw readings. */
export const humidity = (t: number, tw: number, p = P_ATM): number => {
  const e = satPressure(tw) - A_PSY * p * (t - tw);
  return Math.max(0, (e / satPressure(t)) * 100);
};

/** The psychrometric table: humidity, whole %, for a dry-bulb t and a difference dt (both whole degrees). */
export const tableValue = (t: number, dt: number): number => Math.round(humidity(t, t - dt));

/** Rows (dry-bulb temperatures, °C) and columns (differences, °C) of the table on the wall. */
export const ROWS = Array.from({ length: 17 }, (_, i) => 14 + i);
export const COLS = Array.from({ length: 11 }, (_, i) => i);

/** Vapour density in the air, g/m³ (absolute humidity), from φ % and t °C. */
export const absHumidity = (phi: number, t: number): number => ((phi / 100) * satPressure(t) * 100 * 18.015) / (8.314 * (t + 273.15));

/** Dew point, °C, from t and φ % (inverse Magnus). */
export const dewPoint = (t: number, phi: number): number => {
  const g = Math.log(phi / 100) + (17.62 * t) / (243.12 + t);
  return (243.12 * g) / (17.62 - g);
};
