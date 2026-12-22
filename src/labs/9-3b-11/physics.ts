/** 9.3B-11 The electromagnetic spectrum: bands by wavelength, c = λν, photon energy E = hν. */
export const C = 2.998e8; // m/s
export const H = 6.626e-34; // J·s
export const EV = 1.602e-19; // J

/** Frequency from wavelength ν = c/λ, Hz. */
export const freq = (lambda: number): number => C / lambda;

/** Wavelength from frequency λ = c/ν, m. */
export const wave = (f: number): number => C / f;

/** Photon energy in electronvolts. */
export const photonEV = (lambda: number): number => (H * C) / lambda / EV;

/** Bands from long to short waves; `min` is the shortest wavelength of the band, m. */
export const BANDS = [
  { id: 'radio', kk: 'Радиотолқындар', en: 'Radio waves', min: 1, color: '#c9d8f0' },
  { id: 'micro', kk: 'Микротолқындар', en: 'Microwaves', min: 1e-3, color: '#cfe3c3' },
  { id: 'ir', kk: 'Инфрақызыл', en: 'Infrared', min: 780e-9, color: '#f3d6c4' },
  { id: 'vis', kk: 'Көрінетін', en: 'Visible', min: 380e-9, color: '#ffffff' },
  { id: 'uv', kk: 'Ультракүлгін', en: 'Ultraviolet', min: 10e-9, color: '#ddd0f2' },
  { id: 'xray', kk: 'Рентген', en: 'X-rays', min: 1e-11, color: '#e4e6ea' },
  { id: 'gamma', kk: 'Гамма', en: 'Gamma rays', min: 0, color: '#f2d4dc' },
];

/** The band a wavelength belongs to. */
export const bandOf = (lambda: number): string => (BANDS.find((b) => lambda >= b.min) ?? BANDS[BANDS.length - 1]).id;

/** Items to sort: each is given by its wavelength (m) or its frequency (Hz). */
export const ITEMS = [
  { id: 'am', kk: 'Орта толқынды радио', en: 'AM radio', f: 1e6 },
  { id: 'fm', kk: 'FM радио', en: 'FM radio', f: 100e6 },
  { id: 'gsm', kk: 'Ұялы телефон', en: 'Mobile phone', f: 900e6 },
  { id: 'oven', kk: 'Микротолқынды пеш', en: 'Microwave oven', f: 2.45e9 },
  { id: 'remote', kk: 'Теледидар пульті', en: 'TV remote', l: 940e-9 },
  { id: 'warm', kk: 'Адам денесінің сәулесі', en: 'Glow of a warm body', l: 10e-6 },
  { id: 'laser', kk: 'Жасыл лазер', en: 'Green laser', l: 532e-9 },
  { id: 'tan', kk: 'Күнге күю', en: 'Sunburn', l: 300e-9 },
  { id: 'med', kk: 'Медициналық сурет', en: 'Medical X-ray image', l: 3e-11 },
  { id: 'co60', kk: 'Кобальт-60 ядросы', en: 'Cobalt-60 nucleus', l: 9.3e-13 },
] as { id: string; kk: string; en: string; f?: number; l?: number }[];

/** Wavelength of an item, m. */
export const itemLambda = (it: { f?: number; l?: number }): number => it.l ?? wave(it.f!);

/** Reading of a detector in a standing wave d metres in front of a metal plate (0…1): E² ∝ sin²(2πd/λ), nodes every λ/2. */
export const standing = (d: number, lambda: number): number => Math.sin((2 * Math.PI * d) / lambda) ** 2;

/** Wavelength from two minima x₁, x₂ with n half-waves between them: λ = 2(x₂ − x₁)/n. */
export const lambdaFrom = (x1: number, x2: number, n: number): number => (2 * (x2 - x1)) / n;

/** Distance from x to the nearest minimum of the standing wave in front of a plate at xp (same units as λ). */
export const toNode = (x: number, xp: number, lambda: number): number => {
  const h = lambda / 2, d = (xp - x) / h;
  return Math.abs(d - Math.round(d)) * h;
};

/** Microwave generators of the school kit and of everyday devices, Hz. */
export const GENS = [
  { id: 'wifi24', kk: 'Wi-Fi / пеш', en: 'Wi-Fi / oven', f: 2.45e9 },
  { id: 'wifi5', kk: 'Wi-Fi 5 ГГц', en: 'Wi-Fi 5 GHz', f: 5.0e9 },
  { id: 'radar', kk: 'Кеме радары', en: 'Ship radar', f: 9.4e9 },
  { id: 'kit', kk: 'Мектеп генераторы', en: 'School generator', f: 10.5e9 },
];
