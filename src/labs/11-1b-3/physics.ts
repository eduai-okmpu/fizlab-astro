/** 11.1B-3 Thomson's formula: the period of an LC circuit with a variable (air) capacitor and plug-in coils. */
export const CMIN = 50e-12; // F, capacitance with the rotor out
export const CMAX = 500e-12; // F, capacitance with the rotor fully in
/** Plug-in coils, H. */
export const COILS = [100e-6, 250e-6, 500e-6] as const;

/** Capacitance of the air capacitor for a rotor angle 0…180°, F (the overlap of the plates grows linearly). */
export const capacitance = (deg: number): number => CMIN + ((CMAX - CMIN) * Math.max(0, Math.min(180, deg))) / 180;

/** Thomson's formula T = 2π√(LC), s. */
export const thomson = (L: number, C: number): number => 2 * Math.PI * Math.sqrt(L * C);

/** Natural frequency ν = 1/(2π√(LC)), Hz. */
export const frequency = (L: number, C: number): number => 1 / thomson(L, C);

/** Inductance from a measured period and a known capacitance: L = T²/(4π²C), H. */
export const inductanceFrom = (T: number, C: number): number => (T * T) / (4 * Math.PI * Math.PI * C);

/** Wavelength of radio waves at this frequency, λ = c/ν, m. */
export const radioWavelength = (L: number, C: number): number => 3e8 * thomson(L, C);
