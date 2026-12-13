/** 7.5-8 Weight on different planets: P = mg, where g depends on the planet. Mass stays the same. */
export const PLANETS = [
  { id: 'mercury', kk: 'Меркурий', en: 'Mercury', g: 3.7, color: '#9e9e9e' },
  { id: 'venus', kk: 'Шолпан', en: 'Venus', g: 8.9, color: '#e0c07a' },
  { id: 'earth', kk: 'Жер', en: 'Earth', g: 9.8, color: '#4a90d9' },
  { id: 'moon', kk: 'Ай', en: 'Moon', g: 1.6, color: '#c9c9c9' },
  { id: 'mars', kk: 'Марс', en: 'Mars', g: 3.7, color: '#c1440e' },
  { id: 'jupiter', kk: 'Юпитер', en: 'Jupiter', g: 24.8, color: '#c9a27a' },
  { id: 'saturn', kk: 'Сатурн', en: 'Saturn', g: 10.4, color: '#d8c28e' },
  { id: 'uranus', kk: 'Уран', en: 'Uranus', g: 8.9, color: '#9fd8e0' },
  { id: 'neptune', kk: 'Нептун', en: 'Neptune', g: 11.2, color: '#3f6fd8' },
];

/** Weight of a body of m grams on a planet with gravity g (N/kg), N. */
export const weight = (mg: number, g: number): number => (mg / 1000) * g;

/** g of a planet from a measured weight (N) and mass (g). */
export const gFrom = (P: number, mg: number): number => P / (mg / 1000);

/** How many times heavier a body is on a planet than on the Earth. */
export const ratioToEarth = (g: number): number => g / 9.8;
