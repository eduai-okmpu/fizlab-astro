import { lowered } from './sub';

/** A tiny element helper so labs do not need a UI framework. */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number | boolean | undefined> = {},
  ...kids: (Node | string | null | undefined | false)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k === 'class') el.className = String(v);
    else if (k === 'text') el.append(...lowered(String(v)));
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const k of kids) if (k) typeof k === 'string' ? el.append(...lowered(k)) : el.append(k);
  return el;
}

let uid = 0;
export const newId = (p = 'k') => `${p}${++uid}`;

export const reducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
