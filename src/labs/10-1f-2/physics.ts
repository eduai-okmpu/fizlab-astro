/** 10.1F-2 Continuity and Bernoulli's equation in a pipe with a narrowing (Venturi tube). */

export const G = 9.8; // m/s²
export const RHO = 1000; // water, kg/m³
/** Diameter of the wide part of the pipe, m. */
export const D_WIDE = 0.04;
/** Water level in the supply tank above the pipe axis (total head), m. */
export const HEAD = 0.65;
/** Diameters of the narrow part to choose from, cm. */
export const NARROW = [1.5, 2, 2.5, 3];

/** Cross-section of a pipe of diameter d, m². */
export const area = (d: number): number => (Math.PI * d * d) / 4;

/** Flow speed for a volume flow rate Q (m³/s) in a pipe of diameter d, m/s. */
export const speed = (Q: number, d: number): number => Q / area(d);

/** Continuity: speed in section 2 from the speed in section 1 and the two diameters. */
export const continuity = (v1: number, d1: number, d2: number): number => (v1 * d1 * d1) / (d2 * d2);

/** Bernoulli: pressure difference between a wide (v1) and a narrow (v2) section of a level pipe, Pa. */
export const pressureDrop = (v1: number, v2: number, rho = RHO): number => (rho * (v2 * v2 - v1 * v1)) / 2;

/** Height of water in a pressure tube where the flow speed is v (tank level HEAD, no losses), m. */
export const tubeHeight = (v: number, head = HEAD, g = G): number => head - (v * v) / (2 * g);

/** Pressure difference from the difference of the water heights in two tubes, Pa. */
export const fromHeights = (dh: number, rho = RHO, g = G): number => rho * g * dh;
