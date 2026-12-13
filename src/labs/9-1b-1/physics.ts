/**
 * 9.1B-1 Sky maths for the planisphere (also used by 9.1B-2): bright stars,
 * local sidereal time, hour angle, altitude and azimuth.
 * Angles in degrees, right ascension and times in hours.
 */
const rad = Math.PI / 180;

/** Bright stars, J2000: right ascension α (h), declination δ (°), magnitude. `name` marks stars to label. */
export interface Star { id: string; ra: number; dec: number; mag: number; kk?: string; en?: string }
export const STARS: Star[] = [
  { id: 'polaris', ra: 2.530, dec: 89.26, mag: 2.0, kk: 'Темірқазық', en: 'Polaris' },
  { id: 'kochab', ra: 14.845, dec: 74.16, mag: 2.1 }, { id: 'pherkad', ra: 15.345, dec: 71.83, mag: 3.0 },
  { id: 'dubhe', ra: 11.062, dec: 61.75, mag: 1.8 }, { id: 'merak', ra: 11.031, dec: 56.38, mag: 2.4 },
  { id: 'phecda', ra: 11.897, dec: 53.69, mag: 2.4 }, { id: 'megrez', ra: 12.257, dec: 57.03, mag: 3.3 },
  { id: 'alioth', ra: 12.900, dec: 55.96, mag: 1.8 }, { id: 'mizar', ra: 13.399, dec: 54.93, mag: 2.2 },
  { id: 'alkaid', ra: 13.792, dec: 49.31, mag: 1.9 },
  { id: 'caph', ra: 0.153, dec: 59.15, mag: 2.3 }, { id: 'schedar', ra: 0.675, dec: 56.54, mag: 2.2 },
  { id: 'gcas', ra: 0.945, dec: 60.72, mag: 2.5 }, { id: 'ruchbah', ra: 1.430, dec: 60.24, mag: 2.7 }, { id: 'segin', ra: 1.907, dec: 63.67, mag: 3.4 },
  { id: 'vega', ra: 18.616, dec: 38.78, mag: 0.0, kk: 'Вега', en: 'Vega' },
  { id: 'deneb', ra: 20.690, dec: 45.28, mag: 1.3, kk: 'Денеб', en: 'Deneb' },
  { id: 'sadr', ra: 20.370, dec: 40.26, mag: 2.2 }, { id: 'gienah', ra: 20.770, dec: 33.97, mag: 2.5 },
  { id: 'dcyg', ra: 19.750, dec: 45.13, mag: 2.9 }, { id: 'albireo', ra: 19.512, dec: 27.96, mag: 3.1 },
  { id: 'altair', ra: 19.846, dec: 8.87, mag: 0.8, kk: 'Альтаир', en: 'Altair' },
  { id: 'arcturus', ra: 14.261, dec: 19.18, mag: -0.1, kk: 'Арктур', en: 'Arcturus' },
  { id: 'capella', ra: 5.278, dec: 46.0, mag: 0.1, kk: 'Капелла', en: 'Capella' },
  { id: 'aldebaran', ra: 4.599, dec: 16.51, mag: 0.9, kk: 'Альдебаран', en: 'Aldebaran' },
  { id: 'pleiades', ra: 3.791, dec: 24.11, mag: 2.9, kk: 'Үркер', en: 'Pleiades' },
  { id: 'betelgeuse', ra: 5.919, dec: 7.41, mag: 0.5, kk: 'Бетельгейзе', en: 'Betelgeuse' },
  { id: 'bellatrix', ra: 5.419, dec: 6.35, mag: 1.6 },
  { id: 'rigel', ra: 5.242, dec: -8.20, mag: 0.1, kk: 'Ригель', en: 'Rigel' },
  { id: 'mintaka', ra: 5.533, dec: -0.30, mag: 2.2 }, { id: 'alnilam', ra: 5.603, dec: -1.20, mag: 1.7 },
  { id: 'alnitak', ra: 5.679, dec: -1.94, mag: 1.7 }, { id: 'saiph', ra: 5.796, dec: -9.67, mag: 2.1 },
  { id: 'sirius', ra: 6.752, dec: -16.72, mag: -1.5, kk: 'Сириус', en: 'Sirius' },
  { id: 'procyon', ra: 7.655, dec: 5.22, mag: 0.4, kk: 'Процион', en: 'Procyon' },
  { id: 'castor', ra: 7.577, dec: 31.89, mag: 1.6 },
  { id: 'pollux', ra: 7.755, dec: 28.03, mag: 1.1, kk: 'Поллукс', en: 'Pollux' },
  { id: 'regulus', ra: 10.140, dec: 11.97, mag: 1.4, kk: 'Регул', en: 'Regulus' },
  { id: 'algieba', ra: 10.333, dec: 19.84, mag: 2.0 }, { id: 'denebola', ra: 11.818, dec: 14.57, mag: 2.1 },
  { id: 'spica', ra: 13.420, dec: -11.16, mag: 1.0, kk: 'Спика', en: 'Spica' },
  { id: 'antares', ra: 16.490, dec: -26.43, mag: 1.0, kk: 'Антарес', en: 'Antares' },
  { id: 'fomalhaut', ra: 22.961, dec: -29.62, mag: 1.2, kk: 'Фомальгаут', en: 'Fomalhaut' },
  { id: 'alpheratz', ra: 0.140, dec: 29.09, mag: 2.1 }, { id: 'mirach', ra: 1.162, dec: 35.62, mag: 2.1 }, { id: 'almach', ra: 2.065, dec: 42.33, mag: 2.1 },
  { id: 'markab', ra: 23.079, dec: 15.21, mag: 2.5 }, { id: 'scheat', ra: 23.063, dec: 28.08, mag: 2.4 }, { id: 'algenib', ra: 0.221, dec: 15.18, mag: 2.8 },
];

