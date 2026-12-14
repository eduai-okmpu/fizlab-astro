/**
 * 10.2D-3 Capillary action: in a tube of radius r the liquid rises (wetting)
 * or sinks (non-wetting) by h = 2σcosθ/(ρgr), Jurin's law.
 */
export const G = 9.81; // m/s²

/** Liquids in glass tubes: σ, N/m; ρ, kg/m³; contact angle θ, degrees. */
export const LIQUIDS = [
  { id: 'water', kk: 'Су', en: 'Water', sigma: 0.0728, rho: 1000, theta: 0, color: 'rgba(126,186,236,0.8)' },
  { id: 'soap', kk: 'Сабын ерітіндісі', en: 'Soap solution', sigma: 0.04, rho: 1000, theta: 0, color: 'rgba(170,200,235,0.8)' },
  { id: 'ethanol', kk: 'Спирт', en: 'Ethanol', sigma: 0.0223, rho: 789, theta: 0, color: 'rgba(200,222,240,0.85)' },
  { id: 'mercury', kk: 'Сынап', en: 'Mercury', sigma: 0.465, rho: 13546, theta: 140, color: 'rgba(150,156,168,0.95)' },
];

/** Inner radii of the five tubes, mm. */
export const RADII = [0.25, 0.35, 0.5, 0.75, 1.0];

/** Capillary height, m (negative = the liquid sinks), for a tube of radius r (m). */
export const height = (sigma: number, theta: number, rho: number, r: number): number =>
  (2 * sigma * Math.cos((theta * Math.PI) / 180)) / (rho * G * r);

/** Surface tension from a measured height h (m) in a tube of radius r (m), N/m. */
export const sigmaFrom = (h: number, r: number, rho: number, theta: number): number =>
  (rho * G * r * h) / (2 * Math.cos((theta * Math.PI) / 180));
