/**
 * 10.2D-4 Crystalline and amorphous solids: a 20 g sample in a test tube is
 * warmed in a 95 °C water bath, dH/dt = k(T_bath − T). A crystal melts at a
 * fixed temperature (a flat step while it takes the latent heat); an amorphous
 * body softens gradually, with no flat step.
 */
export const MASS = 0.02; // kg
export const K_BATH = 0.3; // W/K, heat transfer from the bath
export const T_BATH = 95; // °C
export const T_START = 20; // °C

export interface Substance { id: string; kk: string; en: string; crystal: boolean; tm: number; cs: number; cl: number; L: number; soft?: [number, number]; color: string }

/** Samples. Crystals: melting point tm, °C, latent heat L, J/kg. Amorphous: softening range soft, °C, over which c rises from cs to cl. */
export const SUBSTANCES: Substance[] = [
  { id: 'naph', kk: 'Нафталин (кристалл)', en: 'Naphthalene (crystal)', crystal: true, tm: 80, cs: 1300, cl: 1700, L: 1.5e5, color: '#f3f0e6' },
  { id: 'hypo', kk: 'Гипосульфит (кристалл)', en: 'Sodium thiosulfate (crystal)', crystal: true, tm: 48, cs: 1450, cl: 2400, L: 2.0e5, color: '#eef4f6' },
  { id: 'rosin', kk: 'Канифоль (аморф)', en: 'Rosin (amorphous)', crystal: false, tm: 70, cs: 1300, cl: 2000, L: 0, soft: [55, 85], color: '#d9a54a' },
  { id: 'bitumen', kk: 'Битум (аморф)', en: 'Bitumen (amorphous)', crystal: false, tm: 50, cs: 1700, cl: 1900, L: 0, soft: [40, 60], color: '#3e3a36' },
];

const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

/** Heat taken in, J, to bring the sample from T_START to T °C (for a crystal at tm: the start of melting). */
export function enthalpy(s: Substance, T: number, m = MASS): number {
  if (s.crystal) return T <= s.tm ? m * s.cs * (T - T_START) : m * s.cs * (s.tm - T_START) + m * s.L + m * s.cl * (T - s.tm);
  // amorphous: c goes smoothly from cs to cl across the softening range; integrate numerically
  const [a, b] = s.soft!, n = 200;
  let H = 0;
  for (let i = 0; i < n; i++) {
    const t = T_START + ((T - T_START) * (i + 0.5)) / n;
    H += m * (s.cs + (s.cl - s.cs) * smooth((t - a) / (b - a))) * ((T - T_START) / n);
  }
  return H;
}

/** Temperature, °C, of the sample that has taken in heat H, J (inverse of enthalpy). */
export function tempOf(s: Substance, H: number, m = MASS): number {
  if (s.crystal) {
    const H1 = m * s.cs * (s.tm - T_START);
    if (H <= H1) return T_START + H / (m * s.cs);
    if (H <= H1 + m * s.L) return s.tm;
    return s.tm + (H - H1 - m * s.L) / (m * s.cl);
  }
  let lo = T_START - 5, hi = 120;
  for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (enthalpy(s, mid, m) < H) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

/** Fraction of a crystal already melted (0…1); for an amorphous body, how far it has softened. */
export function meltedFraction(s: Substance, H: number, m = MASS): number {
  if (s.crystal) { const H1 = m * s.cs * (s.tm - T_START); return Math.max(0, Math.min(1, (H - H1) / (m * s.L))); }
  const [a, b] = s.soft!; return smooth((tempOf(s, H, m) - a) / (b - a));
}

/** One step of warming in the bath: new heat content after dt seconds. */
export const step = (s: Substance, H: number, dt: number): number => H + K_BATH * (T_BATH - tempOf(s, H)) * dt;

/** Temperature after t seconds in the bath (Euler steps of 0.5 s). */
export function tempAt(s: Substance, t: number): number {
  let H = 0;
  for (let x = 0; x < t; x += 0.5) H = step(s, H, Math.min(0.5, t - x));
  return tempOf(s, H);
}
