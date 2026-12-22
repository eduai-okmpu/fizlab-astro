import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** Labs that open in the 3D room (src/scenes). */
export const is3d = (id: string) => /^(8|9|1[01])-/.test(id) || id === '7-6-1';
export type Lab = CollectionEntry<'labs'>;
export const GRADES = [7, 8, 9, 10, 11] as const;
export const TYPE_ORDER = ['lab', 'practical', 'virtual', 'research'] as const;
/** Short letters used in CSS classes and the client script. */
export const TYPE_LETTER = { lab: 'L', practical: 'P', virtual: 'V', research: 'R' } as const;

let cache: Lab[] | null = null;
export async function getLabs(): Promise<Lab[]> {
  if (!cache) cache = (await getCollection('labs')).sort((a, b) => a.data.order - b.data.order);
  return cache;
}

/** Base path with exactly one trailing slash ("/" or "/fizlab-astro/"). */
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const href = (path = '') => BASE + path.replace(/^\//, '');
export const catalogueHref = (lang: Lang) => href(`${lang}/`);
export const labHref = (lang: Lang, slug: string) => href(`${lang}/lab/${slug}/`);

export const title = (l: Lab, lang: Lang) => (lang === 'kk' ? l.data.titleKk : l.data.titleEn);
export const moduleName = (l: Lab, lang: Lang) => (lang === 'kk' ? l.data.moduleKk : l.data.moduleEn);
export const anchor = (code: string) => 'm-' + code.replace('.', '_');

/** Compact records for the catalogue's client-side search, sort and favourites. */
export const toClient = (l: Lab) => ({
  id: l.id,
  g: l.data.grade,
  code: l.data.module,
  mk: l.data.moduleKk,
  me: l.data.moduleEn,
  mi: l.data.moduleOrder,
  ord: l.data.order,
  t: TYPE_LETTER[l.data.type],
  kk: l.data.titleKk,
  en: l.data.titleEn,
  ph: l.data.simulation ?? '',
  n: l.data.officialNo ?? 0,
  r: l.data.status !== 'planned',
  u: l.data.prototypeUrl ?? '',
  d3: is3d(l.id),
});
export type ClientLab = ReturnType<typeof toClient>;

/** Group labs by grade then module, keeping curriculum order. */
export function groupByGradeModule(list: Lab[]) {
  return GRADES.map((g) => {
    const gl = list.filter((l) => l.data.grade === g);
    const codes = [...new Set(gl.map((l) => l.data.module))];
    return { grade: g, labs: gl, modules: codes.map((code) => ({ code, labs: gl.filter((l) => l.data.module === code) })) };
  }).filter((x) => x.labs.length);
}
