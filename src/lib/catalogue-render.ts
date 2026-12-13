// Pure HTML-string renderers for the catalogue.
// Used twice: at build time (so the full list is in the HTML for search
// engines and for visitors without JavaScript) and in the browser (search,
// filters, sorting, favourites). One source of markup, no drift.
import type { Dict, Lang } from '../i18n';

export interface CLab {
  id: string; g: number; code: string; mk: string; me: string; mi: number; ord: number;
  t: 'L' | 'P' | 'V' | 'R'; kk: string; en: string; ph: string; n: number; r: boolean; u: string;
}
export interface CState {
  g: number; t: '' | CLab['t']; fav: boolean; ph: boolean; q: string;
  sort: 'curr' | 'az' | 'type' | 'favs'; favs: Set<string>;
}
/** suffix: '' on a normal host; 'index.html' only in the file-based preview build. */
export interface Ctx { lang: Lang; u: Dict; base: string; labs: CLab[]; suffix?: string }

export const GRADES = [7, 8, 9, 10, 11];
const TYPE_KEY = { L: 'lab', P: 'practical', V: 'virtual', R: 'research' } as const;
export const typeName = (u: Dict, t: CLab['t'], short = false) => u.types[TYPE_KEY[t]][short ? 1 : 0];
export const fmt = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
export const esc = (s: unknown) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const anchor = (c: string) => 'm-' + c.replace('.', '_');
const tl = (c: Ctx, l: CLab) => (c.lang === 'kk' ? l.kk : l.en);
const ml = (c: Ctx, l: CLab) => (c.lang === 'kk' ? l.mk : l.me);
export const labUrl = (c: Ctx, l: CLab) => `${c.base}${c.lang}/lab/${l.id}/${c.suffix ?? ''}`;
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z"/></svg>';
const COLS = '<colgroup><col class="c-no"><col><col class="c-ty"><col class="c-fv"></colgroup>';

export function filtered(c: Ctx, s: CState) {
  const q = s.q.trim().toLowerCase();
  return c.labs.filter((l) =>
    (!s.g || l.g === s.g) && (!s.t || l.t === s.t) && (!s.fav || s.favs.has(l.id)) && (!s.ph || l.ph) &&
    (!q || `${l.kk} ${l.en} ${l.mk} ${l.me} ${l.ph} ${l.code}`.toLowerCase().includes(q)));
}

function row(c: Ctx, s: CState, l: CLab, i: number, flat = false) {
  const u = c.u, f = s.favs.has(l.id);
  const sub = [l.ph ? u.sim + ': ' + esc(l.ph) : '', l.r ? `<em>${u.proto}</em>` : ''].filter(Boolean).join(' · ');
  return `<tr class="lab" data-id="${l.id}"><td class="no">${flat ? esc(l.code) : i}</td>` +
    `<td class="ti"><a class="open" data-id="${l.id}" href="${labUrl(c, l)}">${esc(tl(c, l))}</a>` +
    (flat ? `<span class="where">${esc(fmt(u.grade, { n: l.g }))} · ${esc(ml(c, l))}</span>` : '') +
    (sub ? `<span class="sub">${sub}</span>` : '') + `</td>` +
    `<td class="ty ty-${l.t}">${typeName(u, l.t)}${l.n ? ' ' + fmt(u.num, { n: l.n }) : ''}</td>` +
    `<td class="fv"><button class="fav" data-f="${l.id}" aria-pressed="${f}" aria-label="${f ? u.remFav : u.addFav}">${STAR}</button></td></tr>`;
}

export function renderNav(c: Ctx, s: CState, list: CLab[]) {
  if (s.sort !== 'curr' || !list.length) return '';
  return `<p class="nav-t">${c.u.modulesTitle}</p>` + GRADES.map((g) => {
    const gl = list.filter((l) => l.g === g);
    if (!gl.length) return '';
    const mods = [...new Set(gl.map((l) => l.mi))];
    return `<div class="nav-g"><a class="nav-gt" href="#grade-${g}">${esc(fmt(c.u.grade, { n: g }))}</a>` +
      mods.map((mi) => { const m = gl.find((l) => l.mi === mi)!;
        return `<a href="#${anchor(m.code)}"><code>${m.code}</code><span>${esc(ml(c, m))}</span></a>`; }).join('') + '</div>';
  }).join('');
}

export function renderList(c: Ctx, s: CState, list: CLab[]) {
  const u = c.u;
  if (!list.length) return `<p class="empty">${u.empty}</p>`;
  if (s.sort === 'curr') {
    return GRADES.map((g) => {
      const gl = list.filter((l) => l.g === g);
      if (!gl.length) return '';
      const mods = [...new Set(gl.map((l) => l.mi))];
      return `<section class="grade" id="grade-${g}"><div class="gh"><h2>${esc(fmt(u.grade, { n: g }))}</h2><span>${mods.length} ${u.mods} · ${gl.length} ${u.works}</span></div>` +
        mods.map((mi) => { const ms = gl.filter((l) => l.mi === mi), m = ms[0];
          return `<div class="mod" id="${anchor(m.code)}"><h3><code>${m.code}</code><span>${esc(ml(c, m))}</span><small>${ms.length}</small></h3><table>${COLS}<tbody>${ms.map((l, i) => row(c, s, l, i + 1)).join('')}</tbody></table></div>`;
        }).join('') + '</section>';
    }).join('');
  }
  const a = [...list];
  if (s.sort === 'az') a.sort((x, y) => tl(c, x).localeCompare(tl(c, y), c.lang));
  if (s.sort === 'type') a.sort((x, y) => 'LPVR'.indexOf(x.t) - 'LPVR'.indexOf(y.t) || x.ord - y.ord);
  if (s.sort === 'favs') a.sort((x, y) => (+s.favs.has(y.id) - +s.favs.has(x.id)) || x.ord - y.ord);
  return `<table>${COLS}<tbody>${a.map((l) => row(c, s, l, 0, true)).join('')}</tbody></table>`;
}

export const renderGrades = (c: Ctx, s: CState) =>
  `<button data-g="0" aria-pressed="${!s.g}">${c.u.allGrades}<small>${c.labs.length}</small></button>` +
  GRADES.map((g) => `<button data-g="${g}" aria-pressed="${s.g === g}">${esc(fmt(c.u.grade, { n: g }))}<small>${c.labs.filter((l) => l.g === g).length}</small></button>`).join('');

export const renderTypes = (c: Ctx, s: CState) =>
  `<button data-t="" aria-pressed="${!s.t}">${c.u.all}</button>` +
  (['L', 'P', 'V', 'R'] as const).map((t) => `<button data-t="${t}" aria-pressed="${s.t === t}">${typeName(c.u, t, true)}<small>${c.labs.filter((l) => l.t === t).length}</small></button>`).join('');

export function renderFacts(c: Ctx) {
  const modules = new Set(c.labs.map((l) => l.code)).size;
  const sims = new Set(c.labs.filter((l) => l.ph).map((l) => l.ph)).size;
  return [c.labs.length, modules, GRADES.length, sims].map((n, i) => `<div><b>${n}</b><span>${c.u.facts[i]}</span></div>`).join('');
}

export const resultLine = (c: Ctx, n: number) =>
  n === c.labs.length ? fmt(c.u.resAll, { t: n }) : fmt(c.u.resSome, { n, t: c.labs.length });

export const defaultState = (): CState => ({ g: 0, t: '', fav: false, ph: false, q: '', sort: 'curr', favs: new Set() });
