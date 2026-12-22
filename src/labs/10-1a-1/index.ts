/** 10.1A-1 Repeated hand-timed measurements of 10 swings of a pendulum: mean, random, absolute and relative error. */
import * as kit from '../../kit';
import { STOPWATCH, period, mean, randomError, absError, relError, handTimed } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { stand } from '../_lib/G-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір шаманы бірнеше рет өлшеп, нәтижелерді өңдеуді үйрену: орташа мәнді, абсолют және салыстырмалы қателіктерді есептеу.',
    equipment: ['Штатив пен жіп маятник', 'Секундомер (бөлік құны $0,01$ с)', 'Өлшеуіш лента'],
    theory: [
      'Ешбір өлшеу дәл болмайды. Секундомерді қолмен қосқанда реакция уақыты әр өлшеуге кездейсоқ қателік қосады, сондықтан өлшеуді бірнеше рет қайталайды. Ең ықтимал мән — арифметикалық орта: $$x̄ = {x_1 + x_2 + … + x_n}/n$$',
      'Әр өлшеудің ауытқуы $Δx_i = |x_i - x̄|$. Кездейсоқ қателік — ауытқулардың ортасы: $$Δx_"кезд" = {Δx_1 + Δx_2 + … + Δx_n}/n$$',
      'Абсолют қателікке аспап қателігі де қосылады: $Δx = Δx_"кезд" + Δx_"асп"$. Нәтиже $x = x̄ ± Δx$ түрінде жазылады.',
      'Салыстырмалы қателік өлшеудің сапасын көрсетеді: $$ε = {Δx}/{x̄}·100%$$',
    ],
    steps: [
      'Маятниктің ұзындығын таңдаңыз. «10 тербеліс өлшеу» батырмасын басыңыз: секундомер 10 толық тербелістің уақытын көрсетеді.',
      'Секундомер көрсетуін $t_i$ енгізіп, кестеге жазыңыз. Өлшеуді кемінде 5 рет қайталаңыз: көрсетулер әр түрлі болады.',
      'Кестедегі мәндер бойынша $t̄$, $Δt$ ($Δt_"асп" = 0,01$ с) және $ε$ есептеп, енгізіңіз де, «Тексеру» басыңыз.',
      'Нәтижені $t = t̄ ± Δt$ түрінде жазыңыз. Тербеліс периодын $T = t̄/10$ табыңыз.',
    ],
    questions: [
      'Неліктен бірдей тәжірибеде секундомер әр түрлі уақыт көрсетеді?',
      'Өлшеу санын көбейткенде орташа мән мен кездейсоқ қателік қалай өзгереді?',
      'Неліктен бір тербелістің емес, 10 тербелістің уақытын өлшеген тиімді?',
      'Қай маятникте салыстырмалы қателік кіші болды? Неге?',
    ],
  },
  en: {
    aim: 'To learn how to process repeated measurements of one quantity: find the mean value and the absolute and relative errors.',
    equipment: ['A stand with a pendulum on a thread', 'A stopwatch (division $0.01$ s)', 'A measuring tape'],
    theory: [
      'No measurement is exact. When a stopwatch is started by hand, the reaction time adds a random error to every reading, so the measurement is repeated. The most likely value is the arithmetic mean: $$x̄ = {x_1 + x_2 + … + x_n}/n$$',
      'The deviation of each reading is $Δx_i = |x_i - x̄|$. The random error is the mean of the deviations: $$Δx_"rand" = {Δx_1 + Δx_2 + … + Δx_n}/n$$',
      'The instrument error is added to get the absolute error: $Δx = Δx_"rand" + Δx_"inst"$. The result is written as $x = x̄ ± Δx$.',
      'The relative error shows the quality of a measurement: $$ε = {Δx}/{x̄}·100%$$',
    ],
    steps: [
      'Choose the pendulum length. Press “Time 10 swings”: the stopwatch shows the time of 10 full swings.',
      'Enter the reading $t_i$ and record it. Repeat at least 5 times: the readings differ.',
      'From the table work out $t̄$, $Δt$ (with $Δt_"inst" = 0.01$ s) and $ε$, enter them and press “Check”.',
      'Write the result as $t = t̄ ± Δt$. Find the period $T = t̄/10$.',
    ],
    questions: [
      'Why does the stopwatch show different times in the same experiment?',
      'How do the mean and the random error change when you make more measurements?',
      'Why is it better to time 10 swings rather than one?',
      'For which pendulum was the relative error smaller? Why?',
    ],
  },
};

