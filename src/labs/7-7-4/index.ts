/** 7.7-4 Lift a load slowly with a spring balance: the work is the force times the height. */
import * as kit from '../../kit';
import { G, MASSES, SPEED, weight, liftWork, liftPower } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Денені бірқалыпты көтергенде істелетін жұмысты өлшеу және оның биіктік пен салмаққа тәуелділігін анықтау.',
    equipment: ['Динамометр (5 Н)', 'Жүктер жиынтығы', 'Өлшеуіш сызғыш (1 м)', 'Секундомер'],
    theory: [
      'Дене бірқалыпты көтерілгенде тарту күші ауырлық күшін теңгереді: $F = mg$.',
      'Денені $h$ биіктікке көтергенде істелген жұмыс: $$A = Fh = mgh$$',
      'Қуат: $$N = A/t$$',
    ],
    steps: [
      'Жүкті таңдап, биіктікті белгілеңіз. «Көтеру» батырмасын басыңыз.',
      'Жүк бірқалыпты көтеріліп жатқанда динамометрдің көрсетуін $F$ ұлғайтқыштан оқыңыз.',
      'Сызғыштан биіктікті $h$, секундомерден уақытты $t$ оқып, жұмысты $A = Fh$ есептеңіз.',
      'Әр жүк үшін бірнеше биіктікте қайталаңыз. Графикті қараңыз.',
    ],
    questions: [
      'Жүкті бастапқы сәтте көтеру неге сәл үлкенірек күш қажет етеді?',
      'Биіктікті екі есе арттырғанда жұмыс қалай өзгереді?',
      '$A(h)$ графигінің еңісі неге тең?',
    ],
  },
  en: {
    aim: 'To measure the work done lifting a load at constant speed and to find how it depends on the height and the weight.',
    equipment: ['A spring balance (5 N)', 'A set of masses', 'A metre ruler', 'A stopwatch'],
    theory: [
      'When a load rises at constant speed, the pull balances gravity: $F = mg$.',
      'The work done lifting it through a height $h$ is $$A = Fh = mgh$$',
      'The power is $$N = A/t$$',
    ],
    steps: [
      'Choose a load and set the height. Press "Lift".',
      'While the load rises steadily, read the balance $F$ through the magnifier.',
      'Read the height $h$ on the ruler and the time $t$ on the stopwatch, and work out $A = Fh$.',
      'Repeat at several heights for each load. Look at the graph.',
    ],
    questions: [
      'Why does it take a little more force at the very start of the lift?',
      'How does the work change when the height is doubled?',
      'What is the slope of the $A(h)$ graph equal to?',
    ],
  },
};

