/**
 * The common frame of a lab page: the worksheet (aim, equipment, theory,
 * procedure), the experiment itself, and the conclusion with questions.
 * A lab only writes its own physics, picture and controls:
 *
 *   export default defineLab({ sheet: { kk, en }, mount(c) { … } });
 */
import { h } from './dom';
import { rich } from './math';
import { num } from './format';
import { createStage, type Stage } from './stage';
import { slider, select, button, status, type Slider, type Select } from './controls';
import { resultsTable, type Column } from './table';
import { lineChart } from './chart';
import { startLoop } from './loop';
import type { Lang, LabModule, MountOptions } from './types';

/** The written part of a lab. Strings may hold $…$ formulas (see math.ts). */
export interface Sheet {
  aim: string;
  equipment: string[];
  theory: string[];
  steps: string[];
  questions: string[];
}

const WORDS = {
  kk: {
    aim: 'Жұмыстың мақсаты', equipment: 'Құрал-жабдықтар', theory: 'Қысқаша теория', steps: 'Жұмыс барысы',
    work: 'Тәжірибе', results: 'Нәтижелер кестесі', empty: 'Өлшеу нәтижелері осында жазылады',
    copy: 'Excel-ге көшіру', copied: 'Көшірілді', clear: 'Тазалау', copyFail: 'Көшіру болмады: кестені белгілеп, Ctrl+C басыңыз',
    chart: 'График', concl: 'Қорытынды және сұрақтар', yours: 'Қорытындыңыз', placeholder: 'Өлшеулерден не байқадыңыз? Қорытындыңызды осында жазыңыз. Ол осы браузерде сақталады.',
    record: 'Кестеге жазу', reset: 'Қайта бастау', start: 'Бастау', stop: 'Тоқтату',
    full: 'Толық экран', v3: '3D зертхана', v2: 'Сызба мен шкалалар', near: 'Жақындату', far: 'Жалпы көрініс', exitFull: 'Толық экраннан шығу', rotate: 'Суретті үлкейту үшін телефонды көлденеңінен ұстаңыз.',
  },
  en: {
    aim: 'Aim', equipment: 'Equipment', theory: 'Theory in brief', steps: 'Procedure',
    work: 'Experiment', results: 'Results table', empty: 'Your measurements are recorded here',
    copy: 'Copy for Excel', copied: 'Copied', clear: 'Clear', copyFail: 'Copy failed: select the table and press Ctrl+C',
    chart: 'Graph', concl: 'Conclusion and questions', yours: 'Your conclusion', placeholder: 'What did your measurements show? Write your conclusion here. It is saved in this browser.',
    record: 'Record in the table', reset: 'Start again', start: 'Start', stop: 'Stop',
    full: 'Full screen', v3: '3D lab', v2: 'Diagram and scales', near: 'Closer', far: 'Whole room', exitFull: 'Exit full screen', rotate: 'Turn your phone sideways for a bigger picture.',
  },
} as const;
export type Words = (typeof WORDS)['en'];

export interface Ctx {
  lang: Lang;
  /** Words every lab shares (buttons, headings). */
  w: Words;
  /** Pick the Kazakh or English variant. */
  t<T>(kk: T, en: T): T;
  /** Number with a decimal comma in Kazakh. */
  n(v: number, digits?: number): string;
  root: HTMLElement;
  /** The "Experiment" section: put the stage and controls here. */
  work: HTMLElement;
  stage(w: number, h: number, label: string): Stage;
  msg: { el: HTMLElement; say(text: string): void };
  group(title: string, ...kids: (Node | null | false)[]): HTMLElement;
  panel(...groups: HTMLElement[]): HTMLElement;
  acts(...kids: (Node | null | false)[]): HTMLElement;
  slider(o: { label: string; unit: string; min: number; max: number; step: number; value: number; digits?: number; onInput: (v: number) => void }): Slider;
  select<T extends string>(o: { label: string; options: { value: T; text: string }[]; value: T; onChange: (v: T) => void }): Select<T>;
  button(text: string, onClick: () => void, cls?: string): HTMLButtonElement;
  /** A number box the student types a reading into. */
  entry(o: { label: string; unit: string; width?: string }): { el: HTMLElement; read(): number | null; clear(): void; focus(): void };
  table<R>(columns: Column<R>[], title?: string): ReturnType<typeof resultsTable<R>>;
  chart(o: { title?: string; xLabel: string; yLabel: string; x: [number, number]; y: [number, number]; autoX?: boolean; autoY?: boolean; legend?: boolean }): ReturnType<typeof lineChart>;
  /** A short line under a control, e.g. a computed value. */
  note(text?: string): { el: HTMLElement; set(text: string | Node): void };
  loop(fn: (dt: number, t: number) => void): void;
  /** Shows the lab's 3D scene (src/scenes) driven by the state this returns; the drawing stays one tap away. */
  view3d(get: () => Record<string, unknown>): void;
  onDestroy(fn: () => void): void;
  alive(): boolean;
  result(values: Record<string, number | string>): void;
}

