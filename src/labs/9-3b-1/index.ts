/** 9.3B-1 Finding the free-fall acceleration with a simple pendulum: the length read on a tape, N oscillations timed with a stopwatch. */
import * as kit from '../../kit';
import * as G from '../_lib/QA-G';
import * as Hh from '../_lib/QA-H';
import * as M from '../_lib/QA-M';
import * as N_ from '../_lib/QA-N';
import { period, gFrom, step, phase, nextLength, PLANETS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Математикалық маятниктің ұзындығы мен тербеліс периодын өлшеп, еркін түсу үдеуін анықтау.',
    equipment: ['Муфтасы мен табанының бар штатив', 'Жіпке ілінген шарик (математикалық маятник)', 'Өлшеуіш таспа', 'Секундомер'],
    theory: [
      'Математикалық маятник — созылмайтын жеңіл жіпке ілінген, өлшемі жіптің ұзындығынан әлдеқайда кіші жүк. Кіші бұрыштарда оның тербеліс периоды: $$T = 2π√{l/g}$$ мұндағы $l$ — ілу нүктесінен шариктің центріне дейінгі қашықтық.',
      'Периодты дәлірек табу үшін $N$ толық тербелістің уақытын $t$ өлшейді: $T = t/N$. Сонда еркін түсу үдеуі: $$g = {4π^2 l}/{T^2}$$',
      '$T^2$ шамасы $l$ ұзындыққа пропорционал, сондықтан $T^2(l)$ графигі координат басынан өтетін түзу болады.',
    ],
    steps: [
      'Ғаламшарды және кіші ауытқу бұрышын ($5$–$10°$) таңдаңыз. Жіпті «Ұзарту» немесе «Қысқарту» батырмаларымен өзгертіңіз.',
      'Ұлғайтқыш арқылы таспадан маятниктің ұзындығын $l$ (шарик центріне дейін) $1$ см дәлдікпен оқып, метрмен жазыңыз.',
      '«Жіберу» батырмасын басыңыз. Шарик шеткі нүктеде тұрғанда секундомерді қосыңыз да, санағыш $N$ толық тербеліс көрсеткенде тоқтатыңыз.',
      'Секундомердің көрсетуін $t$ жазып, «Кестеге жазу» батырмасын басыңыз. Кестеде $T$, $T^2$ және $g$ есептеледі.',
      'Ұзындықты кемінде 4 рет өзгертіп, өлшеуді қайталаңыз. $T^2(l)$ графигін қарастырыңыз.',
    ],
    questions: [
      'Жерде өлшенген $g$ мәндерінің орташасы қандай? Ол $9,81$ м/с²-тан неше пайызға ауытқиды?',
      'Неге бір тербелістің емес, $N$ тербелістің уақытын өлшейміз? $N = 5$ пен $N = 20$ нәтижелерін салыстырыңыз.',
      'Бұрышты $30°$ етіп алғанда табылған $g$ неге кішірейеді?',
      'Айда және Жерде бірдей ұзындықпен өлшенген периодтардың қатынасын табыңыз. Ол $√{g_Ж/g_А}$-ға тең бе?',
    ],
  },
  en: {
    aim: 'To measure the length and the period of a simple pendulum and use them to find the free-fall acceleration.',
    equipment: ['A clamp stand with a boss and a base', 'A small ball on a thread (a simple pendulum)', 'A tape measure', 'A stopwatch'],
    theory: [
      'A simple pendulum is a small load on a light thread that does not stretch. For small swings its period is $$T = 2π√{l/g}$$ where $l$ is the distance from the point of suspension to the centre of the ball.',
      'To find the period more precisely, time $N$ full oscillations: $T = t/N$. Then the free-fall acceleration is $$g = {4π^2 l}/{T^2}$$',
      '$T^2$ is proportional to $l$, so the graph of $T^2$ against $l$ is a straight line through the origin.',
    ],
    steps: [
      'Choose the planet and a small angle ($5$–$10°$). Change the thread with the "Lengthen" and "Shorten" buttons.',
      'Read the length of the pendulum $l$ (to the centre of the ball) on the tape through the magnifier, to $1$ cm, and enter it in metres.',
      'Press "Release". Start the stopwatch when the ball is at an end of its swing and stop it when the counter shows $N$ full oscillations.',
      'Enter the stopwatch reading $t$ and press "Record in the table". The table works out $T$, $T^2$ and $g$.',
      'Change the length at least 4 times and repeat. Look at the graph of $T^2$ against $l$.',
    ],
    questions: [
      'What is the mean of your values of $g$ on Earth? By what percentage does it differ from $9.81$ m/s²?',
      'Why do we time $N$ oscillations and not just one? Compare your results for $N = 5$ and $N = 20$.',
      'Why does the value of $g$ come out smaller when the angle is $30°$?',
      'Find the ratio of the periods measured with the same length on the Moon and on Earth. Is it equal to $√{g_E/g_M}$?',
    ],
  },
};

