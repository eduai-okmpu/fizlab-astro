/** 8.2-7 Water boils when its saturated vapour pressure equals the pressure above it. */
const MMHG = 0.133322; // kPa
export const P_NORMAL = 101.325; // kPa

/** Saturated vapour pressure of water at t °C, kPa (Antoine equation; within 0.6 % of steam tables from 1 to 130 °C). */
export function satPressure(t: number): number {
  return MMHG * 10 ** (8.07131 - 1730.63 / (233.426 + t));
}

/** Boiling point of water under pressure p kPa, °C: the t where satPressure(t) = p. */
export function boilingPoint(p: number): number {
  let lo = 0, hi = 250;
  for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; satPressure(mid) < p ? (lo = mid) : (hi = mid); }
  return (lo + hi) / 2;
}

/** Air pressure at height h metres, kPa (barometric formula, scale height 8,4 km). */
export const pressureAt = (h: number): number => P_NORMAL * Math.exp(-h / 8400);

/** Places and devices with their pressure, kPa. */
export const PLACES = [
  { id: 'sea', kk: 'Теңіз деңгейі', en: 'Sea level', p: P_NORMAL },
  { id: 'almaty', kk: 'Алматы (850 м)', en: 'Almaty (850 m)', p: pressureAt(850) },
  { id: 'shym', kk: 'Шымбұлақ (2200 м)', en: 'Shymbulak (2200 m)', p: pressureAt(2200) },
  { id: 'khan', kk: 'Хан Тәңірі (7010 м)', en: 'Khan Tengri (7010 m)', p: pressureAt(7010) },
  { id: 'everest', kk: 'Эверест (8849 м)', en: 'Everest (8849 m)', p: pressureAt(8849) },
  { id: 'cooker', kk: 'Қысымды қазан', en: 'Pressure cooker', p: 200 },
];
