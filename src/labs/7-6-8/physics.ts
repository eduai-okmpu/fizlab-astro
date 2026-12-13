/** 7.6-8 Air pressure against altitude (the standard atmosphere, valid up to 11 km). */

export const P0 = 101325; // Pa at sea level
export const MMHG = 133.322; // Pa in 1 mm of mercury

/** Pressure at height h metres above sea level, Pa. */
export const pressureAt = (h: number): number => P0 * Math.pow(1 - 2.25577e-5 * h, 5.25588);

/** The same in millimetres of mercury. */
export const mmHgAt = (h: number): number => pressureAt(h) / MMHG;

/** Metres of climb for a 1 mmHg drop near height h (from dp/dh = −ρg). */
export const metresPerMmHg = (h: number): number => {
  const d = 1;
  return (2 * d) / (mmHgAt(h - d) - mmHgAt(h + d));
};

/** Height from a barometer reading, m (the inverse of mmHgAt). */
export const heightFrom = (mm: number): number => (1 - Math.pow((mm * MMHG) / P0, 1 / 5.25588)) / 2.25577e-5;

export const PLACES = [
  { key: 'caspian', kk: 'Каспий жағасы', en: 'Caspian shore', h: -28 },
  { key: 'oral', kk: 'Орал', en: 'Oral', h: 30 },
  { key: 'almaty', kk: 'Алматы', en: 'Almaty', h: 800 },
  { key: 'medeu', kk: 'Медеу', en: 'Medeu', h: 1700 },
  { key: 'shymbulak', kk: 'Шымбұлақ', en: 'Shymbulak', h: 2200 },
  { key: 'lake', kk: 'Үлкен Алматы көлі', en: 'Big Almaty Lake', h: 2500 },
  { key: 'khan', kk: 'Хан Тәңірі', en: 'Khan Tengri', h: 7010 },
] as const;
