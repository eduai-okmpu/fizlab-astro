import { h, newId } from './dom';
import { num, clamp } from './format';
import { forHand } from './device';
import { lowered } from './sub';
import type { Lang } from './types';

export interface Slider {
  el: HTMLElement;
  value: number;
  set(v: number, silent?: boolean): void;
  setDisabled(d: boolean): void;
}

/**
 * A labelled slider with a number box beside it. Both stay in step; the
 * number box accepts a decimal comma.
 */
export function slider(o: {
  label: string; unit: string; min: number; max: number; step: number; value: number;
  lang: Lang; digits?: number; onInput: (v: number) => void;
}): Slider {
  const id = newId('s');
  const digits = o.digits ?? (o.step < 1 ? 1 : 0);
  const range = h('input', { type: 'range', id, min: o.min, max: o.max, step: o.step, value: o.value });
  const box = h('input', { type: 'text', inputmode: 'decimal', class: 'kit-num', 'aria-label': o.label, value: num(o.value, digits, o.lang) });
  /* one step at a time under a finger; holding it down runs on */
  const stepper = (text: string, dir: 1 | -1) => {
    const b = h('button', { type: 'button', class: 'kit-step', tabindex: '-1', 'aria-label': `${o.label} ${text}`, text });
    let timer = 0, n = 0; const go = () => { const was = api.value; api.set(api.value + dir * o.step * (n > 45 ? 10 : n > 18 ? 4 : 1)); n++; if (api.value !== was) range.dispatchEvent(new Event('kit-tick', { bubbles: true })); };
    const stop = () => { clearTimeout(timer); timer = 0; };
    b.addEventListener('pointerdown', (e) => { if (range.disabled || e.button) return; n = 0; held = false; const run = () => { held = true; go(); timer = window.setTimeout(run, 70); }; timer = window.setTimeout(run, 420); });
    let held = false;
    b.addEventListener('click', () => { stop(); if (!held && !range.disabled) { n = 0; go(); } held = false; });
    for (const e of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(e, stop);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    return b;
  };
  const el = h('div', { class: 'kit-field kit-has-slider' },
    h('label', { for: id }, o.label),
    h('div', { class: 'kit-slider' }, stepper('−', -1), range, stepper('+', 1), h('span', { class: 'kit-boxwrap' }, box, h('span', { class: 'kit-unit' }, o.unit))),
  );
  const api: Slider = {
    el, value: o.value,
    set(v, silent) {
      v = clamp(Math.round(v / o.step) * o.step, o.min, o.max);
      v = Number(v.toFixed(6));
      api.value = v;
      range.value = String(v);
      box.value = num(v, digits, o.lang);
      if (!silent) o.onInput(v);
    },
    setDisabled(d) { range.disabled = d; box.disabled = d; el.classList.toggle('is-off', d); },
  };
  range.addEventListener('input', () => api.set(Number(range.value)));
  const commit = () => {
    const v = Number(box.value.replace(',', '.').replace('−', '-'));
    Number.isFinite(v) && box.value.trim() !== '' ? api.set(v) : api.set(api.value, true);
  };
  box.addEventListener('change', commit);
  box.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); commit(); } });
  return api;
}

export interface Select<T extends string> {
  el: HTMLElement;
  value: T;
  setDisabled(d: boolean): void;
}

export function select<T extends string>(o: {
  label: string; options: { value: T; text: string }[]; value: T; onChange: (v: T) => void;
}): Select<T> {
  const id = newId('c');
  const sel = h('select', { id }, ...o.options.map((op) => h('option', { value: op.value, text: op.text })));
  sel.value = o.value;
  const el = h('div', { class: 'kit-field' }, h('label', { for: id }, o.label), sel);
  const api: Select<T> = {
    el, value: o.value,
    setDisabled(d) { sel.disabled = d; el.classList.toggle('is-off', d); },
  };
  sel.addEventListener('change', () => { api.value = sel.value as T; o.onChange(api.value); });
  return api;
}

export function button(text: string, onClick: () => void, cls = ''): HTMLButtonElement {
  const b = h('button', { type: 'button', class: `kit-btn ${cls}`.trim(), text });
  b.addEventListener('click', onClick);
  return b;
}

/** A polite live region: screen readers hear short status lines. */
export function status(): { el: HTMLElement; say(text: string): void } {
  const el = h('p', { class: 'kit-status', role: 'status', 'aria-live': 'polite' });
  return { el, say(text) { el.replaceChildren(...lowered(forHand(text))); } };
}
