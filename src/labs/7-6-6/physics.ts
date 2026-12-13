/** 7.6-6 Liquid pressure grows with depth: p = ρgh. A water U-tube manometer shows it as a height difference. */
export const G = 9.8; // N/kg
export const RHO_W = 1000;

export const LIQUIDS = [
  { id: 'water', kk: 'су', en: 'water', rho: 1000, color: 'rgba(126,186,236,0.55)' },
  { id: 'brine', kk: 'тұзды су', en: 'salt water', rho: 1200, color: 'rgba(150,200,220,0.65)' },
  { id: 'kerosene', kk: 'керосин', en: 'kerosene', rho: 800, color: 'rgba(214,180,220,0.55)' },
];

/** Liquid pressure at depth h (cm), Pa. It does not depend on which way the probe faces. */
export const pressureAt = (rho: number, hCm: number): number => rho * G * (hCm / 100);

/** Height difference in the water manometer, cm. */
export const manometer = (p: number): number => (p / (RHO_W * G)) * 100;

/** Pressure from the manometer height difference (cm of water), Pa. */
export const fromManometer = (dhCm: number): number => RHO_W * G * (dhCm / 100);
