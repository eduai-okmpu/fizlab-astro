/**
 * 10.2B-2 Isobaric process (named after Gay-Lussac in the Kazakh textbook): air in a glass tube is
 * warmed in hot water, the tube is closed, turned open end down into cold water and opened there.
 * Water rises into the tube; with the water levels inside and outside equal, the air is at
 * atmospheric pressure again, so l₁/l₂ = T₁/T₂.
 */

export const RHO = 1000, G = 9.81;
/** Atmospheric pressure, Pa. */
export const P_ATM = 101300;
/** Length of the tube, mm. */
export const TUBE = 500;

export const kelvin = (t: number): number => t + 273.15;

/** Length of the air column at constant pressure: l₂ = l₁·T₂/T₁ (any length unit, kelvins). */
export const isobaric = (l1: number, T1: number, T2: number): number => (l1 * T2) / T1;

/**
 * Length of the air column, mm, in a tube of length L mm (closed at the top) whose open end is
 * d mm below the water surface. The air was at p_atm, length l1 and temperature T1; now it is at T.
 * Water stands L − l above the open end, so the air pressure is p_atm + ρg(d − L + l), and
 * p·l = p_atm·l1·T/T1 gives a quadratic in l.
 */
export function airLength(l1: number, T1: number, T: number, d: number, L = TUBE, pa = P_ATM): number {
  const a = (RHO * G) / 1000; // Pa per mm of water
  const b = pa + a * (d - L), cc = (pa * l1 * T) / T1;
  return (-b + Math.sqrt(b * b + 4 * a * cc)) / (2 * a);
}

/** Depth of the inner water surface below the outer one, mm (negative: the inner surface is higher). */
export const levelGap = (l: number, d: number, L = TUBE): number => d - (L - l);

/** Air pressure in the tube, Pa. */
export const airPressure = (l: number, d: number, L = TUBE, pa = P_ATM): number => pa + (RHO * G * levelGap(l, d, L)) / 1000;

/** Depth of the open end, mm, at which the levels are equal. */
export const equalDepth = (l1: number, T1: number, T2: number, L = TUBE): number => L - isobaric(l1, T1, T2);
