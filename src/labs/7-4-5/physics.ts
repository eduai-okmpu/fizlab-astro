/** 7.4-5 Density of an alloy: masses add and volumes add, so ρ = (m₁ + m₂) / (V₁ + V₂). Densities in g/cm³. */
export const PAIRS = [
  { id: 'au-ag', a: { kk: 'алтын', en: 'gold', rho: 19.3, color: '#f2c94c' }, b: { kk: 'күміс', en: 'silver', rho: 10.5, color: '#d7dbe0' } },
  { id: 'cu-zn', a: { kk: 'мыс', en: 'copper', rho: 8.9, color: '#c87533' }, b: { kk: 'мырыш', en: 'zinc', rho: 7.1, color: '#a9b4bf' } },
  { id: 'pb-sn', a: { kk: 'қорғасын', en: 'lead', rho: 11.3, color: '#7c838f' }, b: { kk: 'қалайы', en: 'tin', rho: 7.3, color: '#c9ced6' } },
];

/** Volume of an alloy of mass m with mass fraction w of the first metal. */
export const alloyVolume = (m: number, w: number, r1: number, r2: number): number => (m * w) / r1 + (m * (1 - w)) / r2;

/** Density of the alloy for mass fraction w of the first metal. */
export const alloyDensity = (w: number, r1: number, r2: number): number => 1 / (w / r1 + (1 - w) / r2);

/** Mass fraction of the first metal from the measured density. */
export const fractionFromDensity = (rho: number, r1: number, r2: number): number => (1 / rho - 1 / r2) / (1 / r1 - 1 / r2);
