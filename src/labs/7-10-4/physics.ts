/** 7.10-4 Apparent motion of an outer planet seen from the Earth (circular orbits in one plane). Time t in years; opposition at t = 1. */
export const PLANETS = [
  { key: 'mars', a: 1.524 },
  { key: 'jupiter', a: 5.203 },
  { key: 'saturn', a: 9.537 },
];
export const OPPOSITION = 1;
export const period = (a: number): number => a ** 1.5;

/** Positions (AU) of the Earth and the planet in the Sun-centred frame. Both lie on the line Sun → +x at opposition. */
export function positions(a: number, t: number): { earth: [number, number]; planet: [number, number] } {
  const e = 2 * Math.PI * (t - OPPOSITION), p = (2 * Math.PI * (t - OPPOSITION)) / period(a);
  return { earth: [Math.cos(e), Math.sin(e)], planet: [a * Math.cos(p), a * Math.sin(p)] };
}
/** Direction to the planet on the sky as seen from the Earth, degrees, unwrapped near 0 at opposition. */
export function longitude(a: number, t: number): number {
  const { earth, planet } = positions(a, t);
  return (Math.atan2(planet[1] - earth[1], planet[0] - earth[0]) * 180) / Math.PI;
}
/** Days of backward (retrograde) motion around the opposition. */
export function retrogradeDays(a: number): number {
  const dt = 1 / 3650;
  let t = OPPOSITION, prev = longitude(a, t);
  while (true) { const l = longitude(a, t + dt); if (l > prev) break; prev = l; t += dt; }
  return 2 * (t - OPPOSITION) * 365.25;
}
