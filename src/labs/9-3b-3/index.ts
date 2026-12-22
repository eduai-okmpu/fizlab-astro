/** 9.3B-3 Calculating the period of a pendulum by the formula and checking it with a stopwatch over N oscillations. */
import * as kit from '../../kit';
import * as G_ from '../_lib/QA-G';
import * as Hh from '../_lib/QA-H';
import * as K from '../_lib/QA-K';
import * as N_ from '../_lib/QA-N';
import { period0, period, step, gateDone, diffPct, G, MASSES, SWINGS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Математикалық маятниктің тербеліс периодын формула бойынша есептеп, оны тәжірибеде өлшенген периодпен салыстыру; периодтың ұзындыққа, массаға және амплитудаға тәуелділігін тексеру.',
    equipment: ['Штатив', 'Жіпке ілінген массалары әр түрлі үш шарик', 'Өлшеуіш таспа', 'Тербеліс санағышы бар жарық қақпасы және электрондық секундомер'],
    theory: [
      'Кіші ауытқуларда математикалық маятниктің периоды тек жіптің ұзындығы мен еркін түсу үдеуіне тәуелді: $$T = 2π√{l/g}$$ мұндағы $g = 9,81$ м/с².',
      'Период жүктің массасына тәуелді емес. Ауытқу бұрышы үлкен болса (шамамен $15°$-тан артық), период формуладан сәл ұзарады.',
      'Тәжірибеде $N$ толық тербелістің уақытын $t$ өлшеп, периодты табады: $T = t/N$. Тербеліс жиілігі: $ν = 1/T$.',
    ],
    steps: [
      'Жіптің ұзындығын $l$, шариктің массасын және ауытқу бұрышын таңдаңыз.',
      'Периодты $T = 2π√{l/g}$ формуласымен есептеп, жауапты ($0,01$ с дәлдікпен) жазыңыз.',
      '«Жіберу», сосын «Өлшеуді бастау» батырмасын басыңыз. Шарик жарық қақпасынан алғаш өткенде секундомер қосылады, $N$ толық тербелістен кейін өзі тоқтайды. Оның көрсетуін $t$ жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз: есептелген және өлшенген периодтар салыстырылады.',
      'Ұзындықты, массаны және бұрышты өзгертіп (бір уақытта біреуін ғана) қайталаңыз. $T(l)$ графигін қарастырыңыз.',
    ],
    questions: [
      'Маятниктің периоды массаға тәуелді ме? Тәжірибе нәтижесімен дәлелдеңіз.',
      'Жіптің ұзындығын 4 есе арттырса, период қалай өзгереді?',
      'Ауытқу бұрышы $30°$ болғанда өлшенген период формуламен сәйкес келді ме? Неліктен?',
      'Секундтық маятниктің (периоды $2$ с) ұзындығын есептеңіз.',
    ],
  },
  en: {
    aim: 'To calculate the period of a simple pendulum by the formula and compare it with the period measured by experiment; to check how the period depends on the length, the mass and the amplitude.',
    equipment: ['A clamp stand', 'Three balls of different mass on a thread', 'A tape measure', 'A light gate with an oscillation counter and an electronic timer'],
    theory: [
      'For small swings the period of a simple pendulum depends only on the length of the thread and the free-fall acceleration: $$T = 2π√{l/g}$$ where $g = 9.81$ m/s².',
      'The period does not depend on the mass of the load. For large angles (more than about $15°$) the period is a little longer than the formula gives.',
      'In the experiment, time $N$ full oscillations and find the period: $T = t/N$. The frequency is $ν = 1/T$.',
    ],
    steps: [
      'Choose the length of the thread $l$, the mass of the ball and the angle.',
      'Calculate the period with $T = 2π√{l/g}$ and enter it (to $0.01$ s).',
      'Press "Release", then "Start timing". The timer starts when the ball first crosses the light gate and stops by itself after $N$ full oscillations. Enter its reading $t$.',
      'Press "Record in the table": the calculated and the measured periods are compared.',
      'Repeat, changing the length, the mass or the angle (only one at a time). Look at the graph of $T$ against $l$.',
    ],
    questions: [
      'Does the period of a pendulum depend on its mass? Use your results to show it.',
      'How does the period change if the thread is made 4 times longer?',
      'At an angle of $30°$, did the measured period agree with the formula? Why?',
      'Calculate the length of a "seconds pendulum" (period $2$ s).',
    ],
  },
};

