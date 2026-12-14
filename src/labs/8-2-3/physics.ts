/**
 * 8.2-3 Melting point of ice. Crushed ice warms up in the room; while ice is left
 * the mixture stays at the melting point. Salt dissolved in the meltwater lowers it
 * (ΔT = K·i·b), but never below the eutectic point of brine.
 */
export const C_WATER = 4200; // J/(kg·°C)
export const C_ICE = 2100; // J/(kg·°C)
export const LAMBDA_ICE = 3.4e5; // J/kg
export const K_CRYO = 1.86; // °C·kg/mol, cryoscopic constant of water
export const M_NACL = 0.05844; // kg/mol
export const EUTECTIC = -21.1; // °C, lowest melting point of brine

/** Melting point of ice in brine with ms kg of salt dissolved in mw kg of water, °C. */
export function meltPoint(ms: number, mw: number): number {
  if (ms <= 0) return 0;
  if (mw <= 1e-6) return EUTECTIC;
  const b = ms / M_NACL / mw; // mol/kg
  return Math.max(EUTECTIC, -K_CRYO * 2 * b);
}

export interface Mix { ice: number; water: number; salt: number; t: number }

/** Heat capacity of the mixture, J/°C. */
export const heatCap = (m: Mix): number => C_ICE * m.ice + C_WATER * m.water;

/**
 * Gives the mixture heat Q, J (may be negative), then lets ice melt until the mixture is at the
 * melting point of the brine it forms, keeping λ·m_water + C·t constant. Changes m.
 */
export function addHeat(m: Mix, Q: number): void {
  m.t += Q / heatCap(m);
  if (m.ice <= 0) return;
  const C1 = heatCap(m), dc = C_WATER - C_ICE;
  const tAfter = (dm: number) => (C1 * m.t - LAMBDA_ICE * dm) / (C1 + dc * dm);
  const f = (dm: number) => tAfter(dm) - meltPoint(m.salt, m.water + dm);
  if (f(0) <= 0) return;
  let lo = 0, hi = m.ice;
  if (f(hi) < 0) for (let k = 0; k < 50; k++) { const mid = (lo + hi) / 2; f(mid) > 0 ? (lo = mid) : (hi = mid); }
  const t = tAfter(hi);
  m.ice -= hi; m.water += hi; m.t = t;
  if (m.ice < 1e-9) m.ice = 0;
}

/** Heat flowing in from the room air per second, W: P = k·(t_air − t). */
export const airHeat = (t: number, tAir = 22, k = 1.2): number => k * (tAir - t);

/** Total "energy content" relative to all ice at 0 °C, J, for checking conservation. */
export const energy = (m: Mix): number => LAMBDA_ICE * m.water + heatCap(m) * m.t;
