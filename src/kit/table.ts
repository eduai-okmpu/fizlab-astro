import { h } from './dom';
import type { Lang } from './types';

export interface Column<R> { head: string; cell: (r: R, i: number) => string }

/**
 * A results table the student fills by doing runs. "Copy for Excel" puts the
 * rows on the clipboard as tab-separated text, which Excel pastes into cells.
 */
export function resultsTable<R>(o: {
  title: string; empty: string; columns: Column<R>[]; lang: Lang;
  /** Told about every change: the heads and the rows as text. */
  onChange?: (head: string[], rows: string[][]) => void;
  labels: { copy: string; copied: string; clear: string; copyFail: string };
}) {
  const rows: R[] = [];
  const tbody = h('tbody');
  const thead = h('thead', {}, h('tr', {}, ...o.columns.map((c) => h('th', { scope: 'col', text: c.head }))));
  const table = h('table', { class: 'kit-table' }, thead, tbody);
  const note = h('span', { class: 'kit-note', role: 'status' });
  const copyB = h('button', { type: 'button', class: 'kit-btn', text: o.labels.copy });
  const clearB = h('button', { type: 'button', class: 'kit-btn ghost', text: o.labels.clear });
  const el = h('section', { class: 'kit-results' },
    h('div', { class: 'kit-results-head' }, h('h3', { text: o.title }), h('div', { class: 'kit-acts' }, copyB, clearB, note)),
    h('div', { class: 'kit-scroll' }, table),
  );
  const render = () => {
    tbody.replaceChildren();
    if (!rows.length) {
      tbody.append(h('tr', {}, h('td', { colspan: o.columns.length, class: 'kit-empty', text: o.empty })));
    } else {
      rows.forEach((r, i) => tbody.append(h('tr', {}, ...o.columns.map((c) => h('td', { text: c.cell(r, i) })))));
    }
    copyB.disabled = clearB.disabled = !rows.length;
  };
  const tsv = () => [o.columns.map((c) => c.head), ...rows.map((r, i) => o.columns.map((c) => c.cell(r, i)))]
    .map((line) => line.join('\t')).join('\n');
  copyB.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(tsv()); note.textContent = o.labels.copied; }
    catch { note.textContent = o.labels.copyFail; }
    setTimeout(() => (note.textContent = ''), 2500);
  });
  clearB.addEventListener('click', () => { rows.length = 0; render(); change(); });
  const change = () => o.onChange?.(o.columns.map((c) => c.head), rows.map((r, i) => o.columns.map((c) => c.cell(r, i))));
  render();
  return { el, rows, add(r: R) { rows.push(r); render(); change(); }, tsv };
}
