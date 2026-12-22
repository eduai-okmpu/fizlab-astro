/** 7.8-3 Energy of a stretched (compressed) spring: a spring launcher fires a ball straight up. */
import * as kit from '../../kit';
import { G, BALL, SPRINGS, springForce, springEnergy, energyFromForce, riseHeight } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Серпімді деформацияланған серіппенің потенциалдық энергиясын анықтау және оның шардың көтерілу биіктігіне айналуын тексеру.',
    equipment: ['Серіппелі атқыш', 'Күш датчигі', 'Массасы 20 г шар', 'Тік сызғыш (2 м)'],
    theory: [
      'Серіппе $x$ шамаға сығылғанда серпімділік күші біркелкі өседі: $F = kx$.',
      'Серіппенің энергиясы $F(x)$ графигі астындағы үшбұрыштың ауданына тең: $$E = {Fx}/2 = {kx^2}/2$$',
      'Босатылған серіппенің энергиясы шардың потенциалдық энергиясына айналады: $${kx^2}/2 = mgh$$',
    ],
    steps: [
      'Серіппені таңдап, сығылу шамасын $x$ орнатыңыз. «Сығу» батырмасын басып, датчиктен күшті $F$ оқыңыз.',
      'Серіппенің энергиясын $E = {Fx}/2$ есептеп жазыңыз ($x$ — метрмен).',
      '«Босату» батырмасын басыңыз. Шардың ең жоғары нүктесін сызғыштан оқыңыз. Кестеде $mgh$ мәні $E$-мен салыстырылады.',
      '$x$-ты өзгертіп қайталаңыз. Графикке қараңыз: $E$ сығылуға қалай тәуелді?',
    ],
    questions: [
      'Сығылуды екі есе арттырғанда серіппенің энергиясы неше есе артады?',
      'Неге серіппенің энергиясы $Fx$ емес, ${Fx}/2$-ге тең?',
      'Шын тәжірибеде $mgh$ неге $E$-дан сәл кем болады?',
    ],
  },
  en: {
    aim: 'To find the potential energy of a compressed spring and check that it turns into the height reached by a ball.',
    equipment: ['A spring launcher', 'A force sensor', 'A 20 g ball', 'An upright 2 m ruler'],
    theory: [
      'When a spring is compressed by $x$, its elastic force grows evenly: $F = kx$.',
      'The energy of the spring equals the area of the triangle under the $F(x)$ graph: $$E = {Fx}/2 = {kx^2}/2$$',
      'When the spring is released, its energy turns into the potential energy of the ball: $${kx^2}/2 = mgh$$',
    ],
    steps: [
      'Choose a spring and set the compression $x$. Press "Compress" and read the force $F$ on the sensor.',
      'Work out the spring’s energy $E = {Fx}/2$ and enter it ($x$ in metres).',
      'Press "Release". Read the ball’s highest point on the ruler. The table compares $mgh$ with $E$.',
      'Change $x$ and repeat. Look at the graph: how does $E$ depend on the compression?',
    ],
    questions: [
      'How many times does the spring’s energy grow when the compression is doubled?',
      'Why is the spring’s energy ${Fx}/2$ and not $Fx$?',
      'In a real experiment, why is $mgh$ a little less than $E$?',
    ],
  },
};

