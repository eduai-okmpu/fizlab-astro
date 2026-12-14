/**
 * 9.4B-4 Nuclear chain reaction in a bare sphere of uranium (one-group school
 * model): k = k∞·P, where k∞ is the multiplication in an infinite medium and
 * P the chance that a neutron does not leak out. Calibrated so that a bare
 * sphere of pure ²³⁵U becomes critical at about 52 kg (R ≈ 8.7 cm).
 */
export const NU = 2.43; // neutrons per fission of ²³⁵U
export const RHO_U = 19.05; // g/cm³, uranium metal
export const E_FISSION = 200; // MeV per fission
export const ALPHA = 0.06; // capture-to-fission ratio in ²³⁵U (fast neutrons, model)
export const BETA = 0.185; // capture in ²³⁸U relative to fission in ²³⁵U (model)
export const A_LEAK = 11.24; // cm, leakage length of the model: P = R/(R + a)

/** Infinite-medium multiplication factor for a ²³⁵U fraction e (0…1). */
export const kInf = (e: number): number => (NU * e) / (e * (1 + ALPHA) + (1 - e) * BETA);
/** Chance that a neutron born in a sphere of radius R (cm) is absorbed inside rather than leaking out. */
export const nonLeak = (Rcm: number): number => Rcm / (Rcm + A_LEAK);
/** Radius (cm) of a uranium sphere of mass m (kg). */
export const radiusFromMass = (kg: number): number => Math.cbrt((3 * kg * 1000) / (4 * Math.PI * RHO_U));
/** Mass (kg) of a uranium sphere of radius R (cm). */
export const massFromRadius = (Rcm: number): number => ((4 / 3) * Math.PI * Rcm ** 3 * RHO_U) / 1000;
/** Effective multiplication factor k of a bare sphere of mass m (kg) and enrichment e. */
export const kEff = (kg: number, e: number): number => kInf(e) * nonLeak(radiusFromMass(kg));
/** Critical radius (cm), or Infinity if k∞ ≤ 1 (the chain can never grow). */
export const criticalRadius = (e: number): number => { const k = kInf(e); return k <= 1 ? Infinity : A_LEAK / (k - 1); };
/** Critical mass (kg) of a bare sphere with enrichment e. */
export const criticalMass = (e: number): number => massFromRadius(criticalRadius(e));
/** Regime of the reaction for a factor k: −1 subcritical, 0 critical (|k − 1| < tol), 1 supercritical. */
export const regime = (k: number, tol = 0.02): -1 | 0 | 1 => (Math.abs(k - 1) < tol ? 0 : k < 1 ? -1 : 1);
/** Number of neutrons after g generations starting from N0: N = N0·kᵍ. */
export const afterGenerations = (N0: number, k: number, g: number): number => N0 * k ** g;

/** Fate of every neutron of one generation, drawn at random: leak, capture or fission (2 or 3 new neutrons). */
export function nextGeneration(N: number, kg: number, e: number, r: () => number = Math.random) {
  const P = nonLeak(radiusFromMass(kg));
  const pf = e / (e * (1 + ALPHA) + (1 - e) * BETA); // chance an absorbed neutron causes fission
  let leaks = 0, captures = 0, fissions = 0, born = 0;
  for (let i = 0; i < N; i++) {
    if (r() > P) { leaks++; continue; }
    if (r() > pf) { captures++; continue; }
    fissions++;
    born += r() < NU - 2 ? 3 : 2;
  }
  return { leaks, captures, fissions, born };
}
/** Observed multiplication factor from generation sizes: (N₁ + … + N_g)/(N₀ + … + N_{g−1}). */
export function observedK(gens: number[]): number {
  if (gens.length < 2) return NaN;
  let a = 0, b = 0;
  for (let i = 1; i < gens.length; i++) { a += gens[i]; b += gens[i - 1]; }
  return b > 0 ? a / b : NaN;
}
