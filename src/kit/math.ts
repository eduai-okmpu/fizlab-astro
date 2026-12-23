/**
 * Formulas as MathML, written in a tiny plain-text syntax, so fractions are
 * always stacked (never "m/V" on one line) and no math library is needed.
 * Browsers draw MathML natively.
 *
 *   fx('ρ = m/V')               ρ = m over V
 *   fx('η = {A_п}/{A_т}·100%')   braces group a numerator or denominator
 *   fx('E_k = {mv^2}/2')         ^ and _ add a superscript or subscript
 *   fx('T = 2π√{l/g}')           √{…} is a square root
 *   fx('"const"')                quotes give upright text; "sin", "ln" … get a thin gap
 *
 * Latin and Greek letters become italic variables; a run of Cyrillic letters
 * (a word such as "пайд") stays upright as one name.
 */
const NS = 'http://www.w3.org/1998/Math/MathML';
const el = (tag: string, ...kids: (Element | string)[]): Element => {
  const e = document.createElementNS(NS, tag);
  for (const k of kids) typeof k === 'string' ? (e.textContent = k) : e.append(k);
  return e;
};

const OPS = '=+−-·×()[]%≈<>≤≥→⇒:;|!∙⋅∼~';
const isLetter = (c: string) => /[A-Za-zα-ωΑ-Ωϑφ]/.test(c);
const isCyr = (c: string) => /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/.test(c);
const isDigit = (c: string) => /[0-9]/.test(c);

class Parser {
  i = 0;
  constructor(private s: string) {}
  peek() { return this.s[this.i]; }

  /** A sequence of atoms until the end or a closing brace. */
  seq(): Element[] {
    const out: Element[] = [];
    while (this.i < this.s.length && this.peek() !== '}') {
      const c = this.peek();
      if (c === ' ') { this.i++; continue; }
      if (c === '/') {
        this.i++;
        const num = out.pop() ?? el('mrow');
        let den = this.atom() ?? el('mrow');
        while (this.peek() === '_' || this.peek() === '^') { // a/b_1^2: the index belongs to the denominator
          const sub = this.peek() === '_'; this.i++; const q = this.atom() ?? el('mrow');
          if (sub && this.peek() === '^') { this.i++; den = el('msubsup', den, q, this.atom() ?? el('mrow')); } else den = el(sub ? 'msub' : 'msup', den, q);
        }
        out.push(el('mfrac', num, den));
        continue;
      }
      if (c === '_' || c === '^') {
        const base = out.pop() ?? el('mrow');
        this.i++;
        const a = this.atom() ?? el('mrow');
        if (c === '_' && this.peek() === '^') { this.i++; out.push(el('msubsup', base, a, this.atom() ?? el('mrow'))); }
        else out.push(el(c === '_' ? 'msub' : 'msup', base, a));
        continue;
      }
      const a = this.atom();
      if (a) out.push(a);
    }
    return out;
  }

