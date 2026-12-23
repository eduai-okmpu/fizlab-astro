/** 7.9-3 Pull a block up an inclined board with a spring balance and find the efficiency of the plane. */
import * as kit from '../../kit';
import { G, L, MASSES, SURFACES, pullForce, usefulWork, totalWork, efficiency } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көлбеу жазықтықтың пайдалы әсер коэффициентін (ПӘК) анықтау және оның көлбеулік биіктігіне тәуелділігін зерттеу.',
    equipment: ['Ұзындығы 0,8 м тақтай', 'Штатив', 'Білеуше пен жүктер', 'Динамометр (5 Н)', 'Сызғыш', 'Таразы'],
    theory: [
      'Жүкті $h$ биіктікке тікелей көтергенде істелетін пайдалы жұмыс: $A_"п" = mgh$.',
      'Жүкті көлбеу жазықтықпен $L$ ұзындыққа бірқалыпты тартқанда істелетін толық жұмыс: $A_"т" = FL$. Үйкеліске байланысты $A_"т" > A_"п"$.',
      'Пайдалы әсер коэффициенті: $$η = {A_"п"}/{A_"т"} · 100 "%" = {mgh}/{FL} · 100 "%"$$',
    ],
    steps: [
      'Беттің түрін, білеушенің массасын $m$ және көлбеулік биіктігін $h$ таңдаңыз.',
      '«Тарту» батырмасын басыңыз. Білеуше бірқалыпты қозғалғанда динамометрдің көрсетуін $F$ ұлғайтқыштан оқыңыз.',
      '$A_"п" = mgh$, $A_"т" = FL$ жұмыстарын есептеп, ПӘК-ті $η$ табыңыз да, кестеге жазыңыз.',
      'Биіктікті өзгертіп, тәжірибені бірнеше рет қайталаңыз. Арбашамен де өлшеңіз.',
    ],
    questions: [
      'Көлбеулік артқанда ПӘК қалай өзгереді?',
      'Неге көлбеу жазықтықтың ПӘК-і $100 "%"$-тен кіші?',
      'Көлбеу жазықтықтың ПӘК-ін қалай арттыруға болады?',
    ],
  },
  en: {
    aim: 'To find the efficiency of an inclined plane and how it depends on the height of the slope.',
    equipment: ['A board 0.8 m long', 'A stand', 'A wooden block and weights', 'A spring balance (5 N)', 'A ruler', 'A balance'],
    theory: [
      'Lifting a load straight up to a height $h$ takes the useful work $A_"u" = mgh$.',
      'Pulling it at constant speed along a slope of length $L$ takes the total work $A_"t" = FL$. Because of friction, $A_"t" > A_"u"$.',
      'The efficiency is $$η = {A_"u"}/{A_"t"} · 100 "%" = {mgh}/{FL} · 100 "%"$$',
    ],
    steps: [
      'Choose the surface, the mass $m$ of the block and the height $h$ of the slope.',
      'Press "Pull". While the block moves steadily, read the spring balance $F$ in the magnifier.',
      'Work out $A_"u" = mgh$ and $A_"t" = FL$, find the efficiency $η$ and enter it.',
      'Change the height and repeat several times. Then measure with the cart.',
    ],
    questions: [
      'How does the efficiency change as the slope gets steeper?',
      'Why is the efficiency of an inclined plane less than $100 "%"$?',
      'How could you make an inclined plane more efficient?',
    ],
  },
};

