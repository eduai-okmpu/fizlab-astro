/**
 * 10.2D-5 Saturated and unsaturated vapour. Water vapour in a cylinder at a
 * fixed temperature: while unsaturated it obeys pV = (m/M)RT; once its
 * pressure reaches the saturated vapour pressure p_s(t), compressing it only
 * condenses vapour and the pressure stays at p_s.
 */
export const R = 8.314; // J/(mol·K)
export const M = 0.018015; // kg/mol
export const V_SAT = 1.2e-3; // m³: the volume at which the vapour becomes saturated

/** Saturated water vapour pressure at t °C, kPa (Magnus formula). */
export const satPressure = (t: number): number => 0.6112 * Math.exp((17.62 * t) / (243.12 + t));

/** Mass of water in the cylinder, kg, chosen so that the vapour saturates at V_SAT. */
export const waterMass = (t: number): number => (satPressure(t) * 1000 * V_SAT * M) / (R * (t + 273.15));

/** Vapour pressure, kPa, at volume V (m³), temperature t °C, with water mass m (kg). */
export function pressure(V: number, t: number, m = waterMass(t)): number {
  const ideal = ((m / M) * R * (t + 273.15)) / V / 1000;
  return Math.min(ideal, satPressure(t));
}

/** Mass of liquid water condensed, kg (zero while the vapour is unsaturated). */
export function liquidMass(V: number, t: number, m = waterMass(t)): number {
  const vap = (satPressure(t) * 1000 * V * M) / (R * (t + 273.15));
  return Math.max(0, m - vap);
}

/** Saturated vapour density, g/m³, at t °C. */
export const satDensity = (t: number): number => (satPressure(t) * 1000 * M * 1000) / (R * (t + 273.15));

/** Manometer ranges for each temperature: max, minor and major divisions, kPa. */
export const RANGES: Record<number, { max: number; minor: number; major: number }> = {
  20: { max: 5, minor: 0.1, major: 1 },
  40: { max: 10, minor: 0.2, major: 2 },
  60: { max: 25, minor: 0.5, major: 5 },
  80: { max: 60, minor: 1, major: 10 },
};
