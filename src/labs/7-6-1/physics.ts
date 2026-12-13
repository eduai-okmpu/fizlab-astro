/** 7.6-1 Archimedes' law: the buoyant force equals the weight of the liquid the body pushes aside. */
export const G = 9.8; // N/kg

export const LIQUIDS = [
  { id: 'water', kk: 'су', en: 'water', rho: 1000, color: 'rgba(126,186,236,0.55)' },
  { id: 'brine', kk: 'тұзды су', en: 'salt water', rho: 1200, color: 'rgba(150,200,220,0.6)' },
  { id: 'oil', kk: 'өсімдік майы', en: 'vegetable oil', rho: 900, color: 'rgba(235,200,90,0.55)' },
  { id: 'alcohol', kk: 'спирт', en: 'alcohol', rho: 800, color: 'rgba(200,220,240,0.5)' },
];

/** Metal cylinders: volume cm³, density kg/m³. */
export const BODIES = [
  { id: 'al1', kk: 'Алюминий, 100 см³', en: 'Aluminium, 100 cm³', V: 100, rho: 2700, color: '#c9ced6' },
  { id: 'fe1', kk: 'Болат, 100 см³', en: 'Steel, 100 cm³', V: 100, rho: 7800, color: '#8d939e' },
  { id: 'al2', kk: 'Алюминий, 50 см³', en: 'Aluminium, 50 cm³', V: 50, rho: 2700, color: '#c9ced6' },
];

/** Weight in air, N, of a body of volume V cm³ and density ρ kg/m³. */
export const weightInAir = (V: number, rho: number): number => rho * (V * 1e-6) * G;

/** Buoyant force when a volume Vsub (cm³) of the body is in a liquid of density ρl. */
export const buoyant = (rhoL: number, Vsub: number): number => rhoL * G * Vsub * 1e-6;

/** What the spring balance reads with the body partly or fully in the liquid. */
export const weightInLiquid = (V: number, rho: number, rhoL: number, Vsub: number): number => weightInAir(V, rho) - buoyant(rhoL, Vsub);

/** Weight of the liquid pushed aside, N. Equal to the buoyant force. */
export const displacedWeight = (rhoL: number, Vsub: number): number => rhoL * Vsub * 1e-6 * G;
