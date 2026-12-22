/** 7.5-8 Weight on different planets: the same mass weighs differently; the mass stays the same. */
import * as kit from '../../kit';
import { PLANETS, weight, gFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір дененің әр түрлі планеталардағы салмағын салыстыру және планетадағы $g$ мәнін анықтау.',
    equipment: ['Динамометрлер ($2$, $5$, $10$, $25$ Н)', 'Иінтіректі таразы және гірлер', 'Массасы белгілі жүктер'],
    theory: [
      'Дененің салмағы — тірекке немесе аспаға әсер ететін күш. Тыныштықта тұрған дене үшін $$P = mg$$',
      '$g$ мәні планетаның массасы мен радиусына байланысты, сондықтан әр планетада әр түрлі. Мысалы, Жерде $g = 9,8$ Н/кг, Айда $g = 1,6$ Н/кг.',
      'Масса — дененің инерттілігінің өлшемі, ол планетаға тәуелді емес. Иінтіректі таразы кез келген планетада бірдей массаны көрсетеді.',
    ],
    steps: [
      'Планетаны және жүктің массасын таңдаңыз. Өлшеу шегі жететін динамометр өздігінен ілінеді.',
      'Динамометрден салмақты оқып жазыңыз. Кестеде $$g = P/m$$ есептеледі.',
      'Сол жүкті басқа планеталарда өлшеңіз. Иінтіректі таразының көрсетуіне назар аударыңыз.',
      'Әр планета үшін $g$-ны жазып тексеріңіз.',
    ],
    questions: [
      'Қай планетада дене ең ауыр, қайсысында ең жеңіл?',
      'Неге иінтіректі таразы барлық планетада бірдей массаны көрсетті?',
      'Айдағы ғарышкердің салмағы Жердегіден неше есе кіші?',
    ],
  },
  en: {
    aim: 'To compare the weight of one body on different planets and to find the value of $g$ on a planet.',
    equipment: ['Spring balances ($2$, $5$, $10$, $25$ N)', 'A lever balance and weights', 'Loads of known mass'],
    theory: [
      'The weight of a body is the force with which it acts on its support or hanger. For a body at rest $$P = mg$$',
      'The value of $g$ depends on the mass and radius of the planet, so it is different on each planet. For example, $g = 9.8$ N/kg on the Earth and $g = 1.6$ N/kg on the Moon.',
      'Mass measures the inertia of a body and does not depend on the planet. A lever balance shows the same mass on any planet.',
    ],
    steps: [
      'Choose a planet and the mass of the load. A spring balance with a large enough range is hung up for you.',
      'Read the weight on the spring balance and enter it. The table works out $$g = P/m$$',
      'Weigh the same load on other planets. Look at what the lever balance shows.',
      'Enter $g$ for each planet and check it.',
    ],
    questions: [
      'On which planet is the body heaviest, and on which is it lightest?',
      'Why did the lever balance show the same mass on every planet?',
      'How many times smaller is an astronaut’s weight on the Moon than on the Earth?',
    ],
  },
};

