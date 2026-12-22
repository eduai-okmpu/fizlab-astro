/** 11.3C-1 The law of radioactive decay: watch a sample of nuclei decay at random, record the number left at moments of time, plot N(t) and find the half-life and the decay constant. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { ISOTOPES, remaining, decayProb, lambda, fromLog, nextMark } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Радиоактивті ыдырау заңын зерттеу: ыдырамаған ядролар санының уақытқа тәуелділігін алу, жартылай ыдырау периодын $T$ және ыдырау тұрақтысын $λ$ анықтау, ыдыраудың кездейсоқ (статистикалық) сипатын бақылау.',
    equipment: ['Радиоактивті изотоп үлгісі (ядролар моделі)', 'Ыдырамаған ядролар санағышы', 'Секундомер'],
    theory: [
      'Әр ядро кездейсоқ ыдырайды: қай ядроның қашан ыдырайтынын алдын ала айту мүмкін емес. Бірақ ядролар көп болғанда, $dt$ уақытта олардың белгілі бір үлесі ыдырайды: $dN = −λN dt$, мұндағы $λ$ — ыдырау тұрақтысы.',
      'Осыдан радиоактивті ыдырау заңы шығады: $$N = N_0 · 2^{−t/T} = N_0 e^{−λt}$$ Жартылай ыдырау периоды $T$ ішінде ядролардың жартысы ыдырайды. Олар $λ = {"ln" 2}/T$ байланысқан.',
      'Активтілік — секундына ыдырайтын ядролар саны: $A = λN$, өлшем бірлігі беккерель (1 Бк — секундына 1 ыдырау).',
      'Логарифмдесек, $"ln" N = "ln" N_0 − λt$ — түзу. Оның еңісі ыдырау тұрақтысын береді.',
    ],
    steps: [
      'Изотопты және ядролар санын $N_0$ таңдаңыз. «Бастау» батырмасын басыңыз: секундомер әр $Δt$ сайын (радонға 20 с) өздігінен тоқтайды.',
      'Секундомер тоқтаған сайын санағыштан $N$ мәнін оқып, «Кестеге жазу» басыңыз, сосын қайтадан «Бастау» басыңыз. Кемінде 8 нүкте жинаңыз.',
      '$N(t)$ графигінен $N$ екі есе кемитін уақытты — $T$ табыңыз. Оны енгізіп, «Тексеру» басыңыз.',
      '$"ln" N(t)$ графигі түзу бола ма? Оның еңісі бойынша $λ$ табыңыз да, $T = {"ln" 2}/λ$ есептеңіз. $N_0 = 100$ үшін тәжірибені қайталап, нүктелердің ауытқуын салыстырыңыз.',
    ],
    questions: [
      'Неге $N_0 = 100$ болғанда нүктелер теориялық қисықтан көбірек ауытқиды?',
      '$3T$ уақыттан кейін ядролардың қандай үлесі ыдырамай қалады?',
      'Бір ядроның келесі секундта ыдырау ықтималдығы оның «жасына» тәуелді ме?',
      'Неге медицинада жартылай ыдырау периоды қысқа изотоптар қолданылады?',
    ],
  },
  en: {
    aim: 'To study the law of radioactive decay: find how the number of undecayed nuclei depends on time, determine the half-life $T$ and the decay constant $λ$, and see the random (statistical) nature of decay.',
    equipment: ['A sample of a radioactive isotope (a model of nuclei)', 'A counter of undecayed nuclei', 'A stopwatch'],
    theory: [
      'Each nucleus decays at random: no one can say which nucleus will decay and when. But when there are many nuclei, a definite share of them decays in a time $dt$: $dN = −λN dt$, where $λ$ is the decay constant.',
      'This gives the law of radioactive decay: $$N = N_0 · 2^{−t/T} = N_0 e^{−λt}$$ In one half-life $T$ half of the nuclei decay. The two are linked by $λ = {"ln" 2}/T$.',
      'Activity is the number of nuclei decaying per second: $A = λN$, measured in becquerels (1 Bq = 1 decay per second).',
      'Taking logarithms, $"ln" N = "ln" N_0 − λt$ is a straight line. Its slope gives the decay constant.',
    ],
    steps: [
      'Choose the isotope and the number of nuclei $N_0$. Press "Start": the stopwatch stops by itself every $Δt$ (20 s for radon).',
      'Each time the stopwatch stops, read $N$ on the counter, press "Record in the table" and then "Start" again. Collect at least 8 points.',
      'From the graph of $N(t)$ find the time in which $N$ halves: that is $T$. Enter it and press "Check".',
      'Is the graph of $"ln" N(t)$ a straight line? Find $λ$ from its slope and work out $T = {"ln" 2}/λ$. Repeat with $N_0 = 100$ and compare how far the points stray.',
    ],
    questions: [
      'Why do the points stray further from the curve when $N_0 = 100$?',
      'What share of the nuclei is left undecayed after $3T$?',
      'Does the probability that a nucleus decays in the next second depend on its "age"?',
      'Why are isotopes with short half-lives used in medicine?',
    ],
  },
};

const W = 900, H = 460;
const SX = 40, SY = 70, SS = 300;
const PX = 470, PY = 128, PW = 390, PH = 268;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Радиоактивті ядролар үлгісі, санағыш, секундомер және N(t) графигі', iso: 'Изотоп', n0: 'Ядролар саны N₀', start: 'Бастау', stop: 'Тоқтату', T: 'Жартылай ыдырау периоды T', s: 'с', check: 'Тексеру', need: 'Графиктен T мәнін енгізіңіз.', Nc: 'ыдырамаған, N', tc: 'уақыт t, с', Ac: 'активтілік A, Бк', sample: 'Үлгі', alive: 'ыдырамаған', dec: 'ыдыраған', step: (d: string) => `секундомер әр Δt = ${d} с сайын тоқтайды`, speed: (k: string) => `уақыт ${k} есе жылдам`, col: { i: '№', iso: 'Изотоп', t: 't, с', N: 'N', r: 'N/N₀', ln: 'ln N' }, chart: 'Ыдырамаған ядролар санының уақытқа тәуелділігі', chart2: 'ln N-нің уақытқа тәуелділігі (түзу болуы керек)', ok: (t: string) => `Дұрыс! Кесте мәні T = ${t} с.`, bad: (t: string) => `Қате. Графиктегі N₀/2 деңгейін қайта қараңыз (кесте мәні T = ${t} с).`, fit: (l: string, t: string) => `ln N бойынша: $λ ≈ ${l}·10^{-3} "с"^{-1}$, $T = {"ln" 2}/λ ≈ ${t} "с"$`, paused: 'Санағыштағы N мәнін кестеге жазыңыз, сосын «Бастау» басыңыз.', twice: 'Бұл сәт кестеде бар. «Бастау» басып, келесі Δt-ны күтіңіз.', end: 'Тәжірибе аяқталды (5T өтті).', fitL: 'ең кіші квадраттар түзуі' },
      { scene: 'A sample of radioactive nuclei, a counter, a stopwatch and a graph of N(t)', iso: 'Isotope', n0: 'Number of nuclei N₀', start: 'Start', stop: 'Stop', T: 'Half-life T', s: 's', check: 'Check', need: 'Enter T from the graph.', Nc: 'undecayed, N', tc: 'time t, s', Ac: 'activity A, Bq', sample: 'Sample', alive: 'undecayed', dec: 'decayed', step: (d: string) => `the stopwatch stops every Δt = ${d} s`, speed: (k: string) => `time runs ${k} times faster`, col: { i: 'No.', iso: 'Isotope', t: 't, s', N: 'N', r: 'N/N₀', ln: 'ln N' }, chart: 'Number of undecayed nuclei against time', chart2: 'ln N against time (should be a straight line)', ok: (t: string) => `Correct! The table value is T = ${t} s.`, bad: (t: string) => `Wrong. Look again at the N₀/2 level on the graph (table value T = ${t} s).`, fit: (l: string, t: string) => `From ln N: $λ ≈ ${l}·10^{-3} "s"^{-1}$, $T = {"ln" 2}/λ ≈ ${t} "s"$`, paused: 'Record the reading N of the counter, then press "Start".', twice: 'This moment is already in the table. Press "Start" and wait for the next Δt.', end: 'The run is over (5T have passed).', fitL: 'least-squares line' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ii = 0, N0 = 400, t = 0, run = false, flash = 0, lastRec = -1;
    let state: number[] = [];
    const iso = () => ISOTOPES[ii];
    const alive = () => state.filter((s) => s === 0).length;
    const trace: [number, number][] = [];
    const reset = () => {
      state = new Array(N0).fill(0); t = 0; run = false; lastRec = -1; startB.textContent = S.start;
      trace.length = 0; trace.push([0, N0]);
      pts.points.length = 0; lnPts.points.length = 0; lnFit.points.length = 0; res.set('');
      theory.points = Array.from({ length: 101 }, (_, k) => [k * 0.05 * iso().T, remaining(N0, k * 0.05 * iso().T, iso().T)] as [number, number]);
      chart.setX(0, 5 * iso().T); chart.setY(0, N0);
      chart2.setX(0, 5 * iso().T); chart2.setY(Math.floor(Math.log(N0) - 5 * Math.LN2 - 1), Math.ceil(Math.log(N0) + 0.2));
    };
    const iSel = c.select<string>({ label: S.iso, options: ISOTOPES.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { ii = Number(v); reset(); } });
    const nSel = c.select<string>({ label: S.n0, options: ['100', '400', '1600'].map((v) => ({ value: v, text: v })), value: '400', onChange: (v) => { N0 = Number(v); reset(); } });
    const startB = c.button(S.start, () => { if (t >= 5 * iso().T - 1e-9) return; run = !run; startB.textContent = run ? S.stop : S.start; }, 'pri');
    const resetB = c.button(c.w.reset, reset);
    type Row = { iso: number; t: number; N: number; N0: number };
    const recB = c.button(c.w.record, () => {
      if (Math.abs(t - lastRec) < 1e-6) { c.msg.say(S.twice); return; }
      const n = alive(); lastRec = t;
      table.add({ iso: ii, t, N: n, N0 });
      pts.points.push([t, n]); chart.draw();
      if (n > 0) lnPts.points.push([t, Math.log(n)]);
      const f = fromLog(pts.points);
      if (f) {
        res.set(S.fit(c.n(f.lambda * 1000, 3), c.n(f.T, 1)));
        lnFit.points = [[0, Math.log(f.N0)], [5 * iso().T, Math.log(f.N0) - f.lambda * 5 * iso().T]];
      }
      chart2.draw();
      c.result({ isotope: iso().id, t_s: Math.round(t), N: n });
    });
    const tE = c.entry({ label: S.T, unit: S.s });
    const chkB = c.button(S.check, () => {
      const a = tE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - iso().T) <= 0.1 * iso().T + kit.slack(iso().T);
      c.msg.say(ok ? S.ok(c.n(iso().T, 1)) : S.bad(c.n(iso().T, 1)));
      c.result({ isotope: iso().id, T_s: a, correct: ok ? 1 : 0 });
    });
    const res = c.note('');
    c.panel(c.group('', iSel.el, nSel.el, c.acts(startB, resetB, recB)), c.group('', tE.el, c.acts(chkB), res.el));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.iso, cell: (r) => ISOTOPES[r.iso].sym },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.r, cell: (r) => c.n(r.N / r.N0, 3) },
      { head: S.col.ln, cell: (r) => (r.N > 0 ? c.n(Math.log(r.N), 2) : '—') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: 'N', x: [0, 300], y: [0, 400] });
    const theory = chart.add({ name: '', color: D.ac, points: [], dash: [6, 4] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });
    const chart2 = c.chart({ title: S.chart2, xLabel: c.t('t, с', 't, s'), yLabel: 'ln N', x: [0, 300], y: [0, 7], legend: true });
    const lnFit = chart2.add({ name: S.fitL, color: D.ac, points: [], dash: [6, 4] });
    const lnPts = chart2.add({ name: '', color: D.red, points: [], dots: true });
    reset();

    c.view3d(() => ({ state, N: alive(), t, N0, iso: iso() }));
    c.loop((dt) => {
      const T = iso().T, stp = iso().step;
      if (run) {
        let ds = dt * T / 4;
        const mark = nextMark(t, stp);
        const stopNow = t + ds >= mark - 1e-9;
        if (stopNow) ds = mark - t;
        const p = decayProb(ds, T);
        let k = 0;
        for (let i = 0; i < state.length; i++) if (state[i] === 0 && Math.random() < p) { state[i] = 1e-6; k++; }
        t += ds; if (k) flash = 0.08;
        if (t - trace[trace.length - 1][0] > T / 40) trace.push([t, alive()]);
        if (stopNow) {
          run = false; startB.textContent = S.start;
          c.msg.say(t >= 5 * T - 1e-6 ? S.end : S.paused);
        }
      }
      for (let i = 0; i < state.length; i++) if (state[i] > 0 && state[i] < 2) state[i] += dt;
      flash = Math.max(0, flash - dt);
      st.begin();
      // the sample
      kit.txt(ctx, `${S.sample}: ${iso().sym}`, SX + SS / 2, SY - 30, { size: 14, weight: 600 });
      kit.box(ctx, SX - 6, SY - 6, SS + 12, SS + 12, '#fbfbfc', flash > 0 ? D.orange : D.line, 6);
      const g = Math.round(Math.sqrt(N0)), sp = SS / g, r = Math.min(6, sp * 0.36);
      for (let i = 0; i < state.length; i++) {
        const x = SX + (i % g + 0.5) * sp, y = SY + (Math.floor(i / g) + 0.5) * sp, s = state[i];
        if (s > 0 && s < 0.5) kit.circle(ctx, x, y, r + 5 * (0.5 - s), `rgba(217,130,43,${(0.5 - s) * 1.2})`, null);
        kit.circle(ctx, x, y, r, s === 0 ? D.red : '#d3d6dc', null);
      }
      kit.circle(ctx, SX + 8, SY + SS + 26, 6, D.red, null); kit.txt(ctx, S.alive, SX + 20, SY + SS + 26, { size: 12, align: 'left' });
      kit.circle(ctx, SX + 160, SY + SS + 26, 6, '#d3d6dc', null); kit.txt(ctx, S.dec, SX + 172, SY + SS + 26, { size: 12, align: 'left' });
      kit.txt(ctx, `${S.step(c.n(stp, 0))}; ${S.speed(c.n(T / 4, T / 4 < 10 ? 1 : 0))}`, SX + SS / 2, SY + SS + 52, { size: 11, color: D.mute });
      // counter, stopwatch, activity
      N.lcd(ctx, PX + 6, 40, 112, String(alive()), S.Nc);
      N.lcd(ctx, PX + 145, 40, 112, c.n(t, 0), S.tc, { color: run ? '#8ef58e' : '#ffd166' });
      N.lcd(ctx, PX + 284, 40, 100, c.n(lambda(T) * alive(), T > 500 ? 2 : 1), S.Ac);
      // live graph
      const T5 = 5 * T, raw = T5 / 6, p10 = 10 ** Math.floor(Math.log10(raw)), mm = raw / p10, xs = (mm < 1.5 ? 1 : mm < 3.5 ? 2 : mm < 7.5 ? 5 : 10) * p10;
      const f = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: T5, y0: 0, y1: N0, xStep: xs, yStep: N0 / 4, xLabel: c.t('t, с', 't, s'), yLabel: 'N', fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, 0) });
      for (const q of [0.5, 0.25]) kit.line(ctx, PX, f.Y(N0 * q), PX + PW, f.Y(N0 * q), 'rgba(29,43,216,0.35)', 1, [3, 4]);
      kit.txt(ctx, 'N₀/2', PX + PW - 4, f.Y(N0 / 2) - 8, { size: 11, align: 'right', color: D.ac });
      kit.txt(ctx, 'N₀/4', PX + PW - 4, f.Y(N0 / 4) - 8, { size: 11, align: 'right', color: D.ac });
      for (let m = stp; m < T5; m += stp) kit.line(ctx, f.X(m), PY + PH - 4, f.X(m), PY + PH, D.mute, 1);
      ctx.strokeStyle = D.red; ctx.lineWidth = 2; ctx.beginPath();
      [...trace, [t, alive()]].forEach(([x, y], k) => (k ? ctx.lineTo(f.X(Math.min(x, T5)), f.Y(y)) : ctx.moveTo(f.X(x), f.Y(y))));
      ctx.stroke();
      for (const [x, y] of pts.points) kit.circle(ctx, f.X(Math.min(x, T5)), f.Y(y), 4, D.ink, null);
    });
    c.msg.say(c.t('«Бастау» басып, ыдырауды бақылаңыз.', 'Press "Start" and watch the decay.'));
  },
});
