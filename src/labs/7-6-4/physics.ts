/**
 * 7.6-4 Atmospheric pressure with a syringe. With the nozzle sealed, pulling the piston
 * needs a force equal to the air pressure on it plus the piston's friction: F = pS + F₀.
 */
export const P_ATM = 101300; // Pa

/** Syringes: inner diameter, cm. */
export const SYRINGES = [
  { id: 's5', kk: '5 мл шприц', en: '5 mL syringe', d: 1.2, f0: 0.4 },
  { id: 's10', kk: '10 мл шприц', en: '10 mL syringe', d: 1.5, f0: 0.6 },
  { id: 's20', kk: '20 мл шприц', en: '20 mL syringe', d: 2.0, f0: 0.8 },
];

/** Area of the piston from its diameter (cm), m². */
export const area = (dCm: number): number => (Math.PI * (dCm / 100) ** 2) / 4;

/** Force needed to move the piston, N. */
export const pullForce = (dCm: number, f0: number, sealed: boolean, p = P_ATM): number => (sealed ? p * area(dCm) : 0) + f0;

/** Atmospheric pressure from the two forces: p = (F_sealed − F_open) / S. */
export const pressureFrom = (Fsealed: number, Fopen: number, dCm: number): number => (Fsealed - Fopen) / area(dCm);
