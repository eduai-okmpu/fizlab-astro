/** 7.10-3 Phases of the Moon: move the Moon round the Earth, name the phase and measure the lit part. */
import * as kit from '../../kit';
import { SYNODIC, PHASES, phaseAngle, litFraction, phaseOf, type Phase } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ай фазаларының ауысу себебін модель арқылы түсіндіру, фазаларды тану және Айдың жарықталған бөлігін өлшеу.',
    equipment: ['Күн, Жер және Ай моделі', 'Айдың жерден көрінісі', 'Пайыздық шкала'],
    theory: [
      'Ай өзінен жарық шығармайды, ол Күн сәулесін шағылыстырады. Айдың Күнге қараған жартысы әрқашан жарық.',
      'Ай Жерді шамамен $29,5$ тәулікте айналып шығады (жаңа айдан келесі жаңа айға дейін). Осы уақытта біз Айдың жарық жартысын әр түрлі бұрыштан көреміз — бұл Ай фазалары.',
      'Фазалар реті: жаңа ай → өсіп келе жатқан орақ ай → бірінші ширек → өсіп келе жатқан ай → толған ай → кеміп келе жатқан ай → соңғы ширек → кеміп келе жатқан орақ ай.',
    ],
    steps: [
      'Жылжытқышпен күнді өзгертіп, Айдың орбитадағы орны мен оның Жерден көрінісін бақылаңыз.',
      'Әр жолы фазаның атауын таңдаңыз.',
      'Айдың ортаңғы сызығының жарық бөлігін пайыздық шкаладан оқып жазыңыз.',
      'Ай айналымы бойы кемінде 8 өлшеу жасаңыз. Графикті қараңыз.',
    ],
    questions: [
      'Неліктен Айдың фазалары өзгереді?',
      'Толған айда Күн, Жер және Ай қалай орналасады?',
      'Жаңа айдан толған айға дейін неше күн өтеді?',
    ],
  },
  en: {
    aim: 'To use a model to explain why the Moon has phases, to name the phases and to measure the lit part of the Moon.',
    equipment: ['A model of the Sun, the Earth and the Moon', 'The view of the Moon from the Earth', 'A percentage scale'],
    theory: [
      'The Moon gives no light of its own: it reflects sunlight. The half of the Moon facing the Sun is always lit.',
      'The Moon goes round the Earth in about $29.5$ days (from one new moon to the next). During that time we see its lit half from different angles: these are the phases of the Moon.',
      'The phases in order: new moon → waxing crescent → first quarter → waxing gibbous → full moon → waning gibbous → last quarter → waning crescent.',
    ],
    steps: [
      'Move the slider to change the day and watch the Moon’s place in its orbit and how it looks from the Earth.',
      'Each time, choose the name of the phase.',
      'Read the lit share of the Moon’s middle line on the percentage scale and enter it.',
      'Take at least 8 readings over one month. Look at the graph.',
    ],
    questions: [
      'Why do the phases of the Moon change?',
      'Where are the Sun, the Earth and the Moon at full moon?',
      'How many days are there from new moon to full moon?',
    ],
  },
};

