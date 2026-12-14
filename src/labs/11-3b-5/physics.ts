/** 11.3B-5 How a laser works: a four-level medium in a resonator; output power against pump power, threshold and slope efficiency (steady-state rate-equation model). */
import { HC, fitLine } from '../_lib/N-quantum.ts';
export { fitLine };

/** Media: wavelength nm, internal loss per round trip, threshold constant kth (W per unit loss), largest slope efficiency, pump range W, meter range W. */
export const MEDIA = [
  { id: 'NdYAG', kk: 'Nd:YAG кристалы (диодпен айдау)', en: 'Nd:YAG crystal (diode-pumped)', nm: 1064, Li: 0.02, kth: 25, eta0: 0.6, Pmax: 5, meter: { max: 1.5, minor: 0.05, major: 0.5, unit: 'W' } },
  { id: 'HeNe', kk: 'Гелий-неон газы (разряд)', en: 'Helium–neon gas (discharge)', nm: 632.8, Li: 0.005, kth: 200, eta0: 0.002, Pmax: 10, meter: { max: 0.01, minor: 0.0002, major: 0.002, unit: 'mW' } },
];
/** Reflectances of the output mirror. */
export const MIRRORS = [0.99, 0.98, 0.95];
type Medium = (typeof MEDIA)[number];

/** Total loss per round trip: internal loss plus what the output mirror lets out. */
export const loss = (m: Medium, R: number): number => m.Li + (1 - R);
/** Threshold pump power, W: the gain must make up for all losses. */
export const threshold = (m: Medium, R: number): number => m.kth * loss(m, R);
/** Slope efficiency: share of extra pump power that leaves as laser light. */
export const slope = (m: Medium, R: number): number => (m.eta0 * (1 - R)) / loss(m, R);
/** Laser output power, W (0 below threshold). */
export const output = (m: Medium, R: number, P: number): number => Math.max(0, slope(m, R) * (P - threshold(m, R)));
/** Population inversion relative to its threshold value: grows with pump, then stays at 1 (gain clamping). */
export const inversion = (m: Medium, R: number, P: number): number => Math.min(1, P / threshold(m, R));
/** Energy of one laser photon, eV. */
export const photonEV = (nm: number): number => HC / nm;
/** Photons leaving per second at output power Pout (W). */
export const photonRate = (Pout: number, nm: number): number => Pout / (photonEV(nm) * 1.602176634e-19);
/** Threshold and slope from measured points (pump, output): a line through the points with output > 0. */
export function fromPoints(pts: [number, number][]): { th: number; s: number } | null {
  const on = pts.filter((p) => p[1] > 0);
  if (new Set(on.map((p) => p[0])).size < 2) return null;
  const { a, b } = fitLine(on);
  return b > 0 ? { th: -a / b, s: b } : null;
}
