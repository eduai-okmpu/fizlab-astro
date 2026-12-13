/** 8.1-2 Specific heat capacity of a solid by the method of mixtures (the calorimeter's own heat capacity neglected). */
export const C_WATER = 4200; // J/(kg·°C)

/** Metal bodies: specific heat capacity c, J/(kg·°C), and density ρ, kg/m³. */
export const METALS = [
  { id: 'al', kk: 'алюминий', en: 'aluminium', c: 920, rho: 2700, color: '#c9ced6' },
  { id: 'steel', kk: 'болат', en: 'steel', c: 500, rho: 7800, color: '#8d939e' },
  { id: 'cu', kk: 'мыс', en: 'copper', c: 400, rho: 8900, color: '#c7794a' },
  { id: 'brass', kk: 'жез', en: 'brass', c: 380, rho: 8500, color: '#d6b24c' },
  { id: 'pb', kk: 'қорғасын', en: 'lead', c: 140, rho: 11300, color: '#7b8290' },
];

/** Heat Q = c·m·Δt, J. */
export const heat = (c: number, m: number, dt: number): number => c * m * dt;

/** Final temperature when a body (cb, mb kg, tb) is put into water (mw kg, tw). */
export const finalTemp = (cb: number, mb: number, tb: number, mw: number, tw: number, cw = C_WATER): number =>
  (cb * mb * tb + cw * mw * tw) / (cb * mb + cw * mw);

/** Specific heat of the body from the heat balance c_w m_w (θ − t_w) = c m (t_b − θ). */
export const specificHeat = (mw: number, tw: number, mb: number, tb: number, theta: number, cw = C_WATER): number =>
  (cw * mw * (theta - tw)) / (mb * (tb - theta));

/** Volume of the body, cm³, from its mass in grams. */
export const volumeCm3 = (mG: number, rho: number): number => mG / (rho / 1000);
