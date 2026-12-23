/** 11.2A-3 Young's double-slit experiment: fringes on a screen, Δx = λL/d, and the path difference at a point. */
import * as kit from '../../kit';
import { SOURCES, SLIT_A, intensity, envelope, spacing, lambdaFrom, pathDiff, randomNm } from './physics';
import { nmRgb, nmColor, strip, mmRuler } from '../_lib/M-wave';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Юнг тәжірибесін модельдеу: екі саңылаудан шыққан когерентті толқындардың интерференциялық суретін зерттеу, жолақтар арақашықтығын өлшеп, жарықтың толқын ұзындығын анықтау.',
    equipment: ['Лазерлер және шам мен белгісіз жарық сүзгісі', 'Арақашықтығы $d$ өзгертілетін екі тар саңылау', 'Саңылаулардан $L$ қашықтықтағы экран', 'Миллиметрлік сызғыш'],
    theory: [
      'Т. Юнг (1801) бір жарық шоғын екі саңылау арқылы екі когерентті толқынға бөліп, экранда жарық пен күңгірт жолақтарды алды. Бұл жарықтың толқындық табиғатын дәлелдеді.',
      'Экрандағы центрден $x$ қашықтықтағы нүктеге екі толқынның жол айырымы: $$Δ = {d x}/L$$ $Δ = kλ$ болса — максимум, $Δ = (2k + 1) λ/2$ болса — минимум.',
      'Сондықтан көршілес жарық (немесе күңгірт) жолақтар арақашықтығы: $$Δx = {λL}/d$$ Осыдан толқын ұзындығы: $$λ = {d Δx}/L$$',
      'Жолақтардың жарықтығы бір саңылаудың дифракциясына байланысты шетке қарай әлсірейді (графиктегі үзік сызық).',
    ],
    steps: [
      'Жарық көзін, саңылаулар арақашықтығын $d$ және экранға дейінгі қашықтықты $L$ орнатыңыз.',
      'Экран суретіндегі сызғыш бойынша бірнеше (мысалы, $5$–$10$) жолақ аралығының ұзындығын өлшеп, оны аралықтар санына бөліңіз. Алынған $Δx$ мәнін енгізіп, кестеге жазыңыз.',
      'Экрандағы $P$ нүктесін тінтуірмен жылжытып, жарық және күңгірт жолақтарда жол айырымы $Δ$ қандай болатынын тексеріңіз.',
      '$d$ мен $L$ мәндерін өзгертіп, өлшеуді қайталаңыз. Белгісіз сүзгінің толқын ұзындығын анықтаңыз. $Δx$-тің $L/d$-ға тәуелділік графигінің көлбеулігі $λ$-ға тең.',
    ],
    questions: [
      'Саңылаулар арақашықтығын екі есе арттырса, жолақтар арақашықтығы қалай өзгереді?',
      'Қызыл жарықтың жолақтары күлгін жарықтың жолақтарынан неге кең?',
      'Экрандағы ең жарық жолақтағы жол айырымы неге тең? Бірінші күңгірт жолақтағы ше?',
      'Неліктен екі шамнан шыққан жарық интерференциялық сурет бермейді?',
    ],
  },
  en: {
    aim: 'To model Young’s experiment: to study the interference pattern of coherent waves from two slits, measure the fringe spacing and find the wavelength of light.',
    equipment: ['Lasers, and a lamp with an unknown colour filter', 'Two narrow slits with adjustable separation $d$', 'A screen a distance $L$ from the slits', 'A millimetre ruler'],
    theory: [
      'T. Young (1801) split one beam of light into two coherent waves with two slits and obtained bright and dark fringes on a screen. This proved that light is a wave.',
      'The path difference of the two waves at a point a distance $x$ from the centre of the screen is $$Δ = {d x}/L$$ If $Δ = kλ$ there is a maximum, if $Δ = (2k + 1) λ/2$ a minimum.',
      'So the spacing of neighbouring bright (or dark) fringes is $$Δx = {λL}/d$$ and the wavelength is $$λ = {d Δx}/L$$',
      'The brightness of the fringes falls off towards the edges because of diffraction at each slit (the dashed line on the graph).',
    ],
    steps: [
      'Set the light source, the slit separation $d$ and the distance to the screen $L$.',
      'Using the ruler under the screen, measure the length of several (say $5$–$10$) fringe spacings and divide by the number of spacings. Enter $Δx$ and record it.',
      'Drag the point $P$ on the screen and check the path difference $Δ$ on bright and dark fringes.',
      'Change $d$ and $L$ and repeat. Find the wavelength of the unknown filter. The slope of the graph of $Δx$ against $L/d$ equals $λ$.',
    ],
    questions: [
      'How does the fringe spacing change if the slit separation is doubled?',
      'Why are the fringes of red light wider than those of violet light?',
      'What is the path difference at the brightest fringe? At the first dark fringe?',
      'Why does light from two separate lamps give no interference pattern?',
    ],
  },
};

