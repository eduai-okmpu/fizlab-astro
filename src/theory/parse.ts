/** Reads the long theory: one entry per lab, the lines in a fixed order. */
export interface Theory { why: string; q: string; a: string; life: string; slip: string }
export interface Entry { kk: Theory; en: Theory; check: string[] }

export function parseTheory(text: string): Record<string, Entry> {
  const out: Record<string, Entry> = {};
  for (const block of text.split(/^@/m).slice(1)) {
    const [slug, ...l] = block.trim().split('\n').map(x => x.trim());
    const at = (k: number): Theory => ({ why: l[k], q: l[2 + k], a: l[4 + k], life: l[6 + k], slip: l[8 + k] });
    if (l.length < 10 || l.length > 11) throw new Error(`theory ${slug}: ${l.length} lines`);
    out[slug] = { kk: at(0), en: at(1), check: (l[10] ?? '').split(';').map(x => x.trim()).filter(Boolean) };
  }
  return out;
}
