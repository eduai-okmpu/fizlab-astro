/** 11.1C-1 A dipole transmitter of 3 cm waves and a receiving dipole with a detector and a microammeter. */
export const C = 3e8; // m/s, speed of light
export const F = 10e9; // Hz, frequency of the transmitter
export const I0 = 80; // µA, detector current at R0 on the line square to the dipole
export const R0 = 0.3; // m
/** Plates that can be put between the aerials: share of the wave's power they let through. */
export const SCREENS = [
  { id: 'none', t: 1 },
  { id: 'glass', t: 0.9 },
  { id: 'wood', t: 0.6 },
  { id: 'metal', t: 0 },
] as const;
export type ScreenId = (typeof SCREENS)[number]['id'];
/** Ranges of the microammeter, µA. */
export const RANGES = [
  { max: 10, minor: 0.2, major: 2, digits: 0 },
  { max: 30, minor: 0.5, major: 5, digits: 0 },
  { max: 100, minor: 2, major: 20, digits: 0 },
] as const;

/** Wavelength λ = c/ν, m. */
export const wavelength = (f = F): number => C / f;

/** Share of the radiated power going at angle θ (deg) to the dipole's axis: sin²θ. */
export const pattern = (thetaDeg: number): number => Math.sin((thetaDeg * Math.PI) / 180) ** 2;

/** Intensity falls as the inverse square of the distance: (R₀/r)². */
export const spread = (r: number): number => (R0 / r) ** 2;

/** Share of the power a plate lets through. */
export const through = (id: ScreenId): number => SCREENS.find((s) => s.id === id)?.t ?? 1;

/** Detector current, µA: proportional to the power reaching the receiver. */
export const detector = (r: number, thetaDeg: number, id: ScreenId = 'none'): number => I0 * spread(r) * pattern(thetaDeg) * through(id);

/** Time for the wave to cover a distance r, s. */
export const travelTime = (r: number): number => r / C;
