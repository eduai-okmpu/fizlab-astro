/** 9.4A-5 X-rays from a tube: bremsstrahlung (Kramers' law) with the short-wavelength limit λmin = hc/(eU), plus characteristic lines. */
export const H = 6.626e-34, C = 2.998e8, E = 1.602e-19;
export const HC_KEV_NM = 1.23984; // keV·nm

/** Anode metals: Z, characteristic lines (nm) and the voltage (kV) needed to excite them. */
export const ANODES = [
  { id: 'W', kk: 'Вольфрам', en: 'Tungsten', Z: 74, lines: [{ n: 'Lα', nm: 0.1476 }, { n: 'Lβ', nm: 0.1282 }], excite: 10.2 },
  { id: 'Mo', kk: 'Молибден', en: 'Molybdenum', Z: 42, lines: [{ n: 'Kα', nm: 0.0711 }, { n: 'Kβ', nm: 0.0632 }], excite: 20.0 },
  { id: 'Cu', kk: 'Мыс', en: 'Copper', Z: 29, lines: [{ n: 'Kα', nm: 0.1542 }, { n: 'Kβ', nm: 0.1392 }], excite: 8.98 },
];

/** Shortest wavelength, nm, at tube voltage U (kV): all the electron's energy eU goes into one photon. */
export const lambdaMin = (UkV: number): number => HC_KEV_NM / UkV;
/** Planck constant from the voltage (kV) and the measured limit (nm): h = eUλmin/c. */
export const planckFrom = (UkV: number, nm: number): number => (E * UkV * 1e3 * nm * 1e-9) / C;
/** Continuous spectrum (Kramers' law), arbitrary units: I ∝ i·Z·(λ/λmin − 1)/λ². */
export function continuum(nm: number, UkV: number, Z: number, mA = 1): number {
  const lm = lambdaMin(UkV);
  return nm <= lm ? 0 : (mA * Z * (nm / lm - 1)) / (nm * nm) * 1e-4;
}
/** Characteristic lines (Gaussians 0.0012 nm wide), zero below the excitation voltage; their height grows as (1 − U_exc/U)^1.5 and is scaled to the continuum's peak. */
export function lines(nm: number, UkV: number, a: (typeof ANODES)[number], mA = 1): number {
  if (UkV <= a.excite) return 0;
  const peak = continuum(2 * lambdaMin(UkV), UkV, a.Z, mA);
  const k = 4 * peak * Math.pow(1 - a.excite / UkV, 1.5);
  return a.lines.reduce((s, l, i) => s + (i ? 0.25 : 1) * k * Math.exp(-(((nm - l.nm) / 0.0012) ** 2)), 0);
}
/** Share of the electron beam's energy that becomes X-rays (η ≈ 1.1·10⁻⁹·Z·U, U in volts). */
export const efficiency = (UkV: number, Z: number): number => 1.1e-9 * Z * UkV * 1e3;