const W = 900, H = 440, PIV: [number, number] = [220, 42], PXM = 300, N = 10, FAST = 4;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативтегі маятник, секундомер және өлшеулердің сан осіндегі шашырауы', len: 'Маятник ұзындығы l', go: '10 тербеліс өлшеу', t: 'Секундомер көрсетуі tᵢ', s: 'с', need: 'Алдымен өлшеп, көрсетуді енгізіңіз.', ok: 'Дұрыс жазылды.', bad: (v: string) => `Қате оқылды: ${v} с.`, mean: 'Орта мәні t̄', dt: 'Абсолют қателік Δt', eps: 'Салыстырмалы қателік ε', check: 'Тексеру', few: 'Осы ұзындықпен кемінде 3 өлшеу жазыңыз.', fill: 't̄, Δt және ε енгізіңіз.', res: (m: string, d: string, e: string) => `t̄ = ${m} с, Δt = ${d} с, ε = ${e} %.`, swings: 'Тербеліс', line: 'Өлшеулер сан осінде', col: { n: '№', l: 'l, м', t: 'tᵢ, с', d: '|tᵢ − t̄|, с', ch: 'Тексеру' }, chart: 'Әр өлшеудің нәтижесі және орта мән', ser: 'tᵢ', avg: 't̄', start: 'Ұзындықты таңдап, 10 тербелістің уақытын өлшеңіз.' },
      { scene: 'A pendulum on a stand, a stopwatch and the spread of the readings on a number line', len: 'Pendulum length l', go: 'Time 10 swings', t: 'Stopwatch reading tᵢ', s: 's', need: 'Time the swings first, then enter the reading.', ok: 'Recorded correctly.', bad: (v: string) => `Misread: it was ${v} s.`, mean: 'Mean t̄', dt: 'Absolute error Δt', eps: 'Relative error ε', check: 'Check', few: 'Record at least 3 readings with this length.', fill: 'Enter t̄, Δt and ε.', res: (m: string, d: string, e: string) => `t̄ = ${m} s, Δt = ${d} s, ε = ${e} %.`, swings: 'Swings', line: 'Readings on a number line', col: { n: 'No.', l: 'l, m', t: 'tᵢ, s', d: '|tᵢ − t̄|, s', ch: 'Check' }, chart: 'Each reading and the mean', ser: 'tᵢ', avg: 't̄', start: 'Choose the length and time 10 swings.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let l = 0.8, tm = 0, run = false, reading = 0, done = false;
    const truth = () => N * period(l);
    const vals = () => table.rows.filter((r) => r.l === l).map((r) => r.t);
    const reset = () => { run = false; done = false; tm = 0; tE.clear(); };
    const lS = c.select<string>({ label: S.len, options: ['0.5', '0.8', '1.0'].map((v) => ({ value: v, text: `${c.n(Number(v), 1)} ${c.t('м', 'm')}` })), value: '0.8', onChange: (v) => { l = Number(v); reset(); redraw(); } });
    const goB = c.button(S.go, () => { reset(); reading = handTimed(truth()); run = true; }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.s });
    type Row = { l: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = tE.read();
      if (!done || a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - reading) <= STOPWATCH / 2 + 1e-9 + kit.slack(reading);
      table.add({ l, t: ok ? a : reading, ok });
      done = false; tE.clear(); redraw();
      c.msg.say(ok ? S.ok : S.bad(c.n(reading, 2)));
      c.result({ l, t: a, correct: ok ? 1 : 0 });
    });
    const mE = c.entry({ label: S.mean, unit: S.s }), dE = c.entry({ label: S.dt, unit: S.s }), eE = c.entry({ label: S.eps, unit: '%' });
    const chkB = c.button(S.check, () => {
      const v = vals();
      if (v.length < 3) { c.msg.say(S.few); return; }
      const m = mE.read(), d = dE.read(), e = eE.read();
      const M = mean(v), Dt = absError(v), E = relError(Dt, M);
      const res = S.res(c.n(M, 2), c.n(Dt, 2), c.n(E, 1));
      if (m === null || d === null || e === null) { c.msg.say(`${S.fill} ${res}`); return; }
      const ok = [Math.abs(m - M) <= 0.011 + kit.slack(M), Math.abs(d - Dt) <= 0.011 + kit.slack(Dt), Math.abs(e - E) <= 0.15] + kit.slack(E);
      c.msg.say(`${ok.map(mark).join(' ')} ${res}`);
      c.result({ l, n: v.length, mean: M, dt: Dt, eps: E, correct: ok.every(Boolean) ? 1 : 0 });
    });
    c.panel(c.group('', lS.el, c.acts(goB), tE.el, c.acts(recB)), c.group('', mE.el, dE.el, eE.el, c.acts(chkB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => c.n(r.l, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.d, cell: (r) => c.n(Math.abs(r.t - mean(table.rows.filter((q) => q.l === r.l).map((q) => q.t))), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: '№', yLabel: c.t('t, с', 't, s'), x: [0, 10], y: [17, 19], autoX: true, legend: true });
    const dots = chart.add({ name: S.ser, color: '#2f6fdf', points: [], dots: true });
    const avg = chart.add({ name: S.avg, color: D.red, points: [], dash: [6, 4] });
    const redraw = () => {
      const v = vals(), T = truth();
      dots.points = v.map((t, i) => [i + 1, t]);
      avg.points = v.length ? [[0, mean(v)], [Math.max(10, v.length), mean(v)]] : [];
      chart.setY(Math.floor((T - 0.5) * 2) / 2, Math.ceil((T + 0.5) * 2) / 2);
    };
    redraw();

    c.view3d(() => ({ l, tm, run, done, reading, T: period(l) }));
    c.loop((dt) => {
      if (run) { tm += dt * FAST; if (tm >= reading) { tm = reading; run = false; done = true; } }
      st.begin();
      stand(ctx, 90, H - 20, 34, 150);
      const L = l * PXM, a = 0.2 * Math.cos((2 * Math.PI * Math.min(tm, truth())) / period(l));
      const bx = PIV[0] + L * Math.sin(a), by = PIV[1] + L * Math.cos(a);
      kit.line(ctx, PIV[0], PIV[1], bx, by, D.line, 1.2);
      kit.circle(ctx, PIV[0], PIV[1], 4, D.ink, null);
      kit.circle(ctx, bx, by, 12, '#b8bec8', D.metalDark, 1.5);
      kit.line(ctx, PIV[0], PIV[1], PIV[0], PIV[1] + L + 20, D.mute, 0.8, [3, 4]);
      kit.txt(ctx, `l = ${c.n(l, 1)} ${c.t('м', 'm')}`, PIV[0] - 14, PIV[1] + L / 2, { size: 13, align: 'right', bg: 'rgba(255,255,255,0.8)' });
      const sw = Math.min(N, Math.floor(Math.min(tm, truth()) / period(l) + 1e-6));
      stopwatch(ctx, 470, 110, c.n(run || done ? tm : 0, 2), c.t('секундомер, с', 'stopwatch, s'), run);
      kit.txt(ctx, `${S.swings}: ${sw} / ${N}`, 470, 200, { size: 13 });
      // number line of the readings, in a card
      const v = vals(), T = truth(), x0 = 360, x1 = 850, y = 372;
      kit.box(ctx, x0 - 26, 250, x1 - x0 + 52, 172, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, `${S.line} (l = ${c.n(l, 1)} ${c.t('м', 'm')}, n = ${v.length})`, x0 - 14, 266, { size: 12, color: D.mute, align: 'left' });
      const lo = Math.floor((T - 0.5) * 10) / 10, X = (t: number) => x0 + ((t - lo) / 1.0) * (x1 - x0);
      if (v.length >= 2) {
        const m = mean(v), d = randomError(v) + STOPWATCH;
        ctx.fillStyle = 'rgba(214,69,53,0.12)'; ctx.fillRect(X(m - d), y - 74, X(m + d) - X(m - d), 74);
        kit.line(ctx, X(m), y - 80, X(m), y, D.red, 1.5);
        kit.txt(ctx, 't̄', X(m), y - 88, { size: 13, color: D.red, weight: 700 });
        kit.txt(ctx, 'Δt', X(m + d) + 4, y - 66, { size: 11, color: D.red, align: 'left' });
      }
      kit.scale(ctx, { x: x0, y, from: 0, to: 1, px: x1 - x0, minor: 0.05, major: 0.1, side: -1, tick: 8, size: 10, fmt: (u) => c.n(lo + u, 1) });
      kit.line(ctx, x0, y, x1, y, D.ink, 1.2);
      const seen = new Map<number, number>();
      for (const t of v) { const k = Math.round(t * 100), n = seen.get(k) ?? 0; seen.set(k, n + 1); kit.circle(ctx, kit.clamp(X(t), x0, x1), y - 9 - n * 10, 4.5, '#2f6fdf', null); }
      kit.txt(ctx, c.t('t, с', 't, s'), x1, y + 34, { size: 11, color: D.mute, align: 'right' });
    });
    c.msg.say(S.start);
  },
});
