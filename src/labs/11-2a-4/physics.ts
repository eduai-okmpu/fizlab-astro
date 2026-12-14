/**
 * 11.2A-4 Interference in thin films. Newton's rings in reflected light: the air gap under a lens of radius R
 * is t = r²/(2R); dark rings at 2t = kλ, so r_k = √(kλR). A soap film of index n in air: bright where 2nt = (k + ½)λ.
 */

/** Light sources, nm (0 = white light). */
export const SOURCES = [
  { id: 'na', kk: 'Натрий шамы (589 нм)', en: 'Sodium lamp (589 nm)', nm: 589 },
  { id: 'hg', kk: 'Сынап шамы + жасыл сүзгі (546 нм)', en: 'Mercury lamp + green filter (546 nm)', nm: 546 },
  { id: 'red', kk: 'Қызыл сүзгі (650 нм)', en: 'Red filter (650 nm)', nm: 650 },
  { id: 'white', kk: 'Ақ жарық', en: 'White light', nm: 0 },
] as const;

/** Lenses: radius of curvature of the convex face, m (0 = unknown, set at random). */
export const LENSES = [
  { id: 'r1', kk: 'R = 1 м', en: 'R = 1 m', R: 1 },
  { id: 'r2', kk: 'R = 2 м', en: 'R = 2 m', R: 2 },
  { id: 'r4', kk: 'R = 4 м', en: 'R = 4 m', R: 4 },
  { id: 'x', kk: 'Белгісіз линза', en: 'Unknown lens', R: 0 },
] as const;

export const N_SOAP = 1.33;

/** Air gap under the lens at r mm from the contact point, nm, for a lens of radius R m. */
export const gap = (r: number, R: number): number => ((r * r) / (2 * R * 1000)) * 1e6;

/** Newton's rings in reflected light: relative intensity at r mm (dark centre). */
export const newton = (r: number, nm: number, R: number): number => Math.sin((2 * Math.PI * gap(r, R)) / nm) ** 2;

/** Radius of the k-th dark ring, mm: r = √(kλR). */
export const darkRadius = (k: number, nm: number, R: number): number => Math.sqrt(k * nm * 1e-6 * R * 1000);

/** Radius of the k-th bright ring, mm: r = √((k − ½)λR). */
export const brightRadius = (k: number, nm: number, R: number): number => Math.sqrt((k - 0.5) * nm * 1e-6 * R * 1000);

/** Lens radius, m, from the radius r mm of the k-th dark ring: R = r²/(kλ). */
export const radiusFrom = (r: number, k: number, nm: number): number => (r * r) / (k * nm * 1e-6) / 1000;

/** Reflected intensity of a film of thickness t nm and index n in air (normal incidence; one reflection changes phase by π). */
export const film = (t: number, nm: number, n = N_SOAP): number => Math.sin((2 * Math.PI * n * t) / nm) ** 2;

/** Visible wavelengths (400…700 nm) strengthened in reflection by a film of thickness t: λ = 4nt/(2k + 1). */
export function strengthened(t: number, n = N_SOAP): number[] {
  const out: number[] = [];
  for (let k = 0; k < 40; k++) { const l = (4 * n * t) / (2 * k + 1); if (l >= 400 && l <= 700) out.push(l); }
  return out;
}

/** Soap film thickness, nm, at height share y (0 top … 1 bottom) after it has drained for a share s of its life (0 fresh … 1 old): a black top grows, the wedge thins. */
export function filmThickness(y: number, s: number): number {
  const b = 0.25 * s, u = Math.max(0, Math.min(1, (y - b) / (1 - b)));
  return 10 + 1400 * (1 - 0.7 * s) * u ** 1.5;
}

/** A random lens radius, m (1.5…4.0, two decimals). */
export const randomR = (r = Math.random()): number => Math.round((1.5 + r * 2.5) * 100) / 100;