/** Constellation figures as pairs of star ids. */
export const LINES: [string, string][] = [
  ['dubhe', 'merak'], ['merak', 'phecda'], ['phecda', 'megrez'], ['megrez', 'dubhe'], ['megrez', 'alioth'], ['alioth', 'mizar'], ['mizar', 'alkaid'],
  ['polaris', 'kochab'], ['kochab', 'pherkad'],
  ['caph', 'schedar'], ['schedar', 'gcas'], ['gcas', 'ruchbah'], ['ruchbah', 'segin'],
  ['deneb', 'sadr'], ['sadr', 'albireo'], ['sadr', 'gienah'], ['sadr', 'dcyg'],
  ['betelgeuse', 'bellatrix'], ['betelgeuse', 'alnitak'], ['bellatrix', 'mintaka'], ['mintaka', 'alnilam'], ['alnilam', 'alnitak'], ['alnitak', 'saiph'], ['mintaka', 'rigel'],
  ['castor', 'pollux'], ['regulus', 'algieba'], ['algieba', 'denebola'], ['regulus', 'denebola'],
  ['markab', 'scheat'], ['scheat', 'alpheratz'], ['alpheratz', 'algenib'], ['algenib', 'markab'], ['alpheratz', 'mirach'], ['mirach', 'almach'],
];

/** Places in Kazakhstan: latitude φ (° N) and longitude λ (° E). */
export const CITIES = [
  { id: 'shymkent', kk: 'Шымкент', en: 'Shymkent', lat: 42.3, lon: 69.6 },
  { id: 'almaty', kk: 'Алматы', en: 'Almaty', lat: 43.2, lon: 76.9 },
  { id: 'kyzylorda', kk: 'Қызылорда', en: 'Kyzylorda', lat: 44.8, lon: 65.5 },
  { id: 'karaganda', kk: 'Қарағанды', en: 'Karaganda', lat: 49.8, lon: 73.1 },
  { id: 'astana', kk: 'Астана', en: 'Astana', lat: 51.2, lon: 71.4 },
  { id: 'pavlodar', kk: 'Павлодар', en: 'Pavlodar', lat: 52.3, lon: 76.9 },
];

export const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
/** Day of the year (1 January = 1) for month m (0–11) and day d. */
export const dayOfYear = (m: number, d: number): number => MONTH_DAYS.slice(0, m).reduce((s, x) => s + x, 0) + d;

const mod = (x: number, m: number) => ((x % m) + m) % m;
/** Local sidereal time, h, for day of year D and local mean time T (h): S ≈ 6,62 + 0,0657·D + 1,0027·T (error about a minute). */
export const siderealTime = (D: number, T: number): number => mod(6.6208 + 0.0657098 * D + 1.00274 * T, 24);
/** Hour angle t = S − α, hours, −12…12. */
export const hourAngle = (S: number, ra: number): number => mod(S - ra + 12, 24) - 12;
/** Altitude above the horizon, degrees: sin h = sin φ sin δ + cos φ cos δ cos t. */
export function altitude(lat: number, dec: number, H: number): number {
  const s = Math.sin(lat * rad) * Math.sin(dec * rad) + Math.cos(lat * rad) * Math.cos(dec * rad) * Math.cos(H * 15 * rad);
  return Math.asin(Math.max(-1, Math.min(1, s))) / rad;
}
/** Azimuth from north through east, degrees 0…360. */
export function azimuth(lat: number, dec: number, H: number): number {
  const h = H * 15 * rad, f = lat * rad, d = dec * rad;
  return mod(Math.atan2(-Math.cos(d) * Math.sin(h), Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.sin(f) * Math.cos(h)) / rad, 360);
}
/** Point of the sky at altitude h and azimuth A, as [hour angle (h), declination (°)]. */
export function toEquatorial(lat: number, h: number, A: number): [number, number] {
  const f = lat * rad, a = h * rad, z = A * rad;
  const sd = Math.sin(f) * Math.sin(a) + Math.cos(f) * Math.cos(a) * Math.cos(z);
  const H = Math.atan2(-Math.cos(a) * Math.sin(z), Math.cos(f) * Math.sin(a) - Math.sin(f) * Math.cos(a) * Math.cos(z));
  return [H / rad / 15, Math.asin(Math.max(-1, Math.min(1, sd))) / rad];
}
/** A star never sets when δ > 90° − φ, never rises when δ < φ − 90°. */
export const kind = (lat: number, dec: number): 'never-sets' | 'never-rises' | 'rises-sets' =>
  dec > 90 - lat ? 'never-sets' : dec < lat - 90 ? 'never-rises' : 'rises-sets';
/** Side of the sky for an azimuth: N, E, S or W. */
export const side = (A: number): 'N' | 'E' | 'S' | 'W' => (['N', 'E', 'S', 'W'] as const)[Math.floor(mod(A + 45, 360) / 90)];
/** Height of the upper culmination: h = 90° − |φ − δ| (90° − φ + δ for a star south of the zenith). */
export const culmination = (lat: number, dec: number): number => 90 - Math.abs(lat - dec);
/** Equatorial coordinates [α (h), δ (°)] of a point of the ecliptic at ecliptic longitude λ (°). */
export function eclipticPoint(lon: number, tilt = 23.44): [number, number] {
  const l = lon * rad, e = tilt * rad;
  return [mod(Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / rad / 15, 24), Math.asin(Math.sin(e) * Math.sin(l)) / rad];
}
