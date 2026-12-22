/**
 * Assignments without a server: the whole task travels inside its link (or QR code), and the
 * pupil's own records stay in the pupil's browser until they send the report.
 */
export interface Task { /** id */ i: string; /** title */ t: string; /** class */ c?: string; /** due date, yyyy-mm-dd */ d?: string; /** note */ n?: string; /** teacher */ a?: string; /** measurements needed in each lab */ r: number; /** lab ids */ l: string[] }
export interface Saved { head: string[]; rows: string[][]; at: number }

export function encodeTask(t: Task): string {
  const parts = [t.i, t.t, t.c ?? '', t.d ?? '', t.a ?? '', String(t.r), t.l.join(','), t.n ?? ''].map((s) => s.replace(/~/g, '-')).join('~');
  let b = ''; for (const c of new TextEncoder().encode(parts)) b += String.fromCharCode(c);
  return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decodeTask(s: string): Task | null {
  try {
    const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')), u = Uint8Array.from(b, (c) => c.charCodeAt(0));
    const [i, t, c, d, a, r, l, ...n] = new TextDecoder('utf-8', { fatal: true }).decode(u).split('~');
    const ids = l.split(',').filter((x) => /^\d{1,2}-\d+[a-f]?-\d+$/.test(x)).slice(0, 30);
    if (!i || !ids.length) return null;
    return { i, t: t.slice(0, 120), c: c.slice(0, 40), d: /^\d{4}-\d\d-\d\d$/.test(d) ? d : '', a: a.slice(0, 80), r: Math.max(1, Math.min(20, Number(r) || 3)), l: ids, n: n.join('~').slice(0, 600) };
  } catch { return null; }
}
export const readSaved = (slug: string, lang: string): Saved | null => { try { return JSON.parse(localStorage.getItem(`fl-rec-${slug}-${lang}`) ?? 'null'); } catch { return null; } };
export const writeSaved = (slug: string, lang: string, v: Saved | null) => { try { v ? localStorage.setItem(`fl-rec-${slug}-${lang}`, JSON.stringify(v)) : localStorage.removeItem(`fl-rec-${slug}-${lang}`); } catch { /* private mode */ } };
export const readConclusion = (slug: string, lang: string): string => { try { return localStorage.getItem(`fl-concl-${slug}-${lang}`) ?? ''; } catch { return ''; } };
