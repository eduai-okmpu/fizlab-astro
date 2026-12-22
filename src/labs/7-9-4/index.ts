/** 7.9-4 How the force needed to hold a lever level depends on the distance from the pivot. */
import * as kit from '../../kit';
import { G, LOADS, LOAD_ARM, holdForce, moment } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Иінтіректі ұстап тұратын күштің айналу осіне дейінгі қашықтыққа қалай тәуелді екенін анықтау.',
    equipment: ['Штативтегі иінтірек', 'Жүктер жиынтығы', 'Динамометр', 'Сызғыш'],
    theory: [
      'Жүк иінтіректі бір жаққа бұрады. Динамометр оны көлденең күйде ұстап тұрғанда моменттер тең: $$F l = m g l_"ж"$$',
      'Демек, күш иінге кері пропорционал: $$F = {m g l_"ж"}/l$$ Иін екі есе артса, күш екі есе азаяды.',
    ],
    steps: [
      'Жүкті таңдаңыз. Ол осьтен $l_"ж" = 10 "см"$ қашықтықта ілінген.',
      'Динамометрді осьтен $l$ қашықтыққа іліп, иінтіректі көлденең ұстаңыз. Динамометр көрсетуін $F$ ұлғайтқыштан оқып жазыңыз.',
      'Қашықтықты 10 см-ден 50 см-ге дейін өзгертіп, өлшеуді қайталаңыз. Әр жолы $Fl$ көбейтіндісін есептеңіз.',
      '$F(l)$ графигін қарап, қорытынды жасаңыз.',
    ],
    questions: [
      '$F$ пен $l$ арасында қандай тәуелділік бар? $Fl$ көбейтіндісі неге тең болды?',
      'Есіктің тұтқасы неге топсадан алыс орналасқан?',
      'Жүкті $l = 5 "см"$ қашықтықта ұстау үшін қандай күш керек?',
    ],
  },
  en: {
    aim: 'To find how the force that holds a lever level depends on its distance from the pivot.',
    equipment: ['A lever on a stand', 'A set of weights', 'A spring balance', 'A ruler'],
    theory: [
      'The load turns the lever one way. When the spring balance holds it level, the moments are equal: $$F l = m g l_"L"$$',
      'So the force is inversely proportional to its arm: $$F = {m g l_"L"}/l$$ Double the arm and the force halves.',
    ],
    steps: [
      'Choose a load. It hangs $l_"L" = 10 "cm"$ from the pivot.',
      'Hook the spring balance at a distance $l$ from the pivot and hold the lever level. Read the force $F$ in the magnifier and enter it.',
      'Change the distance from 10 cm to 50 cm and repeat. Each time work out the product $Fl$.',
      'Look at the graph of $F$ against $l$ and draw a conclusion.',
    ],
    questions: [
      'How are $F$ and $l$ related? What did you find for the product $Fl$?',
      'Why is a door handle far from the hinges?',
      'What force would hold the load at $l = 5 "cm"$?',
    ],
  },
};

