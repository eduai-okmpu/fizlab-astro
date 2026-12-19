/** 11.1B-6 Transmitting electric power: a station at voltage U feeds a town through a two-wire aluminium line. */
export const RHO = 2.8e-8; // Ω·m, resistivity of aluminium
export const P0 = 2e6; // W, power the town's consumers would take at the full line voltage
/** Transmission voltages to choose from, kV. */
export const VOLTAGES = [6, 10, 35, 110, 220] as const;
/** Cross-sections of the wire, mm². */
export const SECTIONS = [50, 95, 150, 240] as const;
/** Ranges of the line ammeter, A. */
export const RANGES = [
  { max: 30, minor: 1, major: 5, digits: 0 },
  { max: 100, minor: 2, major: 20, digits: 0 },
  { max: 300, minor: 5, major: 50, digits: 0 },
  { max: 600, minor: 10, major: 100, digits: 0 },
] as const;

/** Resistance of the two wires of a line l km long with cross-section S mm²: R = ρ·2l/S, Ω. */
export const lineResistance = (lKm: number, Smm2: number): number => (RHO * 2 * lKm * 1000) / (Smm2 * 1e-6);

/** Resistance of the load (the town, seen at line voltage) R = U²/P₀, Ω. */
export const loadResistance = (U: number): number => (U * U) / P0;

/** Line current I = U/(R_line + R_load), A; U in volts. */
export const lineCurrent = (U: number, lKm: number, Smm2: number): number => U / (lineResistance(lKm, Smm2) + loadResistance(U));

/** Power lost as heat in the wires ΔP = I²R, W. */
export const loss = (I: number, R: number): number => I * I * R;

/** Power sent from the station P = U·I, W. */
export const sent = (U: number, I: number): number => U * I;

/** Share of the sent power lost in the line ΔP/P = IR/U (0…1). */
export const lossShare = (U: number, I: number, R: number): number => (I * R) / U;

/** Voltage at the town's end U₂ = U − IR, V. */
export const endVoltage = (U: number, I: number, R: number): number => U - I * R;

/** All the line's quantities at once for U in kV. */
export function line(UkV: number, lKm: number, Smm2: number) {
  const U = UkV * 1000, R = lineResistance(lKm, Smm2), I = lineCurrent(U, lKm, Smm2);
  return { U, R, I, dP: loss(I, R), P: sent(U, I), share: lossShare(U, I, R), U2: endVoltage(U, I, R), Pload: I * I * loadResistance(U) };
}
