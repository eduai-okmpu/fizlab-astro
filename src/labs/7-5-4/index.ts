/** 7.5-4 Investigating the force of gravity: F against m with a spring balance. */
import * as kit from '../../kit';
import { KINDS, gravity, gFrom, fitSlope } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ауырлық күшінің дене массасына тәуелділігін зерттеу және $g$ коэффициентін анықтау.',
    equipment: ['Динамометр ($10$ Н, бөлік құны $0,2$ Н)', 'Әрқайсысы $100$ г темір цилиндрлер', 'Ағаш білеушелер және құм салынған қапшықтар (әрқайсысы $100$ г)'],
    theory: [
      'Жер барлық денелерді өзіне тартады. Денеге Жер тарапынан әсер ететін күш ауырлық күші деп аталады. Ол әрқашан тік төмен бағытталған.',
      'Ауырлық күші дене массасына тура пропорционал: $$F = mg$$ мұндағы $g ≈ 9,8$ Н/кг. Демек $$g = F/m$$',
      'Тыныштықтағы денені ілгенде динамометр ауырлық күшіне тең күшті көрсетеді.',
    ],
    steps: [
      'Дене түрін таңдап, массаны $100$ г-нан бастап белгілеңіз.',
      'Динамометр көрсетуін оқып, ауырлық күшін жазыңыз.',
      'Массаны $100$ г-нан арттыра отырып, кемінде 5 өлшеу жасаңыз. Басқа заттан жасалған денелермен қайталаңыз.',
      'График $F(m)$ бойынша $g$-ны есептеп жазыңыз.',
    ],
    questions: [
      'Масса екі есе артқанда ауырлық күші қалай өзгерді?',
      'Бірдей массалы темір, ағаш және құм денелердің ауырлық күштері бірдей ме?',
      'Сіз тапқан $g$ мәні қандай? Оның бірлігі нені білдіреді?',
    ],
  },
  en: {
    aim: 'To find how the force of gravity depends on the mass of a body, and to find the coefficient $g$.',
    equipment: ['A spring balance ($10$ N, division $0.2$ N)', '$100$ g iron cylinders', 'Wooden blocks and bags of sand ($100$ g each)'],
    theory: [
      'The Earth pulls every body towards itself. The force with which the Earth pulls a body is called the force of gravity. It always points straight down.',
      'The force of gravity is directly proportional to the mass: $$F = mg$$ where $g ≈ 9.8$ N/kg. So $$g = F/m$$',
      'When a body hangs at rest, the spring balance shows a force equal to the force of gravity.',
    ],
    steps: [
      'Choose a kind of body and set the mass, starting at $100$ g.',
      'Read the spring balance and enter the force of gravity.',
      'Increase the mass $100$ g at a time and take at least 5 readings. Repeat with bodies made of another material.',
      'Use the $F(m)$ graph to work out $g$ and enter it.',
    ],
    questions: [
      'How did the force of gravity change when the mass doubled?',
      'Do iron, wood and sand bodies of the same mass have the same force of gravity?',
      'What value of $g$ did you find? What does its unit mean?',
    ],
  },
};

