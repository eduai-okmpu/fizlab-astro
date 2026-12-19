/** 11.1C-4 A pulse radar: the delay of the echo gives the distance s = ct/2. */
export const C = 3e8; // m/s, speed of radio waves in air
export const PULSE = 1e-6; // s, length of one pulse
export const PRF = 1000; // Hz, pulses sent per second
/** Time bases of the range scope, µs per division (10 divisions across). */
export const TIMEBASES = [50, 100, 200] as const;
export const MINOR = 0.2; // smallest graticule step, div
/** Radar cross-sections of the three aircraft, m². */
export const SIGMAS = [2, 10, 50] as const;

/** Distance to a target from the delay of its echo: s = ct/2, m. */
export const distance = (t: number): number => (C * t) / 2;

/** Delay of the echo from a target at distance s: t = 2s/c, s. */
export const delay = (s: number): number => (2 * s) / C;

/** Shortest distance the radar can measure, s_min = cτ/2, m (the echo must not arrive while the pulse is still going out). */
export const minRange = (tau = PULSE): number => (C * tau) / 2;

/** Longest unambiguous distance, s_max = c/(2F), m (the echo must return before the next pulse). */
export const maxRange = (f = PRF): number => C / (2 * f);

/** Power of an echo relative to one from 1 m² at 50 km: P ∼ σ/s⁴ (radar equation). */
export const echoPower = (s: number, sigma: number): number => sigma * (50e3 / s) ** 4;

/** Height of the echo on the scope, div (the receiver is logarithmic, so weak echoes still show). */
export const echoHeight = (s: number, sigma: number): number => Math.max(0.35, Math.min(4, 0.6 + 0.9 * Math.log10(echoPower(s, sigma))));

/** A target: distance (m), bearing (deg from north, clockwise) and radar cross-section (m²). */
export interface Target { s: number; bearing: number; sigma: number }

/** Three aircraft at random distances 20–140 km (to 0.5 km) and bearings at least 40° apart; `rnd` gives numbers in [0, 1). */
export function makeTargets(rnd: () => number = Math.random): Target[] {
  const out: Target[] = [];
  for (let i = 0, tries = 0; i < SIGMAS.length && tries < 500; tries++) {
    const bearing = Math.floor(rnd() * 72) * 5, s = (40 + Math.floor(rnd() * 241)) * 500;
    const gap = (b: number) => Math.min(Math.abs(b - bearing), 360 - Math.abs(b - bearing));
    if (out.every((t) => gap(t.bearing) >= 40) || tries > 400) out.push({ s, bearing, sigma: SIGMAS[i++] });
  }
  return out;
}

/** True when a reading of the delay (µs) is within half a small division of the truth. */
export const delayOk = (readUs: number, trueUs: number, tbUs: number): boolean => Math.abs(readUs - trueUs) <= (MINOR * tbUs) / 2 + 1e-9;
