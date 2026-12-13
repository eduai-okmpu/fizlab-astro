import type { Lang } from './types';

/** Number with a fixed count of decimals; Kazakh uses a decimal comma. */
export function num(v: number, digits = 1, lang: Lang = 'kk'): string {
  if (!Number.isFinite(v)) return '—';
  const s = (Math.round(v * 10 ** digits) / 10 ** digits).toFixed(digits);
  const out = v < 0 && Number(s) !== 0 ? '−' + s.slice(1) : s.replace(/^-/, '');
  return lang === 'kk' ? out.replace('.', ',') : out;
}

/** Like num, but drops a trailing ",0" / ".0" (1,5 л but 2 л). */
export function numShort(v: number, digits = 1, lang: Lang = 'kk'): string {
  return num(v, digits, lang).replace(/[.,]0+$/, '');
}

/** Units that read differently in Kazakh and English. */
export const UNITS = {
  L: { kk: 'л', en: 'L' },
  s: { kk: 'с', en: 's' },
  kg: { kk: 'кг', en: 'kg' },
  C: { kk: '°C', en: '°C' },
  J: { kk: 'Дж', en: 'J' },
} as const;

export const unit = (u: keyof typeof UNITS, lang: Lang): string => UNITS[u][lang];

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
