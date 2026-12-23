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
import { S as Snd, armSound, onSound, setSound, soundOn } from './sound';
import { labSounds } from './soundtrack';
import { onReal, realOn, reseed, setReal } from './real';
import { decodeTask, readSaved, writeSaved } from './task';
import { buzz, forHand, isTouch, onDevice, watchDevice } from './device';
import type { Theory } from '../theory/parse';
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
    aim: 'Жұмыстың мақсаты', equipment: 'Құрал-жабдықтар', theory: 'Теория', why: 'Мәні неде', sample: 'Есеп мысалы', solve: 'Шешуін көрсету', life: 'Өмірде қайда кездеседі', slip: 'Жиі кететін қате', steps: 'Жұмыс барысы',
    work: 'Тәжірибе', results: 'Нәтижелер кестесі', empty: 'Өлшеу нәтижелері осында жазылады',
    copy: 'Excel-ге көшіру', copied: 'Көшірілді', clear: 'Тазалау', copyFail: 'Көшіру болмады: кестені белгілеп, Ctrl+C басыңыз',
    chart: 'График', concl: 'Қорытынды және сұрақтар', yours: 'Қорытындыңыз', placeholder: 'Өлшеулерден не байқадыңыз? Қорытындыңызды осында жазыңыз. Ол осы браузерде сақталады.',
    record: 'Кестеге жазу', reset: 'Қайта бастау', start: 'Бастау', stop: 'Тоқтату',
    full: 'Толық экран', v3: '3D зертхана', v2: 'Сызба мен шкалалар', near: 'Жақындату', far: 'Жалпы көрініс', home: 'Бастапқы көрініс', sndOn: 'Дыбыс қосулы', sndOff: 'Дыбыс өшірулі',
    tipTouch: 'Бір саусақпен бұрыңыз. Екі саусақпен үлкейтіңіз. Екі рет түртсеңіз, жақындайды.', tipMouse: 'Тінтуірмен бұрыңыз. Ctrl + дөңгелек үлкейтеді. Екі рет бассаңыз, жақындайды.', tipParts: 'Шеңбері бар бөлікті ұстап жылжытуға болады.', tipOk: 'Түсінікті', names: 'Бөлшек атаулары', unseen: 'Көрінбейтінді көрсету', real: 'Аспап қателігі', give: 'Тапсырма беру',
    realOn: 'Аспап қателігі қосулы: көрсеткіштер нақты өлшеудегідей шамамен 1 %-ға дейін ауытқиды. Бірнеше рет өлшеп, орташа мәнін табыңыз.', nameTip: 'Бөлшекті бір рет түртсеңіз, оның аты шығады.', task: 'Тапсырма', back: 'Тапсырмаға оралу', recs: (n: number, m: number) => `Өлшеулер: ${n} / ${m}`, exitFull: 'Толық экраннан шығу', rotate: 'Суретті үлкейту үшін телефонды көлденеңінен ұстаңыз.',
  },
  en: {
    aim: 'Aim', equipment: 'Equipment', theory: 'Theory', why: 'What it means', sample: 'Worked example', solve: 'Show the solution', life: 'Where you meet it', slip: 'Common mistake', steps: 'Procedure',
    work: 'Experiment', results: 'Results table', empty: 'Your measurements are recorded here',
    copy: 'Copy for Excel', copied: 'Copied', clear: 'Clear', copyFail: 'Copy failed: select the table and press Ctrl+C',
    chart: 'Graph', concl: 'Conclusion and questions', yours: 'Your conclusion', placeholder: 'What did your measurements show? Write your conclusion here. It is saved in this browser.',
    record: 'Record in the table', reset: 'Start again', start: 'Start', stop: 'Stop',
    full: 'Full screen', v3: '3D lab', v2: 'Diagram and scales', near: 'Closer', far: 'Whole room', home: 'Reset the view', sndOn: 'Sound is on', sndOff: 'Sound is off',
    tipTouch: 'Turn it with one finger. Pinch with two to zoom. Double-tap to move closer.', tipMouse: 'Drag to turn it. Ctrl + wheel zooms. Double-click to move closer.', tipParts: 'Parts marked with a ring can be moved.', tipOk: 'Got it', names: 'Names of parts', unseen: 'Show the invisible', real: 'Instrument error', give: 'Set as a task',
    realOn: 'Instrument error is on: readings are off by up to about 1 %, as in real measurements. Measure several times and find the mean.', nameTip: 'Tap a part to see its name.', task: 'Task', back: 'Back to the task', recs: (n: number, m: number) => `Measurements: ${n} of ${m}`, exitFull: 'Exit full screen', rotate: 'Turn your phone sideways for a bigger picture.',
  },
} as const;
type En = (typeof WORDS)['en'];
export type Words = { readonly [K in keyof En]: En[K] extends string ? string : En[K] };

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

