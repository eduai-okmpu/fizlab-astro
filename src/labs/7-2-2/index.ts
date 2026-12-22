/** 7.2-2 Measuring physical quantities with a ruler, thermometer, measuring cylinder and stopwatch. */
import * as kit from '../../kit';
import { VARIANTS, divisionValue, readingError, readingAt, close, type InstrId, type Scale } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өлшеу құралдарының бөлік құнын анықтап, физикалық шамаларды өлшеуді және нәтижені қателігімен жазуды үйрену.',
    equipment: ['Сызғыш', 'Термометр', 'Өлшеуіш цилиндр (мензурка)', 'Секундомер'],
    theory: [
      'Бөлік құны — шкаланың көршілес екі белгісінің арасына сәйкес келетін шама: $$c = {a_2 - a_1}/n$$ мұндағы $a_1$, $a_2$ — көршілес сандар, $n$ — олардың арасындағы бөліктер саны.',
      'Құралдың өлшеу қателігі бөлік құнының жартысына тең: $Δa = c/2$. Нәтиже былай жазылады: $a = a_"өлш" ± Δa$.',
    ],
    steps: [
      'Құралды таңдаңыз. Шкаладағы көршілес екі санды және олардың арасындағы бөліктер санын табыңыз.',
      'Бөлік құнын $c$ есептеп, жазыңыз.',
      'Құралдың көрсетуін жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз: нәтиже қателігімен жазылады. Төрт құралдың бәрімен өлшеңіз.',
    ],
    questions: [
      'Қай құралдың бөлік құны ең кіші болды?',
      'Бөлік құны кіші құрал неге дәлірек өлшейді?',
      'Нәтижені неге қателігімен жазу керек?',
    ],
  },
  en: {
    aim: 'To find the scale division of measuring instruments, take readings and write the result with its uncertainty.',
    equipment: ['Ruler', 'Thermometer', 'Measuring cylinder', 'Stopwatch'],
    theory: [
      'The scale division is the amount between two neighbouring marks: $$c = {a_2 - a_1}/n$$ where $a_1$ and $a_2$ are neighbouring numbers and $n$ is the number of divisions between them.',
      'The uncertainty of an instrument is half its division: $Δa = c/2$. The result is written as $a = a_"read" ± Δa$.',
    ],
    steps: [
      'Choose an instrument. Find two neighbouring numbers on the scale and the number of divisions between them.',
      'Work out the scale division $c$ and enter it.',
      'Enter the instrument’s reading.',
      'Press "Record in the table": the result is written with its uncertainty. Measure with all four instruments.',
    ],
    questions: [
      'Which instrument had the smallest scale division?',
      'Why does an instrument with a smaller division measure more precisely?',
      'Why should a result be written with its uncertainty?',
    ],
  },
};

