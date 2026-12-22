/** 10.2A-2 A box of colliding gas molecules: watch the speed histogram settle into Maxwell's distribution and read the most probable speed. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import { Gas, GASES, molecularMass, maxwell, mostProbable, meanSpeed, rmsSpeed, binCounts } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Газ молекулаларының жылдамдықтар бойынша таралуын модельде бақылау, ең ықтимал жылдамдықты анықтап, оны Максвелл теориясымен салыстыру.',
    equipment: ['Газ молекулаларының компьютерлік моделі (соқтығысатын бөлшектер)', 'Жылдамдықтар гистограммасы', 'Термометр (температураны орнату)'],
    theory: [
      'Газ молекулалары үздіксіз бір-бірімен соқтығысып, жылдамдықтарын өзгертеді. Бастапқыда жылдамдықтар қандай болса да, біраз уақыттан кейін олардың таралуы тұрақты болады — Максвелл таралуы.',
      'Жылдамдығы $v$ маңындағы молекулалардың үлесі: $$f(v) = 4π {(m_0/{2πkT})}^{3/2} v^2 e^{-{m_0 v^2}/{2kT}}$$ мұндағы $m_0$ — молекуланың массасы, $k = 1,38·10^{-23}$ Дж/К — Больцман тұрақтысы.',
      'Сипаттамалық жылдамдықтар: ең ықтимал $v_"ы" = √{{2kT}/m_0}$, орташа $‹v› = √{{8kT}/{πm_0}}$, орташа квадраттық $v_"кв" = √{{3kT}/m_0}$. Олар $√{T/M}$-ге пропорционал.',
    ],
    steps: [
      'Газды және температураны таңдаңыз. Барлық молекулаларға бірдей жылдамдық беріліп, модель іске қосылады.',
      'Гистограмманың өзгерісін бақылаңыз: соқтығысулардан кейін таралу Максвелл таралуына айналады.',
      'Гистограмманың ең биік бағанасынан ең ықтимал жылдамдықты $v_"ы"$ оқып, жазыңыз.',
      'Тәжірибені басқа температуралар мен газдар үшін қайталаңыз. $v_"ы"$-ның $√{T/M}$-ге тәуелділік графигін талдаңыз.',
    ],
    questions: [
      'Неге бастапқыда бірдей жылдамдықпен қозғалған молекулалардың жылдамдықтары әр түрлі бола бастады?',
      'Температура артқанда таралу қисығы қалай өзгереді? Неге оның шыңы төмендейді?',
      'Неге гелий молекулалары ксенон молекулаларынан жылдамырақ қозғалады?',
      'Ең ықтимал, орташа және орташа квадраттық жылдамдықтардың қайсысы үлкен?',
    ],
  },
  en: {
    aim: 'To watch the distribution of molecular speeds in a model gas, to find the most probable speed and to compare it with Maxwell’s theory.',
    equipment: ['A computer model of a gas (colliding particles)', 'A speed histogram', 'A thermostat (sets the temperature)'],
    theory: [
      'Gas molecules keep colliding and changing their speeds. Whatever the speeds are at first, after a while their distribution stops changing: this is Maxwell’s distribution.',
      'The share of molecules with speeds near $v$ is $$f(v) = 4π {(m_0/{2πkT})}^{3/2} v^2 e^{-{m_0 v^2}/{2kT}}$$ where $m_0$ is the mass of a molecule and $k = 1.38·10^{-23}$ J/K is Boltzmann’s constant.',
      'Typical speeds: most probable $v_p = √{{2kT}/m_0}$, mean $‹v› = √{{8kT}/{πm_0}}$, root-mean-square $v_"rms" = √{{3kT}/m_0}$. They are proportional to $√{T/M}$.',
    ],
    steps: [
      'Choose the gas and the temperature. The model starts with all molecules at the same speed.',
      'Watch the histogram: after collisions the distribution turns into Maxwell’s distribution.',
      'Read the most probable speed $v_p$ from the highest bar of the histogram and enter it.',
      'Repeat for other temperatures and gases. Study the graph of $v_p$ against $√{T/M}$.',
    ],
    questions: [
      'Why did molecules that all started at the same speed end up with different speeds?',
      'How does the curve change when the temperature rises? Why does its peak get lower?',
      'Why do helium molecules move faster than xenon molecules?',
      'Which is largest: the most probable, the mean or the root-mean-square speed?',
    ],
  },
};

const W = 900, H = 460, BX = 30, BY = 40, BW = 370, BH = 360, HX = 470, HB = 400, HW = 400, HH = 300, BINS = 30, N = 360, KPX = 0.25;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Соқтығысатын газ молекулалары бар ыдыс және жылдамдықтар гистограммасы', gas: 'Газ', T: 'Температура T', mono: 'Бәріне бірдей жылдамдық', curve: 'Максвелл қисығы', vp: 'Ең ықтимал жылдамдық vы', need: 'Гистограммадан vы оқып жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Теория бойынша vы = ${v} м/с.`, wait: 'Таралу әлі орнықпаған сияқты — біраз күтіңіз.', share: 'үлесі', col: { n: '№', g: 'Газ', T: 'T, К', vp: 'vы, м/с', vt: 'vы теория, м/с', vm: '‹v› модель, м/с', ch: 'Тексеру' }, chart: 'Ең ықтимал жылдамдықтың √(T/M)-ге тәуелділігі', theory: 'теория', mean: '‹v›', p: 'vы', rms: 'vкв' },
      { scene: 'A box of colliding gas molecules and a speed histogram', gas: 'Gas', T: 'Temperature T', mono: 'Same speed for all', curve: 'Maxwell curve', vp: 'Most probable speed vp', need: 'Read vp from the histogram and enter it.', ok: 'Correct!', bad: (v: string) => `Wrong. By theory vp = ${v} m/s.`, wait: 'The distribution may not have settled yet: wait a little.', share: 'share', col: { n: 'No.', g: 'Gas', T: 'T, K', vp: 'vp, m/s', vt: 'vp theory, m/s', vm: '‹v› model, m/s', ch: 'Check' }, chart: 'Most probable speed against √(T/M)', theory: 'theory', mean: '‹v›', p: 'vp', rms: 'vrms' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let gi = 1, T = 300, showCurve = false, age = 0;
    const gas = new Gas(BW, BH, KPX);
    const m = () => molecularMass(GASES[gi].M);
    const acc = new Array(BINS).fill(0);
    const vMax = () => { const v = 3.2 * mostProbable(T, m()), p = 10 ** Math.floor(Math.log10(v)); return ([1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((q) => q * p >= v) ?? 10) * p; };
    const bw = () => vMax() / BINS;
    const restart = () => { gas.setCount(N, 0); gas.monoSpeed(rmsSpeed(T, m())); acc.fill(0); age = 0; vE.clear(); };
    const gSel = c.select<string>({ label: S.gas, options: GASES.map((q, i) => ({ value: String(i), text: `${q[c.lang]} (M = ${c.n(q.M, 0)} ${c.t('г/моль', 'g/mol')})` })), value: '1', onChange: (q) => { gi = Number(q); restart(); } });
    const tS = c.slider({ label: S.T, unit: c.t('К', 'K'), min: 100, max: 1000, step: 50, value: T, onInput: (q) => { T = q; restart(); } });
    const monoB = c.button(S.mono, restart, 'ghost');
    const curveB = c.button(S.curve, () => { showCurve = !showCurve; });
    const vE = c.entry({ label: S.vp, unit: c.t('м/с', 'm/s') });
    type Row = { g: number; T: number; vp: number; vm: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = vE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const vt = mostProbable(T, m()), ok = Math.abs(a - vt) <= bw() + kit.slack(vt);
      const sp = gas.speeds(), vm = sp.reduce((s, v) => s + v, 0) / sp.length;
      table.add({ g: gi, T, vp: a, vm, ok });
      dots.points.push([Math.sqrt(T / GASES[gi].M), a]); chart.draw();
      c.msg.say(ok ? S.ok : `${S.bad(c.n(vt, 0))}${age < 6 ? ' ' + S.wait : ''}`);
      c.result({ gas: GASES[gi].id, T, vp: a });
    }, 'pri');
    c.panel(c.group('', gSel.el, tS.el, c.acts(monoB, curveB)), c.group('', vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GASES[r.g][c.lang] },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.vp, cell: (r) => c.n(r.vp, 0) },
      { head: S.col.vt, cell: (r) => c.n(mostProbable(r.T, molecularMass(GASES[r.g].M)), 0) },
      { head: S.col.vm, cell: (r) => c.n(r.vm, 0) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('√(T/M), √(К·моль/г)', '√(T/M), √(K·mol/g)'), yLabel: c.t('vы, м/с', 'vp, m/s'), x: [0, 16], y: [0, 2200], legend: true });
    chart.add({ name: S.theory, color: D.mute, points: [[0, 0], [16, 16 * Math.sqrt(2 * 8.314 * 1000)]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    restart();

    c.view3d(() => ({ T, g: GASES[gi], ps: gas.ps, gas, vMax: vMax(), acc }));
    c.loop((dt) => {
      gas.step(Math.min(dt, 0.03), true);
      age += dt;
      const cnt = binCounts(gas.speeds(), BINS, bw()), k = Math.exp(-dt / 4);
      for (let i = 0; i < BINS; i++) acc[i] = acc[i] * k + cnt[i];
      const total = acc.reduce((s, v) => s + v, 0) || 1;
      st.begin();
      kit.box(ctx, BX - 4, BY - 4, BW + 8, BH + 8, '#fbfcfe', D.line, 4);
      gas.draw(ctx, BX, BY, rmsSpeed(T, m()));
      kit.txt(ctx, `${GASES[gi][c.lang]}, T = ${c.n(T, 0)} ${c.t('К', 'K')}`, BX, BY + BH + 24, { size: 13, align: 'left', weight: 600 });
      kit.txt(ctx, c.t('көк — баяу, қызыл — жылдам', 'blue: slow, red: fast'), BX + BW, BY + BH + 24, { size: 11, align: 'right', color: D.mute });
      // histogram with an axis in m/s
      const fw = bw(), peak = Math.max(maxwell(mostProbable(T, m()), T, m()) * fw * 1.15, 1e-9);
      G.histogram(ctx, HX, HB, HW, HH, acc.map((v) => v / total), peak);
      kit.line(ctx, HX, HB, HX + HW, HB, D.line, 1.4); kit.line(ctx, HX, HB, HX, HB - HH, D.line, 1.4);
      const vm = vMax(), maj = vm / 5;
      // one small tick per histogram bar, so a bar can be read off the axis
      kit.scale(ctx, { x: HX, y: HB, from: 0, to: vm, px: HW / vm, minor: fw, major: maj, side: -1, tick: 7, size: 10, fmt: (v) => c.n(v, 0) });
      kit.txt(ctx, c.t('v, м/с', 'v, m/s'), HX + HW, HB + 36, { size: 11, color: D.mute, align: 'right' });
      kit.txt(ctx, S.share, HX + 6, HB - HH - 8, { size: 11, color: D.mute, align: 'left' });
      if (showCurve) {
        ctx.strokeStyle = D.red; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 200; i++) { const v = (vm * i) / 200, y = HB - (maxwell(v, T, m()) * fw / peak) * HH; i ? ctx.lineTo(HX + (v / vm) * HW, y) : ctx.moveTo(HX + (v / vm) * HW, y); }
        ctx.stroke();
        const marks: [number, string, string][] = [[mostProbable(T, m()), S.p, D.red], [meanSpeed(T, m()), S.mean, D.orange], [rmsSpeed(T, m()), S.rms, D.violet]];
        marks.forEach(([v, l, col], i) => { const x = HX + (v / vm) * HW; kit.line(ctx, x, HB, x, HB - HH + 10, col, 1, [4, 3]); kit.txt(ctx, l, x, HB - HH + 4 + i * 16, { size: 11, color: col, bg: 'rgba(255,255,255,0.85)' }); });
      }
      const sp = gas.speeds(), mean = sp.reduce((s, v) => s + v, 0) / sp.length;
      E.lcd(ctx, HX + HW - 100, 50, 200, `‹v› = ${c.n(mean, 0)} ${c.t('м/с', 'm/s')}`, { h: 26, size: 14, label: c.t('Модельдегі орташа жылдамдық', 'Mean speed in the model') });
    });
    c.msg.say(c.t('Гистограмманы бақылаңыз: бірдей жылдамдықтар соқтығысулардан кейін Максвелл таралуына айналады.', 'Watch the histogram: equal speeds turn into Maxwell’s distribution after collisions.'));
  },
});
