/** 11.1B-5 AC power and rms values: one lamp fed by AC, an identical one by DC; equal brightness means equal power. */
export const RL = 12; // Ω, resistance of each lamp when hot (taken as constant)
export const F = 50; // Hz, frequency of the AC source
/** Oscilloscope sensitivities, V per division. */
export const VDIV = [1, 2, 5] as const;
export const NY = 8; // divisions on the scope from top to bottom
export const MINOR = 0.2; // smallest graticule step, div

/** Instantaneous voltage u = U_m·sin(2πνt), V. */
export const voltage = (Um: number, t: number, f = F): number => Um * Math.sin(2 * Math.PI * f * t);

/** Instantaneous power in the lamp p = u²/R, W. */
export const power = (Um: number, t: number, R = RL): number => voltage(Um, t) ** 2 / R;

/** Mean power of AC in a resistor P = U_m²/(2R), W. */
export const meanPower = (Um: number, R = RL): number => (Um * Um) / (2 * R);

/** Power of DC in a resistor P = U²/R, W. */
export const dcPower = (U: number, R = RL): number => (U * U) / R;

/** Rms (effective) value of a sine: U = U_m/√2. */
export const rms = (Um: number): number => Um / Math.SQRT2;

/** Mean of p(t) over one period, found numerically (n steps), W. */
export const meanPowerNumeric = (Um: number, n = 1000, R = RL): number => {
  let s = 0;
  for (let i = 0; i < n; i++) s += power(Um, (i + 0.5) / (n * F), R);
  return s / n;
};

/** Photometer reading: relative difference of the DC and AC powers, −1…+1 (0 when the lamps are equally bright). */
export const balance = (Um: number, Udc: number): number => {
  const a = meanPower(Um), b = dcPower(Udc);
  return a + b > 0 ? (b - a) / (a + b) : 0;
};

/** True when the DC voltage equals the rms value to within tol volts. */
export const balanced = (Um: number, Udc: number, tol = 0.1): boolean => Math.abs(Udc - rms(Um)) <= tol + 1e-9;

/** True when the amplitude fits on the scope screen at this sensitivity. */
export const onScreen = (Um: number, vdiv: number): boolean => Um <= (NY / 2) * vdiv + 1e-9;
