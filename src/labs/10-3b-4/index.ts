/** 10.3B-4 Energy of an electric field: a charged capacitor drives a motor that lifts a load; W = CU²/2 is checked from mgh. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import { CS, MASSES, ETA, energy, height, energyFromHeight, given } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Зарядталған конденсатордың электр өрісі энергиясының оның сыйымдылығы мен кернеуіне тәуелділігін зерттеу және $W = {C U^2}/2$ формуласын тексеру.',
    equipment: ['Конденсаторлар ($1000$; $2200$; $4700$ мкФ)', 'Реттелетін ток көзі ($0$–$12$ В), вольтметр', 'Ауыстырып-қосқыш', 'Шкивті шағын электр қозғалтқыш (ПӘК $η = 50%$)', 'Жүктер ($20$; $50$; $100$ г), жіп', 'Тік сызғыш ($0$–$100$ см)'],
    theory: [
      'Зарядталған конденсатордың энергиясы оның астарлары арасындағы электр өрісінде жинақталған: $$W = {C U^2}/2 = {q U}/2 = {q^2}/{2C}$$',
      'Конденсатор қозғалтқыш арқылы разрядталғанда оның энергиясының бір бөлігі жүкті көтеруге жұмсалады: $η W = m g h$. Бұдан конденсатор энергиясы: $$W = {m g h}/η$$',
      'Сыйымдылық тұрақты болса, энергия кернеудің квадратына пропорционал: кернеу $2$ есе артса, энергия $4$ есе артады. Сондықтан $W(U^2)$ графигі — түзу.',
    ],
    steps: [
      'Конденсаторды, жүкті және ток көзінің кернеуін $U$ таңдаңыз. «Зарядтау» батырмасын басыңыз.',
      '«Қозғалтқыш арқылы разрядтау» батырмасын басыңыз. Жүк көтеріліп, ең жоғарғы нүктеде тоқтайды.',
      'Жүктің көтерілу биіктігін $h$ сызғыштан (ұлғайтқыштан) оқып, енгізіңіз де, кестеге жазыңыз. Кестеде $W = {m g h}/η$ және ${C U^2}/2$ есептеледі.',
      'Кернеуді өзгертіп, бірнеше өлшеу жасаңыз. Басқа конденсатормен қайталаңыз. $W(U^2)$ графигін қарастырыңыз.',
    ],
    questions: [
      'Кернеу $2$ есе артқанда жүктің көтерілу биіктігі қалай өзгерді? Неге?',
      'Әр конденсатордың $W(U^2)$ түзуінің көлбеуі неге тең?',
      'Тәжірибеде табылған энергия мен ${C U^2}/2$ неге сәл өзгеше болуы мүмкін?',
      'Конденсатор энергиясы қайда шоғырланған? Мұны қалай дәлелдеуге болады?',
    ],
  },
  en: {
    aim: 'To study how the energy of the electric field of a charged capacitor depends on its capacitance and voltage, and to check the formula $W = {C U^2}/2$.',
    equipment: ['Capacitors ($1000$, $2200$ and $4700$ µF)', 'An adjustable power supply ($0$–$12$ V) and a voltmeter', 'A two-way switch', 'A small electric motor with a spool (efficiency $η = 50%$)', 'Loads ($20$, $50$ and $100$ g) and a thread', 'A vertical ruler ($0$–$100$ cm)'],
    theory: [
      'The energy of a charged capacitor is stored in the electric field between its plates: $$W = {C U^2}/2 = {q U}/2 = {q^2}/{2C}$$',
      'When the capacitor discharges through a motor, part of its energy lifts a load: $η W = m g h$. So the energy of the capacitor is $$W = {m g h}/η$$',
      'For a fixed capacitance the energy is proportional to the square of the voltage: doubling the voltage makes the energy $4$ times larger. So the $W(U^2)$ graph is a straight line.',
    ],
    steps: [
      'Choose the capacitor, the load and the supply voltage $U$. Press “Charge”.',
      'Press “Discharge through the motor”. The load rises and stops at its highest point.',
      'Read the height $h$ of the load on the ruler (in the magnifier), enter it and record. The table works out $W = {m g h}/η$ and ${C U^2}/2$.',
      'Change the voltage and take several readings. Repeat with another capacitor. Look at the $W(U^2)$ graph.',
    ],
    questions: [
      'How did the height of the load change when the voltage was doubled? Why?',
      'What is the slope of the $W(U^2)$ line for each capacitor equal to?',
      'Why might the energy found in the experiment differ a little from ${C U^2}/2$?',
      'Where is the energy of a capacitor stored? How could this be shown?',
    ],
  },
};

const W = 900, H = 480, Y0 = 440, PX = 4; // ruler: 0 cm at Y0, 4 px per cm
const SV: B.Scale = { max: 12, minor: 0.2, major: 2 };
const COLORS = ['#2f6fdf', '#d64535', '#2f8a4a'];
type St = 'empty' | 'charged' | 'run' | 'done';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ток көзі, конденсатор, вольтметр, қозғалтқыш, жүк және тік сызғыш', C: 'Конденсатор C', m: 'Жүктің массасы m', U: 'Ток көзінің кернеуі U', uF: 'мкФ', g: 'г', V: 'В', cm: 'см', mJ: 'мДж', chg: 'Зарядтау', dis: 'Қозғалтқыш арқылы разрядтау', h: 'Көтерілу биіктігі h', zoom: 'Ұлғайтқыш', notCh: 'Алдымен конденсаторды зарядтаңыз.', need: 'Разрядтаудан кейін биіктікті енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Жүк ${v} см биіктікке көтерілді.`, col: { n: '№', C: 'C, мкФ', U: 'U, В', m: 'm, г', h: 'h, см', W: 'W = mgh/η, мДж', Wt: 'CU²/2, мДж', ch: 'Тексеру' }, chart: 'Энергияның кернеу квадратына тәуелділігі', eta: 'ПӘК η = 50 %', motor: 'Қозғалтқыш' },
      { scene: 'A supply, a capacitor, a voltmeter, a motor, a load and a vertical ruler', C: 'Capacitor C', m: 'Mass of the load m', U: 'Supply voltage U', uF: 'µF', g: 'g', V: 'V', cm: 'cm', mJ: 'mJ', chg: 'Charge', dis: 'Discharge through the motor', h: 'Height risen h', zoom: 'Magnifier', notCh: 'Charge the capacitor first.', need: 'Enter the height after a discharge.', ok: 'Correct!', bad: (v: string) => `Wrong. The load rose to ${v} cm.`, col: { n: 'No.', C: 'C, µF', U: 'U, V', m: 'm, g', h: 'h, cm', W: 'W = mgh/η, mJ', Wt: 'CU²/2, mJ', ch: 'Check' }, chart: 'Energy against voltage squared', eta: 'Efficiency η = 50 %', motor: 'Motor' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let C = 2200, m = 50, U = 8, state: St = 'empty', u = 0, U0 = 0, hNow = 0, hEnd = 0, spin = 0;
    const Ws = () => energy(C * 1e-6, U0);
    const reset = () => { state = 'empty'; u = 0; hNow = 0; hE.clear(); };
    const cS = c.select<string>({ label: S.C, options: CS.map((v) => ({ value: String(v), text: `${v} ${S.uF}` })), value: String(C), onChange: (v) => { C = Number(v); reset(); } });
    const mS = c.select<string>({ label: S.m, options: MASSES.map((v) => ({ value: String(v), text: `${v} ${S.g}` })), value: String(m), onChange: (v) => { m = Number(v); reset(); } });
    const uS = c.slider({ label: S.U, unit: S.V, min: 2, max: 12, step: 1, value: U, onInput: (v) => { U = v; if (state !== 'run') reset(); } });
    const chB = c.button(S.chg, () => { state = 'charged'; U0 = U; hNow = 0; hE.clear(); });
    const dB = c.button(S.dis, () => {
      if (state !== 'charged') { c.msg.say(S.notCh); return; }
      hEnd = Math.min(92, height(Ws(), m * 1e-3) * 100); state = 'run';
    });
    const hE = c.entry({ label: S.h, unit: S.cm });
    type Row = { C: number; U: number; m: number; h: number; ok: boolean };
    const series = new Map<number, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const v = hE.read();
      if (v === null || state !== 'done') { c.msg.say(S.need); return; }
      const ok = B.readOk(v, hEnd, 1);
      table.add({ C, U: U0, m, h: v, ok });
      if (!series.has(C)) series.set(C, chart.add({ name: `${C} ${S.uF}`, color: COLORS[CS.indexOf(C)], points: [[0, 0]] }));
      const s = series.get(C)!; s.points.push([U0 * U0, energyFromHeight(v / 100, m * 1e-3) * 1e3]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Math.round(hEnd), 0)));
      c.result({ C_uF: C, U: U0, m_g: m, h_cm: v, W_mJ: energyFromHeight(v / 100, m * 1e-3) * 1e3, CU2_2_mJ: Ws() * 1e3 });
    }, 'pri');
    c.panel(c.group('', cS.el, mS.el, uS.el, c.acts(chB, dB)), c.group('', hE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.C, cell: (r) => String(r.C) },
      { head: S.col.U, cell: (r) => c.n(r.U, 0) },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.h, cell: (r) => c.n(r.h, 1) },
      { head: S.col.W, cell: (r) => c.n(energyFromHeight(r.h / 100, r.m * 1e-3) * 1e3, 1) },
      { head: S.col.Wt, cell: (r) => c.n(energy(r.C * 1e-6, r.U) * 1e3, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U², В²', 'U², V²'), yLabel: c.t('W, мДж', 'W, mJ'), x: [0, 150], y: [0, 50], autoY: true, legend: true });

    const ruler = () => {
      kit.box(ctx, 590, Y0 - 100 * PX - 10, 44, 100 * PX + 20, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: 634, y: Y0, from: 0, to: 100, px: PX, minor: 1, major: 10, vertical: true, side: -1, tick: 12, size: 10 });
    };
    const loadY = () => Y0 - hNow * PX; // y of the load's bottom edge
    const load = () => {
      const y = loadY();
      kit.line(ctx, 690, 46, 690, y - 30, D.ink, 1.2);
      kit.box(ctx, 670, y - 30, 40, 30, '#b9bec7', D.line, 3);
      kit.txt(ctx, `${m} ${S.g}`, 690, y - 15, { size: 11, weight: 600 });
      kit.line(ctx, 636, y, 670, y, D.red, 1.5);
    };
    c.loop((dt) => {
      if (state === 'charged') u += (U0 - u) * Math.min(1, dt * 6);
      if (state === 'run') {
        u *= Math.exp(-dt / 0.35); spin += dt * 30 * (u / Math.max(U0, 1));
        hNow = hEnd * given(u, U0);
        if (u < U0 * 0.003) { u = 0; hNow = hEnd; state = 'done'; }
      }
      st.begin();
      kit.box(ctx, 14, 14, 872, 452, '#fff', D.rule, 8);
      // circuit
      B.cell(ctx, 60, 230, 60, 60, { plusFirst: false, label: `${c.n(U, 0)} ${S.V}`, side: -1 });
      B.wire(ctx, [[60, 60], [150, 60]]); B.wire(ctx, [[150, 140], [120, 140], [120, 150]]);
      B.meterSym(ctx, 120, 150, 120, 215, 'M'); B.wire(ctx, [[120, 215], [120, 230]]); B.node(ctx, 120, 230);
      kit.circle(ctx, 150, 60, 3.5, '#fff', D.ink, 1.5); kit.circle(ctx, 150, 140, 3.5, '#fff', D.ink, 1.5);
      const ly = state === 'charged' ? 60 : state === 'empty' ? 92 : 140;
      kit.line(ctx, 200, 100, state === 'empty' ? 160 : 150, ly, D.ink, 2.5); kit.circle(ctx, 200, 100, 3.5, D.ink, null);
      B.wire(ctx, [[200, 100], [300, 100]]);
      J.capSym(ctx, 300, 100, 300, 230, `${C} ${S.uF}`, -1);
      B.wire(ctx, [[300, 230], [60, 230]]);
      B.wire(ctx, [[300, 100], [400, 100], [400, 130]]); B.meterSym(ctx, 400, 130, 400, 200, 'V'); B.wire(ctx, [[400, 200], [400, 230], [300, 230]]);
      B.node(ctx, 300, 100); B.node(ctx, 300, 230);
      J.plates(ctx, 300, 290, 90, 30, null, u / 12);
      B.meter(ctx, { x: 40, y: 290, w: 200, h: 160 }, u, SV, { letter: 'V', unit: S.V, lang: c.lang });
      kit.txt(ctx, S.eta, 420, 430, { size: 12, color: D.mute });
      // motor, ruler and load
      ruler(); load();
      kit.box(ctx, 650, 20, 110, 18, '#8a8d97', D.line, 3);
      kit.circle(ctx, 690, 46, 12, '#d0d4db', D.metalDark, 1.5);
      kit.line(ctx, 690, 46, 690 + 10 * Math.cos(spin), 46 + 10 * Math.sin(spin), D.metalDark, 2);
      kit.box(ctx, 712, 36, 40, 22, '#4f7cc9', D.ink, 4); kit.txt(ctx, 'M', 732, 47, { size: 12, weight: 700, color: '#fff' });
      kit.txt(ctx, S.motor, 790, 47, { size: 11, color: D.mute, align: 'left' });
      const y = loadY();
      kit.inset(ctx, [606, y - 20, 70, 40], [760, 200, 120, 80], () => { ruler(); load(); }, S.zoom);
    });
    c.msg.say(c.t('Конденсаторды зарядтап, қозғалтқыш арқылы разрядтаңыз.', 'Charge the capacitor and discharge it through the motor.'));
  },
});
