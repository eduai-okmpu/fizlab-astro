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

// ---- Repeating Eratosthenes: noon shadows of a 1 m stick in two towns on one meridian ----

/** Mean circumference of the Earth along a meridian, km. */
export const EARTH_C = 40008;
/** A town: name, latitude (°N) and longitude (°E). */
export interface Town { kk: string; en: string; lat: number; lon: number }
/** A pair of towns (south one first) and the north–south distance between them along the meridian, km (as read off a map, to 10 km). */
export interface Pair { id: string; kk: string; en: string; towns: [Town, Town]; s: number }
const along = (a: number, b: number) => Math.round(((b - a) * EARTH_C) / 360 / 10) * 10;
const T = (kk: string, en: string, lat: number, lon: number): Town => ({ kk, en, lat, lon });
export const PAIRS: Pair[] = [
  { id: 'eg', kk: 'Сиена — Александрия (Эратосфен)', en: 'Syene — Alexandria (Eratosthenes)', towns: [T('Сиена (Асуан)', 'Syene (Aswan)', 24.09, 32.9), T('Александрия', 'Alexandria', 31.2, 29.92)], s: along(24.09, 31.2) },
  { id: 'sp', kk: 'Шымкент — Петропавл', en: 'Shymkent — Petropavl', towns: [T('Шымкент', 'Shymkent', 42.32, 69.59), T('Петропавл', 'Petropavl', 54.87, 69.15)], s: along(42.32, 54.87) },
  { id: 'ap', kk: 'Алматы — Павлодар', en: 'Almaty — Pavlodar', towns: [T('Алматы', 'Almaty', 43.24, 76.89), T('Павлодар', 'Pavlodar', 52.29, 76.95)], s: along(43.24, 52.29) },
];
/** Dates of the measurement and the Sun's declination on them, degrees. */
export const DATES = [
  { id: 'mar', kk: '21 наурыз', en: '21 March', decl: 0 },
  { id: 'jun', kk: '21 маусым', en: '21 June', decl: 23.44 },
];
/** Height of the stick (gnomon), cm. */
export const STICK = 100;
/** Angle of the noon Sun from the vertical at latitude lat (°) when the Sun's declination is decl (°). */
export const noonZenith = (lat: number, decl: number): number => Math.abs(lat - decl);
/** Length of the noon shadow of a stick of height h for a Sun z degrees from the vertical. */
export const shadow = (h: number, zDeg: number): number => h * Math.tan((zDeg * Math.PI) / 180);
/** Angle of the Sun's rays from the vertical, degrees, found from a stick h and its shadow L: φ = arctan(L/h). */
export const rayAngle = (L: number, h: number): number => (Math.atan2(L, h) * 180) / Math.PI;
