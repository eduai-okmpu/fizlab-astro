/** 7.4-4 Density of an irregular body: mass on a balance, volume from the water it pushes out of an overflow can. */
export const ROCKS = [
  { id: 'granite', kk: 'гранит', en: 'granite', rho: 2.6, color: '#b8a8a0' },
  { id: 'marble', kk: 'мәрмәр', en: 'marble', rho: 2.7, color: '#ece9e2' },
  { id: 'basalt', kk: 'базальт', en: 'basalt', rho: 3.0, color: '#4a4e55' },
  { id: 'ore', kk: 'темір кені', en: 'iron ore', rho: 5.0, color: '#7a4b3a' },
  { id: 'brick', kk: 'кірпіш', en: 'brick', rho: 1.8, color: '#c0583b' },
];

/** Water that runs out of a full overflow can equals the volume of the body put in. */
export const overflow = (Vbody: number): number => Vbody;
export const density = (m: number, V: number): number => m / V;
export const toKgM3 = (gcm3: number): number => gcm3 * 1000;
