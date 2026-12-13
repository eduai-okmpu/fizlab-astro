/** 7.6-7 Hydraulic press. Pressure passes on equally (Pascal's law): F₁/S₁ = F₂/S₂. Areas in cm², forces in N. */

/** Pressure under the small piston, Pa. */
export const pressure = (F1: number, S1: number): number => F1 / (S1 * 1e-4);

/** Force on the large piston, N. */
export const bigForce = (F1: number, S1: number, S2: number): number => (F1 * S2) / S1;

/** How far the large piston rises when the small one goes down h1 (the liquid volume is the same). */
export const bigStroke = (h1: number, S1: number, S2: number): number => (h1 * S1) / S2;

/** Work done on each piston, J (forces in N, strokes in cm): the press gains force, not work. */
export const work = (F: number, hCm: number): number => F * (hCm / 100);