const W = 900, H = 480, FLOOR = 450, PX = 190, LX = 360, SPR = 60;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Серіппелі атқыш, күш датчигі және тік сызғыш', k: 'Серіппе қатаңдығы k', x: 'Сығылу x', press: 'Сығу', fire: 'Босату', E: 'Серіппе энергиясы E', need: 'Алдымен серіппені сығып, атып, энергияны жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. E = ${v} Дж.`, sensor: 'Күш датчигі', col: { n: '№', k: 'k, Н/м', x: 'x, см', F: 'F, Н', E: 'E, Дж', h: 'h, м', mgh: 'mgh, Дж', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', chart: 'Серіппе энергиясының сығылуға тәуелділігі' },
      { scene: 'A spring launcher, a force sensor and an upright ruler', k: 'Spring stiffness k', x: 'Compression x', press: 'Compress', fire: 'Release', E: 'Spring energy E', need: 'First compress the spring and fire, then enter the energy.', ok: 'Correct!', bad: (v: string) => `Wrong. E = ${v} J.`, sensor: 'Force sensor', col: { n: 'No.', k: 'k, N/m', x: 'x, cm', F: 'F, N', E: 'E, J', h: 'h, m', mgh: 'mgh, J', ch: 'Check' }, zoom: 'Magnifier', chart: 'Spring energy against compression' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ki = 1, xc = 3, comp = 0, pressed = false, y = 0, v = 0, flying = false, apex = -1, fired = false;
    const reset = () => { comp = 0; pressed = false; y = 0; v = 0; flying = false; apex = -1; fired = false; eE.clear(); };
    const kSel = c.select<string>({ label: S.k, options: SPRINGS.map((k, i) => ({ value: String(i), text: `${k} ${c.t('Н/м', 'N/m')}` })), value: '1', onChange: (val) => { ki = Number(val); reset(); } });
    const xS = c.slider({ label: S.x, unit: c.t('см', 'cm'), min: 1, max: 5, step: 0.5, value: xc, onInput: (val) => { xc = val; reset(); } });
    const pB = c.button(S.press, () => { reset(); pressed = true; });
    const fB = c.button(S.fire, () => { if (!pressed || flying) return; pressed = false; fired = true; flying = true; y = 0; v = Math.sqrt(2 * G * riseHeight(SPRINGS[ki], xc)); });
    const eE = c.entry({ label: S.E, unit: c.t('Дж', 'J') });
    type Row = { k: number; x: number; E: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eE.read();
      if (a === null || apex < 0) { c.msg.say(S.need); return; }
      const E = springEnergy(SPRINGS[ki], xc), ok = Math.abs(a - E) <= 0.04 * E + kit.slack(E);
      table.add({ k: SPRINGS[ki], x: xc, E: a, ok });
      series[ki].points.push([xc, a]); series[ki].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(E, 3)));
      c.result({ k: SPRINGS[ki], x_cm: xc, E: a });
    }, 'pri');
    c.panel(c.group('', kSel.el, xS.el, c.acts(pB, fB)), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.x, cell: (r) => c.n(r.x, 1) },
      { head: S.col.F, cell: (r) => c.n(springForce(r.k, r.x), 1) },
      { head: S.col.E, cell: (r) => c.n(r.E, 3) },
      { head: S.col.h, cell: (r) => c.n(riseHeight(r.k, r.x), 2) },
      { head: S.col.mgh, cell: (r) => c.n(BALL * G * riseHeight(r.k, r.x), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('x, см', 'x, cm'), yLabel: c.t('E, Дж', 'E, J'), x: [0, 5], y: [0, 0.4], legend: true });
    const series = SPRINGS.map((k, i) => chart.add({ name: `k = ${k}`, color: ['#2f6fdf', '#2b8a3e', '#e8590c'][i], points: [], dots: true }));
    for (const [i, k] of SPRINGS.entries()) chart.add({ name: '', color: ['#a5c8ff', '#b2f2bb', '#ffc078'][i], points: Array.from({ length: 26 }, (_, j) => [j * 0.2, springEnergy(k, j * 0.2)] as [number, number]), dash: [5, 4] });

    const BR = 9;
    const rulerDraw = () => {
      kit.box(ctx, LX - 90, FLOOR - SPR - 6 - 2.05 * PX, 34, 2.05 * PX, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: LX - 56, y: FLOOR - SPR - 6, from: 0, to: 2, px: PX, minor: 0.01, major: 0.1, vertical: true, side: -1, tick: 8, size: 10, fmt: (val: number) => c.n(val, 1) });
    };
    const launcher = () => {
      const top = FLOOR - SPR + comp * 4;
      kit.box(ctx, LX - 22, FLOOR - SPR - 20, 6, SPR + 20, '#ced4da', D.line, 2);
      kit.box(ctx, LX + 16, FLOOR - SPR - 20, 6, SPR + 20, '#ced4da', D.line, 2);
      kit.spring(ctx, LX, FLOOR, LX, top, 9, 22, D.metalDark);
      kit.box(ctx, LX - 16, top - 6, 32, 6, '#495057', null, 2);
      return top - 6;
    };
    c.view3d(() => ({ k: SPRINGS[ki], xc, comp, pressed, y, apex, flying, fired }));
    c.loop((dt) => {
      const target = pressed ? xc : 0;
      if (!flying) comp += (target - comp) * Math.min(1, dt * 6);
      if (flying) {
        const n = 10, h = dt / n;
        for (let i = 0; i < n; i++) { v -= G * h; y += v * h; if (v <= 0 && apex < 0) apex = y; }
        if (y <= 0) { y = 0; flying = false; }
      }
      st.begin();
      kit.box(ctx, 200, FLOOR, 320, 20, '#dee2e6', null, 0);
      rulerDraw();
      const plate = launcher();
      const by = flying || fired ? FLOOR - SPR - 6 - y * PX - BR : plate - BR;
      if (apex > 0) {
        const ay = FLOOR - SPR - 6 - apex * PX;
        ctx.globalAlpha = 0.3; kit.circle(ctx, LX, ay - BR, BR, '#fa5252', D.ink, 1); ctx.globalAlpha = 1;
        kit.line(ctx, LX - 56, ay, LX - 10, ay, D.ac, 1, [4, 3]);
        kit.inset(ctx, [LX - 90, ay - 22, 110, 44], [600, 230, 250, 100], () => { rulerDraw(); ctx.globalAlpha = 0.3; kit.circle(ctx, LX, ay - BR, BR, '#fa5252', D.ink, 1); ctx.globalAlpha = 1; }, S.zoom);
      }
      kit.circle(ctx, LX, by, BR, '#fa5252', D.ink, 1.2);
      // compression close-up and force sensor
      kit.box(ctx, 600, 40, 250, 70, '#212529', null, 8);
      kit.txt(ctx, S.sensor, 725, 58, { size: 11, color: '#adb5bd' });
      kit.txt(ctx, `F = ${c.n(springForce(SPRINGS[ki], comp), 1)} ${c.t('Н', 'N')}`, 725, 88, { size: 22, color: '#69db7c', weight: 700 });
      kit.txt(ctx, `x = ${c.n(xc, 1)} ${c.t('см', 'cm')}   m = ${BALL * 1000} ${c.t('г', 'g')}`, 600, 140, { size: 13, align: 'left', weight: 600 });
    });
    c.msg.say(c.t('Серіппені таңдап, «Сығу» батырмасын басыңыз.', 'Choose a spring and press "Compress".'));
  },
});
