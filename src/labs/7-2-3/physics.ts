/** 7.2-3 Scale division of an instrument: c = (a₂ − a₁) / n. */
export interface Gauge { id: string; unitKk: string; unitEn: string; major: number; n: number; to: number }

/** Instrument dials of the kind found in a school lab. */
export const GAUGES: { id: string; kk: string; en: string; unitKk: string; unitEn: string; options: { major: number; n: number; to: number }[] }[] = [
  { id: 'amm', kk: 'Амперметр', en: 'Ammeter', unitKk: 'А', unitEn: 'A', options: [{ major: 0.5, n: 5, to: 2 }, { major: 1, n: 10, to: 5 }, { major: 0.2, n: 4, to: 1 }] },
  { id: 'volt', kk: 'Вольтметр', en: 'Voltmeter', unitKk: 'В', unitEn: 'V', options: [{ major: 1, n: 5, to: 6 }, { major: 2, n: 4, to: 12 }, { major: 5, n: 10, to: 30 }] },
  { id: 'mano', kk: 'Манометр', en: 'Pressure gauge', unitKk: 'кПа', unitEn: 'kPa', options: [{ major: 20, n: 4, to: 160 }, { major: 50, n: 5, to: 300 }, { major: 100, n: 10, to: 600 }] },
  { id: 'speed', kk: 'Спидометр', en: 'Speedometer', unitKk: 'км/сағ', unitEn: 'km/h', options: [{ major: 20, n: 2, to: 160 }, { major: 20, n: 4, to: 200 }, { major: 10, n: 5, to: 120 }] },
  { id: 'scale', kk: 'Тұрмыстық таразы', en: 'Kitchen scale', unitKk: 'г', unitEn: 'g', options: [{ major: 100, n: 5, to: 1000 }, { major: 200, n: 10, to: 2000 }, { major: 50, n: 5, to: 500 }] },
];

export const division = (major: number, n: number): number => major / n;

/** A pointer position that sits exactly on a division (fraction u of the scale). */
export function pointerOn(major: number, n: number, to: number, u: number): number {
  const c = division(major, n), steps = Math.round(to / c);
  return Number((Math.round(steps * (0.08 + 0.84 * u)) * c).toFixed(6));
}

export const same = (a: number, b: number): boolean => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