const W = 900, H = 430, PX = 11; // px per cm
const CX = 200, CY = 250, LEN = 120, MAXF = 3;
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Иінтірек: сол жақта жүк, оң жақта жоғары тартып тұрған динамометр', m: 'Жүк', l: 'Динамометрге дейінгі қашықтық l', F: 'Күш F', need: 'Динамометрдің көрсетуін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. F = ${v} Н.`, zoom: 'Ұлғайтқыш', col: { n: '№', m: 'm, кг', l: 'l, м', F: 'F, Н', Fl: 'Fl, Н·м', ch: 'Тексеру' }, chart: 'Күштің иінге тәуелділігі' },
      { scene: 'A lever: a load on the left and a spring balance pulling up on the right', m: 'Load', l: 'Distance to the balance l', F: 'Force F', need: 'Enter the spring balance reading.', ok: 'Correct!', bad: (v: string) => `Wrong. F = ${v} N.`, zoom: 'Magnifier', col: { n: 'No.', m: 'm, kg', l: 'l, m', F: 'F, N', Fl: 'Fl, N·m', ch: 'Check' }, chart: 'Force against its arm' },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 1, l = 20, Fshow = 0;
    const mSel = c.select<string>({ label: T.m, options: LOADS.map((m, i) => ({ value: String(i), text: `${m * 1000} ${c.t('г', 'g')}` })), value: '1', onChange: (v) => { mi = Number(v); fE.clear(); } });
    const lS = c.slider({ label: T.l, unit: c.t('см', 'cm'), min: 10, max: 50, step: 5, value: l, onInput: (v) => { l = v; fE.clear(); } });
    const fE = c.entry({ label: T.F, unit: c.t('Н', 'N') });
    type Row = { m: number; l: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null) { c.msg.say(T.need); return; }
      const F = holdForce(LOADS[mi], l), ok = Math.abs(a - F) <= Math.max(0.03 * F, 0.03) + kit.slack(F);
      table.add({ m: LOADS[mi], l, F: a, ok });
      series[mi].points.push([l / 100, a]); series[mi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? T.ok : T.bad(c.n(F, 2)));
      c.result({ m: LOADS[mi], l: l / 100, F: a });
    }, 'pri');
    c.panel(c.group('', mSel.el, lS.el), c.group('', fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.m, cell: (r) => c.n(r.m, 1) },
      { head: T.col.l, cell: (r) => c.n(r.l / 100, 2) },
      { head: T.col.F, cell: (r) => c.n(r.F, 2) },
      { head: T.col.Fl, cell: (r) => c.n(moment(r.F, r.l), 3) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('l, м', 'l, m'), yLabel: c.t('F, Н', 'F, N'), x: [0, 0.5], y: [0, 3], legend: true });
    const series = LOADS.map((m, i) => chart.add({ name: `${m * 1000} ${c.t('г', 'g')}`, color: COLORS[i], points: [], dots: true }));
    LOADS.forEach((m, i) => { const p: [number, number][] = []; for (let x = 10; x <= 50; x += 1) p.push([x / 100, holdForce(m, x)]); chart.add({ name: '', color: COLORS[i], points: p, dash: [5, 4] }); });
    chart.draw();

    const HOOK = LEN + 44; // from the top of the balance to the tip of its hook
    c.view3d(() => ({ m: LOADS[mi], mi, l, F: Fshow }));
    c.loop((dt) => {
      const F = holdForce(LOADS[mi], l);
      Fshow += (F - Fshow) * Math.min(1, dt * 8);
      st.begin();
      // stand
      kit.box(ctx, CX - 8, CY, 16, 160, D.metal, D.metalDark, 2);
      kit.box(ctx, CX - 70, 410, 140, 12, D.metal, D.metalDark, 2);
      // beam: −15 … 55 cm
      kit.box(ctx, CX - 15 * PX, CY - 7, 70 * PX, 14, '#d0d4db', D.metalDark, 3);
      for (let k = -3; k <= 11; k++) if (k) kit.circle(ctx, CX + k * 5 * PX, CY, 2.4, '#fff', D.metalDark, 1);
      kit.scale(ctx, { x: CX, y: CY + 9, from: 0, to: 55, px: PX, minor: 1, major: 5, side: -1, tick: 6, size: 10 });
      kit.circle(ctx, CX, CY, 6, D.metalDark, null);
      // load
      const lx = CX - LOAD_ARM * PX;
      kit.line(ctx, lx, CY + 4, lx, CY + 30, D.line, 1.4);
      kit.box(ctx, lx - 18, CY + 30, 36, 24 + mi * 8, '#9aa1ad', D.metalDark, 3);
      kit.txt(ctx, `${LOADS[mi] * 1000} ${c.t('г', 'g')}`, lx, CY + 42 + mi * 4, { size: 11, color: '#fff', weight: 600 });
      kit.arrow(ctx, lx - 30, CY + 30, lx - 30, CY + 80, D.red, 2, 7);
      kit.txt(ctx, `${c.n(LOADS[mi] * G, 2)} ${c.t('Н', 'N')}`, lx - 34, CY + 92, { size: 11, color: D.red, align: 'right' });
      // spring balance pulling up at l
      const bx = CX + l * PX, top = CY - 4 - HOOK;
      kit.dynamometer(ctx, bx, top, Fshow, MAXF, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') });
      kit.box(ctx, bx - 14, top - 46, 28, 22, '#f1c27d', D.line, 8);
      kit.line(ctx, bx, top - 24, bx, top - 13, '#555', 1.5);
      const py = top + 16 + (Fshow * LEN) / MAXF;
      kit.inset(ctx, [bx - 30, py - 16, 60, 32], [650, 280, 220, 120], () => kit.dynamometer(ctx, bx, top, Fshow, MAXF, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') }), T.zoom);
      kit.txt(ctx, `g = ${c.n(G, 1)} ${c.t('Н/кг', 'N/kg')},  ${c.t('lж', 'lL')} = ${LOAD_ARM} ${c.t('см', 'cm')}`, 20, 22, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Динамометрдің орнын өзгертіп, оның көрсетуін жазыңыз.', 'Move the spring balance and record its reading.'));
  },
});
