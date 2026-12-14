/** 11.1B-1 Resonance in a series RLC circuit driven by a signal generator. */
export const U = 2; // V, rms voltage of the generator
export const LH = 0.025; // H, inductance of the coil
export const RCOIL = 10; // Ω, resistance of the coil's wire
/** Capacitors, F. */
export const CAPS = [0.5e-6, 1e-6, 2e-6] as const;
/** Resistors in series, Ω. */
export const RES = [10, 30, 60] as const;
/** Ranges of the AC milliammeter, mA. */
export const RANGES = [
  { max: 10, minor: 0.2, major: 2, digits: 0 },
  { max: 30, minor: 1, major: 5, digits: 0 },
  { max: 100, minor: 2, major: 20, digits: 0 },
] as const;

/** Inductive reactance X_L = 2πνL, Ω. */
export const xL = (f: number, L: number): number => 2 * Math.PI * f * L;

/** Capacitive reactance X_C = 1/(2πνC), Ω. */
export const xC = (f: number, C: number): number => 1 / (2 * Math.PI * f * C);

/** Impedance of a series circuit Z = √(R² + (X_L − X_C)²), Ω. */
export const impedance = (f: number, R: number, L: number, C: number): number => Math.hypot(R, xL(f, L) - xC(f, C));

/** Rms current I = U/Z, A. */
export const current = (f: number, R: number, L: number, C: number, u = U): number => u / impedance(f, R, L, C);

/** Resonance frequency ν₀ = 1/(2π√(LC)), Hz. */
export const resonance = (L: number, C: number): number => 1 / (2 * Math.PI * Math.sqrt(L * C));

/** Quality factor Q = √(L/C)/R. */
export const quality = (R: number, L: number, C: number): number => Math.sqrt(L / C) / R;

/** Rms voltage on the capacitor U_C = I·X_C, V. */
export const uC = (f: number, R: number, L: number, C: number): number => current(f, R, L, C) * xC(f, C);

/** Rms voltage on the coil's inductance U_L = I·X_L, V. */
export const uL = (f: number, R: number, L: number, C: number): number => current(f, R, L, C) * xL(f, L);
