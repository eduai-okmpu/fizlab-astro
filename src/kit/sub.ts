/**
 * Lowered indices in plain text. Hints, labels, table heads and drawings are
 * written as ordinary strings: "rп" and "U_m" are shown as r with a lowered п.
 */
const RE = /(?<![A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІіα-ωΑ-Ω_])([A-Za-zα-ωΑ-Ω])(?:_([A-Za-z]{1,3}|[0-9]|[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]{1,5})|([а-яёәғқңөұүһі]{1,5}|[АЖС]))(?![A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі_])/g;

export interface Piece { t: string; low: boolean }

/** The text cut into normal and lowered pieces, or null when nothing is lowered. */
export function pieces(s: string): Piece[] | null {
  const out: Piece[] = [];
  let at = 0;
  for (const m of String(s).matchAll(RE)) {
    const end = m.index + 1;
    out.push({ t: s.slice(at, end), low: false }, { t: m[2] ?? m[3], low: true });
    at = m.index + m[0].length;
  }
  if (!out.length) return null;
  if (at < s.length) out.push({ t: s.slice(at), low: false });
  return out;
}

/** Nodes for the page: strings and <sub>. */
export function lowered(s: string): (Node | string)[] {
  const p = pieces(s);
  if (!p) return [s];
  return p.map((q) => {
    if (!q.low) return q.t;
    const e = document.createElement('sub'); e.textContent = q.t; return e;
  });
}

const DROP: Partial<Record<CanvasTextBaseline, number>> = { middle: 0.3, top: 0.46, hanging: 0.42, bottom: 0.13, ideographic: 0.13 };

/** Teaches a canvas context to draw and measure lowered indices. */
export function indexed<C extends CanvasRenderingContext2D>(c: C): C {
  const draw = c.fillText.bind(c), size = c.measureText.bind(c);
  const small = (font: string) => font.replace(/([\d.]+)px/, (_, n) => `${+n * 0.68}px`);
  const widths = (p: Piece[]) => {
    const font = c.font, low = small(font);
    const w = p.map((q) => { c.font = q.low ? low : font; return size(q.t).width; });
    c.font = font;
    return w;
  };
  c.measureText = (s: string) => {
    const p = pieces(s), m = size(s);
    if (!p) return m;
    const width = widths(p).reduce((a, b) => a + b, 0);
    return new Proxy(m, { get: (o, k) => (k === 'width' ? width : Reflect.get(o, k, o)) });
  };
  c.fillText = (s: string, x: number, y: number, max?: number) => {
    const p = pieces(s);
    if (!p) { if (max === undefined) draw(s, x, y); else draw(s, x, y, max); return; }
    const w = widths(p), all = w.reduce((a, b) => a + b, 0), font = c.font, al = c.textAlign;
    const px = +(/([\d.]+)px/.exec(font)?.[1] ?? 13);
    const dy = px * (DROP[c.textBaseline] ?? 0.2);
    let at = x - (al === 'center' ? all / 2 : al === 'right' || al === 'end' ? all : 0);
    c.textAlign = 'left';
    p.forEach((q, i) => { c.font = q.low ? small(font) : font; draw(q.t, at, q.low ? y + dy : y); at += w[i]; });
    c.font = font; c.textAlign = al;
  };
  return c;
}
