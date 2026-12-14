/**
 * 11.4B-1 The Hertzsprung–Russell diagram: luminosity against surface
 * temperature for real stars. T in kelvin, L and R in solar units.
 * Data: approximate published values (temperature and luminosity rounded).
 */
export type Group = 'ms' | 'giant' | 'super' | 'dwarf';

/** Effective temperature of the Sun, K. */
export const T_SUN = 5772;
/** Bolometric absolute magnitude of the Sun. */
export const M_SUN = 4.74;

export interface Star { id: string; kk: string; en: string; sp: string; T: number; L: number; group: Group }
/** Stars to place on the diagram (spectral class, T in K, L in L☉, group by luminosity class). */
export const STARS: Star[] = [
  { id: 'sun', kk: 'Күн', en: 'Sun', sp: 'G2 V', T: 5772, L: 1, group: 'ms' },
  { id: 'sirius', kk: 'Сириус A', en: 'Sirius A', sp: 'A1 V', T: 9940, L: 25.4, group: 'ms' },
  { id: 'vega', kk: 'Вега', en: 'Vega', sp: 'A0 V', T: 9600, L: 40, group: 'ms' },
  { id: 'altair', kk: 'Альтаир', en: 'Altair', sp: 'A7 V', T: 7700, L: 10.6, group: 'ms' },
  { id: 'procyon', kk: 'Процион A', en: 'Procyon A', sp: 'F5 IV–V', T: 6530, L: 6.9, group: 'ms' },
  { id: 'acen', kk: 'Альфа Кентавр A', en: 'Alpha Centauri A', sp: 'G2 V', T: 5790, L: 1.52, group: 'ms' },
  { id: 'spica', kk: 'Спика', en: 'Spica', sp: 'B1 V', T: 25300, L: 20500, group: 'ms' },
  { id: 'regulus', kk: 'Регул', en: 'Regulus', sp: 'B8 IV', T: 12460, L: 288, group: 'ms' },
  { id: 'proxima', kk: 'Проксима Кентавр', en: 'Proxima Centauri', sp: 'M5.5 V', T: 3042, L: 0.00155, group: 'ms' },
  { id: 'barnard', kk: 'Барнард жұлдызы', en: 'Barnard’s Star', sp: 'M4 V', T: 3134, L: 0.0035, group: 'ms' },
  { id: 'aldebaran', kk: 'Альдебаран', en: 'Aldebaran', sp: 'K5 III', T: 3910, L: 439, group: 'giant' },
  { id: 'arcturus', kk: 'Арктур', en: 'Arcturus', sp: 'K1.5 III', T: 4286, L: 170, group: 'giant' },
  { id: 'pollux', kk: 'Поллукс', en: 'Pollux', sp: 'K0 III', T: 4586, L: 43, group: 'giant' },
  { id: 'capella', kk: 'Капелла', en: 'Capella', sp: 'G8 III', T: 4970, L: 79, group: 'giant' },
  { id: 'betelgeuse', kk: 'Бетельгейзе', en: 'Betelgeuse', sp: 'M2 Ia', T: 3600, L: 100000, group: 'super' },
  { id: 'antares', kk: 'Антарес', en: 'Antares', sp: 'M1.5 Iab', T: 3570, L: 75900, group: 'super' },
  { id: 'rigel', kk: 'Ригель', en: 'Rigel', sp: 'B8 Ia', T: 12100, L: 120000, group: 'super' },
  { id: 'deneb', kk: 'Денеб', en: 'Deneb', sp: 'A2 Ia', T: 8525, L: 196000, group: 'super' },
  { id: 'siriusb', kk: 'Сириус B', en: 'Sirius B', sp: 'DA2', T: 25000, L: 0.056, group: 'dwarf' },
  { id: 'procyonb', kk: 'Процион B', en: 'Procyon B', sp: 'DQZ', T: 7740, L: 0.00049, group: 'dwarf' },
  { id: 'eridanib', kk: 'Эридан 40 B', en: '40 Eridani B', sp: 'DA4', T: 16500, L: 0.013, group: 'dwarf' },
];

/** Stefan–Boltzmann law in solar units: L = R²·(T/T☉)⁴. */
export const luminosity = (R: number, T: number): number => R * R * (T / T_SUN) ** 4;
/** Radius from luminosity and temperature: R = √L·(T☉/T)². */
export const radius = (L: number, T: number): number => Math.sqrt(L) * (T_SUN / T) ** 2;
/** Absolute bolometric magnitude: M = 4,74 − 2,5·lg L. */
export const absMag = (L: number): number => M_SUN - 2.5 * Math.log10(L);
/** Spectral class letter from the surface temperature. */
export const spectralClass = (T: number): string => (T >= 30000 ? 'O' : T >= 10000 ? 'B' : T >= 7500 ? 'A' : T >= 6000 ? 'F' : T >= 4900 ? 'G' : T >= 3700 ? 'K' : 'M');
/** Rough luminosity of a main-sequence star of temperature T: lg L ≈ 7·lg(T/T☉) above the Sun, 9·lg(T/T☉) below. */
export const msLum = (T: number): number => 10 ** ((T >= T_SUN ? 7 : 9) * Math.log10(T / T_SUN));
/** Group of a star on the diagram: white dwarf (R < 0,05 R☉), main sequence, giant, or supergiant (L ≥ 10⁴ L☉ far above the main sequence). */
export function classify(T: number, L: number): Group {
  if (radius(L, T) < 0.05) return 'dwarf';
  const up = Math.log10(L / msLum(T));
  if (up < 1) return 'ms';
  return L >= 1e4 ? 'super' : 'giant';
}
