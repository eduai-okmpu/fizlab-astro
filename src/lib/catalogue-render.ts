// Pure HTML-string renderers for the catalogue. Used at build time (the first
// grade is in the HTML) and in the browser (grade, search, kind, favourites).
import type { Dict, Lang } from '../i18n';

export interface CLab {
  id: string; g: number; code: string; mk: string; me: string; mi: number; ord: number;
  t: 'L' | 'P' | 'V' | 'R'; kk: string; en: string; ph: string; n: number; r: boolean; u: string; d3: boolean;
}
export interface CState { g: number; t: '' | CLab['t']; fav: boolean; q: string; favs: Set<string> }
/** suffix: '' on a normal host; 'index.html' only in the file-based preview build. */
export interface Ctx { lang: Lang; u: Dict; base: string; labs: CLab[]; suffix?: string }

export const GRADES = [7, 8, 9, 10, 11];
export const START = 11;
const TYPE_KEY = { L: 'lab', P: 'practical', V: 'virtual', R: 'research' } as const;
export const typeName = (u: Dict, t: CLab['t'], short = false) => u.types[TYPE_KEY[t]][short ? 1 : 0];
export const fmt = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
export const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const anchor = (c: string) => 'm-' + c.replace('.', '_');
const tl = (c: Ctx, l: CLab) => (c.lang === 'kk' ? l.kk : l.en);
const ml = (c: Ctx, l: CLab) => (c.lang === 'kk' ? l.mk : l.me);
export const labUrl = (c: Ctx, l: CLab) => `${c.base}${c.lang}/lab/${l.id}/${c.suffix ?? ''}`;
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z"/></svg>';
/** Searching and favourites look through every grade. */
export const everywhere = (s: CState) => !!s.q.trim() || s.fav;

export function filtered(c: Ctx, s: CState) {
  const q = s.q.trim().toLowerCase(), all = everywhere(s);
  return c.labs.filter((l) => (all || l.g === s.g) && (!s.t || l.t === s.t) && (!s.fav || s.favs.has(l.id)) &&
    (!q || `${l.kk} ${l.en} ${l.mk} ${l.me} ${l.code}`.toLowerCase().includes(q)));
}

function card(c: Ctx, s: CState, l: CLab, flat = false) {
  const u = c.u, f = s.favs.has(l.id);
  return `<li class="card${l.d3 ? ' is3d' : ''}"><a href="${labUrl(c, l)}"><span class="pic"><img src="${c.base}thumbs/${l.id}.webp" alt="" width="480" height="320" loading="lazy" decoding="async">${l.d3 ? `<b>${u.v3}</b>` : ''}</span>` +
    `<span class="ti">${esc(tl(c, l))}</span><span class="ty">${flat ? esc(fmt(u.grade, { n: l.g })) + ', ' : ''}${typeName(u, l.t)}${l.n ? ' ' + fmt(u.num, { n: l.n }) : ''}</span></a>` +
    `<button class="fav" data-f="${l.id}" aria-pressed="${f}" aria-label="${f ? u.remFav : u.addFav}: ${esc(tl(c, l))}">${STAR}</button></li>`;
}

export function renderList(c: Ctx, s: CState, list: CLab[]) {
  if (!list.length) return `<p class="empty">${c.u.empty}</p>`;
  if (everywhere(s)) return `<p class="res">${fmt(c.u.found, { n: list.length })}</p><ul class="cards">${list.map((l) => card(c, s, l, true)).join('')}</ul>`;
  return [...new Set(list.map((l) => l.mi))].map((mi) => {
    const ms = list.filter((l) => l.mi === mi), m = ms[0];
    return `<section class="mod" id="${anchor(m.code)}"><h2>${esc(ml(c, m))}</h2><ul class="cards">${ms.map((l) => card(c, s, l)).join('')}</ul></section>`;
  }).join('');
}

export function renderNav(c: Ctx, s: CState, list: CLab[]) {
  if (everywhere(s)) return '';
  return [...new Set(list.map((l) => l.mi))].map((mi) => { const m = list.find((l) => l.mi === mi)!; return `<a href="#${anchor(m.code)}">${esc(ml(c, m))}</a>`; }).join('');
}

export const renderGrades = (c: Ctx, s: CState) =>
  GRADES.map((g) => `<button data-g="${g}" aria-pressed="${!everywhere(s) && s.g === g}"><b>${g}</b><span>${c.labs.filter((l) => l.g === g).length} ${c.u.works}</span></button>`).join('');

export const defaultState = (): CState => ({ g: START, t: '', fav: false, q: '', favs: new Set() });
