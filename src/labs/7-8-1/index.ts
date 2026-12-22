/** 7.8-1 Measuring the bounce height of a ball: how much mechanical energy each bounce keeps. */
import * as kit from '../../kit';
import { BALLS, SURFACES, bounceHeight, lossPercent } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Теннис шарының секіру биіктігін өлшеу және соққы кезінде механикалық энергияның қанша бөлігі сақталатынын анықтау.',
    equipment: ['Үстел теннисінің шары және басқа доптар', 'Тік қойылған сызғыш (1 м)', 'Қатты және жұмсақ беттер'],
    theory: [
      'Шар $h_0$ биіктіктен құлағанда оның потенциалдық энергиясы $E_p = mgh_0$ кинетикалық энергияға айналады.',
      'Соққы кезінде энергияның бір бөлігі ішкі энергияға (жылуға) және дыбысқа айналады. Сондықтан шар төменірек көтеріледі: $h_1 < h_0$.',
      'Сақталған энергия үлесі: $${E_1}/{E_0} = {h_1}/{h_0}$$ Жоғалған үлес: $$(1 − {h_1}/{h_0}) · 100 "%"$$',
    ],
    steps: [
      'Шарды және бетті таңдаңыз. Құлау биіктігін $h_0$ орнатыңыз.',
      '«Тастау» батырмасын басыңыз. Бірінші секіргендегі ең жоғары нүктесін (жарық із) ұлғайтқыш арқылы оқыңыз. Шардың төменгі шетін санаңыз.',
      '$h_1$ мәнін жазыңыз. Әр биіктікте кемінде 4 рет өлшеңіз.',
      'Графиктен $h_1$-дің $h_0$-ге тәуелділігін және әр шардың энергия шығынын салыстырыңыз.',
    ],
    questions: [
      'Құлау биіктігін екі есе арттырғанда секіру биіктігі қалай өзгереді?',
      'Қай шар энергияны ең көп сақтайды? Ермексаз шар неге секірмейді?',
      'Жұмсақ бетке құлағанда энергия қайда кетеді?',
    ],
  },
  en: {
    aim: 'To measure the bounce height of a table-tennis ball and find what share of its mechanical energy is kept in a bounce.',
    equipment: ['A table-tennis ball and other balls', 'An upright metre ruler', 'A hard and a soft surface'],
    theory: [
      'When a ball falls from a height $h_0$, its potential energy $E_p = mgh_0$ turns into kinetic energy.',
      'In the bounce, part of the energy turns into internal energy (heat) and sound. So the ball rises less high: $h_1 < h_0$.',
      'The share of energy kept is $${E_1}/{E_0} = {h_1}/{h_0}$$ The share lost is $$(1 − {h_1}/{h_0}) · 100 "%"$$',
    ],
    steps: [
      'Choose a ball and a surface. Set the drop height $h_0$.',
      'Press "Drop". Read the highest point of the first bounce (the faint trace) through the magnifier, at the bottom of the ball.',
      'Enter $h_1$. Measure at 4 or more heights.',
      'Use the graph to see how $h_1$ depends on $h_0$ and to compare the energy lost by each ball.',
    ],
    questions: [
      'How does the bounce height change when the drop height is doubled?',
      'Which ball keeps the most energy? Why does the plasticine ball not bounce?',
      'Where does the energy go when the ball lands on a soft surface?',
    ],
  },
};

