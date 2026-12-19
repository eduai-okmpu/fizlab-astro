/** 11.2B-4 Optical instruments: angular magnification of a magnifier Γ = d₀/F, a microscope Γ = Δd₀/(F₁F₂) and a telescope Γ = F₁/F₂, measured by comparing two scales. */

/** Distance of best vision, cm. */
export const D0 = 25;
/** Optical tube length of the microscope (between the objective's rear focus and the eyepiece's front focus), cm. */
export const TUBE = 16;

export type Kind = 'mag' | 'mic' | 'tel';

/** Angular magnification of a magnifier with focal length F cm (image at infinity). */
export const magnifier = (F: number): number => D0 / F;

/** Angular magnification of a microscope: Γ = Δ·d₀/(F₁·F₂), lengths in cm. */
export const microscope = (F1: number, F2: number, tube = TUBE): number => (tube * D0) / (F1 * F2);

/** Angular magnification of a Kepler telescope: Γ = F₁/F₂. */
export const telescope = (F1: number, F2: number): number => F1 / F2;

/** Magnification of an instrument of kind k (F2 is ignored for a magnifier). */
export const gamma = (k: Kind, F1: number, F2: number): number => (k === 'mag' ? magnifier(F1) : k === 'mic' ? microscope(F1, F2) : telescope(F1, F2));

/** Length of one object division divided by one comparison-scale division: 0.1 mm against 1 mm for the microscope, 1 for the others. */
export const divRatio = (k: Kind): number => (k === 'mic' ? 0.1 : 1);

/** How many comparison divisions N one magnified division covers: N = Γ·a/a₀. */
export const divisions = (k: Kind, F1: number, F2: number): number => gamma(k, F1, F2) * divRatio(k);

/** Magnification from a counted N: Γ = N·a₀/a. */
export const gammaFrom = (k: Kind, N: number): number => N / divRatio(k);

/** Object distance for a magnifier that puts the virtual image at d₀: d = d₀F/(d₀ + F). */
export const magnifierObject = (F: number): number => (D0 * F) / (D0 + F);

/** Object distance for the microscope objective so that its real image lies Δ beyond its rear focus: d₁ = F₁(F₁ + Δ)/Δ. */
export const objectiveObject = (F1: number, tube = TUBE): number => (F1 * (F1 + tube)) / tube;
