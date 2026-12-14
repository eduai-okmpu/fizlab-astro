/** 11.1A-6 The Doppler effect for sound: a moving source and two microphones on its line of motion. */
export const V_SOUND = 340; // m/s, speed of sound in air
export const FREQS = [500, 680, 850] as const; // Hz, frequency of the siren

/** Frequency heard by a still observer when the source approaches (+1) or moves away (−1) at speed vs: f′ = f₀·v/(v ∓ vs). */
export const heard = (f0: number, vs: number, dir: 1 | -1, v = V_SOUND): number => (f0 * v) / (v - dir * vs);

/** General Doppler formula: observer moving towards the source at vo, source moving towards the observer at vs. */
export const doppler = (f0: number, vs: number, vo: number, v = V_SOUND): number => (f0 * (v + vo)) / (v - vs);

/** Wavelength in front of (+1) or behind (−1) a moving source: λ = (v ∓ vs)/f₀, m. */
export const wavelengthAt = (f0: number, vs: number, dir: 1 | -1, v = V_SOUND): number => (v - dir * vs) / f0;

/** Speed of the source from the two heard frequencies (ahead f₁, behind f₂): vs = v(f₁ − f₂)/(f₁ + f₂), m/s. */
export const speedFrom = (fa: number, fb: number, v = V_SOUND): number => (v * (fa - fb)) / (fa + fb);

/** Metres per second to kilometres per hour. */
export const kmh = (ms: number): number => ms * 3.6;
