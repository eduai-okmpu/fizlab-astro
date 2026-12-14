/** 11.2A-5 Malus's law: light through a polariser and an analyser turned by φ, I = I₀cos²φ; read on a photocell's microammeter. */
export const RAD = Math.PI / 180;

/** Photocurrent, µA, for the light from the lamp after the polariser (φ = 0), at each lamp setting. */
export const LAMPS = [
  { id: 'full', kk: 'Шам: толық қуат', en: 'Lamp: full power', i0: 84 },
  { id: 'half', kk: 'Шам: жартылай қуат', en: 'Lamp: half power', i0: 46 },
] as const;

/** Malus's law: share of polarised light passing an analyser at φ degrees to the polariser. */
export const malus = (deg: number): number => Math.cos(deg * RAD) ** 2;

/** Unpolarised light through one ideal polaroid: half of it passes. */
export const throughOne = (I: number): number => I / 2;

/** Crossed polariser and analyser with a third polaroid between them at θ degrees to the first: I/I₀ = cos²θ·sin²θ. */
export const middle = (deg: number): number => (Math.cos(deg * RAD) * Math.sin(deg * RAD)) ** 2;

/** Photocurrent, µA, read on the meter: proportional to the light intensity. */
export const current = (i0: number, share: number): number => i0 * share;
