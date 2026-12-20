/** 10.3D-6 An n–p–n transistor as a switch and an amplifier: a common-emitter stage. */

/** Supply voltage of the collector circuit, V. */
export const VCC = 9;
/** Base resistor, Ω. */
export const RB = 47e3;
/** Collector load resistor in series with the LED, Ω. */
export const RC = 1e3;
/** Forward voltage of the red LED when it glows, V. */
export const U_LED = 1.8;
/** Base–emitter opening voltage of a silicon transistor, V. */
export const UBE = 0.7;
/** Collector–emitter voltage of a saturated transistor, V. */
export const UCE_SAT = 0.2;
/** Current gain of the transistors on offer. */
export const BETAS = [120, 200, 300];

/** Base current, A, for an input voltage U at the base resistor. */
export const baseCurrent = (U: number, rb = RB) => Math.max(U - UBE, 0) / rb;
/** Largest collector current the load lets through, A. */
export const iSat = (vcc = VCC, rc = RC) => (vcc - UCE_SAT - U_LED) / rc;
/** Collector current, A: β·I_B in the active region, limited by the load in saturation. */
export const collectorCurrent = (U: number, beta: number) => Math.min(beta * baseCurrent(U), iSat());
/** Collector–emitter voltage, V (the LED takes U_LED while current flows; with no current the whole supply is across the transistor). */
export const uce = (U: number, beta: number) => {
  const ic = collectorCurrent(U, beta);
  return ic > 0 ? VCC - U_LED - ic * RC : VCC;
};
/** Mode of the transistor. */
export const mode = (U: number, beta: number): 'off' | 'active' | 'sat' =>
  baseCurrent(U) === 0 ? 'off' : beta * baseCurrent(U) >= iSat() ? 'sat' : 'active';
/** Current gain from two measurements. */
export const gain = (ib: number, ic: number) => (ib > 0 ? ic / ib : 0);
/** Gain from the slope of I_C(I_B) through the origin (least squares). */
export const gainFit = (pts: [number, number][]) => {
  let sxy = 0, sxx = 0;
  for (const [x, y] of pts) { sxy += x * y; sxx += x * x; }
  return sxx > 0 ? sxy / sxx : 0;
};
