/** 11.2A-2 Wavelength from a diffraction grating: laser spots on a screen ruler, d·sin φ = kλ. */
import * as kit from '../../kit';
import { LASERS, GRATINGS, period, spotX, brightness, sinFrom, lambdaFrom, randomNm } from './physics';
import { nmColor } from '../_lib/M-wave';
import { lcd } from '../_lib/E-waves';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дифракциялық тор арқылы жарық толқынының ұзындығын анықтау: экрандағы дифракциялық максимумдардың орнын сызғышпен өлшеп, тор формуласы бойынша $λ$ есептеу.',
    equipment: ['Қызыл, жасыл, күлгін және толқын ұзындығы белгісіз лазерлер', 'Периоды $d = 1/N$ дифракциялық торлар ($N = 100$, $300$, $600$ штрих/мм)', 'Миллиметрлік шкаласы бар экран', 'Тордан экранға дейінгі қашықтықты өзгертетін штатив'],
    theory: [
      'Дифракциялық тор — бір-бірінен бірдей $d$ қашықтықта орналасқан көптеген параллель саңылаулар. $d$ — тор периоды; 1 мм-де $N$ штрих болса, $d = 1/N$ мм.',
      'Көршілес саңылаулардан шыққан толқындардың жол айырымы $d "sin" φ$. Олар бірін-бірі күшейтетін бағыттар (бас максимумдар) тор формуласымен анықталады: $$d "sin" φ = kλ$$ мұндағы $k = 0, 1, 2, …$ — спектр реті.',
      'Экран тордан $L$ қашықтықта тұрса, $k$-ші реттік дақ орталық дақтан $x$ қашықтықта болады: $${"tg"} φ = x/L, "sin" φ = x/{√{x^2 + L^2}}$$ Сондықтан толқын ұзындығы: $$λ = {d x}/{k √{x^2 + L^2}}$$',
      'Бұрыштар кіші болса, $"sin" φ ≈ "tg" φ$ және $λ ≈ {d x}/{kL}$. Ірі бұрыштарда дәл формуланы қолдану керек.',
    ],
    steps: [
      'Лазерді, торды және экранға дейінгі қашықтықты $L$ таңдаңыз. Экранда бірнеше жарық дақ пайда болады: ортада — нөлінші реттік максимум.',
      'Спектр ретін $k$ таңдаңыз. Ұлғайтқыш арқылы $k$-ші дақтың центрінен экранның нөлдік белгісіне дейінгі қашықтықты $x$ миллиметрмен оқыңыз.',
      'Оқылған $x$ мәнін енгізіп, кестеге жазыңыз. Кестеде $"sin" φ$ және $λ$ есептеледі.',
      '$L$ мен $k$ мәндерін өзгертіп, өлшеуді қайталаңыз. Белгісіз лазердің толқын ұзындығын анықтаңыз. Графикте $"sin" φ$-дің $kN$-ге тәуелділігі түзу, оның көлбеулігі $λ$-ға тең.',
    ],
    questions: [
      'Тордың периоды кішірейгенде (1 мм-дегі штрих саны артқанда) дақтар арақашықтығы қалай өзгереді?',
      'Қай түсті лазердің дақтары центрден алысырақ орналасқан? Неге?',
      'Неліктен $N = 100$ штрих/мм торда үшінші реттік дақ көрінбейді?',
      'Ақ жарықты торға түсірсек, экранда не көрінеді? Спектрдегі түстердің реті призмадағыдан қалай ерекшеленеді?',
    ],
  },
  en: {
    aim: 'To find the wavelength of light with a diffraction grating: to measure the positions of the diffraction maxima on a screen with a ruler and work out $λ$ from the grating equation.',
    equipment: ['Red, green, violet lasers and a laser of unknown wavelength', 'Diffraction gratings of period $d = 1/N$ ($N = 100$, $300$, $600$ lines/mm)', 'A screen with a millimetre scale', 'A stand to change the distance from the grating to the screen'],
    theory: [
      'A diffraction grating is a large number of parallel slits at equal distances $d$ from each other. $d$ is the grating period; with $N$ lines per millimetre, $d = 1/N$ mm.',
      'The path difference of the waves from neighbouring slits is $d "sin" φ$. The directions in which they reinforce each other (principal maxima) are given by the grating equation: $$d "sin" φ = kλ$$ where $k = 0, 1, 2, …$ is the order of the spectrum.',
      'With the screen a distance $L$ from the grating, the spot of order $k$ lies a distance $x$ from the central spot: $${"tan"} φ = x/L, "sin" φ = x/{√{x^2 + L^2}}$$ So the wavelength is $$λ = {d x}/{k √{x^2 + L^2}}$$',
      'For small angles $"sin" φ ≈ "tan" φ$ and $λ ≈ {d x}/{kL}$. For large angles the exact formula must be used.',
    ],
    steps: [
      'Choose a laser, a grating and the distance to the screen $L$. Several bright spots appear on the screen; the middle one is the zero-order maximum.',
      'Choose the order $k$. In the magnifier read the distance $x$ in millimetres from the centre of the $k$-th spot to the zero mark of the screen.',
      'Enter $x$ and record it. The table works out $"sin" φ$ and $λ$.',
      'Change $L$ and $k$ and repeat. Find the wavelength of the unknown laser. On the graph $"sin" φ$ against $kN$ is a straight line whose slope is $λ$.',
    ],
    questions: [
      'How does the distance between the spots change when the grating period gets smaller (more lines per mm)?',
      'For which colour of laser are the spots farther from the centre? Why?',
      'Why is the third-order spot missing for the grating with $N = 100$ lines/mm?',
      'What is seen on the screen if white light falls on the grating? How does the order of colours differ from that of a prism?',
    ],
  },
};

