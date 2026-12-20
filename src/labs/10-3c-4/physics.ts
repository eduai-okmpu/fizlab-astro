/** 10.3C-4 Resistivity of a wire: R = ρL/S, measured with an ammeter and a voltmeter on a wire stretched along a metre rule. */
export const MATERIALS = [
  { id: 'nichrome', rho: 1.1 },
  { id: 'constantan', rho: 0.5 },
  { id: 'steel', rho: 0.12 },
] as const; // Ω·mm²/m
export type MatId = (typeof MATERIALS)[number]['id'];
export const DIAMS = [0.32, 0.56]; // mm, thin and thick wire
export const R0 = 2; // Ω, protective resistor
export const WIRE = 1; // m, whole length of the wire

/** Resistivity of a material by its id, Ω·mm²/m. */
export const rhoOf = (id: MatId): number => MATERIALS.find((m) => m.id === id)!.rho;
/** Cross-section of a round wire of diameter d (mm), mm². */
export const area = (d: number): number => (Math.PI * d * d) / 4;
/** Resistance of a length L (m) of wire, Ω. */
export const resistance = (rho: number, L: number, d: number): number => (rho * L) / area(d);
/** Current through the whole wire and R0 from a supply U, A (the voltmeter draws no current). */
export const current = (U: number, rho: number, d: number): number => U / (R0 + resistance(rho, WIRE, d));
/** Resistivity from measured U, I, length L (m) and diameter d (mm), Ω·mm²/m. */
export const rhoFrom = (U: number, I: number, L: number, d: number): number => ((U / I) * area(d)) / L;