const W = 900, H = 500, PX = 220, OX = 376, TOP = 34, OY = 52, TX = 250, R = 12;
const COLORS = ['#2f6fdf', '#868e96', '#d9480f', '#7048e8'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген маятник, өлшеуіш таспа, ұлғайтқыш, секундомер және тербеліс санағышы', pl: 'Ғаламшар', a: 'Ауытқу бұрышы', N: 'Тербеліс саны N', longer: 'Ұзарту', shorter: 'Қысқарту', go: 'Жіберу', stop: 'Тоқтату', sw: 'Секундомер: қосу / тоқтату', sw0: 'Секундомерді нөлдеу', l: 'Ұзындық l', t: 'Секундомер көрсетуі t', need: 'Ұзындықты (м) және N тербеліс уақытын (с) жазыңыз.', ok: (g: string) => `Жақсы өлшеу! g ≈ ${g} м/с².`, badL: (l: string) => `Ұзындық қате оқылған: l = ${l} м. Ұлғайтқышқа қараңыз.`, bad: (T: string) => `Период алшақ: T ≈ ${T} с болуы керек. Санағыш N көрсеткенде секундомерді тоқтатыңыз.`, watch: 'Секундомер', cnt: 'Толық тербелістер', lens: 'Ұлғайтқыш: таспа шарик центрі деңгейінде', card: 'Тәжірибе', trace: 'θ, °  (соңғы 8 с)', mean: (n: number, g: string, p: string) => `${p}: ${n} дұрыс өлшеудің орташасы g = ${g} м/с²`, col: { n: '№', p: 'Ғаламшар', l: 'l, м', N: 'N', t: 't, с', T: 'T, с', T2: 'T², с²', g: 'g, м/с²', c1: 'l', c2: 't' }, chart: 'Период квадратының ұзындыққа тәуелділігі T²(l)' },
      { scene: 'A pendulum on a clamp stand, a tape measure, a magnifier, a stopwatch and an oscillation counter', pl: 'Planet', a: 'Angle', N: 'Oscillations N', longer: 'Lengthen', shorter: 'Shorten', go: 'Release', stop: 'Stop', sw: 'Stopwatch: start / stop', sw0: 'Reset the stopwatch', l: 'Length l', t: 'Stopwatch reading t', need: 'Enter the length (m) and the time for N oscillations (s).', ok: (g: string) => `Good measurement! g ≈ ${g} m/s².`, badL: (l: string) => `The length is misread: l = ${l} m. Look through the magnifier.`, bad: (T: string) => `The period is too far off: T should be about ${T} s. Stop the stopwatch when the counter shows N.`, watch: 'Stopwatch', cnt: 'Full oscillations', lens: 'Magnifier: the tape at the level of the ball centre', card: 'Experiment', trace: 'θ, °  (last 8 s)', mean: (n: number, g: string, p: string) => `${p}: mean of ${n} good runs g = ${g} m/s²`, col: { n: 'No.', p: 'Planet', l: 'l, m', N: 'N', t: 't, s', T: 'T, s', T2: 'T², s²', g: 'g, m/s²', c1: 'l', c2: 't' }, chart: 'Square of the period against the length, T²(l)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, m_ = c.t('м', 'm');
    let pi = 0, l = kit.rand(0.6, 1.2, 0.01), amp = 8, N = 10, s = { th: 0, w: 0 }, acc = 0, ph = 0;
    let watchT = 0, watchOn = false, time = 0;
    const trace: [number, number][] = [];
    const g = () => PLANETS[pi].g;
    const resetWatch = () => { watchOn = false; watchT = 0; acc = 0; };
    const halt = () => { s = { th: 0, w: 0 }; resetWatch(); };
    const pSel = c.select<string>({ label: S.pl, options: PLANETS.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (v) => { pi = Number(v); halt(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 2, max: 30, step: 1, value: amp, onInput: (v) => { amp = v; } });
    const nSel = c.select<string>({ label: S.N, options: [5, 10, 20].map((q) => ({ value: String(q), text: String(q) })), value: '10', onChange: (v) => { N = Number(v); } });
    const longB = c.button(S.longer, () => { l = nextLength(l, 1, Math.random()); halt(); });
    const shortB = c.button(S.shorter, () => { l = nextLength(l, -1, Math.random()); halt(); });
    const goB = c.button(S.go, () => { s = { th: (amp * Math.PI) / 180, w: 0 }; ph = phase(s.th, 0, l, g()); });
    const stopB = c.button(S.stop, halt);
    const swB = c.button(S.sw, () => { watchOn = !watchOn; });
    const sw0B = c.button(S.sw0, resetWatch);
    const lE = c.entry({ label: S.l, unit: m_ }), tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    const meanN = c.note('');
    type Row = { pi: number; l: number; N: number; t: number; okL: boolean; okT: boolean };
    const recB = c.button(c.w.record, () => {
      const lt = lE.read(), t = tE.read();
      if (lt === null || lt <= 0 || t === null || t <= 0) { c.msg.say(S.need); return; }
      const T = t / N, Tt = period(l, g(), (amp * Math.PI) / 180);
      const okL = M.withinHalf(lt, l, 0.01), okT = Math.abs(T - Tt) <= 0.02 * Tt;
      table.add({ pi, l: lt, N, t, okL, okT });
      pts[pi].points.push([lt, T * T]); pts[pi].points.sort((a, b) => a[0] - b[0]);
      lines[pi].points = [[0, 0], [2, (4 * Math.PI ** 2 * 2) / g()]];
      chart.draw();
      const good = table.rows.filter((r) => r.pi === pi && r.okL && r.okT);
      if (good.length) meanN.set(S.mean(good.length, c.n(good.reduce((a, r) => a + gFrom(r.l, r.t / r.N), 0) / good.length, 2), PLANETS[pi][c.lang]));
      c.msg.say(!okL ? S.badL(c.n(l, 2)) : okT ? S.ok(c.n(gFrom(lt, T), 2)) : S.bad(c.n(Tt, 2)));
      c.result({ planet: PLANETS[pi].id, l: lt, N, t, T, g: gFrom(lt, T) });
    }, 'pri');
    c.panel(c.group('', pSel.el, aS.el, c.acts(longB, shortB), c.acts(goB, stopB)), c.group('', nSel.el, c.acts(swB, sw0B), lE.el, tE.el, c.acts(recB), meanN.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLANETS[r.pi][c.lang] },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(r.t / r.N, 3) },
      { head: S.col.T2, cell: (r) => c.n((r.t / r.N) ** 2, 3) },
      { head: S.col.g, cell: (r) => c.n(gFrom(r.l, r.t / r.N), 2) },
      { head: S.col.c1, cell: (r) => (r.okL ? '✓' : '✗') },
      { head: S.col.c2, cell: (r) => (r.okT ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('l, м', 'l, m'), yLabel: c.t('T², с²', 'T², s²'), x: [0, 2], y: [0, 10], autoY: true, legend: true });
    const lines = PLANETS.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = PLANETS.map((p, i) => chart.add({ name: p[c.lang], color: COLORS[i], points: [], dots: true }));

    c.view3d(() => ({ planet: PLANETS[pi], l, amp, N, th: s.th, watchT, watchOn }));
    c.loop((dt) => {
      for (let i = 0; i < 4; i++) {
        step(s, dt / 4, l, g());
        const p = phase(s.th, s.w, l, g());
        let d = p - ph; if (d < -Math.PI) d += 2 * Math.PI; if (d > Math.PI) d -= 2 * Math.PI;
        if (watchOn && (s.th !== 0 || s.w !== 0)) acc += d;
        ph = p;
      }
      if (watchOn) watchT += dt;
      time += dt; trace.push([time, (s.th * 180) / Math.PI]);
      while (trace.length && trace[0][0] < time - 8) trace.shift();
      const sh = trace.length ? trace[0][0] : 0;
      const full = Math.max(0, Math.floor(acc / (2 * Math.PI) + 1e-6));
      st.begin();
      N_.stand(ctx, 110, TOP, H, OX + 30);
      // tape measure hanging from the arm, zero at the point of suspension
      kit.box(ctx, TX - 34, TOP + 10, 34, 8, D.metalDark, null, 2);
      G.vRuler(ctx, TX, OY, 0, 1.95, PX, { minor: 0.01, major: 0.1, every: 0.1, fmt: (v) => c.n(v, 1), w: 34 });
      kit.txt(ctx, m_, TX - 17, OY + 1.95 * PX + 16, { size: 11, color: D.mute });
      const yl = OY + l * PX;
      kit.line(ctx, TX + 2, yl, OX - R - 4, yl, D.ac, 1, [3, 3]);
      N_.protractor(ctx, OX, OY, 120, 30, c.lang);
      kit.line(ctx, OX, OY, OX, yl + 26, D.rule, 1, [3, 3]);
      const bx = OX + l * PX * Math.sin(s.th), by = OY + l * PX * Math.cos(s.th);
      kit.line(ctx, OX, OY, bx, by, '#4a4f58', 1.3);
      kit.circle(ctx, OX, OY, 3.5, D.ink, null);
      N_.bob(ctx, bx, by, R, '#d9480f');
      // instruments
      N_.watch(ctx, 600, 128, 1.25, Math.floor(watchT * 100 + 1e-6) / 100, c.lang, watchOn, S.watch);
      N_.counter(ctx, 790, 70, 120, S.cnt, String(full), full >= N && watchOn ? D.red : '#1f3b1a');
      M.zoomScale(ctx, [530, 250, 150, 226], { value: l, span: 0.16, minor: 0.01, major: 0.1, fmt: (v) => c.n(v, 2), vertical: true, unit: m_, label: S.lens, spot: [TX - 34, yl - 16, 38, 32] });
      G.infoCard(ctx, 712, 250, 168, [
        [`${c.t('Ғаламшар', 'Planet')}: ${PLANETS[pi][c.lang]}`, D.ink, true],
        `${c.t('Бұрыш', 'Angle')}: ${c.n(amp, 0)}°`,
        `N = ${N}`,
      ], { title: S.card });
      Hh.stripChart(ctx, 742, 382, 138, 94, trace.map(([a, b]) => [a - sh, b] as [number, number]), { t1: 8, y0: -30, y1: 30, ystep: 15, lang: c.lang, title: S.trace, color: '#d9480f' });
    });
    c.msg.say(c.t('Таспадан ұзындықты оқып, маятникті жіберіңіз де, секундомермен N тербелістің уақытын өлшеңіз.', 'Read the length on the tape, release the pendulum and time N oscillations with the stopwatch.'));
  },
});