const W = 900, H = 460, LEN = 260, MAXF = 10;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Динамометрге ілінген бірдей массалы денелер', kind: 'Денелер', m: 'Масса m', F: 'Ауырлық күші F', g: 'g коэффициенті', need: 'Күшті жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. F = ${v} Н.`, gNeed: 'Алдымен кемінде 3 өлшеу жазыңыз.', gOk: (v: string) => `Дұрыс! g ≈ ${v} Н/кг.`, gBad: (v: string) => `Қате. Графиктен g ≈ ${v} Н/кг шығады.`, col: { n: '№', k: 'Денелер', m: 'm, кг', F: 'F, Н', g: 'F/m, Н/кг', ch: 'Тексеру' }, chart: 'Ауырлық күшінің массаға тәуелділігі', zoom: 'Ұлғайтқыш', check: 'Тексеру' },
      { scene: 'Bodies of equal mass hanging on a spring balance', kind: 'Bodies', m: 'Mass m', F: 'Force of gravity F', g: 'Coefficient g', need: 'Enter the force.', ok: 'Correct!', bad: (v: string) => `Wrong. F = ${v} N.`, gNeed: 'Record at least 3 readings first.', gOk: (v: string) => `Correct! g ≈ ${v} N/kg.`, gBad: (v: string) => `Wrong. The graph gives g ≈ ${v} N/kg.`, col: { n: 'No.', k: 'Bodies', m: 'm, kg', F: 'F, N', g: 'F/m, N/kg', ch: 'Check' }, chart: 'Force of gravity against mass', zoom: 'Magnifier', check: 'Check' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ki = 0, m = 100, shown = 0;
    const kS = c.select<string>({ label: S.kind, options: KINDS.map((k, i) => ({ value: String(i), text: k[c.lang] })), value: '0', onChange: (v) => { ki = Number(v); fE.clear(); } });
    const mS = c.slider({ label: S.m, unit: c.t('г', 'g'), min: 100, max: 800, step: 100, value: 100, onInput: (v) => { m = v; fE.clear(); } });
    const fE = c.entry({ label: S.F, unit: c.t('Н', 'N') });
    type Row = { k: number; m: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const F = gravity(m), ok = Math.abs(a - F) <= 0.1 + kit.slack(F);
      table.add({ k: ki, m, F: a, ok });
      const pts = series[ki].points; pts.push([m / 1000, a]); pts.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(F, 2)));
      c.result({ kind: KINDS[ki].id, m_g: m, F: a });
    }, 'pri');
    const gE = c.entry({ label: S.g, unit: c.t('Н/кг', 'N/kg') });
    const gB = c.button(S.check, () => {
      const a = gE.read(), all = series.flatMap((s) => s.points);
      if (a === null || all.length < 3) { c.msg.say(S.gNeed); return; }
      const g = fitSlope(all);
      c.msg.say(Math.abs(a - g) <= 0.3 + kit.slack(g) ? S.gOk(c.n(g, 1)) : S.gBad(c.n(g, 1)));
      c.result({ g: a });
    });
    c.panel(c.group('', kS.el, mS.el), c.group('', fE.el, c.acts(recB)), c.group('', gE.el, c.acts(gB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => KINDS[r.k][c.lang] },
      { head: S.col.m, cell: (r) => c.n(r.m / 1000, 1) },
      { head: S.col.F, cell: (r) => c.n(r.F, 2) },
      { head: S.col.g, cell: (r) => c.n(gFrom(r.F, r.m), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, кг', 'm, kg'), yLabel: c.t('F, Н', 'F, N'), x: [0, 0.8], y: [0, 8], legend: true });
    const series = KINDS.map((k, i) => chart.add({ name: k[c.lang], color: ['#495057', '#a0522d', '#d9a400'][i], points: [], dots: true }));

    c.view3d(() => ({ kind: KINDS[ki], ki, m, F: shown }));
    c.loop((dt) => {
      shown += (gravity(m) - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 100, 16, 10, H - 36, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 100, 16, 200, 10, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 40, H - 22, 160, 14, '#d5d8de', D.metalDark, 3);
      const X = 250, k = KINDS[ki];
      let y = kit.dynamometer(ctx, X, 44, shown, MAXF, { minor: 0.2, major: 1, len: LEN, unit: c.t('Н', 'N') });
      const n = m / 100;
      for (let i = 0; i < n; i++) {
        kit.line(ctx, X, y, X, y + 3, '#555', 1.2);
        if (k.id === 'iron') kit.box(ctx, X - 10, y + 3, 20, 9, k.color, D.metalDark, 2);
        else if (k.id === 'wood') kit.box(ctx, X - 13, y + 3, 26, 9, k.color, D.woodDark, 2);
        else { ctx.fillStyle = k.color; ctx.beginPath(); ctx.ellipse(X, y + 8, 14, 6, 0, 0, Math.PI * 2); ctx.fill(); }
        y += 12;
      }
      kit.arrow(ctx, X + 50, y - n * 6, X + 50, y - n * 6 + 20 + shown * 8, D.red, 2.5);
      kit.txt(ctx, `F = mg`, X + 80, y - n * 6 + 10, { size: 13, color: D.red, align: 'left' });
      const yp = 44 + 16 + Math.min(shown, MAXF) * (LEN / MAXF);
      kit.inset(ctx, [X - 24, yp - 16, 70, 32], [480, 40, 350, 160], () => { kit.dynamometer(ctx, X, 44, shown, MAXF, { minor: 0.2, major: 1, len: LEN }); }, S.zoom);
      kit.txt(ctx, `m = ${c.n(m / 1000, 1)} ${c.t('кг', 'kg')}`, 655, 250, { size: 16, weight: 600 });
    });
    c.msg.say(c.t('Массаны таңдап, динамометрден күшті оқыңыз.', 'Set the mass and read the force from the spring balance.'));
  },
});
