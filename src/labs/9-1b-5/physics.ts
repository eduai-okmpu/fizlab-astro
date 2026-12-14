/** 9.1B-5 Local, zone and universal time: mean solar time, 15° of longitude per hour, Kazakhstan on UTC+5. */

/** Kazakhstan's single zone time since 1 March 2024: UTC+5. */
export const ZONE_KZ = 5;
/** Degrees of longitude per hour of time. */
export const DEG_PER_H = 15;

/** Kazakhstan cities: longitude (°E) and latitude (°N). */
export const CITIES = [
  { id: 'aktau', kk: 'Ақтау', en: 'Aktau', lon: 51.17, lat: 43.65 },
  { id: 'atyrau', kk: 'Атырау', en: 'Atyrau', lon: 51.92, lat: 47.11 },
  { id: 'oral', kk: 'Орал', en: 'Oral', lon: 51.37, lat: 51.23 },
  { id: 'aktobe', kk: 'Ақтөбе', en: 'Aktobe', lon: 57.21, lat: 50.28 },
  { id: 'kyzylorda', kk: 'Қызылорда', en: 'Kyzylorda', lon: 65.51, lat: 44.85 },
  { id: 'shymkent', kk: 'Шымкент', en: 'Shymkent', lon: 69.6, lat: 42.32 },
  { id: 'astana', kk: 'Астана', en: 'Astana', lon: 71.45, lat: 51.17 },
  { id: 'almaty', kk: 'Алматы', en: 'Almaty', lon: 76.95, lat: 43.24 },
  { id: 'pavlodar', kk: 'Павлодар', en: 'Pavlodar', lon: 76.95, lat: 52.29 },
  { id: 'oskemen', kk: 'Өскемен', en: 'Oskemen', lon: 82.61, lat: 49.95 },
];

/** Hours wrapped into 0 … 24. */
export const wrap24 = (h: number): number => ((h % 24) + 24) % 24;
/** Local mean time at east longitude lon (°) when the universal time is ut (h): T = UT + λ/15. */
export const localTime = (ut: number, lon: number): number => wrap24(ut + lon / DEG_PER_H);
/** Zone time of zone number n (h): T = UT + n. */
export const zoneTime = (ut: number, n: number): number => wrap24(ut + n);
/** Universal time from the zone time of zone n. */
export const utFromZone = (tz: number, n: number): number => wrap24(tz - n);
/** The geographic time zone of a longitude: the nearest whole number of 15° steps. */
export const geoZone = (lon: number): number => Math.round(lon / DEG_PER_H);
/** Zone time (h) at which the mean Sun crosses the meridian of longitude lon: 12 + n − λ/15. */
export const noonZoneTime = (lon: number, n = ZONE_KZ): number => wrap24(12 + n - lon / DEG_PER_H);
/** Longitude (°E) from the zone time of local noon: λ = 15(12 + n − T). */
export const lonFromNoon = (tz: number, n = ZONE_KZ): number => DEG_PER_H * (12 + n - tz);
/** Local time minus zone time, in minutes: (λ/15 − n)·60. */
export const offsetMin = (lon: number, n = ZONE_KZ): number => (lon / DEG_PER_H - n) * 60;
/** Hour angle of the mean Sun in minutes of time (0 at local noon, positive after noon, −720 … 720). */
export const sunHourAngleMin = (ut: number, lon: number): number => {
  const m = (localTime(ut, lon) - 12) * 60;
  return m > 720 ? m - 1440 : m <= -720 ? m + 1440 : m;
};
/** Time as "hh:mm" (minutes rounded). */
export const hm = (h: number): string => {
  const m = Math.round(wrap24(h) * 60) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