function sheetEl(s: Sheet, w: Words): HTMLElement {
  const list = (items: string[], ordered = false) => {
    const l = h(ordered ? 'ol' : 'ul');
    for (const it of items) { const li = h('li'); li.append(rich(it)); l.append(li); }
    return l;
  };
  const para = (t: string) => { const p = h('p'); p.append(rich(t)); return p; };
  const theory = h('div', { class: 'kit-theory' });
  for (const t of s.theory) theory.append(para(t));
  return h('section', { class: 'kit-sheet' },
    h('div', { class: 'kit-sheet-a' },
      h('div', {}, h('h3', { text: w.aim }), para(s.aim)),
      h('div', {}, h('h3', { text: w.equipment }), list(s.equipment)),
    ),
    h('div', { class: 'kit-sheet-b' }, h('h3', { text: w.theory }), theory),
    h('details', { class: 'kit-steps', open: true }, h('summary', {}, h('h3', { text: w.steps })), list(s.steps, true)),
  );
}

function conclusionEl(s: Sheet, w: Words, key: string): HTMLElement {
  const ol = h('ol');
  for (const q of s.questions) { const li = h('li'); li.append(rich(q)); ol.append(li); }
  const id = `concl-${key}`;
  const ta = h('textarea', { id, rows: 4, placeholder: w.placeholder });
  try { ta.value = localStorage.getItem(`fl-concl-${key}`) ?? ''; } catch { /* private mode */ }
  ta.addEventListener('input', () => { try { localStorage.setItem(`fl-concl-${key}`, ta.value); } catch { /* ignore */ } });
  return h('section', { class: 'kit-concl' }, h('h3', { text: w.concl }), ol, h('label', { for: id, text: w.yours }), ta);
}

/** A button that shows the experiment full screen (a projector, a phone held sideways). */
function fullscreen(el: HTMLElement, w: Words) {
  const btn = button(w.full, () => toggle(), 'ghost kit-full');
  btn.setAttribute('aria-pressed', 'false');
  const hint = h('p', { class: 'kit-rotate', text: w.rotate });
  const native = () => document.fullscreenElement === el;
  const paint = () => {
    const on = native() || el.classList.contains('is-full');
    btn.textContent = on ? w.exitFull : w.full;
    btn.setAttribute('aria-pressed', String(on));
    document.documentElement.classList.toggle('kit-noscroll', el.classList.contains('is-full'));
  };
  const toggle = () => {
    if (native()) { document.exitFullscreen?.().catch(() => {}); return; }
    if (el.classList.contains('is-full')) { el.classList.remove('is-full'); paint(); return; }
    const req = el.requestFullscreen?.bind(el);
    const fallback = () => { el.classList.add('is-full'); paint(); };
    if (!req) { fallback(); return; }
    req().then(() => {
      const o = (screen as unknown as { orientation?: { lock?: (m: string) => Promise<void> } }).orientation;
      o?.lock?.('landscape').catch(() => {});
    }).catch(fallback);
  };
  const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && el.classList.contains('is-full')) { el.classList.remove('is-full'); paint(); } };
  document.addEventListener('fullscreenchange', paint);
  document.addEventListener('keydown', key);
  return {
    btn, hint,
    destroy() {
      document.removeEventListener('fullscreenchange', paint);
      document.removeEventListener('keydown', key);
      document.documentElement.classList.remove('kit-noscroll');
    },
  };
}

/** The 3D room above the drawing, with a switch between the two. Without WebGL only the drawing is shown. */
function mount3d(work: HTMLElement, w: Words, slug: string, lang: Lang, get: () => Record<string, unknown>): () => void {
  const drawing = work.querySelector<HTMLElement>('.kit-canvas');
  if (!drawing) return () => {};
  const host = h('div', { class: 'k3' }), wait = h('div', { class: 'k3-wait' });
  let room: { zoom(on: boolean): void; destroy(): void } | null = null, gone = false, on3d = true, close = false;
  const show = (v: boolean) => { on3d = v; host.hidden = !v; drawing.hidden = v; a.setAttribute('aria-pressed', String(v)); b.setAttribute('aria-pressed', String(!v)); z.hidden = !v; };
  const a = button(w.v3, () => show(true), 'tab'), b = button(w.v2, () => show(false), 'tab');
  const z = button(w.near, () => { close = !close; room?.zoom(close); z.textContent = close ? w.far : w.near; }, 'tab');
  const bar = h('div', { class: 'k3-bar' }, h('div', { class: 'k3-tabs' }, a, b), z);
  drawing.before(bar, host); host.append(wait); show(on3d);
  const fail = () => { bar.remove(); host.remove(); drawing.hidden = false; };
  import('../scenes').then(async (m) => {
    const build = await m.sceneFor(slug);
    if (gone) return;
    if (!build) { fail(); return; }
    const { createRoom } = await import('../kit3d/room');
    if (gone) return;
    const r = await createRoom(host, build, get, { lang, label: drawing.getAttribute('aria-label') ?? '', t: (kk: string, en: string) => (lang === 'kk' ? kk : en), n: (v: number, d = 1) => num(v, d, lang) });
    wait.remove();
    if (gone) { r.destroy(); return; }
    room = r;
  }).catch((e) => { console.error(e); fail(); });
  return () => { gone = true; room?.destroy(); };
}

