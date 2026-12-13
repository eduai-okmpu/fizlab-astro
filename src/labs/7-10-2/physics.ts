/** 7.10-2 The Sun's noon height and the length of the day through the year. Day numbers run 1…365. */
export const TILT = 23.44; // degrees
export const PLACES = [
  { key: 'oral', lat: 51.2 },
  { key: 'almaty', lat: 43.2 },
  { key: 'equator', lat: 0 },
  { key: 'arctic', lat: 69 },
  { key: 'sydney', lat: -33.9 },
];
const rad = Math.PI / 180;

/** Declination of the Sun, degrees: 0 at the equinoxes, +23.44 at the June solstice. */
export const declination = (day: number): number => TILT * Math.sin((2 * Math.PI * (day - 80)) / 365);
/** Height of the Sun above the horizon at noon, degrees (negative: the Sun stays below the horizon). */
export const noonAltitude = (lat: number, dec: number): number => 90 - Math.abs(lat - dec);
/** Length of the day, hours, from sunrise to sunset (centre of the Sun on a flat horizon). */
export function dayLength(lat: number, dec: number): number {
  const x = -Math.tan(lat * rad) * Math.tan(dec * rad);
  if (x <= -1) return 24;
  if (x >= 1) return 0;
  return (2 * Math.acos(x)) / rad / 15;
}
/** Month (0–11) and day of month for a day number in a year of 365 days. */
export function calendar(day: number): [number, number] {
  const len = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let d = Math.round(day), m = 0;
  while (d > len[m]) { d -= len[m]; m++; }
  return [m, d];
}
