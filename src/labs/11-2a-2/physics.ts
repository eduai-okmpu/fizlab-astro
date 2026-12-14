/** 11.2A-2 A diffraction grating: d·sin φ = kλ. Spots of a laser on a screen ruler at distance L. */
export const RAD = Math.PI / 180;

/** Lasers: wavelength in nm (the last one is set at random when the lab opens). */
export const LASERS = [
  { id: 'red', kk: 'Қызыл лазер', en: 'Red laser', nm: 650 },
  { id: 'green', kk: 'Жасыл лазер', en: 'Green laser', nm: 532 },
  { id: 'violet', kk: 'Күлгін лазер', en: 'Violet laser', nm: 405 },
  { id: 'unknown', kk: 'Белгісіз лазер', en: 'Unknown laser', nm: 0 },
] as const;

/** Gratings: number of lines per millimetre. */
export const GRATINGS = [100, 300, 600] as const;

/** Slit width as a share of the period (a = d/3: every third order is missing). */
export const OPEN = 1 / 3;

/** Grating period d, µm, for N lines per mm. */
export const period = (N: number): number => 1000 / N;

/** sin φ of the k-th order maximum, or null if that order does not exist (sin φ > 1). */
export function sinPhi(k: number, nm: number, N: number): number | null {
  const s = (k * nm * 1e-3) / period(N);
  return Math.abs(s) >= 1 ? null : s;
}

/** Distance of the k-th order spot from the centre of a flat screen L away (same units as L), or null. */
export function spotX(k: number, nm: number, N: number, L: number): number | null {
  const s = sinPhi(k, nm, N);
  return s === null ? null : (L * s) / Math.sqrt(1 - s * s);
}

/** Relative brightness of the k-th order (single-slit envelope, a = OPEN·d). */
export function brightness(k: number): number {
  const x = Math.PI * k * OPEN;
  return k === 0 ? 1 : (Math.sin(x) / x) ** 2;
}

/** sin φ from a spot at x on a screen L away (same units). */
export const sinFrom = (x: number, L: number): number => x / Math.hypot(x, L);

/** Wavelength, nm, from a spot at x mm on a screen L mm away, order k, N lines per mm: λ = d sin φ / k. */
export const lambdaFrom = (x: number, L: number, k: number, N: number): number => (period(N) * 1000 * sinFrom(x, L)) / k;

/** A random wavelength for the unknown laser, nm (whole numbers, 450…680). */
export const randomNm = (r = Math.random()): number => Math.round(450 + r * 230);