const W = 900, H = 440, FLOOR = 410, PX = 3.4, RX = 300, BX = 380, SLOW = 0.35, G = 980;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тік сызғыш жанында секіретін шар', ball: 'Шар', surf: 'Бет', h0: 'Құлау биіктігі h₀', drop: 'Тастау', h1: 'Секіру биіктігі h₁', need: 'Алдымен шарды тастап, h₁-ді жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. h₁ = ${v} см.`, col: { n: '№', b: 'Шар', s: 'Бет', h0: 'h₀, см', h1: 'h₁, см', r: 'h₁/h₀', l: 'Шығын, %', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', slow: 'баяулатылған көрініс', chart: 'Секіру биіктігінің құлау биіктігіне тәуелділігі' },
      { scene: 'A ball bouncing beside an upright ruler', ball: 'Ball', surf: 'Surface', h0: 'Drop height h₀', drop: 'Drop', h1: 'Bounce height h₁', need: 'First drop the ball, then enter h₁.', ok: 'Correct!', bad: (v: string) => `Wrong. h₁ = ${v} cm.`, col: { n: 'No.', b: 'Ball', s: 'Surface', h0: 'h₀, cm', h1: 'h₁, cm', r: 'h₁/h₀', l: 'Lost, %', ch: 'Check' }, zoom: 'Magnifier', slow: 'slow motion', chart: 'Bounce height against drop height' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 0, si = 0, h0 = 80, y = 80, v = 0, flying = false, bounces = 0, apex = -1, rising = false;
    const reset = () => { y = h0; v = 0; flying = false; bounces = 0; apex = -1; hE.clear(); };
    const bSel = c.select<string>({ label: S.ball, options: BALLS.map((b, i) => ({ value: String(i), text: b[c.lang] })), value: '0', onChange: (x) => { bi = Number(x); reset(); } });
    const sSel = c.select<string>({ label: S.surf, options: SURFACES.map((s, i) => ({ value: String(i), text: s[c.lang] })), value: '0', onChange: (x) => { si = Number(x); reset(); } });
    const hS = c.slider({ label: S.h0, unit: c.t('см', 'cm'), min: 20, max: 100, step: 10, value: h0, onInput: (x) => { h0 = x; reset(); } });
    const dB = c.button(S.drop, () => { reset(); flying = true; });
    const hE = c.entry({ label: S.h1, unit: c.t('см', 'cm') });
    const k = () => BALLS[bi].k * SURFACES[si].f;
    type Row = { b: number; s: number; h0: number; h1: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = hE.read();
      if (a === null || (apex < 0 && k() > 0) || (k() === 0 && bounces === 0)) { c.msg.say(S.need); return; }
      const h1 = bounceHeight(h0, BALLS[bi].k, SURFACES[si].f), ok = Math.abs(a - h1) <= 1 + kit.slack(h1);
      table.add({ b: bi, s: si, h0, h1: a, ok });
      series[bi].points.push([h0, a]); series[bi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(h1, 0)));
      c.result({ ball: BALLS[bi].key, surface: SURFACES[si].key, h0, h1: a });
    }, 'pri');
    c.panel(c.group('', bSel.el, sSel.el, hS.el, c.acts(dB)), c.group('', hE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BALLS[r.b][c.lang] },
      { head: S.col.s, cell: (r) => SURFACES[r.s][c.lang] },
      { head: S.col.h0, cell: (r) => String(r.h0) },
      { head: S.col.h1, cell: (r) => c.n(r.h1, 0) },
      { head: S.col.r, cell: (r) => c.n(r.h1 / r.h0, 2) },
      { head: S.col.l, cell: (r) => c.n(lossPercent(r.h0, r.h1), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('h₀, см', 'h₀, cm'), yLabel: c.t('h₁, см', 'h₁, cm'), x: [0, 100], y: [0, 100], legend: true });
    const series = BALLS.map((b, i) => chart.add({ name: b[c.lang], color: ['#f08c00', '#e03131', '#2b8a3e', '#7048e8'][i], points: [], dots: true }));

    const ball = (yy: number, alpha = 1) => {
      const r = BALLS[bi].r * PX;
      ctx.globalAlpha = alpha;
      kit.circle(ctx, BX, FLOOR - yy * PX - r, r, BALLS[bi].color, D.ink, 1.2);
      ctx.globalAlpha = 1;
    };
    const rulerDraw = () => {
      kit.box(ctx, RX, FLOOR - 105 * PX, 36, 105 * PX, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: RX + 36, y: FLOOR, from: 0, to: 105, px: PX, minor: 1, major: 10, vertical: true, side: -1, tick: 10, size: 10 });
    };
    c.view3d(() => ({ b: BALLS[bi], si, sn: SURFACES[si][c.lang], h0, y, apex, bounces, flying }));
    c.loop((dt) => {
      if (flying) {
        const steps = 8, h = (dt * SLOW) / steps;
        for (let i = 0; i < steps; i++) {
          v -= G * h; y += v * h;
          if (rising && v <= 0) { rising = false; if (bounces === 1) apex = y; }
          if (y <= 0) {
            y = 0; bounces++;
            const kk = k();
            if (kk === 0 || Math.abs(v) < 20) { v = 0; flying = false; break; }
            v = Math.sqrt(kk) * Math.abs(v); rising = true;
          }
        }
      }
      st.begin();
      kit.box(ctx, 200, FLOOR, 400, 20, si === 0 ? '#c8964f' : '#a5d8ff', D.line, 0);
      rulerDraw();
      kit.line(ctx, RX + 36, FLOOR - h0 * PX, BX + 30, FLOOR - h0 * PX, D.ac, 1, [4, 3]);
      kit.txt(ctx, `h₀ = ${h0} ${c.t('см', 'cm')}`, BX + 36, FLOOR - h0 * PX, { size: 12, align: 'left', color: D.ac });
      if (apex > 0) {
        ball(apex, 0.3);
        const ay = FLOOR - apex * PX;
        kit.inset(ctx, [RX + 10, ay - 22, 110, 44], [620, 60, 250, 100], () => { rulerDraw(); ball(apex, 0.3); }, S.zoom);
      }
      if (BALLS[bi].k === 0 && bounces > 0) { ctx.fillStyle = BALLS[bi].color; ctx.beginPath(); ctx.ellipse(BX, FLOOR - 4, BALLS[bi].r * PX * 1.4, 4, 0, 0, Math.PI * 2); ctx.fill(); }
      else ball(y);
      kit.txt(ctx, S.slow, 620, 400, { size: 11, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Шарды таңдап, «Тастау» батырмасын басыңыз.', 'Choose a ball and press "Drop".'));
  },
});
