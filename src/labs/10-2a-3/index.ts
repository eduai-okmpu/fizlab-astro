/** 10.2A-3 Gas molecules hit a piston: the measured pressure is compared with the basic equation of kinetic theory. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { Gas, GASES, K_B, molecularMass, rmsSpeed } from '../10-2a-2/physics';
import { concentration, meanEnergy, pressureNkT, pressureFromEnergy, pressureFromHits } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Газ қысымының молекулалардың ыдыс қабырғасына соқтығысуынан пайда болатынын модельде көрсету және МКТ негізгі теңдеуін тексеру.',
    equipment: ['Поршеньді ыдыстағы газдың компьютерлік моделі', 'Поршеньге түсетін соққыларды санайтын манометр', 'Термостат'],
    theory: [
      'Газ молекулалары поршеньге соқтығысып, оған импульс береді. Бір соқтығысуда берілген импульс $2m_0 v_x$. Көптеген соққылардың орташа әсері — газдың қысымы.',
      'МКТ негізгі теңдеуі: $$p = 1/3 n m_0 ‹v^2›$$ мұндағы $n = N/V$ — молекулалар концентрациясы, $m_0$ — молекула массасы, $‹v^2›$ — жылдамдық квадратының орташа мәні.',
      'Молекуланың ілгерілемелі қозғалысының орташа кинетикалық энергиясы $‹E› = 3/2 kT$, сондықтан $$p = 2/3 n ‹E› = nkT$$',
    ],
    steps: [
      'Газды, молекулалар санын $N$, көлемді $V$ және температураны $T$ таңдаңыз. Манометр соққылар бойынша қысымды өлшей бастайды.',
      '$n = N/V$, $‹E› = 3/2 kT$ және $p = 2/3 n ‹E›$ есептеп, қысымды жазыңыз.',
      'Манометр көрсетуі тұрақталғанша күтіп, оны өзіңіздің есептеуіңізбен салыстырыңыз.',
      'Әр шаманы жеке өзгертіп, тәжірибені қайталаңыз. Графикте өлшенген $p$ пен $2/3 n ‹E›$ салыстырыңыз.',
    ],
    questions: [
      'Көлемді $2$ есе азайтқанда қысым қалай өзгереді? Молекулалық тұрғыда түсіндіріңіз.',
      'Неге температура артқанда қысым артады?',
      'Бірдей $n$ және $T$ кезінде гелий мен ксенонның қысымдары бірдей ме? Неге?',
      'Неге манометр көрсетуі алғашында «секіріп» тұрады, ал уақыт өте тұрақталады?',
    ],
  },
  en: {
    aim: 'To show in a model that gas pressure comes from molecules hitting the wall of the vessel, and to test the basic equation of kinetic theory.',
    equipment: ['A computer model of a gas in a cylinder with a piston', 'A pressure gauge that counts the hits on the piston', 'A thermostat'],
    theory: [
      'Gas molecules hit the piston and give it momentum: $2m_0 v_x$ in each hit. The average effect of a great many hits is the pressure of the gas.',
      'The basic equation of kinetic theory: $$p = 1/3 n m_0 ‹v^2›$$ where $n = N/V$ is the number of molecules per unit volume, $m_0$ the mass of a molecule and $‹v^2›$ the mean square speed.',
      'The mean kinetic energy of translation of a molecule is $‹E› = 3/2 kT$, so $$p = 2/3 n ‹E› = nkT$$',
    ],
    steps: [
      'Choose the gas, the number of molecules $N$, the volume $V$ and the temperature $T$. The gauge starts measuring the pressure from the hits.',
      'Work out $n = N/V$, $‹E› = 3/2 kT$ and $p = 2/3 n ‹E›$, and enter the pressure.',
      'Wait for the gauge reading to settle and compare it with your calculation.',
      'Change one quantity at a time and repeat. Compare the measured $p$ with $2/3 n ‹E›$ on the graph.',
    ],
    questions: [
      'How does the pressure change when the volume is halved? Explain it in terms of molecules.',
      'Why does the pressure rise when the temperature rises?',
      'At the same $n$ and $T$, do helium and xenon have the same pressure? Why?',
      'Why does the gauge reading jump about at first and then settle?',
    ],
  },
};

const TRACE = 20;
const W = 900, H = 430, BX = 40, BY = 70, BH = 300, PXL = 180, KPX = 0.6, PER_SIM = 120;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Поршеньді ыдыстағы газ молекулалары және соққыларды санайтын манометр', gas: 'Газ', N: 'Молекулалар саны N, ×10²²', V: 'Көлем V', T: 'Температура T', p: 'Есептелген қысым p', need: 'Есептеген қысымыңызды жазыңыз.', ok: 'Дұрыс! Есептеу модельмен сәйкес.', bad: (v: string) => `Қате. p = nkT = ${v} кПа.`, avg: (t: string) => `орташалау уақыты ${t} с`, hits: 'поршеньге соққылар', col: { n: '№', g: 'Газ', N: 'N, ×10²²', V: 'V, л', T: 'T, К', pm: 'p модель, кПа', pc: 'p есептелген, кПа', ch: 'Тексеру' }, chart: 'Модельде өлшенген қысым мен 2/3·n·‹E›' },
      { scene: 'Gas molecules in a cylinder with a piston and a gauge that counts the hits', gas: 'Gas', N: 'Number of molecules N, ×10²²', V: 'Volume V', T: 'Temperature T', p: 'Calculated pressure p', need: 'Enter your calculated pressure.', ok: 'Correct! The calculation agrees with the model.', bad: (v: string) => `Wrong. p = nkT = ${v} kPa.`, avg: (t: string) => `averaged over ${t} s`, hits: 'hits on the piston', col: { n: 'No.', g: 'Gas', N: 'N, ×10²²', V: 'V, L', T: 'T, K', pm: 'p model, kPa', pc: 'p calculated, kPa', ch: 'Check' }, chart: 'Pressure measured in the model against 2/3·n·‹E›' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, kPa = c.t('кПа', 'kPa');
    let gi = 1, N = 2.5, V = 1, T = 300, t = 0, hits = 0, flash = 0, lastLog = 0;
    const trace: [number, number][] = [];
    const gas = new Gas(PXL * V, BH, KPX);
    const m0 = () => molecularMass(GASES[gi].M);
    const n = () => concentration(N * 1e22, V / 1000);
    const pTrue = () => pressureNkT(n(), T) / 1000;
    const pMeas = () => (t > 0.2 ? pressureFromHits(hits, m0(), (N * 1e22) / gas.ps.length, gas.w, t, KPX, V / 1000) / 1000 : 0);
    const restart = () => {
      gas.w = PXL * V; gas.ps = []; gas.setCount(Math.round(PER_SIM * N), Math.sqrt((K_B * T) / m0()));
      // make the sample's mean square speed along each axis exactly kT/m₀
      for (const ax of ['vx', 'vy', 'vz'] as const) { const ms = gas.ps.reduce((s, q) => s + q[ax] ** 2, 0) / gas.ps.length, f = Math.sqrt((K_B * T) / m0() / ms); for (const q of gas.ps) q[ax] *= f; }
      t = 0; hits = 0; gas.hits = 0; lastLog = 0; trace.length = 0; pE.clear(); };
    const gSel = c.select<string>({ label: S.gas, options: GASES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '1', onChange: (q) => { gi = Number(q); restart(); } });
    const nS = c.slider({ label: S.N, unit: '', min: 0.5, max: 5, step: 0.5, value: N, onInput: (q) => { N = q; restart(); } });
    const vS = c.slider({ label: S.V, unit: c.t('л', 'L'), min: 0.5, max: 2, step: 0.1, value: V, onInput: (q) => { V = q; restart(); } });
    const tS = c.slider({ label: S.T, unit: c.t('К', 'K'), min: 100, max: 600, step: 50, value: T, onInput: (q) => { T = q; restart(); } });
    const pE = c.entry({ label: S.p, unit: kPa });
    type Row = { g: number; N: number; V: number; T: number; pm: number; pc: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - pTrue()) <= pTrue() * 0.03 + kit.slack(pTrue());
      table.add({ g: gi, N, V, T, pm: pMeas(), pc: a, ok });
      dots.points.push([pressureFromEnergy(n(), meanEnergy(T)) / 1000, pMeas()]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(pTrue(), 1)));
      c.result({ gas: GASES[gi].id, N_1e22: N, V_L: V, T, p_model_kPa: pMeas(), p_calc_kPa: a });
    }, 'pri');
    c.panel(c.group('', gSel.el, nS.el, vS.el, tS.el), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GASES[r.g][c.lang] },
      { head: S.col.N, cell: (r) => c.n(r.N, 1) },
      { head: S.col.V, cell: (r) => c.n(r.V, 1) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.pm, cell: (r) => c.n(r.pm, 1) },
      { head: S.col.pc, cell: (r) => c.n(r.pc, 1) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('2/3·n·‹E›, кПа', '2/3·n·‹E›, kPa'), yLabel: c.t('p модель, кПа', 'p model, kPa'), x: [0, 900], y: [0, 900] });
    chart.add({ name: '', color: D.mute, points: [[0, 0], [900, 900]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    restart();

    c.view3d(() => ({ g: GASES[gi], N, V, T, ps: gas.ps, gas, p: pMeas() }));
    c.loop((dt) => {
      const h = Math.min(dt, 0.03), before = gas.hits;
      gas.step(h, false);
      t += h; hits = gas.hits;
      if (gas.hits > before) flash = 1; else flash = Math.max(0, flash - dt * 4);
      if (t > 0.2 && t - lastLog > 0.1 && t < TRACE) { lastLog = t; trace.push([t, pMeas()]); }
      st.begin();
      const w = gas.w, right = BX + w;
      ctx.fillStyle = '#fbfcfe'; ctx.fillRect(BX, BY, w, BH);
      gas.draw(ctx, BX, BY, rmsSpeed(T, m0()));
      ctx.strokeStyle = D.glass; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(BX + 470, BY - 6); ctx.lineTo(BX - 2, BY - 6); ctx.lineTo(BX - 2, BY + BH + 6); ctx.lineTo(BX + 470, BY + BH + 6); ctx.stroke();
      kit.box(ctx, right, BY - 4, 14, BH + 8, flash > 0.5 ? '#9aa6bd' : '#8d939e', D.metalDark, 2);
      kit.box(ctx, right + 14, BY + BH / 2 - 6, 470 - w, 12, '#c3c7cf', D.metalDark, 2);
      kit.txt(ctx, S.hits, right + 20, BY + BH / 2 - 20, { size: 11, color: D.mute, align: 'left' });
      kit.txt(ctx, `V = ${c.n(V, 1)} ${c.t('л', 'L')}`, BX + w / 2, BY + BH + 24, { size: 13, weight: 600 });
      Q.infoCard(ctx, 560, 18, 320, [
        [GASES[gi][c.lang], `m₀ = ${c.n(m0() * 1e26, 2)}·10⁻²⁶ ${c.t('кг', 'kg')}`],
        [c.t('молекулалар саны', 'number of molecules'), `N = ${c.n(N, 1)}·10²²`],
        [c.t('көлем, температура', 'volume, temperature'), `V = ${c.n(V, 1)} ${c.t('л', 'L')},  T = ${c.n(T, 0)} ${c.t('К', 'K')}`],
        [c.t('бір нүкте', 'one dot'), `${c.n((N * 1e22) / gas.ps.length / 1e19, 1)}·10¹⁹ ${c.t('молекула', 'molecules')}`],
      ], { gap: 21, size: 12 });
      E.lcd(ctx, 720, 160, 260, `p = ${t > 0.2 ? c.n(pMeas(), 1) : '—'} ${kPa}`, { h: 44, size: 22, label: c.t('Манометр (модель)', 'Gauge (model)') });
      kit.txt(ctx, S.avg(c.n(t, 0)), 720, 197, { size: 11, color: D.mute });
      // how the gauge reading settles: the average over more and more hits
      const top = Math.max(50, Math.ceil((pTrue() * 1.6) / 50) * 50);
      Q.stripChart(ctx, 600, 236, 270, 130, trace, { t1: TRACE, y0: 0, y1: top, ystep: top / 5, color: D.ac, lang: c.lang, title: c.t('Манометр көрсетуі, кПа', 'Gauge reading, kPa'), xl: c.t(`t, с (0…${TRACE})`, `t, s (0…${TRACE})`) });
    });
    c.msg.say(c.t('Шамаларды таңдап, қысымды есептеңіз де, манометрмен салыстырыңыз.', 'Choose the quantities, work out the pressure and compare it with the gauge.'));
  },
});