const W = 900, H = 500, AY = 125, BX = 240, SX = 600, SY0 = 35, SY1 = 215, HALF = 15, X0 = 20, SW = 860, PXMM = SW / (2 * HALF);
const COLS = ['#d6336c', '#2f9e44', '#1c7ed6', '#7048e8', '#e8590c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі саңылау, олардан тарайтын толқындар, экрандағы интерференциялық жолақтар және сызғыш', src: 'Жарық көзі', d: 'Саңылаулар арақашықтығы d', L: 'Экранға дейінгі қашықтық L', dx: 'Жолақтар арақашықтығы Δx', need: 'Сызғыш бойынша Δx мәнін миллиметрмен жазыңыз.', ok: (l: string) => `Дұрыс! λ = ${l} нм.`, bad: (v: string) => `Дәл емес. Δx ≈ ${v} мм. Көбірек жолақ аралығын өлшеп, санына бөліңіз.`, face: 'Экран (алдынан көрінісі), мм', max: 'максимум', min: 'минимум', plot: 'Экрандағы интенсивтілік I(x)', col: { n: '№', s: 'Жарық көзі', d: 'd, мм', L: 'L, м', dx: 'Δx, мм', lam: 'λ = dΔx/L, нм', ch: 'Тексеру' }, chart: 'Жолақтар арақашықтығының L/d-ға тәуелділігі' },
      { scene: 'Two slits, the waves spreading from them, interference fringes on a screen and a ruler', src: 'Light source', d: 'Slit separation d', L: 'Distance to the screen L', dx: 'Fringe spacing Δx', need: 'Enter Δx in millimetres, measured with the ruler.', ok: (l: string) => `Correct! λ = ${l} nm.`, bad: (v: string) => `Too far off. Δx ≈ ${v} mm. Measure more spacings and divide by their number.`, face: 'Screen (front view), mm', max: 'maximum', min: 'minimum', plot: 'Intensity on the screen I(x)', col: { n: 'No.', s: 'Source', d: 'd, mm', L: 'L, m', dx: 'Δx, mm', lam: 'λ = dΔx/L, nm', ch: 'Check' }, chart: 'Fringe spacing against L/d' },
    );
    const mm = c.t('мм', 'mm'), nmU = c.t('нм', 'nm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const hidden = randomNm();
    let si = 0, d = 0.25, L = 1, xP = 2.5;
    const nm = () => SOURCES[si].nm || hidden;
    const sS = c.select<string>({ label: S.src, options: SOURCES.map((q, i) => ({ value: String(i), text: q.nm ? `${q[c.lang]} (${q.nm} ${nmU})` : `${q[c.lang]} (λ = ?)` })), value: '0', onChange: (v) => { si = Number(v); dxE.clear(); } });
    const dS = c.slider({ label: S.d, unit: mm, min: 0.1, max: 0.5, step: 0.01, value: d, digits: 2, onInput: (v) => { d = v; dxE.clear(); } });
    const LS = c.slider({ label: S.L, unit: c.t('м', 'm'), min: 0.5, max: 2, step: 0.1, value: L, digits: 1, onInput: (v) => { L = v; dxE.clear(); } });
    const dxE = c.entry({ label: S.dx, unit: mm });
    type Row = { si: number; d: number; L: number; dx: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const dx = dxE.read(), tr = spacing(nm(), d, L);
      if (dx === null || dx <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(dx - tr) <= Math.max(0.04, 0.03 * tr) + kit.slack(tr);
      table.add({ si, d, L, dx, ok });
      series[si].points.push([L / d, dx]); series[si].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(lambdaFrom(dx, d, L), 0)) : S.bad(c.n(tr, 2)));
      c.result({ source: SOURCES[si].id, d_mm: d, L_m: L, dx_mm: dx, lambda_nm: Math.round(lambdaFrom(dx, d, L)) });
    }, 'pri');
    c.panel(c.group('', sS.el, dS.el, LS.el), c.group('', dxE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SOURCES[r.si][c.lang] },
      { head: S.col.d, cell: (r) => c.n(r.d, 2) },
      { head: S.col.L, cell: (r) => c.n(r.L, 1) },
      { head: S.col.dx, cell: (r) => c.n(r.dx, 2) },
      { head: S.col.lam, cell: (r) => c.n(lambdaFrom(r.dx, r.d, r.L), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('L/d, м/мм', 'L/d, m/mm'), yLabel: c.t('Δx, мм', 'Δx, mm'), x: [0, 20], y: [0, 14], legend: true });
    const series = SOURCES.map((q, i) => chart.add({ name: q[c.lang], color: COLS[i], points: [], dots: true }));

    const yOf = (x: number) => AY + (x / HALF) * ((SY1 - SY0) / 2);
    drag(st, (x, y) => (y > 240 && y < 350) || (Math.abs(x - SX) < 25 && y > SY0 && y < SY1), (x, y) => {
      xP = y > 240 ? kit.clamp((x - X0) / PXMM - HALF, -HALF, HALF) : kit.clamp(((y - AY) / ((SY1 - SY0) / 2)) * HALF, -HALF, HALF);
    });

    c.view3d(() => ({ nm: nm(), d, L, xP, si }));
    c.loop((_, t) => {
      st.begin();
      const lam = nm(), q = nmRgb(lam), col = nmColor(lam), gap = 16 + d * 30;
      const s1 = AY - gap, s2 = AY + gap;
      // laser, plane waves, the slit plate
      kit.box(ctx, 30, AY - 14, 76, 28, '#3d4048', D.ink, 4); kit.circle(ctx, 98, AY, 4, col, null);
      for (let x = 115 + ((t * 30) % 14); x < BX; x += 14) kit.line(ctx, x, AY - 45, x, AY + 45, col, 1);
      ctx.fillStyle = D.metalDark; ctx.fillRect(BX - 4, SY0, 8, SY1 - SY0);
      ctx.fillStyle = '#fff'; ctx.fillRect(BX - 5, s1 - 2, 10, 4); ctx.fillRect(BX - 5, s2 - 2, 10, 4);
      ctx.save(); ctx.beginPath(); ctx.rect(BX + 4, SY0, SX - BX - 4, SY1 - SY0); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.globalAlpha = 0.45;
      for (const y of [s1, s2]) for (let r = (t * 30) % 14; r < 400; r += 14) { ctx.beginPath(); ctx.arc(BX, y, r, -1.4, 1.4); ctx.stroke(); }
      ctx.restore();
      // side view of the screen with the pattern, point P and the two paths
      for (let y = SY0; y < SY1; y += 2) { const x = ((y - AY) / ((SY1 - SY0) / 2)) * HALF, v = intensity(x, d, lam, L) * 1.3; ctx.fillStyle = `rgb(${q.map((k) => Math.round(255 * Math.pow(kit.clamp(k * v, 0, 1), 0.7))).join(',')})`; ctx.fillRect(SX, y, 10, 2); }
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.2; ctx.strokeRect(SX, SY0, 10, SY1 - SY0);
      const py = yOf(xP);
      kit.line(ctx, BX + 4, s1, SX, py, D.ac, 1.5); kit.line(ctx, BX + 4, s2, SX, py, D.orange, 1.5);
      kit.circle(ctx, SX + 5, py, 5, '#fff', D.ink, 2);
      kit.txt(ctx, 'P', SX + 18, py - 8, { size: 13, weight: 700 });
      kit.txt(ctx, 'S₁', BX - 16, s1, { size: 12 }); kit.txt(ctx, 'S₂', BX - 16, s2, { size: 12 });
      kit.txt(ctx, `d = ${c.n(d, 2)} ${mm}`, BX, SY1 + 14, { size: 12 });
      kit.txt(ctx, `L = ${c.n(L, 1)} ${c.t('м', 'm')}`, (BX + SX) / 2, SY1 + 14, { size: 12, color: D.mute });
      // readouts
      const pd = pathDiff(xP, d, L), m = pd / lam, frac = Math.abs(m - Math.round(m));
      const lines = [
        `λ = ${SOURCES[si].nm ? `${lam} ${nmU}` : '?'}`,
        `x(P) = ${c.n(xP, 2)} ${mm}`,
        `Δ = dx/L = ${SOURCES[si].nm ? `${c.n(pd, 0)} ${nmU}` : '?'}`,
        `Δ = ${SOURCES[si].nm ? c.n(m, 2) : '?'} λ`,
      ];
      lines.forEach((s, i) => kit.txt(ctx, s, 650, 50 + i * 26, { size: 14, align: 'left' }));
      if (frac < 0.08) kit.txt(ctx, `P: ${S.max}`, 650, 160, { size: 14, weight: 700, align: 'left', color: D.green });
      else if (frac > 0.42) kit.txt(ctx, `P: ${S.min}`, 650, 160, { size: 14, weight: 700, align: 'left', color: D.red });
      // the screen seen from the front, with a ruler
      kit.txt(ctx, S.face, X0, 242, { size: 11, align: 'left', color: D.mute });
      strip(ctx, X0, 250, SW, 60, (u) => { const v = intensity((u - 0.5) * 2 * HALF, d, lam, L) * 1.3; return [q[0] * v, q[1] * v, q[2] * v]; }, 1);
      const px = X0 + (xP + HALF) * PXMM;
      kit.line(ctx, px, 246, px, 314, '#fff', 1, [3, 3]); kit.txt(ctx, 'P', px, 242, { size: 11, weight: 700 });
      mmRuler(ctx, X0, 310, -HALF, HALF, PXMM, 1, 0.5);
      // intensity graph
      const GY = 488, GH = 110;
      kit.line(ctx, X0, GY, X0 + SW, GY, D.line, 1);
      kit.txt(ctx, S.plot, X0 + 4, GY - GH - 6, { size: 11, align: 'left', color: D.mute });
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (let i = 0; i <= SW; i += 3) { const x = (i / SW - 0.5) * 2 * HALF, y = GY - envelope(x, lam, L) * GH; i ? ctx.lineTo(X0 + i, y) : ctx.moveTo(X0 + i, y); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
      for (let i = 0; i <= SW; i++) { const x = (i / SW - 0.5) * 2 * HALF, y = GY - intensity(x, d, lam, L) * GH; i ? ctx.lineTo(X0 + i, y) : ctx.moveTo(X0 + i, y); }
      ctx.stroke();
      kit.circle(ctx, px, GY - intensity(xP, d, lam, L) * GH, 4.5, D.ink, null);
      kit.txt(ctx, `a = ${c.n(SLIT_A, 2)} ${mm}`, X0 + SW - 4, GY - GH - 6, { size: 11, align: 'right', color: D.mute });
    });
    c.msg.say(c.t('Сызғыш бойынша бірнеше жолақ аралығын өлшеп, Δx табыңыз; P нүктесін жылжытып, жол айырымын бақылаңыз.', 'Measure several fringe spacings with the ruler to find Δx; drag the point P and watch the path difference.'));
  },
});
