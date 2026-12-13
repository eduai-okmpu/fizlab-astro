/** 9.3B-2 Surface waves in a ripple tank: gravity–capillary waves on water of depth h. */
export const G = 9.81;
export const SIGMA_RHO = 0.072 / 1000; // m³/s², surface tension over density of water

/** Angular frequency for wave number k (1/m) on water of depth h (m): ω² = (gk + σk³/ρ)·tanh(kh). */
export const omegaOf = (k: number, h: number): number => Math.sqrt((G * k + SIGMA_RHO * k ** 3) * Math.tanh(k * h));

/** Wave number for frequency f (Hz) on depth h (m), found by bisection. */
export function waveNumber(f: number, h: number): number {
  const w = 2 * Math.PI * f;
  let a = 1e-3, b = 1e5;
  for (let i = 0; i < 100; i++) { const m = Math.sqrt(a * b); if (omegaOf(m, h) < w) a = m; else b = m; }
  return Math.sqrt(a * b);
}

/** Wavelength λ = 2π/k, m. */
export const wavelength = (f: number, h: number): number => (2 * Math.PI) / waveNumber(f, h);

/** Speed of the wave v = λν, m/s. */
export const speed = (f: number, h: number): number => wavelength(f, h) * f;

/** Speed of long waves on shallow water v = √(gh), m/s. */
export const shallow = (h: number): number => Math.sqrt(G * h);

export const DEPTHS = [0.003, 0.006, 0.012]; // m