const W = 900, H = 520, GY = 490, PX = 210, LEN = 120;
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Динамометрмен жүкті көтеру, сызғыш және секундомер', m: 'Жүк массасы', h: 'Биіктік h', lift: 'Көтеру', down: 'Түсіру', A: 'Жұмыс A', need: 'Алдымен жүкті көтеріп, жұмысты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. A = ${v} Дж.`, col: { n: '№', m: 'm, г', F: 'F, Н', h: 'h, м', t: 't, с', A: 'A, Дж', N: 'N, Вт', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', chart: 'Жұмыстың биіктікке тәуелділігі' },
      { scene: 'Lifting a load with a spring balance, a ruler and a stopwatch', m: 'Load mass', h: 'Height h', lift: 'Lift', down: 'Lower', A: 'Work A', need: 'First lift the load, then enter the work.', ok: 'Correct!', bad: (v: string) => `Wrong. A = ${v} J.`, col: { n: 'No.', m: 'm, g', F: 'F, N', h: 'h, m', t: 't, s', A: 'A, J', N: 'N, W', ch: 'Check' }, zoom: 'Magnifier', chart: 'Work against height' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 1, hT = 0.6, y = 0, lifting = false, clock = 0, done = false, Fshow = 0, age = 0;
    const reset = () => { y = 0; lifting = false; clock = 0; done = false; aE.clear(); };
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((m, i) => ({ value: String(i), text: `${m} ${c.t('г', 'g')}` })), value: '1', onChange: (v) => { mi = Number(v); reset(); } });
    const hS = c.slider({ label: S.h, unit: c.t('м', 'm'), min: 0.2, max: 1, step: 0.1, value: hT, onInput: (v) => { hT = v; reset(); } });
    const lB = c.button(S.lift, () => { reset(); lifting = true; age = 0; });
    const dB = c.button(S.down, () => reset());
    const aE = c.entry({ label: S.A, unit: c.t('Дж', 'J') });
    type Row = { m: number; F: number; h: number; t: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const F = weight(MASSES[mi] / 1000), A = liftWork(F, hT), ok = Math.abs(a - A) <= Math.max(0.03 * A, 0.01) + kit.slack(A);
      table.add({ m: MASSES[mi], F, h: hT, t: clock, A: a, ok });
      series[mi].points.push([hT, a]); series[mi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(A, 2)));
      c.result({ m_g: MASSES[mi], h: hT, A: a });
    }, 'pri');
    c.panel(c.group('', mSel.el, hS.el, c.acts(lB, dB)), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.F, cell: (r) => c.n(r.F, 2) },
      { head: S.col.h, cell: (r) => c.n(r.h, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.A, cell: (r) => c.n(r.A, 2) },
      { head: S.col.N, cell: (r) => c.n(liftPower(r.A, r.t), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('h, м', 'h, m'), yLabel: c.t('A, Дж', 'A, J'), x: [0, 1], y: [0, 5], legend: true });
    const series = MASSES.map((m, i) => chart.add({ name: `${m} ${c.t('г', 'g')}`, color: COLORS[i], points: [], dots: true }));
    const hookOff = kit.dynamometer(ctx, -2000, 0, 0, 5, { minor: 0.1, major: 1, len: LEN });
    const DX = 380;
    c.view3d(() => ({ m: MASSES[mi], mi, y, hT, t: clock, F: Fshow, lifting, done }));
    c.loop((dt) => {
      const F = weight(MASSES[mi] / 1000);
      if (lifting) { age += dt; y = Math.min(hT, y + SPEED * dt); clock = y / SPEED; if (y >= hT) { lifting = false; done = true; } }
      const target = lifting ? F * (1 + 0.25 * Math.exp(-age * 6)) : done || y > 0 ? F : F;
      Fshow += (target - Fshow) * Math.min(1, dt * 10);
      st.begin();
      kit.box(ctx, 0, GY, W, 30, '#dee2e6', null, 0);
      // ruler
      kit.box(ctx, 240, GY - 1.05 * PX, 34, 1.05 * PX, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: 274, y: GY, from: 0, to: 1, px: PX, minor: 0.01, major: 0.1, vertical: true, side: -1, tick: 8, size: 10, fmt: (v: number) => c.n(v, 1) });
      // load
      const bh = 22 + mi * 4, by = GY - y * PX - bh;
      kit.box(ctx, DX - 22, by, 44, bh, '#9aa1ad', D.metalDark, 3);
      kit.txt(ctx, `${MASSES[mi]} ${c.t('г', 'g')}`, DX, by + bh / 2, { size: 11, color: '#fff', weight: 600 });
      kit.line(ctx, 274, GY - y * PX, DX - 22, GY - y * PX, D.ac, 1, [4, 3]);
      const top = by - 10 - hookOff;
      kit.line(ctx, DX, by - 10, DX, by, '#555', 1.5);
      kit.dynamometer(ctx, DX, top, Fshow, 5, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') });
      kit.line(ctx, DX, top - 23, DX, top - 32, "#555", 1.5);
      kit.box(ctx, DX - 14, top - 50, 28, 20, '#f1c27d', D.line, 8);
      if (lifting) kit.arrow(ctx, DX + 40, top + 40, DX + 40, top - 10, D.ac, 2.5);
      const py = top + 16 + (Fshow * LEN) / 5;
      kit.inset(ctx, [DX - 30, py - 16, 60, 32], [600, 160, 240, 128], () => kit.dynamometer(ctx, DX, top, Fshow, 5, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') }), S.zoom);
      // stopwatch
      kit.box(ctx, 620, 40, 200, 64, '#212529', null, 10);
      kit.txt(ctx, `${c.n(clock, 1)} ${c.t('с', 's')}`, 720, 73, { size: 28, color: '#69db7c', weight: 700 });
      kit.txt(ctx, `g = ${c.n(G, 1)} ${c.t('Н/кг', 'N/kg')}`, 30, 30, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Жүк пен биіктікті таңдап, «Көтеру» батырмасын басыңыз.', 'Choose a load and a height, then press "Lift".'));
  },
});
