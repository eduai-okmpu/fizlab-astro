/** 9.4B-1 Calculating half-life: a sample of nuclei decays at random; record N(t), fit the curve and read T½. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as QA from '../_lib/QA-A';
import { ISOTOPES, expected, lifetimes, remaining, fitHalfLife, fitN0, activity } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Радиоактивті ыдыраудың кездейсоқ сипатын бақылау, ыдырамаған ядролар санының уақытқа тәуелділігін $N(t)$ тіркеп, графиктен жартылай ыдырау периодын анықтау.',
    equipment: ['Радиоактивті үлгі (радон-220, протактиний-234m, барий-137m немесе йод-128)', 'Ыдырамаған ядроларды санағыш', 'Секундомер', 'Кесте және график'],
    theory: [
      'Әр ядро кездейсоқ ыдырайды: белгілі бір ядроның қашан ыдырайтынын алдын ала айту мүмкін емес. Бірақ ядролар көп болса, олардың белгілі бір үлесі тұрақты уақыт ішінде ыдырайды.',
      'Ядролардың жартысы ыдырайтын уақыт — жартылай ыдырау периоды $T_{1/2}$. Ыдырау заңы: $$N = N_0·2^{-t/{T_{1/2}}}$$',
      'Логарифмдесек, $"ln" N$ уақытқа сызықты тәуелді: $$"ln" N = "ln" N_0 - {"ln" 2}/{T_{1/2}}·t$$ Сондықтан $"ln" N(t)$ графигі — түзу, оның еңісінен $T_{1/2}$ табылады.',
      'Үлгінің белсенділігі — секундтағы ыдыраулар саны: $$A = λN, λ = {"ln" 2}/{T_{1/2}}$$',
    ],
    steps: [
      'Изотопты және ядролар санын $N_0$ таңдаңыз. Уақыт аралығын $Δt$ шамамен $T_{1/2}/2$ етіп қойыңыз.',
      '«Δt күту» батырмасын қайта-қайта басыңыз. Әр аралықтан кейін $t$ пен $N$ кестеге өзі жазылады.',
      'Кемінде 8 нүкте жинаңыз. Экрандағы графикте нүктелер арқылы қисық сызылады.',
      'Қисықтың $N_0/2$ сызығымен қиылысқан жерінен $T_{1/2}$ мәнін оқып, енгізіңіз де, «Тексеру» батырмасын басыңыз.',
      '$N_0 = 100$ және $N_0 = 1000$ үшін тәжірибені қайталап, нүктелердің қисықтан шашырауын салыстырыңыз.',
    ],
    questions: [
      'Неге бірдей изотоппен қайталанған тәжірибелерде $N(t)$ мәндері сәл ерекшеленеді?',
      'Ядролар саны көп болғанда нүктелер қисыққа неге жақынырақ жатады?',
      '$3T_{1/2}$ уақыттан кейін ядролардың қандай бөлігі қалады?',
      'Ұзақ өмір сүретін изотоптардың (мысалы, уран-238) жартылай ыдырау периодын осындай тәсілмен өлшеуге бола ма? Оны қалай анықтайды?',
    ],
  },
  en: {
    aim: 'To watch the random nature of radioactive decay, record how the number of undecayed nuclei $N(t)$ changes with time, and find the half-life from the graph.',
    equipment: ['A radioactive sample (radon-220, protactinium-234m, barium-137m or iodine-128)', 'A counter of undecayed nuclei', 'A stopwatch', 'A table and a graph'],
    theory: [
      'Each nucleus decays at random: nobody can say in advance when a given nucleus will decay. But when there are many nuclei, a fixed share of them decays in each equal interval of time.',
      'The time in which half of the nuclei decay is the half-life $T_{1/2}$. The law of decay: $$N = N_0·2^{-t/{T_{1/2}}}$$',
      'Taking logarithms, $"ln" N$ depends on time linearly: $$"ln" N = "ln" N_0 - {"ln" 2}/{T_{1/2}}·t$$ So the graph of $"ln" N(t)$ is a straight line, and its slope gives $T_{1/2}$.',
      'The activity of a sample is the number of decays per second: $$A = λN, λ = {"ln" 2}/{T_{1/2}}$$',
    ],
    steps: [
      'Choose the isotope and the number of nuclei $N_0$. Set the interval $Δt$ to about $T_{1/2}/2$.',
      'Press "Wait Δt" again and again. After each interval $t$ and $N$ are recorded in the table by themselves.',
      'Collect at least 8 points. A curve is drawn through them on the screen graph.',
      'Read $T_{1/2}$ where the curve crosses the $N_0/2$ line, enter it and press "Check".',
      'Repeat for $N_0 = 100$ and $N_0 = 1000$ and compare how far the points scatter from the curve.',
    ],
    questions: [
      'Why do the values of $N(t)$ differ a little when the experiment is repeated with the same isotope?',
      'Why do the points lie closer to the curve when there are more nuclei?',
      'What share of the nuclei is left after $3T_{1/2}$?',
      'Could the half-life of a long-lived isotope (for example uranium-238) be measured this way? How is it found instead?',
    ],
  },
};

const W = 900, H = 476;
const BX = 30, BY = 50, BW = 360, BH = 370;
const PX = 580, PY = 50, PW = 290, PH = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Радиоактивті ядролар жиыны, секундомер, санағыш және N(t) графигі', iso: 'Изотоп', n0: 'Ядролар саны N₀', dt: 'Уақыт аралығы Δt', wait: 'Δt күту', fresh: 'Жаңа үлгі', th: 'Графиктен T½', check: 'Тексеру', s: 'с', left: 'ыдырамаған', gone: 'ыдыраған', need: 'Алдымен кемінде 4 нүкте жинап, T½ енгізіңіз.', done: 'Ядролардың барлығы дерлік ыдырады. Жаңа үлгі алыңыз.', ok: (f: string, t: string) => `Дұрыс! Қисық бойынша T½ ≈ ${f} с, анықтамалық мән ${t} с.`, bad: (f: string) => `Қате. Қисық N₀/2 сызығын шамамен t ≈ ${f} с-та қияды.`, A: 'белсенділік', fit: 'қисық', col: { n: '№', t: 't, с', N: 'N', Nt: 'N₀·2^(−t/T½)', ln: 'ln N' }, chart: 'ln N-нің уақытқа тәуелділігі', meas: 'өлшеу', line: 'түзу' },
      { scene: 'A set of radioactive nuclei, a stopwatch, a counter and the N(t) graph', iso: 'Isotope', n0: 'Number of nuclei N₀', dt: 'Interval Δt', wait: 'Wait Δt', fresh: 'New sample', th: 'T½ from the graph', check: 'Check', s: 's', left: 'undecayed', gone: 'decayed', need: 'First collect at least 4 points and enter T½.', done: 'Almost all nuclei have decayed. Take a new sample.', ok: (f: string, t: string) => `Correct! From the curve T½ ≈ ${f} s; the handbook value is ${t} s.`, bad: (f: string) => `Wrong. The curve crosses the N₀/2 line at about t ≈ ${f} s.`, A: 'activity', fit: 'curve', col: { n: 'No.', t: 't, s', N: 'N', Nt: 'N₀·2^(−t/T½)', ln: 'ln N' }, chart: 'ln N against time', meas: 'measured', line: 'line' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let iso = 0, N0 = 400, dt = 25, life: number[] = [], t = 0, target = 0, pts: [number, number][] = [];
    const Th = () => ISOTOPES[iso].T;
    const fresh = () => { life = lifetimes(N0, Th()); t = target = 0; pts = [[0, N0]]; table.rows.length = 0; table.add({ t: 0, N: N0 }); dots.points = [[0, Math.log(N0)]]; fitS.points = []; chart.setX(0, 5 * Th()); chart.setY(0, Math.log(N0) + 0.5); tE.clear(); };
    const iSel = c.select<string>({ label: S.iso, options: ISOTOPES.map((x, i) => ({ value: String(i), text: `${x[L]}, T½ = ${c.n(x.T, x.T < 100 ? 1 : 0)} ${S.s}` })), value: '0', onChange: (v) => { iso = Number(v); dS.set(Math.max(5, Math.round(Th() / 2 / 5) * 5)); fresh(); } });
    const nSel = c.select<string>({ label: S.n0, options: ['100', '400', '1000'].map((v) => ({ value: v, text: v })), value: '400', onChange: (v) => { N0 = Number(v); fresh(); } });
    const dS = c.slider({ label: S.dt, unit: S.s, min: 5, max: 600, step: 5, value: dt, onInput: (v) => (dt = v) });
    const waitB = c.button(S.wait, () => {
      if (t < target) return;
      if (remaining(life, t) < 2) { c.msg.say(S.done); return; }
      target = t + dt;
    }, 'pri');
    const freshB = c.button(S.fresh, () => fresh());
    const tE = c.entry({ label: S.th, unit: S.s });
    const chkB = c.button(S.check, () => {
      const v = tE.read(), f = fitHalfLife(pts);
      if (v === null || f === null || pts.length < 5) { c.msg.say(S.need); return; }
      const ok = Math.abs(v - f) <= 0.1 * f + kit.slack(f);
      c.msg.say(ok ? S.ok(c.n(f, 0), c.n(Th(), 1)) : S.bad(c.n(f, 0)));
      c.result({ isotope: ISOTOPES[iso].id, N0, halfLife_s: v, fitted_s: Math.round(f * 10) / 10 });
    });
    c.panel(c.group('', iSel.el, nSel.el, dS.el), c.group('', c.acts(waitB, freshB), tE.el, c.acts(chkB)));
    type Row = { t: number; N: number };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.Nt, cell: (r) => c.n(expected(N0, r.t, Th()), 0) },
      { head: S.col.ln, cell: (r) => (r.N > 0 ? c.n(Math.log(r.N), 2) : '—') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: 'ln N', x: [0, 5 * Th()], y: [0, Math.log(N0) + 0.5], legend: true });
    const dots = chart.add({ name: S.meas, color: '#d64535', points: [], dots: true });
    const fitS = chart.add({ name: S.line, color: '#9aa1ad', points: [], dash: [6, 4] });
    fresh();

    c.view3d(() => ({ iso: ISOTOPES[iso], N0, life, t, target, pts }));
    c.loop((dtr) => {
      if (t < target) {
        t = Math.min(target, t + (dtr * dt) / 0.6);
        if (t >= target) {
          const N = remaining(life, t);
          pts.push([t, N]); table.add({ t, N });
          if (N > 0) dots.points.push([t, Math.log(N)]);
          const f = fitHalfLife(pts);
          if (f) { const a = Math.log(fitN0(pts)); fitS.points = [[0, a], [5 * Th(), a - (Math.LN2 / f) * 5 * Th()]]; }
          chart.setX(0, Math.max(5 * Th(), t));
          c.result({ t_s: Math.round(t), N });
        }
      }
      const N = remaining(life, t);
      st.begin();
      // the sample: one dot per nucleus; just-decayed ones flash red
      kit.box(ctx, BX, BY, BW, BH, '#fbfbfd', D.line, 6);
      const cols = Math.ceil(Math.sqrt((N0 * BW) / BH)), rows = Math.ceil(N0 / cols), cw = BW / cols, ch = BH / rows, rr = Math.min(cw, ch) * 0.36;
      for (let i = 0; i < N0; i++) {
        const x = BX + (i % cols + 0.5) * cw, y = BY + (Math.floor(i / cols) + 0.5) * ch, l = life[i];
        const just = l <= t && l > t - dt * 0.35;
        kit.circle(ctx, x, y, rr, l > t ? '#e0782f' : just ? '#d64535' : '#dfe1e6', null);
      }
      kit.txt(ctx, `${ISOTOPES[iso][L]}: ${S.left} ●  ${S.gone} ○`, BX, BY - 16, { size: 12, align: 'left', color: D.mute });
      // stopwatch and counter
      const cx = 485, cy = 120, R = 58;
      kit.circle(ctx, cx, cy, R, '#f7f7f9', D.line, 2); kit.box(ctx, cx - 7, cy - R - 12, 14, 10, D.metal, D.line, 2);
      for (let i = 0; i < 60; i++) { const a = (i / 60) * 2 * Math.PI - Math.PI / 2, L1 = i % 5 ? 4 : 8; kit.line(ctx, cx + Math.cos(a) * R, cy + Math.sin(a) * R, cx + Math.cos(a) * (R - L1), cy + Math.sin(a) * (R - L1), D.line, 1); }
      const ah = ((t % 60) / 60) * 2 * Math.PI - Math.PI / 2;
      kit.line(ctx, cx, cy, cx + Math.cos(ah) * (R - 8), cy + Math.sin(ah) * (R - 8), D.red, 2); kit.circle(ctx, cx, cy, 3, D.ink, null);
      kit.box(ctx, cx - 62, 200, 124, 34, '#1f2a1f', null, 4);
      kit.txt(ctx, `t = ${c.n(t, 0)} ${S.s}`, cx, 217, { size: 16, weight: 700, color: '#8ef58e' });
      kit.box(ctx, cx - 62, 250, 124, 34, '#1f2a1f', null, 4);
      kit.txt(ctx, `N = ${N}`, cx, 267, { size: 16, weight: 700, color: '#8ef58e' });
      kit.txt(ctx, `${S.A}: ${c.n(activity(N, Th()), 1)} ${c.t('ыдырау/с', 'decays/s')}`, cx, 300, { size: 11, color: D.mute });
      // N(t) graph with the fitted curve and the N₀/2, N₀/4 lines
      const tMax = Math.max(5 * Th(), t);
      const { X, Y } = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: tMax, y0: 0, y1: N0, xStep: niceStep(tMax), yStep: N0 / 4, xLabel: c.t('t, с', 't, s'), yLabel: 'N', fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, 0) });
      for (const k of [2, 4]) { kit.line(ctx, PX, Y(N0 / k), PX + PW, Y(N0 / k), D.ac, 1, [4, 4]); kit.txt(ctx, `N₀/${k}`, PX + PW - 4, Y(N0 / k) - 8, { size: 11, align: 'right', color: D.ac }); }
      const f = fitHalfLife(pts);
      if (f && pts.length >= 4) {
        const a = fitN0(pts);
        ctx.strokeStyle = D.green; ctx.lineWidth = 2; ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const tt = (i / 60) * tMax, v = a * Math.pow(2, -tt / f); i ? ctx.lineTo(X(tt), Y(Math.min(N0, v))) : ctx.moveTo(X(tt), Y(Math.min(N0, v))); }
        ctx.stroke();
        kit.txt(ctx, S.fit, X(tMax * 0.75), Y(a * Math.pow(2, -tMax * 0.75 / f)) - 12, { size: 11, color: D.green });
      }
      for (const [x, y] of pts) kit.circle(ctx, X(x), Y(y), 3.5, D.red, null);
      // a zoomed, numbered window around the N₀/2 crossing (once the curve exists)
      if (f && pts.length >= 4) {
        const a = fitN0(pts), span = niceStep(tMax), mx = span / 5;
        const t0 = Math.max(0, Math.floor((f - span / 2) / mx) * mx);
        const win = { x: 652, y: 368, w: 210, h: 74, x0: t0, x1: t0 + span, y0: 0.4 * N0, y1: 0.6 * N0 };
        QA.zoomGraph(ctx, win, (tt) => a * Math.pow(2, -tt / f), { mx, my: 0.1 * N0, nx: 5, ny: 4, dx: 0, dy: 0, lang: L, color: D.green, xl: c.t('t, с', 't, s'), yl: 'N', title: c.t('N₀/2 маңы үлкейтілген', 'Close-up near N₀/2') });
        kit.line(ctx, win.x, win.y + win.h / 2, win.x + win.w, win.y + win.h / 2, D.ac, 1.2, [4, 4]);
      } else kit.txtWrap(ctx, c.t('Кемінде 4 нүкте жинаңыз: сонда N₀/2 маңы сандары бар үлкейтілген терезеде көрсетіледі.', 'Collect at least 4 points: then the region near N₀/2 is shown in a numbered close-up window.'), PX, 360, PW, { size: 12, color: D.mute, align: 'left' });
    });
    function niceStep(span: number) { const raw = span / 5, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    c.msg.say(c.t('«Δt күту» батырмасын басып, ядролардың ыдырауын бақылаңыз.', 'Press "Wait Δt" and watch the nuclei decay.'));
  },
});
