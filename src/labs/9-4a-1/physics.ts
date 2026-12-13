/** 9.4A-1 Problems on the photoelectric effect: a generator of problems with Einstein's equation and their answers. */
import { METALS, photonEnergy, kmax, stopVoltage, redLimit, vmax, HC } from '../9-4a-3/physics.ts';
export { METALS, photonEnergy, kmax, stopVoltage, redLimit, vmax, HC };

export type Kind = 'ek' | 'us' | 'red' | 'v' | 'A';
export const KINDS: Kind[] = ['ek', 'us', 'red', 'v', 'A'];

export interface Problem { kind: Kind; metal: number; nm: number; us: number }

/** A problem of the given kind: a metal and a wavelength that does free electrons (5 nm steps). */
export function makeProblem(kind: Kind, r: () => number = Math.random): Problem {
  const metal = Math.floor(r() * METALS.length);
  const lo = 180, hi = Math.floor((redLimit(METALS[metal].A) - 25) / 5) * 5;
  const nm = Math.round((lo + r() * (hi - lo)) / 5) * 5;
  return { kind, metal, nm, us: Math.round(stopVoltage(nm, METALS[metal].A) * 100) / 100 };
}

/** The answer to a problem in its own unit: eV, V, nm, km/s or eV. */
export function answer(p: Problem): number {
  const A = METALS[p.metal].A;
  switch (p.kind) {
    case 'ek': return kmax(p.nm, A);
    case 'us': return stopVoltage(p.nm, A);
    case 'red': return redLimit(A);
    case 'v': return vmax(p.nm, A) / 1000;
    case 'A': return photonEnergy(p.nm) - p.us;
  }
}

/** True when a student's answer is within 2 % (or 0.02 for small values) of the right one. */
export const isRight = (given: number, right: number): boolean => Math.abs(given - right) <= Math.max(0.02 * Math.abs(right), 0.02);
