/** 8.1-4 Heat given in equal portions of 30 s to a fixed mass of liquid: Q against the temperature change. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark, supply, heaterCalorimeter } from '../_lib/QA-P';
import { POWER, STEP, LIQUIDS, deltaT, heaterHeat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Массасы тұрақты дененің алған жылу мөлшерінің оның температурасының өзгерісіне тәуелділігін зерттеу.',
    equipment: ['Калориметр', 'Электр қыздырғыш (қуаты $100$ Вт)', 'Термометр', 'Секундомер', 'Электрондық таразы', 'Су, күнбағыс майы, глицерин'],
    theory: [
      'Қыздырғыш әр $30$ с сайын бірдей жылу береді: $Q = P τ$. Сондықтан берілген жылуды уақыт бойынша өлшеуге болады.',
      'Дененің алған жылуы: $$Q = c m (t - t_0) = c m Δt$$ Масса тұрақты болса, $Q$ температура өзгерісіне $Δt$ тура пропорционал. Графиктің көлбеуі $c m$-ге тең.',
    ],
    steps: [
      'Сұйықты және оның массасын таңдаңыз. Бастапқы температура $t_0$-ді ұлғайтқыштан оқып, енгізіңіз.',
      '«Қыздыру, $30$ с» батырмасын басыңыз. Қыздырғыш өшкенде термометр көрсетуін $t$ оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Көрсетулер тексеріледі (✓/✗).',
      'Мұны $5$–$6$ рет қайталаңыз: әр жолы жалпы уақыт $τ$ және $Q = P τ$ өседі.',
      'Басқа сұйықпен немесе массамен қайталап, $Q(Δt)$ графиктерін салыстырыңыз.',
    ],
    questions: [
      '$Q(Δt)$ графигі қандай сызық болды? Бұдан не шығады?',
      'Неге майдың графигі судың графигінен төмен жатыр?',
      'Графиктің көлбеуінен сұйықтың меншікті жылусыйымдылығын қалай табуға болады?',
      'Кестедегі $Q/Δt$ қатынасын судың $200$ г және $100$ г массасы үшін салыстырыңыз. Ол массаға қалай тәуелді?',
    ],
  },
  en: {
    aim: 'To find how the heat taken by a body of fixed mass depends on its change in temperature.',
    equipment: ['A calorimeter', 'An electric heater ($100$ W)', 'A thermometer', 'A stopwatch', 'An electronic balance', 'Water, sunflower oil, glycerin'],
    theory: [
      'The heater gives the same heat every $30$ s: $Q = P τ$, so the heat given can be measured by time.',
      'The heat taken by the body is $$Q = c m (t - t_0) = c m Δt$$ For a fixed mass, $Q$ is proportional to the temperature change $Δt$. The slope of the graph equals $c m$.',
    ],
    steps: [
      'Choose the liquid and its mass. Read the starting temperature $t_0$ in the magnifier and type it in.',
      'Press "Heat for $30$ s". When the heater switches off, read the thermometer $t$, type it in and press "Record in the table". Your readings are checked (✓/✗).',
      'Repeat $5$–$6$ times: each time the total time $τ$ and $Q = P τ$ grow.',
      'Repeat with another liquid or mass and compare the $Q(Δt)$ graphs.',
    ],
    questions: [
      'What kind of line is the $Q(Δt)$ graph? What does that tell you?',
      'Why does the graph for oil lie below the graph for water?',
      'How can you find the specific heat capacity of the liquid from the slope of the graph?',
      'Compare $Q/Δt$ in your table for $200$ g and for $100$ g of water. How does it depend on the mass?',
    ],
  },
};

const W = 900, H = 450, FLOOR = 420, RUN = 2.5, DIV = 1; // s of real time per 30 s step
const CAL = { x: 360 }, BAL = { x: 360, y: 380 }, SW = { x: 630, y: 200, r: 92 };
const COLORS = ['#2f6fdf', '#d9822b', '#7a4fc2', '#2f8a4a', '#d64535', '#0b7285'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразыдағы калориметр, ішінде сұйық пен қыздырғыш, термометр, секундомер және қоректендіру көзі', liq: 'Сұйық', m: 'Массасы m', heat: 'Қыздыру, 30 с', t0: 'Бастапқы температура t₀', t: 'Термометр көрсетуі t', zoom: 'Ұлғайтқыш: термометр', need: 'Алдымен 30 с қыздырып, қыздырғыш өшкенін күтіңіз.', needAll: 'Екі көрсетуді де енгізіңіз: t₀ және t.', twice: 'Бұл көрсетуді жазып қойдыңыз. Тағы 30 с қыздырыңыз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате оқылды: ${v}.`, ready: 'Бастапқы температураны t₀ оқып, «Қыздыру, 30 с» батырмасын басыңыз.', hot: 'Температура жоғары, тәжірибені аяқтаңыз немесе қайта бастаңыз.', col: { n: '№', l: 'Сұйық', m: 'm, г', tau: 'τ, с', Q: 'Q = Pτ, кДж', t: 't, °C', dt: 'Δt, °C', k: 'Q/Δt, Дж/°C', ch: 'Тексеру' }, chart: 'Жылу мөлшерінің температура өзгерісіне тәуелділігі', g: 'г', s: 'с', supply: 'Қоректендіру көзі', sw: 'Секундомер', W: 'Вт' },
      { scene: 'A calorimeter on a balance with liquid and a heater, a thermometer, a stopwatch and a power supply', liq: 'Liquid', m: 'Mass m', heat: 'Heat for 30 s', t0: 'Starting temperature t₀', t: 'Thermometer reading t', zoom: 'Magnifier: thermometer', need: 'First heat for 30 s and wait until the heater is off.', needAll: 'Type in both readings: t₀ and t.', twice: 'You have already recorded this reading. Heat for another 30 s.', ok: 'Read correctly!', bad: (v: string) => `Misread: ${v}.`, ready: 'Read the starting temperature t₀, then press "Heat for 30 s".', hot: 'The temperature is high: finish the run or start again.', col: { n: 'No.', l: 'Liquid', m: 'm, g', tau: 'τ, s', Q: 'Q = Pτ, kJ', t: 't, °C', dt: 'Δt, °C', k: 'Q/Δt, J/°C', ch: 'Check' }, chart: 'Heat against the temperature change', g: 'g', s: 's', supply: 'Power supply', sw: 'Stopwatch', W: 'W' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let li = 0, m = 200, t0 = 20, tau = 0, left = 0, recorded = true;
    const liq = () => LIQUIDS[li];
    const temp = () => t0 + deltaT(heaterHeat(tau), liq().c, m / 1000);
    const series = new Map<string, kit.Series>();
    const cur = () => {
      const k = `${li}-${m}`;
      if (!series.has(k)) series.set(k, chart.add({ name: `${liq()[c.lang]}, ${m} ${S.g}`, color: COLORS[series.size % COLORS.length], points: [[0, 0]] }));
      return series.get(k)!;
    };
    const reset = () => { tau = 0; left = 0; recorded = true; t0 = kit.rand(17, 23, 1); t0E.clear(); tE.clear(); sync(); c.msg.say(S.ready); };
    const lSel = c.select<string>({ label: S.liq, options: LIQUIDS.map((l, i) => ({ value: String(i), text: l[c.lang] })), value: '0', onChange: (v) => { li = Number(v); reset(); } });
    const mSel = c.select<string>({ label: S.m, options: [100, 200, 300].map((x) => ({ value: String(x), text: `${x} ${S.g}` })), value: '200', onChange: (v) => { m = Number(v); reset(); } });
    const heatB = c.button(S.heat, () => { if (left <= 0 && temp() < 85) { left = STEP; recorded = false; sync(); } else if (temp() >= 85) c.msg.say(S.hot); });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const t0E = c.entry({ label: S.t0, unit: '°C' }), tE = c.entry({ label: S.t, unit: '°C' });
    type Row = { l: number; m: number; tau: number; t0: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (left > 0 || tau <= 0) { c.msg.say(S.need); return; }
      if (recorded) { c.msg.say(S.twice); return; }
      const a = t0E.read(), b = tE.read();
      if (a === null || b === null) { c.msg.say(S.needAll); return; }
      recorded = true;
      const ok1 = withinHalf(a, t0, DIV), ok2 = withinHalf(b, temp(), DIV);
      table.add({ l: li, m, tau, t0: a, t: b, ok: ok1 && ok2 });
      cur().points.push([b - a, heaterHeat(tau) / 1000]); chart.draw();
      const bad = [ok1 ? '' : `t₀ = ${c.n(t0, 0)} °C`, ok2 ? '' : `t = ${c.n(temp(), 1)} °C`].filter(Boolean).join(', ');
      c.msg.say(bad ? S.bad(bad) : S.ok);
      tE.clear();
      c.result({ liquid: liq().id, m_g: m, tau_s: tau, Q_J: heaterHeat(tau), t0_C: a, t_C: b });
    }, 'pri');
    const sync = () => { heatB.disabled = left > 0; lSel.setDisabled(left > 0 || tau > 0); mSel.setDisabled(left > 0 || tau > 0); };
    c.panel(c.group('', lSel.el, mSel.el, c.acts(heatB, resB)), c.group('', t0E.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 0) },
      { head: S.col.Q, cell: (r) => c.n(heaterHeat(r.tau) / 1000, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.dt, cell: (r) => c.n(r.t - r.t0, 1) },
      { head: S.col.k, cell: (r) => (r.t > r.t0 ? c.n(heaterHeat(r.tau) / (r.t - r.t0), 0) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'Δt, °C', yLabel: c.t('Q, кДж', 'Q, kJ'), x: [0, 40], y: [0, 20], autoX: true, autoY: true, legend: true });

    c.view3d(() => ({ liq: liq(), m, t0, tau, left, T: temp() }));
    c.loop((dt, T) => {
      if (left > 0) { const d = Math.min(left, (dt * STEP) / RUN); left -= d; tau += d; if (left <= 1e-9) { left = 0; tau = Math.round(tau); sync(); } }
      const on = left > 0, t = temp();
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      const rig = heaterCalorimeter(ctx, CAL.x, BAL.y, { w: 140, h: 180, level: 40 + m * 0.35, color: li ? liq().color : A.waterColor(t, 0.7), on, T, mass: c.n(m, 1), unit: S.g });
      supply(ctx, 40, 300, on, `${POWER} ${S.W}`, S.supply, rig.lead[0], rig.lead[1]);
      const tho = { x: CAL.x + 40, top: 70, bottom: 330, t, min: 0, max: 100, minor: DIV, major: 10 };
      A.thermometer(ctx, tho);
      A.stopwatch(ctx, SW.x, SW.y, SW.r, tau, S.s);
      kit.txt(ctx, S.sw, SW.x, SW.y + SW.r + 24, { size: 12, color: D.mute });
      thermoLoupe(ctx, [745, 40, 135, 170], { t, minor: DIV, major: 10, every: 5, span: 16, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: 0, max: 100, spot: thermoSpot(tho) });
    });
    reset();
  },
});
