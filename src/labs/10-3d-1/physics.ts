/** 10.3D-1 Current–voltage curves of a resistor (linear), a filament lamp (resistance grows as it heats) and a silicon diode (one-way). */
export const R_RES = 20; // Ω
export const LAMP = { U: 6, I: 0.3, p: 0.6 }; // rated 6 V 0.3 A; I ∝ U^p as the filament heats
export const DIODE = { Is: 2e-9, nVt: 0.0465 }; // A, V: saturation current and n·kT/e of a silicon diode
export type Elem = 'resistor' | 'lamp' | 'diode';

/** Current through the resistor at voltage U, A. */
export const iResistor = (U: number): number => U / R_RES;
/** Current through the filament lamp at voltage U (either sign), A. */
export const iLamp = (U: number): number => Math.sign(U) * LAMP.I * (Math.abs(U) / LAMP.U) ** LAMP.p;
/** Current through the diode (Shockley equation), A; U > 0 is forward bias. */
export const iDiode = (U: number): number => DIODE.Is * (Math.exp(U / DIODE.nVt) - 1);
/** Current through an element at voltage U, A. */
export const current = (e: Elem, U: number): number => (e === 'resistor' ? iResistor(U) : e === 'lamp' ? iLamp(U) : iDiode(U));
/** Static resistance U/I, Ω (Infinity when no current flows). */
export const staticR = (U: number, I: number): number => (Math.abs(I) < 1e-9 ? Infinity : U / I);
/** Largest voltage the potentiometer gives for this element and polarity, V. */
export const uMax = (e: Elem, forward: boolean): number => (e === 'diode' && forward ? 0.8 : 6);
