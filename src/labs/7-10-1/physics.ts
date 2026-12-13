/** 7.10-1 A model of the Solar System with circular orbits. Periods follow Kepler's third law T² = a³ (T in years, a in AU). */
export const PLANETS = [
  { key: 'mercury', a: 0.387, color: '#8d8d8d', r: 3 },
  { key: 'venus', a: 0.723, color: '#d8a657', r: 5 },
  { key: 'earth', a: 1, color: '#2f6fdf', r: 5 },
  { key: 'mars', a: 1.524, color: '#c9502f', r: 4 },
  { key: 'jupiter', a: 5.203, color: '#b07d48', r: 9 },
  { key: 'saturn', a: 9.537, color: '#c9b37a', r: 8 },
];
/** Orbital period, years. */
export const period = (a: number): number => a ** 1.5;
/** Kepler's third law ratio; 1 for every planet of the Sun with these units. */
export const keplerRatio = (T: number, a: number): number => (T * T) / (a * a * a);
/** Angle of a planet after time t (years), radians. */
export const angleAt = (a: number, t: number, start = 0): number => start + (2 * Math.PI * t) / period(a);
/** Mean orbital speed, km/s (1 AU = 1.496·10⁸ km, 1 year = 3.156·10⁷ s). */
export const orbitalSpeed = (a: number): number => (2 * Math.PI * a * 1.496e8) / (period(a) * 3.156e7);
