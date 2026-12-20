/**
 * 10.2D-2 Surface tension by counting drops. A drop breaks away when its
 * weight equals the surface tension force around the neck of diameter d:
 * mg = σπd. N drops of total volume V give σ = ρgV/(Nπd).
 */
export const G = 9.81; // m/s²
export const D_TIP = 2.0e-3; // m, neck diameter at the burette tip

/** Liquids at 20 °C: surface tension σ, N/m, and density ρ, kg/m³. */
export const LIQUIDS = [
  { id: 'water', kk: 'Су', en: 'Water', sigma: 0.0728, rho: 1000, color: 'rgba(126,186,236,0.75)' },
  { id: 'soap', kk: 'Сабын ерітіндісі', en: 'Soap solution', sigma: 0.04, rho: 1000, color: 'rgba(190,210,235,0.8)' },
  { id: 'glycerol', kk: 'Глицерин', en: 'Glycerol', sigma: 0.0634, rho: 1260, color: 'rgba(225,215,170,0.75)' },
  { id: 'ethanol', kk: 'Спирт', en: 'Ethanol', sigma: 0.0223, rho: 789, color: 'rgba(205,225,240,0.7)' },
];

/** Volume of one drop, m³: V₁ = σπd/(ρg). */
export const dropVolume = (sigma: number, rho: number, d = D_TIP): number => (sigma * Math.PI * d) / (rho * G);
/** Surface tension from N drops of total volume V (m³), N/m. */
export const sigmaFrom = (V: number, N: number, rho: number, d = D_TIP): number => (rho * G * V) / (N * Math.PI * d);
/** Mass of one drop, kg. */
export const dropMass = (sigma: number, d = D_TIP): number => (sigma * Math.PI * d) / G;

/** Least-squares slope of a line through the origin, y = kx (for V against N: the volume of one drop). */
export function slope0(pts: [number, number][]): number {
  let sxy = 0, sxx = 0;
  for (const [x, y] of pts) { sxy += x * y; sxx += x * x; }
  return sxx > 0 ? sxy / sxx : 0;
}