export function defineLab(def: { sheet: Record<Lang, Sheet>; mount(c: Ctx): void }): LabModule {
  let cleanups: (() => void)[] = [];
  let alive = false;
  return {
    mount(el: HTMLElement, opts: MountOptions) {
      const lang = opts.lang;
      const w: Words = WORDS[lang];
      const sheet = def.sheet[lang];
      alive = true; cleanups = [];
      el.classList.add('is-live');
      const root = h('div', { class: 'kit-lab' });
      el.replaceChildren(root);
      const paper = sheetEl(sheet, w);
      const work = h('section', { class: 'kit-work' });
      const full = fullscreen(work, w);
      work.append(h('div', { class: 'kit-work-top' }, h('h3', { class: 'kit-work-h', text: w.work }), full.btn), full.hint);
      cleanups.push(full.destroy);
      root.append(work, paper);
      const msg = status();
      const c: Ctx = {
        lang, w, root, work, msg,
        t: (kk, en) => (lang === 'kk' ? kk : en),
        n: (v, d = 1) => num(v, d, lang),
        stage(W, H, label) {
          const st = createStage(work, W, H, label);
          work.append(msg.el);
          cleanups.push(st.destroy);
          return st;
        },
        group: (title, ...kids) => h('div', { class: 'kit-group' }, title ? h('h3', { text: title }) : null, ...kids),
        panel(...groups) { const p = h('div', { class: 'kit-panel' }, ...groups); work.append(p); return p; },
        acts(...kids) { const a = h('div', { class: 'kit-acts' }, ...kids); return a; },
        slider: (o) => slider({ ...o, lang }),
        select: (o) => select(o),
        button: (t, f, cls) => button(t, f, cls),
        entry(o) {
          const id = `e${Math.random().toString(36).slice(2, 8)}`;
          const box = h('input', { id, type: 'text', inputmode: 'decimal', class: 'kit-num', style: o.width ? `width:${o.width}` : undefined, autocomplete: 'off' });
          const el = h('div', { class: 'kit-field' }, h('label', { for: id, text: o.label }), h('span', { class: 'kit-boxwrap' }, box, h('span', { class: 'kit-unit', text: o.unit })));
          return {
            el,
            read() { const v = Number(box.value.trim().replace(',', '.').replace('−', '-')); return box.value.trim() !== '' && Number.isFinite(v) ? v : null; },
            clear() { box.value = ''; },
            focus() { box.focus(); },
          };
        },
        table(columns, title) {
          const t = resultsTable({ title: title ?? w.results, empty: w.empty, lang, columns, labels: { copy: w.copy, copied: w.copied, clear: w.clear, copyFail: w.copyFail } });
          root.append(t.el);
          return t;
        },
        chart(o) {
          const box = h('section', { class: 'kit-group' }, h('h3', { text: o.title ?? w.chart }));
          root.append(box);
          const ch = lineChart(box, { label: o.title ?? w.chart, lang, ...o });
          cleanups.push(ch.destroy);
          return ch;
        },
        note(text = '') {
          const p = h('p', { class: 'kit-readout' });
          p.append(rich(text));
          return { el: p, set(t) { p.replaceChildren(typeof t === 'string' ? rich(t) : t); } };
        },
        loop(fn) { cleanups.push(startLoop(fn)); },
        view3d(get) { cleanups.push(mount3d(work, w, el.dataset.slug ?? '', lang, get)); },
        onDestroy(fn) { cleanups.push(fn); },
        alive: () => alive,
        result(values) { opts.onResult?.({ values }); },
      };
      def.mount(c);
      if (!msg.el.isConnected) work.append(msg.el);
      root.append(conclusionEl(sheet, w, `${el.dataset.slug ?? 'lab'}-${lang}`));
    },
    destroy() {
      alive = false;
      for (const f of cleanups.splice(0)) { try { f(); } catch { /* already gone */ } }
    },
  };
}

/** Rounds to a "reading": the nearest division of an instrument. */
export const toDivision = (v: number, div: number) => Math.round(v / div) * div;

/** Random number in [a, b], rounded to `step`. */
export const rand = (a: number, b: number, step = 0) => {
  const v = a + Math.random() * (b - a);
  return step ? Math.round(v / step) * step : v;
};
