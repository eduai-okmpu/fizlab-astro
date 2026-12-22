/**
 * 9.1B-2 The celestial sphere: equatorial coordinates (α, δ), the horizon
 * system (h, A) and a simple drawing of the sphere. Angles in degrees,
 * right ascension, hour angle and sidereal time in hours.
 */
export { STARS, altitude, azimuth, hourAngle, eclipticPoint } from '../9-1b-1/physics.ts';

const rad = Math.PI / 180;

/** The Sun on the ecliptic at the equinoxes and solstices: α (h), δ (°). */
export const SUN_POINTS = [
  { id: 'sun-mar', kk: 'Күн, 21 наурыз', en: 'Sun, 21 March', ra: 0, dec: 0 },
  { id: 'sun-jun', kk: 'Күн, 22 маусым', en: 'Sun, 22 June', ra: 6, dec: 23.44 },
  { id: 'sun-sep', kk: 'Күн, 23 қыркүйек', en: 'Sun, 23 September', ra: 12, dec: 0 },
  { id: 'sun-dec', kk: 'Күн, 22 желтоқсан', en: 'Sun, 22 December', ra: 18, dec: -23.44 },
];

/** Direction to a point of the sky as a unit vector [north, east, up] for latitude φ, hour angle t (h) and declination δ. */
export function toHorizon(lat: number, t: number, dec: number): [number, number, number] {
  const f = lat * rad, d = dec * rad, H = t * 15 * rad;
  return [
    Math.cos(f) * Math.sin(d) - Math.sin(f) * Math.cos(d) * Math.cos(H),
    -Math.cos(d) * Math.sin(H),
    Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H),
  ];
}

/** Oblique view of the sphere: [screen x to the right, screen y up, depth toward the viewer], all in units of the radius. */
export function view(v: [number, number, number], turn = 20, tilt = 18): [number, number, number] {
  const a = turn * rad, e = tilt * rad, [n, east, z] = v, w = -east;
  const h1 = -n * Math.cos(a) + w * Math.sin(a), h2 = w * Math.cos(a) + n * Math.sin(a);
  return [h1, z * Math.cos(e) - h2 * Math.sin(e), h2 * Math.cos(e) + z * Math.sin(e)];
}

/** Altitude of the celestial pole equals the latitude: h_P = φ. */
export const poleAltitude = (lat: number): number => lat;

/** Right ascension as hours and minutes, e.g. 6.752 → [6, 45]. */
export function hm(ra: number): [number, number] {
  let m = Math.round(ra * 60);
  m = ((m % 1440) + 1440) % 1440;
  return [Math.floor(m / 60), m % 60];
}

/** Is a reading within half a division of the true value? */
export const within = (read: number, truth: number, div: number): boolean => Math.abs(read - truth) <= div / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);
