/** 9.3B-3 Calculating the period of a pendulum by the formula and checking it with a stopwatch over N oscillations. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { period0, period, step, G, MASSES, SWINGS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Математикалық маятниктің тербеліс периодын формула бойынша есептеп, оны тәжірибеде өлшенген периодпен салыстыру; периодтың ұзындыққа, массаға және амплитудаға тәуелділігін тексеру.',
    equipment: ['Штатив', 'Жіпке ілінген массалары әр түрлі үш шарик', 'Өлшеуіш таспа', 'Секундомер', 'Тербеліс санағышы бар жарық қақпасы'],
    theory: [
      'Кіші ауытқуларда математикалық маятниктің периоды тек жіптің ұзындығы мен еркін түсу үдеуіне тәуелді: $$T = 2π√{l/g}$$ мұндағы $g = 9,81$ м/с².',
      'Период жүктің массасына тәуелді емес. Ауытқу бұрышы үлкен болса (шамамен $15°$-тан артық), период формуладан сәл ұзарады.',
      'Тәжірибеде $N$ толық тербелістің уақытын $t$ өлшеп, периодты табады: $T = t/N$. Тербеліс жиілігі: $ν = 1/T$.',
    ],
    steps: [
      'Жіптің ұзындығын $l$, шариктің массасын және ауытқу бұрышын таңдаңыз.',
      'Периодты $T = 2π√{l/g}$ формуласымен есептеп, жауапты ($0,01$ с дәлдікпен) жазыңыз.',
      '«Жіберу» батырмасын басқанда секундомерді қосыңыз. Санағыш $N$ толық тербелісті көрсеткенде секундомерді тоқтатып, уақытты $t$ жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз: есептелген және өлшенген периодтар салыстырылады.',
      'Басқа ұзындықтар мен массалар үшін қайталап, $T(l)$ графигін қарастырыңыз.',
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
    equipment: ['A clamp stand', 'Three balls of different mass on a thread', 'A tape measure', 'A stopwatch', 'A light gate with an oscillation counter'],
    theory: [
      'For small swings the period of a simple pendulum depends only on the length of the thread and the free-fall acceleration: $$T = 2π√{l/g}$$ where $g = 9.81$ m/s².',
      'The period does not depend on the mass of the load. For large angles (more than about $15°$) the period is a little longer than the formula gives.',
      'In the experiment, time $N$ full oscillations and find the period: $T = t/N$. The frequency is $ν = 1/T$.',
    ],
    steps: [
      'Choose the length of the thread $l$, the mass of the ball and the angle.',
      'Calculate the period with $T = 2π√{l/g}$ and enter it (to $0.01$ s).',
      'Start the stopwatch when you press "Release". Stop it when the counter shows $N$ full oscillations and enter the time $t$.',
      'Press "Record in the table": the calculated and the measured periods are compared.',
      'Repeat for other lengths and masses and look at the graph of $T$ against $l$.',
    ],
    questions: [
      'Does the period of a pendulum depend on its mass? Use your results to show it.',
      'How does the period change if the thread is made 4 times longer?',
      'At an angle of $30°$, did the measured period agree with the formula? Why?',
      'Calculate the length of a "seconds pendulum" (period $2$ s).',
    ],
  },
};

const W = 900, H = 480, PX = 230, OX = 330, OY = 34, LMAX = 1.6;
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Маятник, өлшеуіш таспа, санағышы бар жарық қақпасы және секундомер', l: 'Жіп ұзындығы l', m: 'Шарик массасы', a: 'Ауытқу бұрышы', N: 'Тербеліс саны N', go: 'Жіберу', stop: 'Маятникті тоқтату', sw: 'Секундомер: қосу / тоқтату', sw0: 'Секундомерді нөлдеу', Tc: 'Есептелген T', t: 'N тербеліс уақыты t', need: 'Есептелген периодты және өлшенген уақытты жазыңыз.', ok: 'Екеуі де дұрыс! Басқа ұзындықпен немесе массамен қайталаңыз.', badC: (T: string) => `Есептеу қате: T = 2π√(l/g) = ${T} с.`, badM: (T: string) => `Өлшеу алшақ: T = ${T} с шамасында. N тербелісті санағыш бойынша қайта өлшеңіз.`, counter: 'Санағыш', col: { n: '№', l: 'l, м', m: 'm, г', N: 'N', t: 't, с', T: 'T = t/N, с', Tc: 'T есеп., с', c1: 'Есептеу', c2: 'Өлшеу' }, chart: 'Периодтың жіп ұзындығына тәуелділігі', theory: 'T = 2π√(l/g)' },
      { scene: 'A pendulum, a tape measure, a light gate with a counter and a stopwatch', l: 'Thread length l', m: 'Mass of the ball', a: 'Angle', N: 'Oscillations N', go: 'Release', stop: 'Stop the pendulum', sw: 'Stopwatch: start / stop', sw0: 'Reset the stopwatch', Tc: 'Calculated T', t: 'Time for N oscillations t', need: 'Enter the calculated period and the measured time.', ok: 'Both are right! Repeat with another length or mass.', badC: (T: string) => `Calculation wrong: T = 2π√(l/g) = ${T} s.`, badM: (T: string) => `Measurement too far off: T is about ${T} s. Time N oscillations again using the counter.`, counter: 'Counter', col: { n: 'No.', l: 'l, m', m: 'm, g', N: 'N', t: 't, s', T: 'T = t/N, s', Tc: 'T calc., s', c1: 'Calculation', c2: 'Measurement' }, chart: 'Period against the length of the thread', theory: 'T = 2π√(l/g)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, s_ = c.t('с', 's'), g_ = c.t('г', 'g');
    let l = 1, mi = 1, amp = 8, N = SWINGS, s = { th: 0, w: 0 }, full = 0, lastW = 0;
    const watch = new E.Watch();
    const halt = () => { s = { th: 0, w: 0 }; full = 0; watch.reset(); };
    const lS = c.slider({ label: S.l, unit: c.t('м', 'm'), min: 0.2, max: LMAX, step: 0.05, value: l, digits: 2, onInput: (v) => { l = v; halt(); } });
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((m, i) => ({ value: String(i), text: `${c.n(m * 1000, 0)} ${g_}` })), value: '1', onChange: (v) => { mi = Number(v); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 2, max: 30, step: 1, value: amp, onInput: (v) => { amp = v; } });
    const nSel = c.select<string>({ label: S.N, options: [SWINGS, 10, 20].map((q) => ({ value: String(q), text: String(q) })), value: String(SWINGS), onChange: (v) => { N = Number(v); } });
    const goB = c.button(S.go, () => { s = { th: (amp * Math.PI) / 180, w: 0 }; full = 0; lastW = 0; });
    const stopB = c.button(S.stop, halt);
    const swB = c.button(S.sw, () => watch.toggle());
    const sw0B = c.button(S.sw0, () => watch.reset());
    const cE = c.entry({ label: S.Tc, unit: s_ }), tE = c.entry({ label: S.t, unit: s_ });
    type Row = { l: number; mi: number; N: number; t: number; Tc: number; ok1: boolean; ok2: boolean };
    const recB = c.button(c.w.record, () => {
      const Tc = cE.read(), t = tE.read();
      if (Tc === null || t === null || t <= 0) { c.msg.say(S.need); return; }
      const T0 = period0(l), Tm = period(l, (amp * Math.PI) / 180), ok1 = Math.abs(Tc - T0) <= 0.011, ok2 = Math.abs(t / N - Tm) <= 0.03 * Tm;
      table.add({ l, mi, N, t, Tc, ok1, ok2 });
      pts[mi].points.push([l, t / N]); pts[mi].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok1 && ok2 ? S.ok : !ok1 ? S.badC(c.n(T0, 2)) : S.badM(c.n(Tm, 2)));
      c.result({ l, m: MASSES[mi], amp, N, t, T: t / N, Tcalc: Tc });
    }, 'pri');
    c.panel(c.group('', lS.el, mSel.el, aS.el, c.acts(goB, stopB)), c.group('', cE.el, nSel.el, c.acts(swB, sw0B), tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.m, cell: (r) => c.n(MASSES[r.mi] * 1000, 0) },
      { head: S.col.Tc, cell: (r) => c.n(r.Tc, 2) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(r.t / r.N, 3) },
      { head: S.col.c1, cell: (r) => (r.ok1 ? '✓' : '✗') },
      { head: S.col.c2, cell: (r) => (r.ok2 ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('l, м', 'l, m'), yLabel: c.t('T, с', 'T, s'), x: [0, LMAX], y: [0, 2.6], legend: true });
    const curve: [number, number][] = [];
    for (let x = 0; x <= LMAX + 1e-9; x += 0.02) curve.push([x, period0(x)]);
    chart.add({ name: S.theory, color: D.mute, points: curve, dash: [5, 4] });
    const pts = MASSES.map((m, i) => chart.add({ name: `${c.n(m * 1000, 0)} ${g_}`, color: COLORS[i], points: [], dots: true }));

    c.loop((dt) => {
      for (let i = 0; i < 4; i++) {
        step(s, dt / 4, l, G);
        if (lastW > 0 && s.w <= 0 && s.th > 0) full++;
        lastW = s.w;
      }
      watch.tick(dt);
      st.begin();
      // stand
      kit.box(ctx, 150, OY - 12, 270, 12, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 150, OY - 12, 12, H - OY - 2, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 110, H - 16, 120, 14, '#9aa1ad', D.metalDark, 3);
      // tape measure
      kit.box(ctx, 184, OY, 30, LMAX * PX + 10, '#fff7d6', D.woodDark, 2);
      kit.scale(ctx, { x: 214, y: OY, from: 0, to: LMAX, px: PX, minor: 0.05, major: 0.2, vertical: true, down: true, side: -1, tick: 12, size: 10, fmt: (v) => c.n(v, 1) });
      const R = 8 + mi * 3, bx = OX + l * PX * Math.sin(s.th), by = OY + l * PX * Math.cos(s.th);
      kit.line(ctx, 214, OY + l * PX, OX - 16, OY + l * PX, D.mute, 1, [2, 4]);
      kit.line(ctx, OX, OY, OX, OY + l * PX + 40, D.rule, 1, [3, 3]);
      // light gate at the lowest point
      const gy = OY + l * PX;
      ctx.strokeStyle = '#596070'; ctx.lineWidth = 7; ctx.beginPath();
      ctx.moveTo(OX - 26, gy - 22); ctx.lineTo(OX - 26, gy + 26); ctx.lineTo(OX + 26, gy + 26); ctx.lineTo(OX + 26, gy - 22); ctx.stroke();
      kit.circle(ctx, OX, gy + 26, 3, Math.abs(bx - OX) < R ? D.red : 'rgba(214,69,53,0.4)', null);
      // pendulum
      kit.line(ctx, OX, OY, bx, by, '#555', 1.3);
      kit.circle(ctx, OX, OY, 4, D.metalDark, null);
      kit.circle(ctx, bx, by, R, COLORS[mi], D.line);
      // stopwatch and counter
      E.stopwatch(ctx, 700, 130, watch.reading, c.lang, watch.on);
      E.lcd(ctx, 700, 250, 90, String(full), { label: S.counter, size: 18 });
      kit.txt(ctx, `l = ${c.n(l, 2)} ${c.t('м', 'm')},  m = ${c.n(MASSES[mi] * 1000, 0)} ${g_},  ${c.n(amp, 0)}°`, 700, 300, { size: 13 });
      kit.txt(ctx, `N = ${N},   g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 700, 326, { size: 13, color: D.mute });
    });
    c.msg.say(c.t('Алдымен периодты есептеңіз, сосын маятникті жіберіп, тәжірибеде тексеріңіз.', 'First calculate the period, then release the pendulum and check it by experiment.'));
  },
});
