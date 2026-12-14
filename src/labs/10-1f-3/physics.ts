/** 10.1F-3 Laminar and turbulent flow in a round pipe: the Reynolds number decides. */

export type Regime = 'laminar' | 'transitional' | 'turbulent';

/** Liquids at 20 °C: density kg/m³ and viscosity Pa·s. */
export const LIQUIDS = [
  { id: 'water', kk: 'су', en: 'water', rho: 1000, eta: 1.0e-3, color: 'rgba(126,186,236,0.35)' },
  { id: 'oil', kk: 'күнбағыс майы', en: 'sunflower oil', rho: 920, eta: 0.05, color: 'rgba(240,214,120,0.4)' },
  { id: 'glycerine', kk: 'глицерин', en: 'glycerine', rho: 1260, eta: 1.41, color: 'rgba(232,226,190,0.55)' },
];
/** Pipe diameters, cm. */
export const DIAMETERS = [0.5, 1, 2];
/** Reynolds numbers where laminar flow ends and turbulent flow begins in a pipe. */
export const RE_LAM = 2000, RE_TURB = 4000;

/** Reynolds number for mean speed v (m/s) in a pipe of diameter d (m). */
export const reynolds = (rho: number, v: number, d: number, eta: number): number => (rho * v * d) / eta;

/** Kind of flow for a Reynolds number. */
export const regime = (Re: number): Regime => (Re < RE_LAM ? 'laminar' : Re < RE_TURB ? 'transitional' : 'turbulent');

/** Mean speed at which the Reynolds number reaches Re, m/s. */
export const criticalSpeed = (rho: number, d: number, eta: number, Re = RE_LAM): number => (Re * eta) / (rho * d);

/** Laminar (Poiseuille) flow: speed at distance r from the axis of a pipe of radius R, for mean speed v. */
export const laminarProfile = (v: number, r: number, R: number): number => 2 * v * Math.max(0, 1 - (r * r) / (R * R));

/** Turbulent flow: the flatter "one-seventh power" profile with the same mean speed v. */
export const turbulentProfile = (v: number, r: number, R: number): number => ((60 / 49) * v) * Math.max(0, 1 - Math.abs(r) / R) ** (1 / 7);