/** The long part of the theory, put into the page at build time (src/theory). */
function longTheory(): Theory | null {
  try { return JSON.parse(document.getElementById('fz-theory')?.textContent ?? 'null'); } catch { return null; }
}

function sheetEl(s0: Sheet, w: Words): HTMLElement {
  const s: Sheet = { ...s0, steps: s0.steps.map(forHand) };
  const list = (items: string[], ordered = false) => {
    const l = h(ordered ? 'ol' : 'ul');
    for (const it of items) { const li = h('li'); li.append(rich(it)); l.append(li); }
    return l;
  };
  const para = (t: string) => { const p = h('p'); p.append(rich(t)); return p; };
  const theory = h('div', { class: 'kit-theory' });
  for (const t of s.theory) theory.append(para(t));
  const cell = (title: string, ...kids: Node[]) => h('div', {}, h('h4', { text: title }), ...kids);
  const m = longTheory();
  const more = m && h('div', { class: 'kit-more' },
    cell(w.why, para(m.why)), cell(w.sample, para(m.q), h('details', { class: 'kit-solve' }, h('summary', { text: w.solve }), para(m.a))),
    cell(w.life, para(m.life)), cell(w.slip, para(m.slip)));
  return h('section', { class: 'kit-sheet' },
    h('div', { class: 'kit-sheet-a' },
      h('div', {}, h('h3', { text: w.aim }), para(s.aim)),
      h('div', {}, h('h3', { text: w.equipment }), list(s.equipment)),
    ),
    h('div', { class: 'kit-sheet-b' }, h('h3', { text: w.theory }), theory),
    more,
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

const ICON = {
  near: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7.5 10.5h6M10.5 7.5v6"/>',
  far: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7.5 10.5h6"/>',
  home: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 3.5V8h4.5"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  exit: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  on: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',
  off: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
} as const;
const icon = (b: HTMLElement, id: keyof typeof ICON, label: string) => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[id]}</svg>`; b.setAttribute('aria-label', label); b.title = label; };

/** The speaker button; the choice is remembered. */
function soundButton(w: Words): { el: HTMLElement; destroy: () => void } {
  const el = button('', () => { setSound(!soundOn()); if (soundOn()) setTimeout(() => Snd.good(.7), 60); }, 'k3-snd');
  const paint = () => { icon(el, soundOn() ? 'on' : 'off', soundOn() ? w.sndOn : w.sndOff); el.classList.toggle('is-muted', !soundOn()); };
  paint(); return { el, destroy: onSound(paint) };
}

/** Labs with nothing to misread: counting, reasoning, models of the sky and the atom. */
const EXACT = new Set('10-4b-1 11-1c-4 11-3a-1 11-3b-1 11-3c-6 7-2-3 7-2-4 7-2-7 8-6-3 8-6-5 9-1a-3 9-1b-5 9-2a-8 9-3b-11 9-4a-1 9-4a-3 7-1-1 7-1-2 7-1-3 7-3-2 8-1-6 8-1-7 8-2-5 9-1b-1 9-4b-2 7-3-5 7-3-1 9-1a-5 9-1a-8 9-4b-3 9-4b-7 9-4b-4 9-4c-2 11-3c-2 11-3c-4 11-3b-2 11-3b-6 10-2a-2 10-2a-3 10-2a-1 10-3a-3 8-7-3 8-7-4 8-7-5 7-8-5 8-4-1 8-4-2 8-4-3 9-3b-6 9-3b-7 7-7-2 7-9-1 8-3-3 8-1-8'.split(' '));
const hasError = (slug: string) => !EXACT.has(slug) && !/^(7-10|9-1b|11-4|11-2c)-/.test(slug);

/** The 3D room above the drawing, with a switch between the two. Without WebGL only the drawing is shown. */
function mount3d(work: HTMLElement, w: Words, slug: string, lang: Lang, get: () => Record<string, unknown>, full: HTMLButtonElement): () => void {
  const drawing = work.querySelector<HTMLElement>('.kit-canvas');
  if (!drawing) return () => {};
  const host = h('div', { class: 'k3' }), wait = h('div', { class: 'k3-wait' });
  let room: { zoom(on: boolean): void; home(): void; destroy(): void; parts: boolean; names(on: boolean): void; unseen: ((on: boolean) => void) | null; note(): string } | null = null, gone = false, on3d = true, close = false;
  const show = (v: boolean) => { on3d = v; host.hidden = !v; for (const q of [nameB, eyeB]) q.disabled = !v; if (!v) work.querySelector('.k3-tip')?.remove(); drawing.hidden = v; a.setAttribute('aria-pressed', String(v)); b.setAttribute('aria-pressed', String(!v)); };
  const a = button(w.v3, () => show(true), 'tab'), b = button(w.v2, () => show(false), 'tab');
  const paint = () => { icon(z, close ? 'far' : 'near', close ? w.far : w.near); };
  const z = button('', () => { close = !close; room?.zoom(close); paint(); }, 'k3-round'), r0 = button('', () => { room?.home(); }, 'k3-round'), f0 = button('', () => full.click(), 'k3-round k3-full');
  paint(); icon(r0, 'home', w.home);
  const paintFull = () => { const on = !!document.fullscreenElement || work.classList.contains('is-full'); icon(f0, on ? 'exit' : 'full', on ? w.exitFull : w.full); };
  paintFull(); const mo = new MutationObserver(paintFull); mo.observe(full, { attributes: true });
  const snd = soundButton(w), tabs = h('div', { class: 'k3-tabs' }, a, b), bar = h('div', { class: 'k3-bar' }, tabs, snd.el), ctl = h('div', { class: 'k3-ctl' }, z, r0, f0);
  /* what the model can tell: names, the invisible, the error of real instruments, and a link for the class */
  const tools = h('div', { class: 'k3-tools' }), said = h('p', { class: 'k3-said', role: 'status', hidden: true }), tell = (q: string) => { said.textContent = q; said.hidden = !q; };
  const toggle = (text: string, fn: (v: boolean) => void) => { const q = button(text, () => { const v = q.getAttribute('aria-pressed') !== 'true'; q.setAttribute('aria-pressed', String(v)); fn(v); }, 'chip'); q.setAttribute('aria-pressed', 'false'); return q; };
  const nameB = toggle(w.names, (v) => { room?.names(v); tell(v ? w.nameTip : ''); }), eyeB = toggle(w.unseen, (v) => { room?.unseen?.(v); tell(v ? room?.note() ?? '' : ''); }), errB = toggle(w.real, (v) => { setReal(v); tell(v ? w.realOn : ''); });
  setReal(false); errB.hidden = !hasError(slug); eyeB.hidden = true;
  const base = location.pathname.replace(/lab\/[^/]+\/?$/, ''), give = h('a', { class: 'kit-btn chip', href: `${base}task/?lab=${slug}`, text: w.give });
  tools.append(nameB, eyeB, errB, give);
  drawing.before(bar, host, tools, said); host.append(wait); show(on3d);
  const given = () => { const S = new Set<string>(); work.querySelectorAll<HTMLInputElement>('.kit-has-slider .kit-num').forEach((q) => { const v = q.value.trim(), t = v.replace(/[.,]?0+$/, ''); S.add(v); S.add(t); for (let i = 1; i < 4; i++) S.add(/[.,]/.test(v) ? v + '0'.repeat(i) : `${v},${'0'.repeat(i)}`).add(`${v}.${'0'.repeat(i)}`); const n = Number(v.replace(',', '.')); if (Number.isFinite(n)) for (const k of [100, 10, 0.1, 0.01, 0.001, 1000]) for (let d = 0; d < 4; d++) { const x = (n * k).toFixed(d); S.add(x).add(x.replace('.', ',')); } }); work.querySelectorAll<HTMLSelectElement>('select').forEach((q) => { for (const m of q.selectedOptions[0]?.textContent?.match(/\d+([.,]\d+)?/g) ?? []) { S.add(m); if (!/[.,]/.test(m)) for (const z of ['0', '00']) S.add(`${m},${z}`).add(`${m}.${z}`); } }); return S; };
  let gs = new Set<string>(), gt = 0; const givenNow = () => { const t = performance.now(); if (t - gt > 150) { gt = t; gs = given(); } return gs; };
  const fail = () => { tabs.remove(); host.remove(); nameB.remove(); eyeB.remove(); errB.remove(); drawing.hidden = false; };
  /** How to handle the model, in the words of the device in hand; shown until it is dismissed once. */
  const tip = () => {
    let seen = ''; try { seen = localStorage.getItem('fl-tip') ?? ''; } catch { /* private mode */ }
    const mode = () => (isTouch() ? 't' : 'm'); if (seen.includes(mode()) || new URLSearchParams(location.search).has('still')) return;
    const p = h('p'), el = h('div', { class: 'k3-tip' }, p, button(w.tipOk, () => done(), 'pri'));
    const say = () => { p.textContent = `${isTouch() ? w.tipTouch : w.tipMouse}${room?.parts ? ` ${w.tipParts}` : ''}`; };
    const off = onDevice(say); const done = () => { off(); el.remove(); try { localStorage.setItem('fl-tip', seen + mode()); } catch { /* ignore */ } };
    say(); host.after(el); host.addEventListener('pointerup', () => setTimeout(done, 1200), { once: true });
  };
  /* the switch on the 3D table presses the lab's own button */
const swBtn = () => {
    const all = [...work.querySelectorAll<HTMLButtonElement>('.kit-panel .kit-btn')].filter((q) => !q.disabled && /switch$|^(close|open)$|^кілтті (тұйық|қос|аж|ағ)|^(тұйықтау|ажырату|қосу|ағыту)$/i.test(q.textContent ?? ''));
    return all.length > 1 ? all.find((q) => (get().closed ? /open|аж|ағ/i : /close|тұй|қос/i).test(q.textContent ?? '')) ?? all[0] : all[0];
  };
  import('../scenes').then(async (m) => {
    const [build, U] = await Promise.all([m.sceneFor(slug), import('../scenes/unseen')]);
    if (gone) return;
    if (!build) { fail(); return; }
    const { createRoom } = await import('../kit3d/room');
    if (gone) return;
    const r = await createRoom(host, build, get, { slug, unseen: U.unseenFor(slug), real: realOn, given: givenNow, drawing, buzz, toggle: () => swBtn()?.click(), canToggle: () => !!swBtn(), onView: (v: boolean) => { close = v; paint(); }, lang, label: drawing.getAttribute('aria-label') ?? '', t: (kk: string, en: string) => (lang === 'kk' ? kk : en), n: (v: number, d = 1) => num(v, d, lang) });
    wait.remove();
    if (gone) { r.destroy(); return; }
    room = r; eyeB.hidden = !r.unseen; host.append(ctl); tip();
  }).catch((e) => { console.error(e); fail(); });
  return () => { gone = true; setReal(false); snd.destroy(); mo.disconnect(); room?.destroy(); };
}

/** Sounds of the page itself: presses, choices, a record in the table, a right or a wrong answer. */
function pageSounds(root: HTMLElement, w: Words): void {
  const verdict = () => [...root.querySelectorAll('.kit-status,.kit-ok,.kit-bad')].map((e) => `${e.className}|${e.textContent}`);
  const GOOD = /^\s*(✓|Дұрыс|Тамаша|Жарайсың|Correct|Right|Well done|Great|Exactly)/i, BAD = /^\s*(✗|Қате|Алшақ|Бұрыс|Wrong|Misread|Too |Not quite|Incorrect)/i;
  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.kit-btn'); if (!b || b.classList.contains('k3-snd') || b.classList.contains('kit-step')) return;
    const was = verdict(), text = b.textContent ?? '';
    buzz(text === w.record ? 14 : 8);
    setTimeout(() => {
      const now = verdict().filter((q) => !was.includes(q)), txt = now.map((q) => q.slice(q.indexOf('|') + 1));
      if (now.some((q) => q.startsWith('kit-ok|')) || txt.some((q) => GOOD.test(q))) Snd.good();
      else if (now.some((q) => q.startsWith('kit-bad|')) || txt.some((q) => BAD.test(q))) Snd.bad();
      else if (text === w.record || /жазу|record/i.test(text)) { Snd.write(); reseed(); }
      else if (b.classList.contains('pri')) Snd.start();
      else Snd.tap();
    }, 0);
  }, true);
  root.addEventListener('change', (e) => { const t = e.target as HTMLElement; if (t.tagName === 'SELECT' || (t as HTMLInputElement).type === 'checkbox') Snd.choose(); });
  root.addEventListener('kit-tick', (e) => { const t = e.target as HTMLInputElement; buzz(5); Snd.slide(1, (Number(t.value) - Number(t.min)) / ((Number(t.max) - Number(t.min)) || 1)); });
  root.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; if (t.type === 'range') Snd.slide(.9, (Number(t.value) - Number(t.min)) / ((Number(t.max) - Number(t.min)) || 1)); });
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
      watchDevice(); armSound();
      el.classList.add('is-live');
      const root = h('div', { class: 'kit-lab' });
      el.replaceChildren(root);
      pageSounds(root, w);
      const paper = sheetEl(sheet, w);
      const work = h('section', { class: 'kit-work' });
      const full = fullscreen(work, w);
      work.append(h('div', { class: 'kit-work-top' }, h('h3', { class: 'kit-work-h', text: w.work }), full.btn), full.hint);
      cleanups.push(full.destroy);
      root.append(work, paper);
      /* opened from an assignment: a strip leads back and counts the measurements */
      const code = /[#&]task=([\w-]+)/.exec(location.hash)?.[1], task = code ? decodeTask(code) : null, slug0 = el.dataset.slug ?? ''; let paintTask = () => {};
      if (task) {
        const left = h('span'), base = location.pathname.replace(/lab\/[^/]+\/?$/, '');
        root.prepend(h('div', { class: 'kit-task' }, h('p', {}, h('b', { text: task.t || w.task }), left), h('a', { class: 'kit-btn', href: `${base}task/#t=${code}`, text: w.back })));
        paintTask = () => { left.textContent = w.recs(readSaved(slug0, lang)?.rows.length ?? 0, task.r); }; paintTask();
      }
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
          const slug = el.dataset.slug ?? '', old = readSaved(slug, lang);
          const t = resultsTable({ onChange(head, rows) { const keep = old && old.head.join() === head.join() ? old.rows : []; writeSaved(slug, lang, rows.length ? { head, rows: [...keep, ...rows].slice(-60), at: Date.now() } : null); if (!rows.length && old) old.rows = []; paintTask(); }, title: title ?? w.results, empty: w.empty, lang, columns, labels: { copy: w.copy, copied: w.copied, clear: w.clear, copyFail: w.copyFail } });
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
        view3d(get) { cleanups.push(mount3d(work, w, el.dataset.slug ?? '', lang, get, full.btn)); cleanups.push(labSounds(el.dataset.slug ?? '', get, work)); },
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
