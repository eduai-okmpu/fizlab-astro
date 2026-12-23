/** 7.6-2 Conditions for floating: compare the density of the body with the density of the liquid. Densities in kg/m³. */
export const SOLIDS = [
  { id: 'cork', kk: 'тығын', en: 'cork', rho: 240, color: '#c9a36b' },
  { id: 'pine', kk: 'қарағай', en: 'pine', rho: 500, color: '#e4c48a' },
  { id: 'oak', kk: 'емен', en: 'oak', rho: 800, color: '#a77b47' },
  { id: 'ice', kk: 'мұз', en: 'ice', rho: 900, color: '#e6f4fb' },
  { id: 'plexi', kk: 'органикалық шыны', en: 'perspex', rho: 1200, color: '#d0e8f0' },
  { id: 'al', kk: 'алюминий', en: 'aluminium', rho: 2700, color: '#c9ced6' },
  { id: 'steel', kk: 'болат', en: 'steel', rho: 7800, color: '#8d939e' },
];

export const LIQUIDS = [
  { id: 'alcohol', kk: 'спирт', en: 'alcohol', rho: 800, color: 'rgba(200,220,240,0.55)' },
  { id: 'oil', kk: 'өсімдік майы', en: 'vegetable oil', rho: 900, color: 'rgba(235,200,90,0.55)' },
  { id: 'water', kk: 'су', en: 'water', rho: 1000, color: 'rgba(126,186,236,0.55)' },
  { id: 'brine', kk: 'тұзды су', en: 'salt water', rho: 1200, color: 'rgba(150,200,220,0.65)' },
  { id: 'mercury', kk: 'сынап', en: 'mercury', rho: 13600, color: 'rgba(170,176,186,0.9)' },
];

export type Outcome = 'floats' | 'hovers' | 'sinks';

/** A body floats if it is less dense than the liquid, sinks if denser, and stays anywhere inside if equal. */
export function outcome(rhoBody: number, rhoLiquid: number): Outcome {
  if (Math.abs(rhoBody - rhoLiquid) < 1e-9) return 'hovers';
  return rhoBody < rhoLiquid ? 'floats' : 'sinks';
}

/** Part of a floating body's volume that is under the surface: ρ_body / ρ_liquid (1 if it does not float). */
export const submergedFraction = (rhoBody: number, rhoLiquid: number): number => Math.min(1, rhoBody / rhoLiquid);