const W = 900, H = 400;

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Жоғарыдан қарағандағы Жер мен Айдың орбитасы және Айдың Жерден көрінісі', day: 'Жаңа айдан бергі күн', play: 'Ойнату', stop: 'Тоқтату', ph: 'Фаза', pick: '— таңдаңыз —', lit: 'Жарық бөлігі', need: 'Фазаны таңдап, жарық бөлігін жазыңыз.', ok: 'Дұрыс!', badPh: (v: string) => `Фаза қате: бұл — ${v}.`, badLit: (v: string) => `Жарық бөлігі қате: ${v} %.`, names: { new: 'жаңа ай', waxingCrescent: 'өсіп келе жатқан орақ ай', firstQuarter: 'бірінші ширек', waxingGibbous: 'өсіп келе жатқан ай', full: 'толған ай', waningGibbous: 'кеміп келе жатқан ай', lastQuarter: 'соңғы ширек', waningCrescent: 'кеміп келе жатқан орақ ай' }, top: 'Жоғарыдан көрініс (солтүстік полюстен)', view: 'Жерден көрініс', sun: 'Күн сәулесі', col: { n: '№', d: 'Күн', p: 'Фаза', k: 'Жарық бөлігі, %', ch: 'Тексеру' }, chart: 'Айдың жарық бөлігі ай бойы' },
      { scene: 'The orbit of the Moon round the Earth seen from above, and the Moon as seen from the Earth', day: 'Days since new moon', play: 'Play', stop: 'Stop', ph: 'Phase', pick: '— choose —', lit: 'Lit part', need: 'Choose the phase and enter the lit part.', ok: 'Correct!', badPh: (v: string) => `Wrong phase: this is the ${v}.`, badLit: (v: string) => `Wrong lit part: ${v} %.`, names: { new: 'new moon', waxingCrescent: 'waxing crescent', firstQuarter: 'first quarter', waxingGibbous: 'waxing gibbous', full: 'full moon', waningGibbous: 'waning gibbous', lastQuarter: 'last quarter', waningCrescent: 'waning crescent' }, top: 'View from above (from over the North Pole)', view: 'View from the Earth', sun: 'Sunlight', col: { n: 'No.', d: 'Day', p: 'Phase', k: 'Lit part, %', ch: 'Check' }, chart: 'Lit part of the Moon through the month' },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let day = 4, playing = false, pick: Phase | '' = '';
    const dS = c.slider({ label: T.day, unit: c.t('тәул.', 'd'), min: 0, max: 29.5, step: 0.5, value: day, onInput: (v) => { day = v; lE.clear(); } });
    const plB = c.button(T.play, () => { playing = !playing; plB.textContent = playing ? T.stop : T.play; });
    const pSel = c.select<string>({ label: T.ph, options: [{ value: '', text: T.pick }, ...PHASES.map((p) => ({ value: p, text: T.names[p] }))], value: '', onChange: (v) => { pick = v as Phase | ''; } });
    const lE = c.entry({ label: T.lit, unit: '%' });
    type Row = { d: number; p: Phase; k: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = lE.read();
      if (a === null || !pick) { c.msg.say(T.need); return; }
      const k = litFraction(day) * 100, truth = phaseOf(day), okP = pick === truth, okK = Math.abs(a - k) <= 5 + kit.slack(k);
      table.add({ d: day, p: pick, k: a, ok: okP && okK });
      pts.points.push([day, a]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(okP && okK ? T.ok : !okP ? T.badPh(T.names[truth]) : T.badLit(c.n(k, 0)));
      c.result({ day, phase: pick, lit: a });
    }, 'pri');
    c.panel(c.group('', dS.el, c.acts(plB)), c.group('', pSel.el, lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.d, cell: (r) => c.n(r.d, 1) },
      { head: T.col.p, cell: (r) => T.names[r.p] },
      { head: T.col.k, cell: (r) => c.n(r.k, 0) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('күн', 'day'), yLabel: '%', x: [0, 30], y: [0, 100], legend: true });
    const pts = chart.add({ name: c.t('Өлшеулер', 'Measurements'), color: '#2f6fdf', points: [], dots: true });
    const q: [number, number][] = []; for (let d = 0; d <= SYNODIC; d += 0.25) q.push([d, litFraction(d) * 100]);
    chart.add({ name: c.t('Модель', 'Model'), color: '#adb5bd', points: q, dash: [5, 4] });
    chart.draw();

    /** The Moon as seen from the northern hemisphere: lit on the right while waxing. */
    const moonFace = (x: number, y: number, r: number, th: number) => {
      ctx.save();
      kit.circle(ctx, x, y, r, '#2b2f3a', null);
      const waxing = th < Math.PI, cosT = Math.cos(th), rx = r * Math.abs(cosT);
      ctx.fillStyle = '#f1ecd2';
      ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !waxing); ctx.closePath(); ctx.fill(); // lit half
      ctx.beginPath(); ctx.ellipse(x, y, rx, r, 0, 0, Math.PI * 2);
      ctx.fillStyle = cosT > 0 ? '#2b2f3a' : '#f1ecd2'; ctx.fill(); // crescent: cover; gibbous: add
      ctx.restore();
    };

    c.view3d(() => ({ day }));
    c.loop((dt) => {
      if (playing) { day += dt * 2; if (day > 29.5) day = 0; dS.set(Math.round(day * 2) / 2, true); }
      const th = phaseAngle(day);
      st.begin();
      kit.box(ctx, 0, 0, W, H, '#0e1424', null, 0);
      // top view: Sun far to the left
      const ex = 300, ey = 200, R = 130;
      kit.txt(ctx, T.top, ex, 22, { size: 12, color: '#adb5bd' });
      for (let k = -3; k <= 3; k++) kit.arrow(ctx, 10, ey + k * 45, 60, ey + k * 45, '#f2b705', 1.5, 6);
      kit.txt(ctx, T.sun, 36, ey - 160, { size: 11, color: '#f2b705' });
      ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(ex, ey, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      // Earth: left half lit
      kit.circle(ctx, ex, ey, 22, '#1c3d74', null);
      ctx.beginPath(); ctx.arc(ex, ey, 22, Math.PI / 2, (3 * Math.PI) / 2); ctx.fillStyle = '#5b9cf0'; ctx.fill();
      // eight phase places
      for (let i = 0; i < 8; i++) { const a = Math.PI + (i * Math.PI) / 4; kit.circle(ctx, ex + R * Math.cos(a), ey - R * Math.sin(a), 2, 'rgba(255,255,255,0.35)', null); }
      // the Moon: anticlockwise, new moon between the Earth and the Sun
      const ma = Math.PI + th, mx = ex + R * Math.cos(ma), my = ey - R * Math.sin(ma);
      kit.circle(ctx, mx, my, 13, '#3a3f4b', null);
      ctx.beginPath(); ctx.arc(mx, my, 13, Math.PI / 2, (3 * Math.PI) / 2); ctx.fillStyle = '#f1ecd2'; ctx.fill();
      kit.line(ctx, ex, ey, mx, my, 'rgba(255,255,255,0.35)', 1, [3, 3]);
      // view from the Earth
      const vx = 700, vy = 170, vr = 100;
      kit.txt(ctx, T.view, vx, 22, { size: 12, color: '#adb5bd' });
      moonFace(vx, vy, vr, th);
      kit.line(ctx, vx - vr, vy, vx + vr, vy, 'rgba(255,80,80,0.7)', 1, [4, 3]);
      // percentage scale under the Moon, along its middle line, read from the lit edge
      const waxing = th < Math.PI, y0 = vy + vr + 22;
      kit.box(ctx, vx - vr - 10, y0 - 4, 2 * vr + 20, 34, '#f8f9fa', null, 4);
      for (let p = 0; p <= 100; p += 2) {
        const X = waxing ? vx + vr - (p / 100) * 2 * vr : vx - vr + (p / 100) * 2 * vr, L = p % 10 === 0 ? 10 : 5;
        kit.line(ctx, X, y0 - 4, X, y0 - 4 + L, D.ink, 1);
        if (p % 20 === 0) kit.txt(ctx, String(p), X, y0 + 16, { size: 10 });
      }
      kit.line(ctx, vx - vr, vy, vx - vr, y0 - 4, 'rgba(255,255,255,0.25)', 1, [2, 3]);
      kit.line(ctx, vx + vr, vy, vx + vr, y0 - 4, 'rgba(255,255,255,0.25)', 1, [2, 3]);
      kit.txt(ctx, `${c.n(day, 1)} ${c.t('тәулік', 'days')}`, vx, H - 30, { size: 15, color: '#e9ecef', weight: 600 });
    });
    c.msg.say(c.t('Күнді өзгертіп, фазаны және жарық бөлігін анықтаңыз.', 'Change the day, then find the phase and the lit part.'));
  },
});
