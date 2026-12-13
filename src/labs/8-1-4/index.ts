/** 8.1-4 Heat given in equal portions of 30 s to a fixed mass of liquid: Q against the temperature change. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { POWER, STEP, LIQUIDS, deltaT, heaterHeat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Массасы тұрақты дененің алған жылу мөлшерінің оның температурасының өзгерісіне тәуелділігін зерттеу.',
    equipment: ['Калориметр', 'Электр қыздырғыш (қуаты $100$ Вт)', 'Термометр', 'Секундомер', 'Электронды таразы', 'Су, күнбағыс майы, глицерин'],
    theory: [
      'Қыздырғыш әр $30$ с сайын бірдей жылу береді: $Q = P τ$. Сондықтан берілген жылуды уақыт бойынша өлшеуге болады.',
      'Дененің алған жылуы: $$Q = c m (t - t_0) = c m Δt$$ Масса тұрақты болса, $Q$ температура өзгерісіне $Δt$ тура пропорционал. Графиктің көлбеуі $c m$-ге тең.',
    ],
    steps: [
      'Сұйықты және оның массасын таңдаңыз. Бастапқы температура $t_0$-ді оқыңыз.',
      '«$30$ с қыздыру» батырмасын басыңыз. Қыздырғыш өшкенде термометр көрсетуін $t$ оқып, кестеге жазыңыз.',
      'Мұны $5$–$6$ рет қайталаңыз: әр жолы жалпы уақыт $τ$ және $Q = P τ$ өседі.',
      'Басқа сұйықпен немесе массамен қайталап, $Q(Δt)$ графиктерін салыстырыңыз.',
    ],
    questions: [
      '$Q(Δt)$ графигі қандай сызық болды? Бұдан не шығады?',
      'Неге майдың графигі судың графигінен төмен жатыр?',
      'Графиктің көлбеуінен сұйықтың меншікті жылусыйымдылығын қалай табуға болады?',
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
      'Choose the liquid and its mass. Read the starting temperature $t_0$.',
      'Press "Heat for $30$ s". When the heater switches off, read the thermometer $t$ and record it.',
      'Repeat $5$–$6$ times: each time the total time $τ$ and $Q = P τ$ grow.',
      'Repeat with another liquid or mass and compare the $Q(Δt)$ graphs.',
    ],
    questions: [
      'What kind of line is the $Q(Δt)$ graph? What does that tell you?',
      'Why does the graph for oil lie below the graph for water?',
      'How can you find the specific heat capacity of the liquid from the slope of the graph?',
    ],
  },
};

const W = 900, H = 450, FLOOR = 420, RUN = 2.5; // s of real time per 30 s step
const CAL = { x: 330 }, BAL = { x: 330, y: 380 };
const COLORS = ['#2f6fdf', '#d9822b', '#7a4fc2', '#2f8a4a', '#d64535', '#0b7285'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразыдағы калориметр, ішінде сұйық және қыздырғыш, термометр мен секундомер', liq: 'Сұйық', m: 'Массасы m', heat: 'Қыздыру, 30 с', t: 'Термометр көрсетуі t', zoom: 'Ұлғайтқыш', need: 'Алдымен 30 с қыздырып, қыздырғыш өшкенін күтіңіз, сосын t-ны жазыңыз.', twice: 'Бұл көрсетуді жазып қойдыңыз. Тағы 30 с қыздырыңыз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате оқылды. t = ${v} °C.`, ready: 'Сұйық пен массаны таңдап, «Қыздыру, 30 с» батырмасын басыңыз.', hot: 'Температура жоғары, тәжірибені аяқтаңыз немесе қайта бастаңыз.', col: { n: '№', l: 'Сұйық', m: 'm, г', tau: 'τ, с', Q: 'Q = Pτ, кДж', t: 't, °C', dt: 'Δt, °C', k: 'Q/Δt, Дж/°C', ch: 'Тексеру' }, chart: 'Жылу мөлшерінің температура өзгерісіне тәуелділігі', g: 'г', s: 'с', supply: 'Қоректендіру көзі' },
      { scene: 'A calorimeter on a balance with liquid and a heater, a thermometer and a stopwatch', liq: 'Liquid', m: 'Mass m', heat: 'Heat for 30 s', t: 'Thermometer reading t', zoom: 'Magnifier', need: 'First heat for 30 s and wait until the heater is off, then enter t.', twice: 'You have already recorded this reading. Heat for another 30 s.', ok: 'Read correctly!', bad: (v: string) => `Misread. t = ${v} °C.`, ready: 'Choose the liquid and the mass, then press "Heat for 30 s".', hot: 'The temperature is high: finish the run or start again.', col: { n: 'No.', l: 'Liquid', m: 'm, g', tau: 'τ, s', Q: 'Q = Pτ, kJ', t: 't, °C', dt: 'Δt, °C', k: 'Q/Δt, J/°C', ch: 'Check' }, chart: 'Heat against the temperature change', g: 'g', s: 's', supply: 'Power supply' },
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
    const reset = () => { tau = 0; left = 0; recorded = true; t0 = kit.rand(17, 23, 1); tE.clear(); sync(); c.msg.say(S.ready); };
    const lSel = c.select<string>({ label: S.liq, options: LIQUIDS.map((l, i) => ({ value: String(i), text: l[c.lang] })), value: '0', onChange: (v) => { li = Number(v); reset(); } });
    const mSel = c.select<string>({ label: S.m, options: [100, 200, 300].map((x) => ({ value: String(x), text: `${x} ${S.g}` })), value: '200', onChange: (v) => { m = Number(v); reset(); } });
    const heatB = c.button(S.heat, () => { if (left <= 0 && temp() < 85) { left = STEP; recorded = false; sync(); } else if (temp() >= 85) c.msg.say(S.hot); });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const tE = c.entry({ label: S.t, unit: '°C' });
    type Row = { l: number; m: number; tau: number; t0: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = tE.read();
      if (a === null || left > 0 || tau <= 0) { c.msg.say(S.need); return; }
      if (recorded) { c.msg.say(S.twice); return; }
      recorded = true;
      const ok = A.readOk(a, temp(), 1);
      table.add({ l: li, m, tau, t0, t: a, ok });
      cur().points.push([a - t0, heaterHeat(tau) / 1000]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(temp(), 1)));
      c.result({ liquid: liq().id, m_g: m, tau_s: tau, Q_J: heaterHeat(tau), t0_C: t0, t_C: a });
    }, 'pri');
    const sync = () => { heatB.disabled = left > 0; lSel.setDisabled(left > 0); mSel.setDisabled(left > 0); };
    c.panel(c.group('', lSel.el, mSel.el, c.acts(heatB, resB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 0) },
      { head: S.col.Q, cell: (r) => c.n(heaterHeat(r.tau) / 1000, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.dt, cell: (r) => c.n(r.t - r.t0, 1) },
      { head: S.col.k, cell: (r) => (r.t > r.t0 ? c.n(heaterHeat(r.tau) / (r.t - r.t0), 0) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'Δt, °C', yLabel: c.t('Q, кДж', 'Q, kJ'), x: [0, 40], y: [0, 20], autoX: true, autoY: true, legend: true });

    c.loop((dt, T) => {
      if (left > 0) { const d = Math.min(left, (dt * STEP) / RUN); left -= d; tau += d; if (left <= 1e-9) { left = 0; tau = Math.round(tau); sync(); } }
      const on = left > 0, t = temp();
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      kit.box(ctx, 40, 320, 120, 70, '#eef0f4', D.line, 6);
      kit.txt(ctx, S.supply, 100, 306, { size: 12, color: D.mute });
      kit.txt(ctx, `${POWER} ${c.t('Вт', 'W')}`, 100, 345, { size: 15, weight: 600 });
      kit.circle(ctx, 140, 372, 6, on ? '#ff5a3c' : '#9a9da6', D.line);
      ctx.strokeStyle = '#333'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(150, 330); ctx.bezierCurveTo(220, 250, 250, 160, 300, 170); ctx.stroke();
      ctx.strokeStyle = D.red; ctx.beginPath(); ctx.moveTo(150, 340); ctx.bezierCurveTo(230, 270, 260, 170, 310, 172); ctx.stroke();
      const pan = A.balance(ctx, BAL.x, BAL.y, c.n(m, 1), S.g, 190);
      const lvl = 40 + m * 0.35;
      const inner = A.calorimeter(ctx, CAL.x, pan, 140, 180, lvl, li ? liq().color : A.waterColor(t, 0.7));
      kit.line(ctx, CAL.x - 25, 168, CAL.x - 25, inner.bottom - 40, D.metalDark, 4);
      ctx.strokeStyle = on ? '#d64535' : D.metalDark; ctx.lineWidth = 3; ctx.beginPath();
      for (let i = 0; i <= 40; i++) { const y = inner.bottom - 40 + (i / 40) * 30, x = CAL.x - 25 + 14 * Math.sin(i * 0.8); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      if (on) A.bubbles(ctx, CAL.x - 40, CAL.x - 10, inner.bottom - lvl, inner.bottom - 10, T, 0.15);
      const tho = { x: CAL.x + 40, top: 80, bottom: 330, t, min: 0, max: 100, minor: 1, major: 10 };
      A.thermometer(ctx, tho);
      A.stopwatch(ctx, 590, 150, 70, tau, S.s);
      kit.txt(ctx, `τ = ${c.n(tau, 0)} ${S.s}`, 590, 250, { size: 14, weight: 600 });
      kit.txt(ctx, `Q = Pτ = ${c.n(heaterHeat(tau) / 1000, 1)} ${c.t('кДж', 'kJ')}`, 590, 274, { size: 13, color: D.mute });
      A.thermoZoom(ctx, tho, [700, 30, 180, 150], S.zoom);
      kit.txt(ctx, `t₀ = ${c.n(t0, 0)} °C`, 790, 210, { size: 14 });
      kit.txt(ctx, `${liq()[c.lang]}, ${m} ${S.g}`, 790, 232, { size: 13, color: D.mute });
    });
    reset();
  },
});
