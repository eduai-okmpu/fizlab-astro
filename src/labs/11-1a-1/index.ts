/** 11.1A-1 A mass on a spring with a motion sensor: read the period and amplitude from the x(t) graph, find ω, v_max, E and the stiffness from T² against m. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as L from '../_lib/L-osc';
import { SPRINGS, MASSES, period, position, velocity, energy, kFromPeriod } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Серіппелі маятниктің гармониялық тербелісін зерделеу: қозғалыс датчигінің графигінен периодты және амплитуданы өлшеп, циклдік жиілікті, ең үлкен жылдамдықты, тербеліс энергиясын және серіппенің қатаңдығын анықтау.',
    equipment: ['Штатив', 'Қатаңдығы әртүрлі серіппелер', 'Массасы $100$–$400$ г жүктер', 'Ультрадыбыстық қозғалыс датчигі және компьютер (цифрлық зертхана)'],
    theory: [
      'Тепе-теңдік күйінен ауытқытып жіберілген жүк гармониялық тербеледі: $$x = A cos ωt$$ мұндағы $A$ — амплитуда, $ω$ — циклдік жиілік.',
      'Серіппелі маятниктің циклдік жиілігі мен периоды: $$ω = √{k/m}, T = {2π}/ω = 2π√{m/k}$$',
      'Жылдамдық $v = -Aω sin ωt$, оның ең үлкен мәні $v_"max" = Aω$. Тербелістің толық энергиясы сақталады: $${mv^2}/2 + {kx^2}/2 = {kA^2}/2$$',
      'Периодтың квадраты массаға пропорционал: $T^2 = {4π^2}/k · m$. $T^2(m)$ графигінің еңісінен қатаңдықты табуға болады: $$k = {4π^2 m}/{T^2}$$',
    ],
    steps: [
      'Серіппені және жүктің массасын $m$ таңдаңыз. Жүкті тінтуірмен төмен тартып жіберіңіз (немесе «Тартып жіберу» батырмасын басыңыз). Датчик $4$ с бойы $x(t)$ графигін жазады.',
      'Графикті шертіп, екі курсорды бір-бірінен $n$ период қашықтықтағы екі өркешке қойыңыз. Периодты табыңыз: $T = {Δt}/n$.',
      'Графиктен амплитуданы $A$ (см) оқыңыз. $T$ мен $A$ мәндерін енгізіп, «Кестеге жазу» батырмасын басыңыз.',
      'Әр серіппе үшін бірнеше масса алып, тәжірибені қайталаңыз. $T^2(m)$ графигінің еңісінен $k$ мәнін табыңыз.',
    ],
    questions: [
      'Амплитуда өзгергенде период өзгерді ме? Бұл гармониялық тербелістің қандай қасиетін көрсетеді?',
      'Неліктен $T^2(m)$ графигі координат басынан өтетін түзу болады? Еңісі неге тең?',
      'Жүк тепе-теңдік күйінен өткенде кинетикалық және потенциалдық энергия қандай болады?',
      'Массасы $0,2$ кг жүк қатаңдығы $20$ Н/м серіппеде $4$ см амплитудамен тербеледі. Оның ең үлкен жылдамдығын есептеңіз.',
    ],
  },
  en: {
    aim: 'To study the harmonic oscillation of a mass on a spring: measure the period and amplitude on the graph of a motion sensor, then find the angular frequency, the largest speed, the energy of the oscillation and the stiffness of the spring.',
    equipment: ['A clamp stand', 'Springs of different stiffness', 'Loads of $100$–$400$ g', 'An ultrasonic motion sensor and a computer (data logger)'],
    theory: [
      'A load pulled away from its rest position and released oscillates harmonically: $$x = A cos ωt$$ where $A$ is the amplitude and $ω$ the angular frequency.',
      'The angular frequency and the period of a mass on a spring are $$ω = √{k/m}, T = {2π}/ω = 2π√{m/k}$$',
      'The velocity is $v = -Aω sin ωt$, its largest value is $v_"max" = Aω$. The total energy of the oscillation is conserved: $${mv^2}/2 + {kx^2}/2 = {kA^2}/2$$',
      'The square of the period is proportional to the mass: $T^2 = {4π^2}/k · m$. The stiffness can be found from the gradient of the $T^2(m)$ graph: $$k = {4π^2 m}/{T^2}$$',
    ],
    steps: [
      'Choose a spring and the mass $m$. Drag the load down with the mouse and let go (or press "Pull and release"). The sensor records the $x(t)$ graph for $4$ s.',
      'Click on the graph to put the two cursors on two crests $n$ periods apart. Find the period: $T = {Δt}/n$.',
      'Read the amplitude $A$ (cm) on the graph. Enter $T$ and $A$ and press "Record in the table".',
      'Repeat with several masses on each spring. Find $k$ from the gradient of the $T^2(m)$ graph.',
    ],
    questions: [
      'Did the period change when the amplitude changed? What property of harmonic oscillation does this show?',
      'Why is the $T^2(m)$ graph a straight line through the origin? What is its gradient?',
      'What are the kinetic and the potential energy when the load passes the rest position?',
      'A $0.2$ kg load oscillates on a $20$ N/m spring with an amplitude of $4$ cm. Work out its largest speed.',
    ],
  },
};

const W = 900, H = 500, SX = 170, TOP = 36, YEQ = 250, PXC = 8, TMAX = 4;
const P: L.Plot = { x: 344, y: 50, w: 516, h: 200, x0: 0, x1: TMAX, y0: -6, y1: 6 };
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген серіппелі маятник, қозғалыс датчигі, x(t) графигі және энергия бағандары', k: 'Серіппе қатаңдығы k', m: 'Жүктің массасы m', pull: 'Тартып жіберу', stop: 'Тоқтату', T: 'Период T', A: 'Амплитуда A', need: 'Алдымен жүкті тербелтіп, периодты (с) және амплитуданы (см) енгізіңіз.', ok: 'Дұрыс өлшедіңіз!', badT: (v: string) => `Период дәл емес: T ≈ ${v} с. Курсорларды өркештерге дәлірек қойыңыз.`, badA: (v: string) => `Амплитуда дәл емес: A ≈ ${v} см.`, drag: 'Жүкті тінтуірмен төмен тартып жіберіңіз', sensor: 'Датчик', xl: 't, с', yl: 'x, см', col: { n: '№', k: 'k, Н/м', m: 'm, кг', A: 'A, см', T: 'T, с', T2: 'T², с²', w: 'ω, рад/с', v: 'vmax, м/с', E: 'E, мДж', kc: 'k = 4π²m/T², Н/м', ch: 'Тексеру' }, chart: 'Период квадратының массаға тәуелділігі' },
      { scene: 'A mass on a spring hanging from a clamp stand, a motion sensor, the x(t) graph and energy bars', k: 'Spring stiffness k', m: 'Mass of the load m', pull: 'Pull and release', stop: 'Stop', T: 'Period T', A: 'Amplitude A', need: 'First set the load oscillating, then enter the period (s) and the amplitude (cm).', ok: 'Measured correctly!', badT: (v: string) => `The period is off: T ≈ ${v} s. Put the cursors on the crests more exactly.`, badA: (v: string) => `The amplitude is off: A ≈ ${v} cm.`, drag: 'Drag the load down with the mouse and let go', sensor: 'Sensor', xl: 't, s', yl: 'x, cm', col: { n: 'No.', k: 'k, N/m', m: 'm, kg', A: 'A, cm', T: 'T, s', T2: 'T², s²', w: 'ω, rad/s', v: 'vmax, m/s', E: 'E, mJ', kc: 'k = 4π²m/T², N/m', ch: 'Check' }, chart: 'Square of the period against mass' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = L.u('cm', c.lang), sU = L.u('s', c.lang);
    let ki = 1, m = 0.2, x0 = 0, ts = 0, run = false, hold: number | null = null;
    const cur: (number | null)[] = [null, null];
    let next = 0;
    const k = () => SPRINGS[ki];
    const x = () => (hold !== null ? hold : run ? position(x0, m, k(), ts) : 0);
    const stop = () => { run = false; ts = 0; x0 = 0; hold = null; cur[0] = cur[1] = null; next = 0; };
    const start = (a: number) => { x0 = Math.round(a * 10) / 10; ts = 0; run = Math.abs(x0) >= 0.5; hold = null; cur[0] = cur[1] = null; next = 0; tE.clear(); aE.clear(); };
    const kSel = c.select<string>({ label: S.k, options: SPRINGS.map((q, i) => ({ value: String(i), text: `${q} ${L.u('Nm', c.lang)}` })), value: '1', onChange: (v) => { ki = Number(v); stop(); } });
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${L.u('kg', c.lang)}` })), value: '0.2', onChange: (v) => { m = Number(v); stop(); } });
    const pullB = c.button(S.pull, () => start(-kit.rand(2, 5, 0.1)));
    const stopB = c.button(S.stop, stop);
    const tE = c.entry({ label: S.T, unit: sU });
    const aE = c.entry({ label: S.A, unit: cm });
    type Row = { k: number; m: number; A: number; T: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const T = tE.read(), A = aE.read();
      if (T === null || A === null || T <= 0 || A <= 0 || x0 === 0) { c.msg.say(S.need); return; }
      const Tt = period(m, k()), At = Math.abs(x0);
      const okT = Math.abs(T - Tt) <= Math.max(0.02, 0.03 * Tt) + kit.slack(Tt), okA = Math.abs(A - At) <= 0.25 + kit.slack(At);
      table.add({ k: k(), m, A, T, ok: okT && okA });
      pts[ki].points.push([m, T * T]); pts[ki].points.sort((a, b) => a[0] - b[0]);
      if (!lines[ki].points.length) lines[ki].points.push([0, 0], [0.45, period(0.45, k()) ** 2]);
      chart.draw();
      c.msg.say(okT && okA ? S.ok : !okT ? S.badT(c.n(Tt, 2)) : S.badA(c.n(At, 1)));
      c.result({ k_Nm: k(), m_kg: m, A_cm: A, T_s: T, k_from_T: kFromPeriod(m, T) });
    }, 'pri');
    c.panel(c.group('', kSel.el, mSel.el, c.acts(pullB, stopB)), c.group('', tE.el, aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.A, cell: (r) => c.n(r.A, 1) },
      { head: S.col.T, cell: (r) => c.n(r.T, 2) },
      { head: S.col.T2, cell: (r) => c.n(r.T * r.T, 3) },
      { head: S.col.w, cell: (r) => c.n((2 * Math.PI) / r.T, 2) },
      { head: S.col.v, cell: (r) => c.n(((2 * Math.PI) / r.T) * r.A / 100, 2) },
      { head: S.col.E, cell: (r) => c.n(energy(r.k, r.A / 100) * 1000, 1) },
      { head: S.col.kc, cell: (r) => c.n(kFromPeriod(r.m, r.T), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, кг', 'm, kg'), yLabel: c.t('T², с²', 'T², s²'), x: [0, 0.45], y: [0, 1.8], legend: true });
    const lines = SPRINGS.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = SPRINGS.map((q, i) => chart.add({ name: `k = ${q} ${L.u('Nm', c.lang)}`, color: COLORS[i], points: [], dots: true }));

    const loadH = () => 20 + m * 60;
    E.drag(st, (px, py) => {
      const top = YEQ - x() * PXC;
      if (px > SX - 34 && px < SX + 34 && py > top - 6 && py < top + loadH() + 12) { run = false; return true; }
      if (L.inside(px, py, [P.x, P.y, P.w, P.h])) {
        const t = kit.clamp(L.vx(P, px), 0, TMAX);
        const i = cur[0] !== null && cur[1] !== null ? (Math.abs(t - cur[0]) < Math.abs(t - cur[1]) ? 0 : 1) : next;
        cur[i] = Math.round(t * 100) / 100; next = 1 - i;
      }
      return false;
    }, (_px, py) => { hold = kit.clamp(-(py - YEQ - loadH() / 2) / PXC, -5, 5); }, () => { const a = hold ?? 0; hold = null; start(a); });

    c.view3d(() => ({ x: x(), k: k(), m, x0, run, ts, hold: (v: number) => { run = false; hold = kit.clamp(v, -5, 5); }, drop: () => { const a = hold ?? 0; hold = null; start(a); } }));
    c.loop((dt) => {
      if (run) ts += dt;
      const xx = x(), top = YEQ - xx * PXC, v = run ? velocity(x0, m, k(), ts) : 0;
      st.begin();
      // stand, spring and load
      kit.box(ctx, 50, TOP - 16, 190, 12, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 50, TOP - 16, 12, 470, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 20, H - 20, 130, 14, '#9aa1ad', D.metalDark, 3);
      kit.spring(ctx, SX, TOP - 4, SX, top, 16, 22, COLORS[ki]);
      kit.weight(ctx, SX, top - 8, `${Math.round(m * 1000)} ${L.u('g', c.lang)}`, loadH(), 52);
      kit.line(ctx, SX - 60, YEQ + 8, SX + 60, YEQ + 8, D.mute, 1, [4, 3]);
      kit.txt(ctx, 'x = 0', SX + 64, YEQ + 8, { size: 11, align: 'left', color: D.mute });
      // motion sensor and its beam
      kit.box(ctx, SX - 30, 436, 60, 26, '#495057', D.ink, 4);
      kit.circle(ctx, SX - 12, 449, 7, '#adb5bd', null); kit.circle(ctx, SX + 12, 449, 7, '#adb5bd', null);
      kit.txt(ctx, S.sensor, SX + 36, 449, { size: 11, align: 'left', color: D.mute });
      kit.line(ctx, SX, 434, SX, top + loadH() + 2, 'rgba(29,43,216,0.35)', 1.2, [3, 4]);
      if (!run && hold === null) kit.txt(ctx, S.drag, 344, 486, { size: 12, align: 'left', color: D.ac });
      kit.txt(ctx, `k = ${k()} ${L.u('Nm', c.lang)}`, 260, 410, { size: 12, align: 'left' });
      // x(t) graph with the cursors
      L.plotPanel(ctx, P, { mx: 0.5, my: 2, nx: 5, ny: 4, xl: S.xl, yl: S.yl, lang: c.lang, dx: 1 });
      if (x0 !== 0 && (run || ts > 0)) L.plotFn(ctx, P, (t) => position(x0, m, k(), t), COLORS[ki], 2, 0, Math.min(ts, TMAX));
      cur.forEach((t, i) => { if (t !== null) L.cursor(ctx, P, t, i ? D.violet : D.orange, i ? 't₂' : 't₁'); });
      const lab = [`t₁ = ${cur[0] === null ? '—' : c.n(cur[0], 2)} ${sU}`, `t₂ = ${cur[1] === null ? '—' : c.n(cur[1], 2)} ${sU}`, `Δt = ${cur[0] === null || cur[1] === null ? '—' : c.n(Math.abs(cur[1] - cur[0]), 2)} ${sU}`];
      lab.forEach((s, i) => E.lcd(ctx, 430 + i * 170, 330, 150, s, { size: 15 }));
      // energy bars (mJ)
      const Ek = (m * (v / 100) ** 2) / 2 * 1000, Ep = (k() * (xx / 100) ** 2) / 2 * 1000, Et = Math.max(energy(k(), 5 / 100) * 1000, 1e-9);
      [[`Ek`, Ek, '#2f6fdf'], [`Ep`, Ep, '#e64980'], ['E', Ek + Ep, '#868e96']].forEach(([n, val, col], i) => {
        const y = 392 + i * 30, len = Math.min(330, ((val as number) / Et) * 330);
        kit.txt(ctx, n as string, 360, y, { size: 13, weight: 600, align: 'left' });
        kit.box(ctx, 400, y - 9, 330, 18, '#f1f3f5', D.rule, 3);
        if (len > 0.5) kit.box(ctx, 400, y - 9, len, 18, col as string, null, 3);
        kit.txt(ctx, `${c.n(val as number, 1)} ${L.u('mJ', c.lang)}`, 742, y, { size: 12, align: 'left' });
      });
    });
    c.msg.say(c.t('Жүкті төмен тартып жіберіңіз, сосын графиктегі курсорлармен периодты өлшеңіз.', 'Pull the load down and let go, then measure the period with the cursors on the graph.'));
  },
});
