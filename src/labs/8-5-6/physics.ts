/** 8.5-6 Resistance of wires of the same length and thickness made of different materials. */
export const L = 1; // m, length of every wire
export const D = 0.2; // mm, diameter of every wire
export const R_INT = 0.5; // Ω, internal resistance of the supply

/** Resistivity in Ω·mm²/m (at 20 °C). */
export const MATERIALS = [
  { id: 'cu', kk: 'мыс', en: 'copper', rho: 0.017, color: '#c8743a' },
  { id: 'al', kk: 'алюминий', en: 'aluminium', rho: 0.028, color: '#b9bec7' },
  { id: 'fe', kk: 'темір', en: 'iron', rho: 0.1, color: '#6f7580' },
  { id: 'kon', kk: 'константан', en: 'constantan', rho: 0.5, color: '#c9a96a' },
  { id: 'ni', kk: 'нихром', en: 'nichrome', rho: 1.1, color: '#8a7f73' },
];

/** Cross-section of a round wire of diameter d (mm), mm². */
export const area = (d: number): number => (Math.PI * d * d) / 4;
/** Resistance of a wire, Ω: R = ρL/S with ρ in Ω·mm²/m, L in m, S in mm². */
export const resistance = (rho: number, len = L, d = D): number => (rho * len) / area(d);
/** Current through the wire on a supply of EMF E, A. */
export const current = (R: number, E: number, r = R_INT): number => E / (R + r);
/** Resistivity back from a measured resistance, Ω·mm²/m. */
export const resistivity = (R: number, len = L, d = D): number => (R * area(d)) / len;
