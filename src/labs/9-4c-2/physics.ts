/**
 * 9.4C-2 Physics and astronomy in our worldview: key discoveries on a
 * timeline, the growth of the known Universe, and three historical
 * measurements (Eratosthenes, Bessel, Hubble).
 */
export interface Event { id: string; year: number; kk: string; en: string }
/** Discoveries in time order (negative years are BC). */
export const EVENTS: Event[] = [
  { id: 'erat', year: -240, kk: 'Эратосфен Жердің шеңберін өлшеді', en: 'Eratosthenes measures the Earth’s circumference' },
  { id: 'ptol', year: 150, kk: 'Птолемейдің геоцентрлік жүйесі', en: 'Ptolemy’s Earth-centred system' },
  { id: 'cop', year: 1543, kk: 'Коперниктің гелиоцентрлік жүйесі', en: 'Copernicus: the Sun-centred system' },
  { id: 'kep', year: 1609, kk: 'Кеплер: планеталар эллипс бойымен қозғалады', en: 'Kepler: planets move in ellipses' },
  { id: 'gal', year: 1610, kk: 'Галилей телескоппен Юпитердің серіктерін ашты', en: 'Galileo’s telescope finds Jupiter’s moons' },
  { id: 'new', year: 1687, kk: 'Ньютонның бүкіләлемдік тартылыс заңы', en: 'Newton’s law of universal gravitation' },
  { id: 'bes', year: 1838, kk: 'Бессель жұлдызға дейінгі қашықтықты өлшеді', en: 'Bessel measures the distance to a star' },
  { id: 'ein', year: 1905, kk: 'Эйнштейннің арнайы салыстырмалық теориясы', en: 'Einstein’s special theory of relativity' },
  { id: 'hub', year: 1929, kk: 'Хаббл: Әлем ұлғаяды', en: 'Hubble: the Universe is expanding' },
  { id: 'gag', year: 1961, kk: 'Гагарин Байқоңырдан ғарышқа ұшты', en: 'Gagarin flies to space from Baikonur' },
  { id: 'cmb', year: 1965, kk: 'Реликтілік сәуле ашылды', en: 'The cosmic microwave background is found' },
  { id: 'gw', year: 2015, kk: 'LIGO гравитациялық толқындарды тіркеді', en: 'LIGO detects gravitational waves' },
];

/** Size of the known Universe (largest measured distance), m, by year. */
export const KNOWN_SIZE: { year: number; m: number; kk: string; en: string }[] = [
  { year: -240, m: 4.0e7, kk: 'Жер шеңбері', en: 'Earth’s circumference' },
  { year: 1672, m: 1.4e11, kk: 'Жерден Күнге дейін', en: 'Earth to the Sun' },
  { year: 1838, m: 9.8e16, kk: '61 Аққу жұлдызы', en: 'the star 61 Cygni' },
  { year: 1924, m: 8.5e21, kk: 'Андромеда галактикасы', en: 'the Andromeda galaxy' },
  { year: 1929, m: 6.0e22, kk: 'алыс галактикалар', en: 'distant galaxies' },
  { year: 2025, m: 4.4e26, kk: 'бақыланатын Әлем', en: 'the observable Universe' },
];

export const LY = 9.461e15; // m in one light year
export const PC_LY = 3.2616; // light years in one parsec

/** Eratosthenes: circumference C = (360°/φ)·s, from the Sun's angle φ (degrees) and the distance s between towns. */
export const eratosthenes = (phiDeg: number, s: number): number => (360 / phiDeg) * s;
/** Distance to a star in parsecs from its parallax p (arcseconds): d = 1/p. */
export const parallaxPc = (pArcsec: number): number => 1 / pArcsec;
/** Distance in light years from a parallax (arcseconds). */
export const parallaxLy = (pArcsec: number): number => PC_LY / pArcsec;
/** Hubble's law: distance d = v/H₀ (v in km/s, H₀ in km/(s·Mpc), d in Mpc). */
export const hubbleDistance = (v: number, H0: number): number => v / H0;
/** Rough age of the Universe 1/H₀, in billions of years (977.8/H₀ for H₀ in km/(s·Mpc)). */
export const hubbleAgeGyr = (H0: number): number => 977.8 / H0;
/** Number of events placed in the right slot; placement maps slot index → event id. */
export const matchScore = (placement: (string | null)[]): number => placement.filter((id, i) => id === EVENTS[i]?.id).length;
