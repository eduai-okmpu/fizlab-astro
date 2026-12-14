/** 10.3B-3 Charging and discharging a capacitor through a resistor: U(t) = U_end + (U_0 − U_end)·e^(−t/τ), τ = RC. */
export const E = 6; // V, EMF of the source
export const RS = [4.7, 10, 22]; // kΩ, resistors
export const CS = [100, 220, 470]; // µF, capacitors

/** Time constant τ = RC, s (R in kΩ, C in µF). */
export const tau = (RkOhm: number, CuF: number): number => RkOhm * 1e3 * CuF * 1e-6;
/** Capacitor voltage t seconds after the switch moved: from U0 towards Uend (E when charging, 0 when discharging). */
export const uAt = (t: number, U0: number, Uend: number, T: number): number => Uend + (U0 - Uend) * Math.exp(-t / T);
/** Current through the resistor, mA (positive while charging, negative while discharging). */
export const current = (U: number, Uend: number, RkOhm: number): number => (Uend - U) / RkOhm;
/** Time constant found from one point (t, U) of the curve that started at U0 and heads for Uend. */
export const tauFromPoint = (t: number, U: number, U0: number, Uend: number): number => t / Math.log((Uend - U0) / (Uend - U));
/** Fraction of the way the voltage has gone after one τ (≈ 0.63). */
export const ONE_TAU = 1 - Math.exp(-1);
