/** 11.1B-4 A resistor, a coil and a capacitor each connected in turn to an AC generator of variable frequency. */
export const U = 5; // V, rms voltage of the generator
export const R = 100; // Ω, the resistor
export const LH = 0.2; // H, inductance of the coil
export const RCOIL = 8; // Ω, resistance of the coil's winding
export const CF = 2e-6; // F, the capacitor
/** The three elements that can be switched in. */
export const ELEMENTS = ['R', 'L', 'C'] as const;
export type Element = (typeof ELEMENTS)[number];
/** Ranges of the AC milliammeter, mA. */
export const RANGES = [
  { max: 10, minor: 0.2, major: 2, digits: 0 },
  { max: 30, minor: 1, major: 5, digits: 0 },
  { max: 100, minor: 2, major: 20, digits: 0 },
] as const;

/** Inductive reactance X_L = 2πνL, Ω. */
export const xL = (f: number, L = LH): number => 2 * Math.PI * f * L;

/** Capacitive reactance X_C = 1/(2πνC), Ω. */
export const xC = (f: number, C = CF): number => 1 / (2 * Math.PI * f * C);

/** Impedance of the element that is switched in, Ω (the coil also has its winding resistance). */
export const impedance = (el: Element, f: number): number => (el === 'R' ? R : el === 'L' ? Math.hypot(RCOIL, xL(f)) : xC(f));

/** Rms current I = U/Z, A. */
export const current = (el: Element, f: number, u = U): number => u / impedance(el, f);

/** Phase of the current relative to the voltage, rad: 0 for R, about −π/2 (lags) for L, +π/2 (leads) for C. */
export const phase = (el: Element, f: number): number => (el === 'R' ? 0 : el === 'L' ? -Math.atan2(xL(f), RCOIL) : Math.PI / 2);

/** Resistance to AC worked out from readings: X = U/I, Ω. */
export const fromReadings = (u: number, i: number): number => u / i;

/** Frequency at which a coil and a capacitor have the same reactance, Hz. */
export const crossover = (L = LH, C = CF): number => 1 / (2 * Math.PI * Math.sqrt(L * C));