const W = 900, H = 420, PX = 500; // px per metre along the board
const X0 = 70, Y0 = 390, LEN = 100, MAXF = 5, SPEED = 0.12;
const COLORS = ['#e8590c', '#2f6fdf'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Көлбеу тақтай, білеуше және оны тартып тұрған динамометр', surf: 'Бет', m: 'Білеуше массасы', h: 'Биіктік h', pull: 'Тарту', back: 'Қайтару', eta: 'ПӘК η', need: 'Алдымен білеушені тартып, ПӘК-ті жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. η = ${v} %.`, zoom: 'Динамометр шкаласы', surfs: { wood: 'Ағаш тақтайдағы білеуше', cart: 'Дөңгелекті арбаша' }, col: { n: '№', s: 'Бет', m: 'm, кг', h: 'h, м', F: 'F, Н', Au: 'Aп, Дж', At: 'Aт, Дж', e: 'η, %', ch: 'Тексеру' }, chart: 'ПӘК-тің биіктікке тәуелділігі' },
      { scene: 'An inclined board, a block and a spring balance pulling it', surf: 'Surface', m: 'Block mass', h: 'Height h', pull: 'Pull', back: 'Back', eta: 'Efficiency η', need: 'First pull the block, then enter the efficiency.', ok: 'Correct!', bad: (v: string) => `Wrong. η = ${v} %.`, zoom: 'Spring balance scale', surfs: { wood: 'Block on a wooden board', cart: 'Cart on wheels' }, col: { n: 'No.', s: 'Surface', m: 'm, kg', h: 'h, m', F: 'F, N', Au: 'Au, J', At: 'At, J', e: 'η, %', ch: 'Check' }, chart: 'Efficiency against height' },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, mi = 0, h = 0.3, s = 0, moving = false, done = false, Fshow = 0;
    const reset = () => { s = 0; moving = false; done = false; eE.clear(); };
    const sSel = c.select<string>({ label: T.surf, options: SURFACES.map((x, i) => ({ value: String(i), text: T.surfs[x.key as keyof typeof T.surfs] })), value: '0', onChange: (v) => { si = Number(v); reset(); } });
    const mSel = c.select<string>({ label: T.m, options: MASSES.map((m, i) => ({ value: String(i), text: `${c.n(m, 1)} ${c.t('кг', 'kg')}` })), value: '0', onChange: (v) => { mi = Number(v); reset(); } });
    const hS = c.slider({ label: T.h, unit: c.t('м', 'm'), min: 0.1, max: 0.5, step: 0.05, value: h, onInput: (v) => { h = v; reset(); } });
    const pB = c.button(T.pull, () => { reset(); moving = true; });
    const bB = c.button(T.back, () => reset());
    const eE = c.entry({ label: T.eta, unit: '%' });
    type Row = { s: number; m: number; h: number; F: number; e: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eE.read();
      if (a === null || !(moving || done)) { c.msg.say(T.need); return; }
      const m = MASSES[mi], mu = SURFACES[si].mu, e = efficiency(m, h, mu), ok = Math.abs(a - e) <= 3 + kit.slack(e);
      table.add({ s: si, m, h, F: pullForce(m, h, mu), e: a, ok });
      series[si].points.push([h, a]); series[si].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? T.ok : T.bad(c.n(e, 0)));
      c.result({ surface: SURFACES[si].key, m, h, F: pullForce(m, h, mu), eta: a });
    }, 'pri');
    c.panel(c.group('', sSel.el, mSel.el, hS.el, c.acts(pB, bB)), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.s, cell: (r) => T.surfs[SURFACES[r.s].key as keyof typeof T.surfs] },
      { head: T.col.m, cell: (r) => c.n(r.m, 1) },
      { head: T.col.h, cell: (r) => c.n(r.h, 2) },
      { head: T.col.F, cell: (r) => c.n(r.F, 2) },
      { head: T.col.Au, cell: (r) => c.n(usefulWork(r.m, r.h), 2) },
      { head: T.col.At, cell: (r) => c.n(totalWork(r.F), 2) },
      { head: T.col.e, cell: (r) => c.n(r.e, 0) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('h, м', 'h, m'), yLabel: 'η, %', x: [0, 0.5], y: [0, 100], legend: true });
    const series = SURFACES.map((x, i) => chart.add({ name: T.surfs[x.key as keyof typeof T.surfs], color: COLORS[i], points: [], dots: true }));
    SURFACES.forEach((x, i) => { const p: [number, number][] = []; for (let hh = 0.05; hh <= 0.5001; hh += 0.025) p.push([hh, efficiency(0.3, hh, x.mu)]); chart.add({ name: '', color: COLORS[i], points: p, dash: [5, 4] }); });
    chart.draw();

    const BLK = 0.1; // m, block length
    c.view3d(() => ({ si, m: MASSES[mi], h, s, F: Fshow, moving, done, name: T.surfs[SURFACES[si].key as keyof typeof T.surfs] }));
    c.loop((dt) => {
      const m = MASSES[mi], mu = SURFACES[si].mu, F = pullForce(m, h, mu);
      if (moving) { s += SPEED * dt; if (s >= L - BLK - 0.02) { s = L - BLK - 0.02; moving = false; done = true; } }
      const target = moving || done ? F : 0;
      Fshow += (target - Fshow) * Math.min(1, dt * 8);
      const sin = h / L, cos = Math.sqrt(1 - sin * sin), al = Math.asin(sin);
      const P = (d: number, up = 0): [number, number] => [X0 + d * PX * cos + up * sin, Y0 - d * PX * sin - up * cos];
      st.begin();
      kit.box(ctx, 0, Y0, W, 30, D.table, null, 0);
      // support and height scale
      const [tx, ty] = P(L);
      kit.box(ctx, tx - 6, ty, 12, Y0 - ty, D.metal, D.metalDark, 2);
      kit.scale(ctx, { x: tx + 10, y: Y0, from: 0, to: 0.5, px: PX, minor: 0.01, major: 0.1, vertical: true, side: 1, tick: 7, size: 10, fmt: (v: number) => c.n(v, 1) });
      kit.txt(ctx, `h = ${c.n(h, 2)} ${c.t('м', 'm')}`, tx + 60, ty + 4, { size: 12, color: D.ac, align: 'left' });
      // board
      ctx.save(); ctx.translate(X0, Y0); ctx.rotate(-al);
      kit.box(ctx, 0, 0, L * PX, 12, D.wood, D.woodDark, 2);
      kit.txt(ctx, `L = ${c.n(L, 1)} ${c.t('м', 'm')}`, (L * PX) / 2, 26, { size: 12, color: D.mute });
      // block or cart
      const bx = s * PX, bw = BLK * PX;
      if (SURFACES[si].key === 'cart') { kit.box(ctx, bx, -30, bw, 24, '#b9c3d6', D.metalDark, 3); kit.circle(ctx, bx + 10, -5, 5, '#555', null); kit.circle(ctx, bx + bw - 10, -5, 5, '#555', null); }
      else kit.box(ctx, bx, -32, bw, 32, '#c8a272', D.woodDark, 3);
      kit.txt(ctx, `${c.n(MASSES[mi], 1)} ${c.t('кг', 'kg')}`, bx + bw / 2, -17, { size: 11, weight: 600 });
      // spring balance, hook at the block, body up the slope
      ctx.save(); ctx.translate(bx + bw + 4, -24); ctx.rotate(Math.PI / 2);
      kit.dynamometer(ctx, 0, -(LEN + 44), Fshow, MAXF, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') });
      ctx.restore();
      if (moving) kit.arrow(ctx, bx + bw + LEN + 70, -40, bx + bw + LEN + 120, -40, D.ac, 2.5);
      ctx.restore();
      // magnifier: the same balance drawn upright out of view
      const VX = 3000, VT = 0, py = VT + 16 + (Fshow * LEN) / MAXF;
      kit.inset(ctx, [VX - 32, py - 18, 64, 36], [640, 40, 230, 130], () => kit.dynamometer(ctx, VX, VT, Fshow, MAXF, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') }), T.zoom);
      kit.txt(ctx, `g = ${c.n(G, 1)} ${c.t('Н/кг', 'N/kg')}`, 20, 22, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Биіктікті таңдап, «Тарту» батырмасын басыңыз.', 'Choose a height and press "Pull".'));
  },
});
