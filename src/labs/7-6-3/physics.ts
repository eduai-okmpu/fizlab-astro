/** 7.6-3 Communicating vessels. Heights in cm, densities in kg/m³. */
export const RHO_WATER = 1000;

export const OILS = [
  { id: 'oil', kk: 'өсімдік майы', en: 'vegetable oil', rho: 900, color: 'rgba(235,200,90,0.75)' },
  { id: 'kerosene', kk: 'керосин', en: 'kerosene', rho: 800, color: 'rgba(214,180,220,0.7)' },
];

/**
 * Water height above the oil–water boundary in the other arm: the pressures at the
 * level of the boundary are equal, so ρ_w h_w = ρ_o h_o.
 */
export const waterAbove = (hOil: number, rhoOil: number): number => (hOil * rhoOil) / RHO_WATER;

/** Density of the second liquid from the two heights: ρ_o = ρ_w h_w / h_o. */
export const densityFrom = (hWater: number, hOil: number): number => (RHO_WATER * hWater) / hOil;

/**
 * Levels in a U-tube of equal arms that first held water up to level L0 in each arm,
 * after an oil column hOil is poured into the left arm.
 */
export function levels(L0: number, hOil: number, rhoOil: number) {
  const hw = waterAbove(hOil, rhoOil);
  const boundary = L0 - hw / 2;
  return { boundary, oilTop: boundary + hOil, waterTop: L0 + hw / 2 };
}
