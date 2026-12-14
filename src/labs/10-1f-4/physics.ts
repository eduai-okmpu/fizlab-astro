/** 10.1F-4 Lift on a model wing in a wind tunnel: F = C_L·ρv²S/2. */

export const RHO_AIR = 1.2; // kg/m³ at 20 °C
/** Area of the model wing (25 cm × 20 cm), m². */
export const WING = 0.05;
/** Angle of attack at which the wing stalls, degrees. */
export const STALL = 14;

/** Lift coefficient of the cambered model wing at an angle of attack α (degrees); it falls after the stall. */
export function liftCoeff(alpha: number): number {
  if (alpha <= STALL) return 0.25 + 0.1 * alpha;
  return 0.25 + 0.1 * STALL - 0.08 * (alpha - STALL);
}

/** Lift force, N, at air speed v (m/s) and angle of attack α (degrees). */
export const lift = (v: number, alpha: number, S = WING, rho = RHO_AIR): number => (liftCoeff(alpha) * rho * v * v * S) / 2;

/** Lift coefficient from a measured lift force F, N. */
export const coeffFrom = (F: number, v: number, S = WING, rho = RHO_AIR): number => (2 * F) / (rho * v * v * S);

/** Mean pressure difference under and over the wing, Pa. */
export const pressureDiff = (F: number, S = WING): number => F / S;

/** Dynamic pressure of the oncoming air ρv²/2, Pa. */
export const dynamicPressure = (v: number, rho = RHO_AIR): number => (rho * v * v) / 2;
