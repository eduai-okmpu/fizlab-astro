/** 7.4-1 Density ρ = m / V. Densities in g/cm³ (1 g/cm³ = 1000 kg/m³). */
export interface Material { id: string; kk: string; en: string; rho: number; color: string; liquid?: boolean }

export const SOLIDS: Material[] = [
  { id: 'al', kk: 'алюминий', en: 'aluminium', rho: 2.7, color: '#c8ccd2' },
  { id: 'fe', kk: 'болат', en: 'steel', rho: 7.8, color: '#8a9099' },
  { id: 'cu', kk: 'мыс', en: 'copper', rho: 8.9, color: '#c87533' },
  { id: 'pb', kk: 'қорғасын', en: 'lead', rho: 11.3, color: '#6c7380' },
  { id: 'glass', kk: 'шыны', en: 'glass', rho: 2.5, color: '#b9e3dc' },
  { id: 'wax', kk: 'парафин', en: 'paraffin wax', rho: 0.9, color: '#f4efd8' },
];
export const LIQUIDS: Material[] = [
  { id: 'water', kk: 'су', en: 'water', rho: 1.0, color: 'rgba(126,186,236,0.55)', liquid: true },
  { id: 'oil', kk: 'күнбағыс майы', en: 'sunflower oil', rho: 0.93, color: 'rgba(240,200,60,0.6)', liquid: true },
  { id: 'brine', kk: 'тұзды су', en: 'salt water', rho: 1.2, color: 'rgba(150,200,220,0.6)', liquid: true },
  { id: 'alcohol', kk: 'спирт', en: 'alcohol', rho: 0.8, color: 'rgba(220,230,250,0.6)', liquid: true },
];

export const density = (m: number, V: number): number => m / V;
export const mass = (rho: number, V: number): number => rho * V;
export const toSI = (gPerCm3: number): number => gPerCm3 * 1000;

/** The material from the list whose density is closest to rho. */
export function closest(list: Material[], rho: number): Material {
  return list.reduce((b, m) => (Math.abs(m.rho - rho) < Math.abs(b.rho - rho) ? m : b));
}