  atom(): Element | null {
    while (this.peek() === ' ') this.i++;
    const c = this.peek();
    if (c === undefined) return null;
    if (c === '{') {
      this.i++;
      const kids = this.seq();
      if (this.peek() === '}') this.i++;
      return kids.length === 1 ? kids[0] : el('mrow', ...kids);
    }
    const fn = /[A-Za-z]/.test(this.s[this.i - 1] ?? '') ? null : /^(sin|cos|tg|ctg|ln|lg)(?![A-Za-z])/.exec(this.s.slice(this.i));
    if (fn) { // a bare function name stands upright, with a thin gap
      this.i += fn[0].length;
      return el('mtext', (this.s[this.i - fn[0].length - 1] === ' ' ? '\u2009' : '') + fn[0] + (this.peek() === ' ' ? '\u2009' : ''));
    }
    if (this.s.startsWith('vec ', this.i)) {
      this.i += 4;
      return el('mover', this.atom() ?? el('mrow'), el('mo', '→'));
    }
    if (c === '√') {
      this.i++;
      const a = this.atom() ?? el('mrow');
      return el('msqrt', a);
    }
    if (c === '"') {
      // a space before the opening quote means a unit after a number: keep a gap
      const gap = this.i > 0 && this.s[this.i - 1] === ' ' ? '\u2009' : '';
      const j = this.s.indexOf('"', this.i + 1);
      const text = this.s.slice(this.i + 1, j < 0 ? undefined : j);
      const before = this.s[this.i - 1] ?? '';
      this.i = j < 0 ? this.s.length : j + 1;
      // a function name keeps a thin gap on both sides: g sin α, not gsinα
      if (/^(sin|cos|tan|tg|ctg|ln|lg)$/.test(text)) return el('mtext', (gap || /[A-Za-zα-ωΑ-Ω0-9})]/.test(before) ? '\u2009' : '') + text + (this.peek() === ' ' ? '\u2009' : ''));
      return el('mtext', gap + text);
    }
    if (isDigit(c)) {
      let j = this.i;
      while (j < this.s.length && (isDigit(this.s[j]) || ((this.s[j] === ',' || this.s[j] === '.') && isDigit(this.s[j + 1] ?? '')))) j++;
      // 27 000 is one number: keep its groups of three together with a thin space
      if (!/[.,]/.test(this.s.slice(this.i, j))) while (/^ \d{3}(?!\d)/.test(this.s.slice(j, j + 5))) j += 4;
      const t = this.s.slice(this.i, j).replace(/ /g, '\u2009'); this.i = j;
      return el('mn', t);
    }
    if (isCyr(c)) {
      let j = this.i;
      while (j < this.s.length && (isCyr(this.s[j]) || this.s[j] === '.')) j++;
      const t = this.s.slice(this.i, j); this.i = j;
      const m = el('mi', t); m.setAttribute('mathvariant', 'normal');
      return m;
    }
    if (isLetter(c)) {
      this.i++;
      const m = el('mi', c);
      if (/[ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ]/.test(c)) m.setAttribute('mathvariant', 'normal');
      return m;
    }
    this.i++;
    if (c === '-') {
      // a sign (after "=", a bracket, a comma or at the start) sits close to its number
      const m = el('mo', '−'), prev = this.s.slice(0, this.i - 1).trimEnd().slice(-1);
      if (!prev || '=([{,;<>≤≥≈·/'.includes(prev)) { m.setAttribute('form', 'prefix'); m.setAttribute('lspace', '0'); m.setAttribute('rspace', '0'); }
      return m;
    }
    if (c === '*') return el('mo', '·');
    if (c === ',') { const m = el('mo', ','); if (this.peek() === ' ') m.setAttribute('rspace', '0.7em'); return m; }
    if (OPS.includes(c) || c === 'π') return c === 'π' ? el('mi', 'π') : el('mo', c);
    return el('mi', c);
  }
}

/** One formula as a <math> element. */
export function fx(src: string, block = false): Element {
  const p = new Parser(src);
  const kids = p.seq();
  const m = el('math', el('mrow', ...kids));
  if (block) m.setAttribute('display', 'block');
  m.setAttribute('aria-label', src.replace(/[{}"]/g, ''));
  return m;
}

/** Text with $…$ inline formulas and $$…$$ display formulas. */
export function rich(text: string): DocumentFragment {
  const f = document.createDocumentFragment();
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/);
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    if (part.startsWith('$$')) f.append(fx(part.slice(2, -2), true));
    else if (part.startsWith('$')) {
      // a bracket before the formula and a full stop after it stay on its line
      const tail = /^[.,:;!?)»”″%]+/.exec(parts[i + 1] ?? '')?.[0] ?? '';
      if (tail) parts[i + 1] = parts[i + 1].slice(tail.length);
      const last = f.lastChild, open = last?.nodeType === 3 && /[(«“]$/.test(last.textContent!) ? last.textContent!.slice(-1) : '';
      if (open) last!.textContent = last!.textContent!.slice(0, -1);
      if (!tail && !open) { f.append(fx(part.slice(1, -1))); continue; }
      const keep = document.createElement('span'); keep.className = 'kit-keep';
      keep.append(open, fx(part.slice(1, -1)), tail); f.append(keep);
    } else f.append(part);
  }
  return f;
}