const W = 900, H = 520, CX = 450, TOP = 30, SCR = 92, PX = 8, HALF = 52;
const COLS = ['#d6336c', '#2f9e44', '#7048e8', '#e8590c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Лазер, дифракциялық тор және миллиметрлік шкаласы бар экрандағы дақтар', las: 'Лазер', gr: 'Тор', L: 'Экранға дейінгі қашықтық L', k: 'Спектр реті k', x: 'Дақтың орны x', need: 'Ұлғайтқыштан x қашықтығын миллиметрмен жазыңыз.', none: 'Бұл реттік дақ экранға түспейді немесе көрінбейді. Экранды жақындатыңыз не басқа ретті таңдаңыз.', ok: (l: string) => `Дұрыс! λ = ${l} нм.`, bad: (v: string) => `Қате. x ≈ ${v} мм.`, zoom: 'Ұлғайтқыш', lines: 'штрих/мм', col: { n: '№', l: 'Лазер', N: 'N, мм⁻¹', L: 'L, мм', k: 'k', x: 'x, мм', s: 'sin φ', lam: 'λ, нм', ch: 'Тексеру' }, chart: 'sin φ-дің kN-ге тәуелділігі (көлбеулігі λ)' },
      { scene: 'A laser, a diffraction grating and spots on a screen with a millimetre scale', las: 'Laser', gr: 'Grating', L: 'Distance to the screen L', k: 'Order k', x: 'Spot position x', need: 'Enter the distance x from the magnifier in millimetres.', none: 'This order does not reach the screen or is not seen. Move the screen closer or choose another order.', ok: (l: string) => `Correct! λ = ${l} nm.`, bad: (v: string) => `Wrong. x ≈ ${v} mm.`, zoom: 'Magnifier', lines: 'lines/mm', col: { n: 'No.', l: 'Laser', N: 'N, mm⁻¹', L: 'L, mm', k: 'k', x: 'x, mm', s: 'sin φ', lam: 'λ, nm', ch: 'Check' }, chart: 'sin φ against kN (the slope is λ)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const unknown = randomNm();
    let li = 0, gi = 0, L = 30, k = 1;
    const nm = () => LASERS[li].nm || unknown, N = () => GRATINGS[gi];
    const col = () => nmColor(nm());
    const lS = c.select<string>({ label: S.las, options: LASERS.map((q, i) => ({ value: String(i), text: q.nm ? `${q[c.lang]} (${q.nm} ${c.t('нм', 'nm')})` : `${q[c.lang]} (λ = ?)` })), value: '0', onChange: (v) => { li = Number(v); xE.clear(); } });
    const gS = c.select<string>({ label: S.gr, options: GRATINGS.map((q, i) => ({ value: String(i), text: `${q} ${S.lines}` })), value: '0', onChange: (v) => { gi = Number(v); xE.clear(); } });
    const LS = c.slider({ label: S.L, unit: c.t('см', 'cm'), min: 10, max: 45, step: 1, value: L, digits: 0, onInput: (v) => { L = v; xE.clear(); } });
    const kS = c.select<string>({ label: S.k, options: ['1', '2'].map((q) => ({ value: q, text: q })), value: '1', onChange: (v) => { k = Number(v); xE.clear(); } });
    const xE = c.entry({ label: S.x, unit: c.t('мм', 'mm') });
    /** True spot position in mm if it is on the screen and visible. */
    const trueX = () => { const x = spotX(k, nm(), N(), L * 10); return x !== null && x < HALF * 10 && brightness(k) > 0.01 ? x : null; };
    type Row = { li: number; N: number; L: number; k: number; x: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const tx = trueX();
      if (tx === null) { c.msg.say(S.none); return; }
      const x = xE.read();
      if (x === null || x <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(x - tx) <= 0.5 + 1e-9 + kit.slack(tx), lam = lambdaFrom(x, L * 10, k, N());
      table.add({ li, N: N(), L: L * 10, k, x, ok });
      series[li].points.push([k * N(), sinFrom(x, L * 10)]); series[li].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(lam, 0)) : S.bad(c.n(tx, 1)));
      c.result({ laser: LASERS[li].id, N: N(), L_mm: L * 10, k, x_mm: x, lambda_nm: Math.round(lam) });
    }, 'pri');
    c.panel(c.group('', lS.el, gS.el, LS.el), c.group('', kS.el, xE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LASERS[r.li][c.lang] },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.L, cell: (r) => c.n(r.L, 0) },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.x, cell: (r) => c.n(r.x, 1) },
      { head: S.col.s, cell: (r) => c.n(sinFrom(r.x, r.L), 4) },
      { head: S.col.lam, cell: (r) => c.n(lambdaFrom(r.x, r.L, r.k, r.N), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('kN, мм⁻¹', 'kN, mm⁻¹'), yLabel: 'sin φ', x: [0, 1200], y: [0, 1], legend: true });
    const series = LASERS.map((q, i) => chart.add({ name: q[c.lang], color: COLS[i], points: [], dots: true }));

    /** All visible spots: order, x in mm (both sides), brightness. */
    const spots = () => {
      const out: { k: number; x: number; b: number }[] = [];
      for (let q = -40; q <= 40; q++) {
        const x = spotX(Math.abs(q), nm(), N(), L * 10), b = brightness(q);
        if (x !== null && x < HALF * 10 && b > 0.01) out.push({ k: q, x: Math.sign(q) * x, b });
      }
      return out;
    };
    /** The screen with its scale; `fine` draws millimetre ticks for the magnifier. */
    const board = (fine: boolean) => {
      kit.box(ctx, CX - HALF * PX - 8, TOP, 2 * HALF * PX + 16, SCR - TOP, '#fbfbf7', D.line, 2);
      ctx.strokeStyle = D.ink;
      const step = fine ? 0.1 : 1;
      for (let v = -HALF; v <= HALF + 1e-9; v += step) {
        const r = Math.round(v * 10), X = CX + v * PX, maj = r % 100 === 0, cm = r % 10 === 0, half = r % 5 === 0;
        const Lt = fine ? (cm ? 6 : half ? 4 : 2.4) : (maj ? 12 : r % 50 === 0 ? 9 : 5);
        ctx.lineWidth = fine ? 0.14 : 1;
        ctx.beginPath(); ctx.moveTo(X, 60); ctx.lineTo(X, 60 + Lt); ctx.stroke();
        if (fine && cm) kit.txt(ctx, String(Math.abs(Math.round(v))), X, 70, { size: 2 });
        if (!fine && maj) kit.txt(ctx, String(Math.abs(Math.round(v))), X, 81, { size: 10, color: D.mute });
      }
      for (const s of spots()) {
        const X = CX + (s.x / 10) * PX;
        ctx.globalAlpha = 0.25 + 0.75 * s.b;
        if (fine) kit.circle(ctx, X, 50, 0.9, col(), null);
        else kit.circle(ctx, X, 48, 4, col(), null);
        ctx.globalAlpha = 1;
        if (!fine && Math.abs(s.k) <= 8) kit.txt(ctx, String(Math.abs(s.k)), X, 37, { size: 9, color: D.mute });
      }
    };

    c.view3d(() => ({ nm: nm(), N: N(), L, k, x: trueX(), li, HALF: HALF * 10 }));
    c.loop((_, t) => {
      st.begin();
      const gy = SCR + L * PX, sp = spots();
      for (const s of sp) { ctx.globalAlpha = 0.15 + 0.5 * s.b; kit.line(ctx, CX, gy, CX + (s.x / 10) * PX, SCR, col(), 1.2); }
      ctx.globalAlpha = 1;
      board(false);
      kit.txt(ctx, c.t('см', 'cm'), CX + 12, 81, { size: 10, color: D.mute, align: 'left' });
      // grating, laser beam and laser
      kit.line(ctx, CX, gy, CX, gy + 14, col(), 3);
      kit.box(ctx, CX - 34, gy - 3, 68, 6, '#d7dbe2', D.line, 1);
      for (let i = -30; i <= 30; i += 3) kit.line(ctx, CX + i, gy - 3, CX + i, gy + 3, D.metalDark, 0.6);
      kit.txt(ctx, `${N()} ${S.lines}`, CX + 42, gy, { size: 11, align: 'left', color: D.mute, bg: 'rgba(255,255,255,0.85)' });
      kit.box(ctx, CX - 10, gy + 14, 20, 42, '#3d4048', D.ink, 4);
      kit.circle(ctx, CX, gy + 46, 2.5 + 0.5 * Math.sin(t * 6), col(), null);
      // distance L
      kit.line(ctx, 862, SCR, 862, gy, D.mute, 1, [4, 3]); kit.line(ctx, 852, gy, 872, gy, D.mute, 1);
      kit.txt(ctx, `L = ${L} ${c.t('см', 'cm')}`, 854, (SCR + gy) / 2, { size: 12, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      lcd(ctx, 640, 470, 170, `λ = ${LASERS[li].nm ? `${nm()} ${c.t('нм', 'nm')}` : '?'}`, { label: S.las, size: 15 });
      lcd(ctx, 810, 470, 140, `d = ${c.n(period(N()), 2)} ${c.t('мкм', 'µm')}`, { label: S.gr, size: 15 });
      const tx = trueX(), sx = tx === null ? CX : CX + (tx / 10) * PX;
      kit.inset(ctx, [sx - 13, 45, 26, 27], [24, 112, 300, 222], () => board(true), `${S.zoom}: k = ${k}`);
      if (tx === null) kit.txtWrap(ctx, S.none, 174, 200, 260, { size: 12, color: D.red });
    });
    c.msg.say(c.t('Лазер мен торды таңдап, k-ші дақтың орнын ұлғайтқыштан миллиметрмен оқыңыз.', 'Choose a laser and a grating and read the position of the k-th spot in the magnifier in millimetres.'));
  },
});
