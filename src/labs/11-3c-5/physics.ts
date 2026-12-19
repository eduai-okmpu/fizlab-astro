/** 11.3C-5 Nuclear reactors and fusion: k of a reactor against the depth of the control rods, power growth P·e^(ρt/ℓ), and the energy per kilogram of coal, fission and fusion fuel. */
import { perKg, MEV_J } from '../_lib/R-nuclear11.ts';
export { perKg };

/** Multiplication factor with the rods out, total worth of the rods, effective neutron generation time (s, with delayed neutrons). */
export const CORE = { k0: 1.04, worth: 0.1, ell: 0.1, nominalMW: 3000 };

/** Share of the rods' worth used at depth h (0 out … 1 fully in): an S-shaped curve. */
export const rodShape = (h: number): number => h - Math.sin(2 * Math.PI * h) / (2 * Math.PI);
/** Effective multiplication factor k at rod depth h. */
export const kEff = (h: number): number => CORE.k0 - CORE.worth * rodShape(h);
/** Reactivity ρ = (k − 1)/k. */
export const reactivity = (k: number): number => (k - 1) / k;
/** Rod depth (0…1) at which the reactor is exactly critical (k = 1). */
export function critical(): number {
  let a = 0, b = 1;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; kEff(m) > 1 ? (a = m) : (b = m); }
  return (a + b) / 2;
}
/** Power after time dt: P·e^(ρ·dt/ℓ). */
export const powerAfter = (P: number, k: number, dt: number): number => P * Math.exp((reactivity(k) * dt) / CORE.ell);
/** Time in which the power doubles (k > 1), s. */
export const doubling = (k: number): number => (Math.LN2 * CORE.ell) / reactivity(k);
/** Fissions per second at thermal power P (W), 200 MeV each. */
export const fissionsPerSecond = (P: number): number => P / (200 * MEV_J);
/** Uranium-235 burned per day at thermal power P (W), kg. */
export const u235PerDay = (P: number): number => (fissionsPerSecond(P) * 86400 * 235.044 * 1.66053907e-27);
/** Energy from 1 kg of fuel, J/kg: coal; U-235 fission (≈200 MeV per 236 u); D–T fusion (17.6 MeV per 5.03 u). */
export const FUELS = [
  { id: 'coal', kk: 'Көмір (жану)', en: 'Coal (burning)', J: 2.9e7 },
  { id: 'fission', kk: 'Уран-235 (бөліну)', en: 'Uranium-235 (fission)', J: perKg(200, 236.05) },
  { id: 'fusion', kk: 'Дейтерий + тритий (синтез)', en: 'Deuterium + tritium (fusion)', J: perKg(17.59, 5.03) },
];
/** Lawson triple product n·T·τ needed for D–T ignition, keV·s/m³. */
export const LAWSON = 3e21;
/** Whether a plasma of density n (1/m³), temperature T (keV) and confinement time τ (s) passes the Lawson criterion. */
export const ignites = (n: number, T: number, tau: number): boolean => n * T * tau >= LAWSON;
