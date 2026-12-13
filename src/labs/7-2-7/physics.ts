/** 7.2-7 Converting units to SI. Each unit has its factor to the SI unit. */
export type Q = 'length' | 'mass' | 'time' | 'volume' | 'speed';
export interface Unit { kk: string; en: string; f: number; si?: boolean }

export const UNITS: Record<Q, Unit[]> = {
  length: [
    { kk: 'км', en: 'km', f: 1e3 }, { kk: 'м', en: 'm', f: 1, si: true }, { kk: 'дм', en: 'dm', f: 1e-1 },
    { kk: 'см', en: 'cm', f: 1e-2 }, { kk: 'мм', en: 'mm', f: 1e-3 }, { kk: 'мкм', en: 'µm', f: 1e-6 },
  ],
  mass: [
    { kk: 'т', en: 't', f: 1e3 }, { kk: 'кг', en: 'kg', f: 1, si: true }, { kk: 'г', en: 'g', f: 1e-3 }, { kk: 'мг', en: 'mg', f: 1e-6 },
  ],
  time: [
    { kk: 'тәул', en: 'day', f: 86400 }, { kk: 'сағ', en: 'h', f: 3600 }, { kk: 'мин', en: 'min', f: 60 },
    { kk: 'с', en: 's', f: 1, si: true }, { kk: 'мс', en: 'ms', f: 1e-3 },
  ],
  volume: [
    { kk: 'м³', en: 'm³', f: 1, si: true }, { kk: 'л (дм³)', en: 'L (dm³)', f: 1e-3 }, { kk: 'мл (см³)', en: 'mL (cm³)', f: 1e-6 },
  ],
  speed: [
    { kk: 'км/с', en: 'km/s', f: 1e3 }, { kk: 'м/с', en: 'm/s', f: 1, si: true }, { kk: 'км/сағ', en: 'km/h', f: 1 / 3.6 }, { kk: 'см/с', en: 'cm/s', f: 1e-2 },
  ],
};

/** Value in unit `a` expressed in unit `b`. */
export const convert = (v: number, a: Unit, b: Unit): number => (v * a.f) / b.f;

/** Ratio between neighbouring rungs of the ladder (bigger unit ÷ smaller unit). */
export const ratio = (a: Unit, b: Unit): number => a.f / b.f;

/** Same number to a relative tolerance of 0.6 % (an answer rounded to three significant figures passes). */
export const same = (x: number, y: number): boolean => Math.abs(x - y) <= 6e-3 * Math.max(Math.abs(y), 1e-12);

/** Pretty ratio: 1000, 60, 3,6 … */
export const niceRatio = (r: number): number => Math.round(r * 1e6) / 1e6;
