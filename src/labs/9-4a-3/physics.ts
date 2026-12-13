/** 9.4A-3 The photoelectric effect: Einstein's equation hν = A + E_k max, stopping voltage, red limit. */
export const H = 6.626e-34; // J·s, Planck constant
export const C = 2.998e8; // m/s, speed of light
export const E = 1.602e-19; // C, elementary charge
export const ME = 9.109e-31; // kg, electron mass
export const HC = 1239.84; // eV·nm, h·c

/** Work functions A of clean metal surfaces, eV (handbook values). */
export const METALS = [
  { id: 'Cs', kk: 'Цезий', en: 'Caesium', A: 2.14 },
  { id: 'K', kk: 'Калий', en: 'Potassium', A: 2.29 },
  { id: 'Na', kk: 'Натрий', en: 'Sodium', A: 2.36 },
  { id: 'Ca', kk: 'Кальций', en: 'Calcium', A: 2.87 },
  { id: 'Zn', kk: 'Мырыш', en: 'Zinc', A: 4.33 },
  { id: 'Cu', kk: 'Мыс', en: 'Copper', A: 4.65 },
  { id: 'Pt', kk: 'Платина', en: 'Platinum', A: 5.65 },
];

/** Photon energy, eV, for a wavelength in nm. */
export const photonEnergy = (nm: number): number => HC / nm;
/** Frequency, Hz, for a wavelength in nm. */
export const frequency = (nm: number): number => C / (nm * 1e-9);
/** Largest kinetic energy of photoelectrons, eV (0 if there is no effect). */
export const kmax = (nm: number, A: number): number => Math.max(0, photonEnergy(nm) - A);
/** Stopping voltage, V: eU = E_k max. */
export const stopVoltage = (nm: number, A: number): number => kmax(nm, A);
/** Red limit (longest wavelength that still frees electrons), nm. */
export const redLimit = (A: number): number => HC / A;
/** Largest speed of photoelectrons, m/s. */
export const vmax = (nm: number, A: number): number => Math.sqrt((2 * kmax(nm, A) * E) / ME);

/**
 * Photocurrent, µA, at anode voltage U (V; negative = retarding) for light
 * of wavelength nm and intensity 0…100 %. Saturation current is proportional
 * to the number of photons (power/photon energy); below saturation a simple
 * model: electrons' energies spread evenly from 0 to E_k max.
 */
export function photocurrent(U: number, nm: number, A: number, intensity: number): number {
  if (nm >= redLimit(A) || intensity <= 0) return 0;
  const Isat = 0.3 * intensity * (nm / 400);
  const Us = stopVoltage(nm, A);
  if (U >= 0) return Isat * (1 - 0.4 * Math.exp(-U / 0.6));
  if (U <= -Us) return 0;
  return Isat * 0.6 * (1 + U / Us);
}

/** Least-squares line y = a + b·x through points; returns { a, b }. */
export function fitLine(pts: [number, number][]): { a: number; b: number } {
  const n = pts.length;
  if (n < 2) return { a: 0, b: 0 };
  let sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
  const d = n * sxx - sx * sx;
  if (Math.abs(d) < 1e-30) return { a: sy / n, b: 0 };
  const b = (n * sxy - sx * sy) / d;
  return { a: (sy - b * sx) / n, b };
}