const W = 900, H = 500, PX = 220, OX = 376, TOP = 34, OY = 52, TX = 250, LMAX = 1.6;
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Маятник, өлшеуіш таспа, ең төменгі нүктедегі жарық қақпасы және электрондық секундомер', l: 'Жіп ұзындығы l', m: 'Шарик массасы', a: 'Ауытқу бұрышы', N: 'Тербеліс саны N', go: 'Жіберу', stop: 'Тоқтату', arm: 'Өлшеуді бастау', Tc: 'Есептелген T', t: 'Секундомер көрсетуі t', need: 'Есептелген периодты және секундомердің көрсетуін жазыңыз.', noRun: 'Алдымен маятникті жіберіп, өлшеуді бастаңыз.', ok: (d: string) => `Екеуі де дұрыс! Айырмашылық ${d} %. Басқа шаманы өзгертіп қайталаңыз.`, badC: (T: string) => `Есептеу қате: T = 2π√(l/g) = ${T} с.`, badM: 'Секундомердің көрсетуі қате жазылған. Дисплейге қараңыз.', timer: 'Электрондық секундомер', cnt: 'Толық тербелістер', gate: 'жарық қақпасы', card: 'Маятник', ready: 'дайын', run: 'өлшеуде', done: 'аяқталды', trace: 'θ, °  (соңғы 8 с)', col: { n: '№', l: 'l, м', m: 'm, г', a: 'θ, °', Tc: 'T есеп., с', N: 'N', t: 't, с', T: 'T = t/N, с', d: 'Айырма, %', c1: 'Есеп', c2: 'Өлшеу' }, chart: 'Периодтың жіп ұзындығына тәуелділігі', theory: 'T = 2π√(l/g)' },
      { scene: 'A pendulum, a tape measure, a light gate at the lowest point and an electronic timer', l: 'Thread length l', m: 'Mass of the ball', a: 'Angle', N: 'Oscillations N', go: 'Release', stop: 'Stop', arm: 'Start timing', Tc: 'Calculated T', t: 'Timer reading t', need: 'Enter the calculated period and the timer reading.', noRun: 'First release the pendulum and start timing.', ok: (d: string) => `Both are right! The difference is ${d} %. Change another quantity and repeat.`, badC: (T: string) => `Calculation wrong: T = 2π√(l/g) = ${T} s.`, badM: 'The timer reading is entered wrongly. Look at the display.', timer: 'Electronic timer', cnt: 'Full oscillations', gate: 'light gate', card: 'Pendulum', ready: 'ready', run: 'timing', done: 'finished', trace: 'θ, °  (last 8 s)', col: { n: 'No.', l: 'l, m', m: 'm, g', a: 'θ, °', Tc: 'T calc., s', N: 'N', t: 't, s', T: 'T = t/N, s', d: 'Diff., %', c1: 'Calc.', c2: 'Meas.' }, chart: 'Period against the length of the thread', theory: 'T = 2π√(l/g)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, s_ = c.t('с', 's'), g_ = c.t('г', 'g'), m_ = c.t('м', 'm');
    let l = 1, mi = 1, amp = 8, N = SWINGS, s = { th: 0, w: 0 }, time = 0;
    // timer: 0 off, 1 armed (waits for the first pass), 2 timing, 3 finished
    let mode = 0, passes = 0, tm = 0, lastTh = 0;
    const trace: [number, number][] = [];
    const halt = () => { s = { th: 0, w: 0 }; mode = 0; passes = 0; tm = 0; };
    const lS = c.slider({ label: S.l, unit: m_, min: 0.2, max: LMAX, step: 0.05, value: l, digits: 2, onInput: (v) => { l = v; halt(); } });
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((m, i) => ({ value: String(i), text: `${c.n(m * 1000, 0)} ${g_}` })), value: '1', onChange: (v) => { mi = Number(v); halt(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 2, max: 30, step: 1, value: amp, onInput: (v) => { amp = v; halt(); } });
    const nSel = c.select<string>({ label: S.N, options: [SWINGS, 10, 20].map((q) => ({ value: String(q), text: String(q) })), value: String(SWINGS), onChange: (v) => { N = Number(v); mode = 0; passes = 0; tm = 0; } });
    const goB = c.button(S.go, () => { s = { th: (amp * Math.PI) / 180, w: 0 }; lastTh = s.th; mode = 0; passes = 0; tm = 0; });
    const stopB = c.button(S.stop, halt);
    const armB = c.button(S.arm, () => { if (s.th === 0 && s.w === 0) { c.msg.say(S.noRun); return; } mode = 1; passes = 0; tm = 0; });
    const cE = c.entry({ label: S.Tc, unit: s_ }), tE = c.entry({ label: S.t, unit: s_ });
    type Row = { l: number; mi: number; amp: number; N: number; t: number; Tc: number; ok1: boolean; ok2: boolean };
    const recB = c.button(c.w.record, () => {
      const Tc = cE.read(), t = tE.read();
      if (Tc === null || t === null || t <= 0) { c.msg.say(S.need); return; }
      if (mode !== 3) { c.msg.say(S.noRun); return; }
      const T0 = period0(l), ok1 = Math.abs(Tc - T0) <= 0.011 + kit.slack(T0), ok2 = Math.abs(t - tm) <= 0.006 + kit.slack(tm);
      table.add({ l, mi, amp, N, t, Tc, ok1, ok2 });
      pts[mi].points.push([l, t / N]); pts[mi].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok1 && ok2 ? S.ok(c.n(diffPct(t / N, Tc), 1)) : !ok1 ? S.badC(c.n(T0, 2)) : S.badM);
      c.result({ l, m: MASSES[mi], amp, N, t, T: t / N, Tcalc: Tc });
    }, 'pri');
    c.panel(c.group('', lS.el, mSel.el, aS.el, c.acts(goB, stopB)), c.group('', cE.el, nSel.el, c.acts(armB), tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.m, cell: (r) => c.n(MASSES[r.mi] * 1000, 0) },
      { head: S.col.a, cell: (r) => c.n(r.amp, 0) },
      { head: S.col.Tc, cell: (r) => c.n(r.Tc, 2) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.t, cell: (r) => c.n(r.t, 3) },
      { head: S.col.T, cell: (r) => c.n(r.t / r.N, 3) },
      { head: S.col.d, cell: (r) => c.n(diffPct(r.t / r.N, r.Tc), 1) },
      { head: S.col.c1, cell: (r) => (r.ok1 ? '✓' : '✗') },
      { head: S.col.c2, cell: (r) => (r.ok2 ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('l, м', 'l, m'), yLabel: c.t('T, с', 'T, s'), x: [0, LMAX], y: [0, 2.6], legend: true });
    const curve: [number, number][] = [];
    for (let x = 0; x <= LMAX + 1e-9; x += 0.02) curve.push([x, period0(x)]);
    chart.add({ name: S.theory, color: D.mute, points: curve, dash: [5, 4] });
    const pts = MASSES.map((m, i) => chart.add({ name: `${c.n(m * 1000, 0)} ${g_}`, color: COLORS[i], points: [], dots: true }));

    c.view3d(() => ({ l, m: MASSES[mi], amp, th: s.th, mode, passes, tm, N }));
    c.loop((dt) => {
      const n = 8, h = dt / n;
      for (let i = 0; i < n; i++) {
        step(s, h, l, G);
        if (mode === 2) tm += h;
        if (lastTh !== 0 && Math.sign(s.th) !== Math.sign(lastTh) && s.th !== 0) {
          if (mode === 1) { mode = 2; passes = 0; tm = 0; }
          else if (mode === 2 && gateDone(++passes, N)) mode = 3;
        }
        lastTh = s.th;
      }
      time += dt; trace.push([time, (s.th * 180) / Math.PI]);
      while (trace.length && trace[0][0] < time - 8) trace.shift();
      st.begin();
      N_.stand(ctx, 110, TOP, H, OX + 30);
      kit.box(ctx, TX - 34, TOP + 10, 34, 8, D.metalDark, null, 2);
      G_.vRuler(ctx, TX, OY, 0, LMAX + 0.05, PX, { minor: 0.01, major: 0.1, every: 0.1, fmt: (v) => c.n(v, 1), w: 34 });
      kit.txt(ctx, m_, TX - 17, OY + (LMAX + 0.05) * PX + 16, { size: 11, color: D.mute });
      const R = 8 + mi * 3, yl = OY + l * PX;
      kit.line(ctx, TX + 2, yl, OX - 30, yl, D.mute, 1, [2, 4]);
      N_.protractor(ctx, OX, OY, 120, 30, c.lang);
      kit.line(ctx, OX, OY, OX, yl + 30, D.rule, 1, [3, 3]);
      // light gate: its post, the far arm (behind the ball) and the beam
      const blocked = Math.abs(l * PX * Math.sin(s.th)) < R;
      kit.box(ctx, OX + 40, yl + 30, 8, H - 14 - yl - 30, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, OX - 30, yl + 22, 84, 10, '#596070', null, 3);
      kit.box(ctx, OX - 8, yl - 24, 16, 48, '#596070', null, 3);
      kit.circle(ctx, OX, yl, 3.5, blocked ? 'rgba(214,69,53,0.3)' : D.red, null);
      const bx = OX + l * PX * Math.sin(s.th), by = OY + l * PX * Math.cos(s.th);
      kit.line(ctx, OX, OY, bx, by, '#4a4f58', 1.3);
      kit.circle(ctx, OX, OY, 3.5, D.ink, null);
      N_.bob(ctx, bx, by, R, COLORS[mi]);
      ctx.strokeStyle = '#596070'; ctx.lineWidth = 1.5; ctx.strokeRect(OX - 8, yl - 24, 16, 48);
      ctx.fillStyle = 'rgba(89,96,112,0.18)'; ctx.fillRect(OX - 8, yl - 24, 16, 48);
      kit.circle(ctx, OX + 30, yl + 27, 3, blocked ? D.red : '#9aa0ab', null);
      kit.txt(ctx, S.gate, OX + 56, yl + 46, { size: 11, color: D.mute, align: 'left' });
      // timer, counter, card and the swing trace
      K.timerBox(ctx, 540, 40, 210, S.timer, c.n(tm, 3), s_, mode === 2);
      kit.txt(ctx, mode === 1 ? S.ready : mode === 2 ? S.run : mode === 3 ? S.done : '', 645, 120, { size: 11, color: mode === 3 ? D.green : D.mute });
      N_.counter(ctx, 815, 40, 110, S.cnt, String(Math.floor(passes / 2)));
      kit.txt(ctx, `N = ${N}`, 815, 112, { size: 12, color: D.mute });
      G_.infoCard(ctx, 540, 156, 340, [
        [`l = ${c.n(l, 2)} ${m_}      m = ${c.n(MASSES[mi] * 1000, 0)} ${g_}      θ = ${c.n(amp, 0)}°`, D.ink, true],
        [`g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, D.mute],
      ], { title: S.card });
      Hh.stripChart(ctx, 572, 278, 308, 168, trace.map(([a, b]) => [a - (trace[0]?.[0] ?? 0), b] as [number, number]), { t1: 8, y0: -30, y1: 30, ystep: 10, lang: c.lang, title: S.trace, color: COLORS[mi] });
    });
    c.msg.say(c.t('Алдымен периодты есептеңіз, сосын маятникті жіберіп, жарық қақпасымен тексеріңіз.', 'First calculate the period, then release the pendulum and check it with the light gate.'));
  },
});
