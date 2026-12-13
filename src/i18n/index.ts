import kk from './kk.json';
import en from './en.json';

export const LANGS = ['kk', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export type Dict = typeof kk;

const dicts: Record<Lang, Dict> = { kk, en };

export const t = (lang: Lang): Dict => dicts[lang];

/** Fill "{n}" style placeholders. */
export const fmt = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));

export const otherLang = (lang: Lang): Lang => (lang === 'kk' ? 'en' : 'kk');