const W = 900, H = 420, LEN = 280;
const RANGES = [{ max: 2, c: 0.05, major: 0.5 }, { max: 5, c: 0.1, major: 1 }, { max: 10, c: 0.2, major: 1 }, { max: 25, c: 0.5, major: 5 }];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Планетадағы динамометр мен иінтіректі таразы', planet: 'Планета', m: 'Масса m', P: 'Салмақ P', g: 'Планетадағы g', need: 'Салмақты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. P = ${v} Н.`, gOk: 'Дұрыс!', gBad: (v: string) => `Қате. g = ${v} Н/кг.`, col: { n: '№', p: 'Планета', m: 'm, кг', P: 'P, Н', g: 'g = P/m, Н/кг', ch: 'Тексеру' }, chart: 'Салмақтың массаға тәуелділігі', zoom: 'Ұлғайтқыш', check: 'Тексеру', lever: 'Иінтіректі таразы' },
      { scene: 'A spring balance and a lever balance on a planet', planet: 'Planet', m: 'Mass m', P: 'Weight P', g: 'g on the planet', need: 'Enter the weight.', ok: 'Correct!', bad: (v: string) => `Wrong. P = ${v} N.`, gOk: 'Correct!', gBad: (v: string) => `Wrong. g = ${v} N/kg.`, col: { n: 'No.', p: 'Planet', m: 'm, kg', P: 'P, N', g: 'g = P/m, N/kg', ch: 'Check' }, chart: 'Weight against mass', zoom: 'Magnifier', check: 'Check', lever: 'Lever balance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 2, m = 500, shown = 0;
    const P = () => weight(m, PLANETS[pi].g);
    const range = () => RANGES.find((r) => r.max >= P()) ?? RANGES[RANGES.length - 1];
    const pS = c.select<string>({ label: S.planet, options: PLANETS.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '2', onChange: (v) => { pi = Number(v); pE.clear(); gE.clear(); shown = 0; } });
    const mS = c.slider({ label: S.m, unit: c.t('г', 'g'), min: 100, max: 1000, step: 100, value: m, onInput: (v) => { m = v; pE.clear(); } });
    const pE = c.entry({ label: S.P, unit: c.t('Н', 'N') });
    type Row = { p: number; m: number; P: number; ok: boolean };
    const seriesOf = new Map<number, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const a = pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - P()) <= range().c / 2 + 1e-9 + kit.slack(P());
      table.add({ p: pi, m, P: a, ok });
      let s = seriesOf.get(pi);
      if (!s) { s = chart.add({ name: PLANETS[pi][c.lang], color: PLANETS[pi].color, points: [], dots: true }); seriesOf.set(pi, s); }
      s.points.push([m / 1000, a]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(P(), 2)));
      c.result({ planet: PLANETS[pi].id, m_g: m, P: a });
    }, 'pri');
    const gE = c.entry({ label: S.g, unit: c.t('Н/кг', 'N/kg') });
    const gB = c.button(S.check, () => {
      const a = gE.read(); if (a === null) return;
      const g = PLANETS[pi].g;
      c.msg.say(Math.abs(a - g) <= 0.04 * g + 0.05 + kit.slack(g) ? S.gOk : S.gBad(c.n(g, 1)));
      c.result({ planet: PLANETS[pi].id, g: a });
    });
    c.panel(c.group('', pS.el, mS.el), c.group('', pE.el, c.acts(recB)), c.group('', gE.el, c.acts(gB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLANETS[r.p][c.lang] },
      { head: S.col.m, cell: (r) => c.n(r.m / 1000, 1) },
      { head: S.col.P, cell: (r) => c.n(r.P, 2) },
      { head: S.col.g, cell: (r) => c.n(gFrom(r.P, r.m), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, кг', 'm, kg'), yLabel: c.t('P, Н', 'P, N'), x: [0, 1], y: [0, 25], legend: true });

    c.view3d(() => ({ p: PLANETS[pi], m, F: shown, r: range() }));
    c.loop((dt) => {
      shown += (P() - shown) * Math.min(1, dt * 5);
      st.begin();
      const pl = PLANETS[pi];
      // planet surface
      ctx.fillStyle = pl.color; ctx.beginPath(); ctx.ellipse(W / 2, H + 560, 900, 620, 0, 0, Math.PI * 2); ctx.fill();
      kit.txt(ctx, `${pl[c.lang]}`, 24, 28, { align: 'left', size: 18, weight: 700 });
      // stand and spring balance
      kit.box(ctx, 100, 50, 10, 320, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 100, 50, 170, 10, '#c3c7cf', D.metalDark, 2);
      const X = 240, r = range();
      const hook = kit.dynamometer(ctx, X, 78, shown, r.max, { minor: r.c, major: r.major, len: LEN, unit: c.t('Н', 'N') });
      kit.line(ctx, X, hook, X, hook + 6, '#555', 1.2);
      kit.box(ctx, X - 18, hook + 6, 36, 22, '#9aa1ad', D.metalDark, 3);
      kit.txt(ctx, `${m} ${c.t('г', 'g')}`, X, hook + 17, { size: 10, weight: 600 });
      const yp = 78 + 16 + Math.min(shown, r.max) * (LEN / r.max);
      kit.inset(ctx, [X - 24, yp - 16, 70, 32], [380, 40, 300, 150], () => { kit.dynamometer(ctx, X, 78, shown, r.max, { minor: r.c, major: r.major, len: LEN }); }, S.zoom);
      // lever balance: level on every planet
      const LX = 770, LY = 250;
      kit.txt(ctx, S.lever, LX, LY - 80, { size: 12, color: D.mute });
      kit.box(ctx, LX - 4, LY - 60, 8, 90, '#adb5bd', D.metalDark, 2);
      kit.line(ctx, LX - 90, LY - 60, LX + 90, LY - 60, D.metalDark, 3);
      for (const s of [-1, 1]) {
        kit.line(ctx, LX + s * 80, LY - 60, LX + s * 80, LY - 10, '#555', 1);
        kit.line(ctx, LX + s * 60, LY - 6, LX + s * 100, LY - 6, D.metalDark, 3);
      }
      kit.box(ctx, LX - 98, LY - 28, 36, 22, '#9aa1ad', D.metalDark, 3);
      kit.txt(ctx, `${m} ${c.t('г', 'g')}`, LX + 80, LY - 18, { size: 11, weight: 600 });
      kit.box(ctx, LX - 40, LY + 30, 80, 10, '#adb5bd', D.metalDark, 2);
      kit.txt(ctx, `m = ${c.n(m / 1000, 1)} ${c.t('кг', 'kg')}`, LX, LY + 60, { size: 14, weight: 600 });
    });
    c.msg.say(c.t('Планетаны таңдап, динамометрден салмақты оқыңыз.', 'Choose a planet and read the weight on the spring balance.'));
  },
});