const W = 900, H = 360;
const NAMES: Record<InstrId, { kk: string; en: string; qk: string; qe: string; uk: string; ue: string }> = {
  ruler: { kk: 'Сызғыш', en: 'Ruler', qk: 'қарындаш ұзындығы', qe: 'pencil length', uk: 'см', ue: 'cm' },
  thermo: { kk: 'Термометр', en: 'Thermometer', qk: 'температура', qe: 'temperature', uk: '°C', ue: '°C' },
  cyl: { kk: 'Өлшеуіш цилиндр', en: 'Measuring cylinder', qk: 'су көлемі', qe: 'volume of water', uk: 'мл', ue: 'mL' },
  watch: { kk: 'Секундомер', en: 'Stopwatch', qk: 'уақыт', qe: 'time', uk: 'с', ue: 's' },
};

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таңдалған өлшеу құралының үлкен суреті', instr: 'Құрал', cBox: 'Бөлік құны c', rBox: 'Көрсетуі', newB: 'Жаңа тапсырма', need: 'Бөлік құны мен көрсетуді жазыңыз.', okC: 'бөлік құны дұрыс', badC: (v: string) => `бөлік құны қате (дұрысы ${v})`, okR: 'көрсету дұрыс', badR: (v: string) => `көрсету қате (дұрысы ${v})`, col: { n: '№', i: 'Құрал', q: 'Шама', c: 'c', r: 'Нәтиже', ch: 'Тексеру' } },
      { scene: 'A large picture of the chosen measuring instrument', instr: 'Instrument', cBox: 'Scale division c', rBox: 'Reading', newB: 'New task', need: 'Enter the scale division and the reading.', okC: 'division correct', badC: (v: string) => `division wrong (it is ${v})`, okR: 'reading correct', badR: (v: string) => `reading wrong (it is ${v})`, col: { n: 'No.', i: 'Instrument', q: 'Quantity', c: 'c', r: 'Result', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    let id: InstrId = 'ruler';
    const task = {} as Record<InstrId, { s: Scale; v: number }>;
    const newTask = (k: InstrId) => { const vs = VARIANTS[k]; const s = vs[Math.floor(Math.random() * vs.length)]; task[k] = { s, v: readingAt(s, Math.random()) }; };
    (Object.keys(VARIANTS) as InstrId[]).forEach(newTask);
    const unit = (k: InstrId) => (c.lang === 'kk' ? NAMES[k].uk : NAMES[k].ue);
    const digits = (x: number) => (Number.isInteger(x) ? 0 : x * 10 === Math.round(x * 10) ? 1 : 2);
    const cB = c.entry({ label: S.cBox, unit: unit(id) }), rB = c.entry({ label: S.rBox, unit: unit(id) });
    const setUnits = () => { for (const b of [cB, rB]) (b.el.querySelector('.kit-unit') as HTMLElement).textContent = unit(id); };
    const iS = c.select<InstrId>({ label: S.instr, options: (Object.keys(NAMES) as InstrId[]).map((k) => ({ value: k, text: NAMES[k][c.lang] })), value: id, onChange: (v) => { id = v; setUnits(); cB.clear(); rB.clear(); } });
    const newB = c.button(S.newB, () => { newTask(id); cB.clear(); rB.clear(); });
    type Row = { id: InstrId; cIn: number; r: number; okC: boolean; okR: boolean; s: Scale };
    const recB = c.button(c.w.record, () => {
      const ci = cB.read(), ri = rB.read();
      if (ci === null || ri === null) { c.msg.say(S.need); return; }
      const { s, v } = task[id], cv = divisionValue(s);
      const okC = close(ci, cv), okR = Math.abs(ri - v) < cv / 2 - 1e-9 + kit.slack(v);
      table.add({ id, cIn: ci, r: ri, okC, okR, s });
      c.msg.say(`${NAMES[id][c.lang]}: ${okC ? S.okC : S.badC(c.n(cv, digits(cv)))}, ${okR ? S.okR : S.badR(c.n(v, digits(cv)))}.`);
      c.result({ instrument: id, c: ci, reading: ri });
    }, 'pri');
    c.panel(c.group('', iS.el, c.acts(newB)), c.group('', cB.el, rB.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.i, cell: (r) => NAMES[r.id][c.lang] },
      { head: S.col.q, cell: (r) => (c.lang === 'kk' ? NAMES[r.id].qk : NAMES[r.id].qe) },
      { head: S.col.c, cell: (r) => `${c.n(r.cIn, digits(r.cIn))} ${unit(r.id)}` },
      { head: S.col.r, cell: (r) => { const e = readingError(r.s); return `(${c.n(r.r, digits(e))} ± ${c.n(e, digits(e))}) ${unit(r.id)}`; } },
      { head: S.col.ch, cell: (r) => (r.okC && r.okR ? '✓' : '✗') },
    ]);

    const D = kit.COL;
    const fmt = (v: number) => c.n(v, digits(v));
    function draw(T: number) {
      st.begin();
      const { s, v } = task[id];
      const cv = divisionValue(s);
      if (id === 'ruler') {
        const px = 40, x0 = 50, y = 200;
        kit.box(ctx, x0 - 14, y, (s.to - s.from) * px + 28, 54, '#f3e3b9', D.woodDark, 3);
        kit.scale(ctx, { x: x0, y, from: s.from, to: s.to, px, minor: cv, major: s.major, side: -1, tick: 18, fmt, size: 13 });
        // pencil lying on the ruler, from 0 to v
        const L = v * px;
        ctx.fillStyle = '#f2c14e'; ctx.fillRect(x0, y - 34, L - 22, 24);
        ctx.fillStyle = '#f4dfc0'; ctx.beginPath(); ctx.moveTo(x0 + L - 22, y - 34); ctx.lineTo(x0 + L, y - 22); ctx.lineTo(x0 + L - 22, y - 10); ctx.fill();
        ctx.fillStyle = '#333'; ctx.beginPath(); ctx.moveTo(x0 + L - 6, y - 25); ctx.lineTo(x0 + L, y - 22); ctx.lineTo(x0 + L - 6, y - 19); ctx.fill();
        ctx.fillStyle = '#e8a0a0'; ctx.fillRect(x0 - 4, y - 34, 10, 24);
        kit.txt(ctx, unit(id), x0 + (s.to - s.from) * px + 4, y + 44, { size: 12, color: D.mute, align: 'right' });
      } else if (id === 'thermo') {
        const x = 450, bot = 320, len = 260, px = len / (s.to - s.from);
        kit.box(ctx, x - 60, bot - len - 30, 120, len + 50, '#fff', D.line, 8);
        kit.box(ctx, x - 7, bot - len - 14, 14, len + 22, '#f8f8fa', D.mute, 7);
        kit.circle(ctx, x, bot + 12, 12, D.red, D.mute);
        ctx.fillStyle = D.red; ctx.fillRect(x - 3, bot - (v - s.from) * px, 6, (v - s.from) * px + 6);
        kit.scale(ctx, { x: x + 9, y: bot, from: s.from, to: s.to, px, minor: cv, major: s.major, vertical: true, side: 1, tick: 12, fmt, size: 12 });
        kit.txt(ctx, '°C', x - 40, bot - len - 4, { size: 13, color: D.mute });
      } else if (id === 'cyl') {
        kit.cylinder(ctx, { x: 450, bottom: 330, w: 90, h: 290, max: s.to, volume: v, minor: cv, major: s.major, unit: unit(id) });
      } else {
        const x = 450, y = 182, R = 150;
        kit.circle(ctx, x, y, R, '#fff', D.line, 4);
        kit.box(ctx, x - 14, y - R - 22, 28, 18, '#b9bec7');
        const n = Math.round(60 / cv);
        for (let k = 0; k < n; k++) {
          const a = (k / n) * Math.PI * 2, val = k * cv;
          const maj = Math.abs(val / s.major - Math.round(val / s.major)) < 1e-6;
          const r1 = maj ? R - 18 : R - 9;
          kit.line(ctx, x + r1 * Math.sin(a), y - r1 * Math.cos(a), x + (R - 3) * Math.sin(a), y - (R - 3) * Math.cos(a), D.ink, maj ? 2 : 1);
          if (maj) kit.txt(ctx, String(Math.round(val)), x + (R - 34) * Math.sin(a), y - (R - 34) * Math.cos(a), { size: 13 });
        }
        const a = (v / 60) * Math.PI * 2;
        kit.line(ctx, x - 20 * Math.sin(a), y + 20 * Math.cos(a), x + (R - 12) * Math.sin(a), y - (R - 12) * Math.cos(a), D.red, 2.5);
        kit.circle(ctx, x, y, 6, D.red, null);
        kit.txt(ctx, unit(id), x, y + 50, { size: 14, color: D.mute });
      }
      kit.txt(ctx, `${NAMES[id][c.lang]}: ${c.lang === 'kk' ? NAMES[id].qk : NAMES[id].qe}`, 16, 18, { align: 'left', size: 14, weight: 600 });
      void T;
    }
    c.view3d(() => ({ id, s: task[id].s, v: task[id].v, name: NAMES[id][c.lang], unit: unit(id), q: c.lang === 'kk' ? NAMES[id].qk : NAMES[id].qe }));
    c.loop((_, T) => draw(T));
    c.msg.say(c.t('Шкаланы қарап, бөлік құны мен көрсетуді анықтаңыз.', 'Study the scale, then find the division and the reading.'));
  },
});
