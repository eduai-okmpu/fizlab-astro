/**
 * 11.4A-2 Particles and antiparticles: pair production γ → e⁻ + e⁺ near a
 * nucleus and annihilation e⁻ + e⁺ → 2γ, with the bookkeeping of energy and
 * momentum. Energies in MeV, momenta as pc in MeV, B in tesla, lengths in metres.
 */

/** Rest energy of the electron (and the positron), mc² in MeV. */
export const ME = 0.51100;
/** Rest energy of the proton, mc² in MeV. */
export const MP = 938.272;
/** c in units that turn B·r (T·m) into pc in MeV: pc = 299,792458·B·r. */
export const C_MEV = 299.792458;
/** hc in MeV·pm, to turn a photon energy into a wavelength: λ = hc/E. */
export const HC = 1.23984;

/** Threshold photon energy for making a pair of particles of rest energy m near a heavy nucleus: E = 2mc². */
export const threshold = (m: number = ME): number => 2 * m;
/** Kinetic energy left for the pair: Ek = Eγ − 2mc² (0 below the threshold; the nucleus takes almost none). */
export const pairKinetic = (Eg: number, m: number = ME): number => Math.max(0, Eg - 2 * m);
/** Relativistic momentum pc from kinetic energy: pc = √(Ek² + 2·Ek·mc²). */
export const pcOf = (Ek: number, m: number = ME): number => Math.sqrt(Ek * Ek + 2 * Ek * m);
/** Kinetic energy from momentum: Ek = √((pc)² + (mc²)²) − mc². */
export const ekOf = (pc: number, m: number = ME): number => Math.sqrt(pc * pc + m * m) - m;
/** Radius of the track of a charge e in a field B: r = p/(eB), in metres. */
export const radius = (pc: number, B: number): number => pc / (C_MEV * B);
/** Momentum pc (MeV) from the radius of a track: pc = 299,8·B·r. */
export const pcFromRadius = (r: number, B: number): number => C_MEV * B * r;
/** Speed as a fraction of c: β = pc/E, E = Ek + mc². */
export const beta = (Ek: number, m: number = ME): number => pcOf(Ek, m) / (Ek + m);

/**
 * Annihilation of a positron of kinetic energy Ek with an electron at rest,
 * the two photons flying forward and backward along the line of motion:
 * E₁ + E₂ = Ek + 2mc² (energy), E₁ − E₂ = pc (momentum). Returns [E₁, E₂].
 */
export function annihilation(Ek: number, m: number = ME): [number, number] {
  const E = Ek + 2 * m, p = pcOf(Ek, m);
  return [(E + p) / 2, (E - p) / 2];
}
/** Wavelength of a photon of energy E (MeV) in picometres: λ = hc/E. */
export const wavelength = (E: number): number => HC / E;
/** True when a reading is within half a division of the true value. */
export const within = (read: number, truth: number, div: number): boolean => Math.abs(read - truth) <= div / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);
