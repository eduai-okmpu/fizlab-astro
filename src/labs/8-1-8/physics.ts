/** 8.1-8 Temperature scales: Celsius, Kelvin and Fahrenheit. */
export const ABS_ZERO_C = -273.15; // °C

/** Kelvin from degrees Celsius: T = t + 273,15. */
export const toKelvin = (t: number): number => t - ABS_ZERO_C;

/** Degrees Celsius from kelvin. */
export const fromKelvin = (T: number): number => T + ABS_ZERO_C;

/** Degrees Fahrenheit from degrees Celsius: t_F = 1,8·t + 32. */
export const toFahrenheit = (t: number): number => 1.8 * t + 32;

/** Degrees Celsius from degrees Fahrenheit. */
export const fromFahrenheit = (f: number): number => (f - 32) / 1.8;

/** Things whose temperature the student measures, °C (all within −40…110 °C). */
export const SAMPLES = [
  { id: 'ice', kk: 'мұз аралас су', en: 'ice and water', t: 0 },
  { id: 'freezer', kk: 'мұздатқыш', en: 'freezer', t: -18 },
  { id: 'winter', kk: 'Астанадағы қысқы аяз', en: 'a winter frost in Astana', t: -32 },
  { id: 'room', kk: 'сынып бөлмесі', en: 'classroom air', t: 21 },
  { id: 'body', kk: 'дені сау адамның денесі', en: 'healthy human body', t: 37 },
  { id: 'bath', kk: 'жылы ванна', en: 'a warm bath', t: 40 },
  { id: 'tea', kk: 'ыстық шай', en: 'hot tea', t: 72 },
  { id: 'boil', kk: 'қайнаған су', en: 'boiling water', t: 100 },
];

/** −40 is the one temperature that reads the same on the Celsius and Fahrenheit scales. */
export const SAME_CF = -40;
