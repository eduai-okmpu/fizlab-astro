/** 8.1-5 Burn different fuels under 200 g of water; weigh the burner before and after; compare efficiencies. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { FUELS, fuelHeat, usefulHeat, efficiency, waterTemp } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әртүрлі отынмен суды қыздырып, қыздырғыштың пайдалы әрекет коэффициентін (ПӘК) салыстыру.',
    equipment: ['Спирт шамы, керосин шамы, құрғақ отын, ағаш жаңқалары', 'Электронды таразы', 'Штатив сақинасы және тор', 'Суы бар стақан ($200$ г)', 'Термометр', 'Секундомер'],
    theory: [
      'Массасы $m_о$ отын толық жанғанда бөлінетін жылу: $$Q_ж = q m_о$$ мұндағы $q$ — отынның меншікті жану жылуы (Дж/кг).',
      'Судың алған пайдалы жылуы: $Q_п = c m_с (t - t_0)$. Қыздырғыштың ПӘК-і: $$η = {Q_п}/{Q_ж} · 100%$$',
      'Жылудың бір бөлігі ауаға, стақан мен штативке кетеді, сондықтан $η$ әрдайым $100%$-дан кем.',
    ],
    steps: [
      'Отынды таңдаңыз. Жанарғының бастапқы массасы $m_1$-ді таразыдан, судың температурасы $t_0$-ді термометрден оқыңыз.',
      'Отынды жағыңыз. Су $30$–$40$ °C-қа қызғанда сөндіріңіз.',
      'Судың соңғы температурасын $t$ және жанарғының массасын $m_2$ оқыңыз. Жанған отын массасын $m_о = m_1 - m_2$ есептеңіз.',
      '$t$ пен $m_о$-ны енгізіп, кестеге жазыңыз. $Q_п$, $Q_ж$ және $η$ есептеледі.',
      'Барлық отынмен қайталап, ПӘК-терді салыстырыңыз.',
    ],
    questions: [
      'Қай отын бір грамына ең көп жылу береді? Қай қыздырғыштың ПӘК-і ең үлкен?',
      'Неге ағаш жаңқаларының ПӘК-і ең аз шықты?',
      'Жылудың қай бөлігі суға жетпей, қайда кетеді?',
      'Қыздырғыштың ПӘК-ін қалай арттыруға болады?',
    ],
  },
  en: {
    aim: 'To heat water with different fuels and compare the efficiency of the heater.',
    equipment: ['A spirit lamp, a kerosene lamp, a solid fuel tablet, wood splints', 'An electronic balance', 'A ring stand with gauze', 'A beaker of water ($200$ g)', 'A thermometer', 'A stopwatch'],
    theory: [
      'Burning a mass $m_f$ of fuel completely releases the heat $$Q_f = q m_f$$ where $q$ is the specific heat of combustion (J/kg).',
      'The useful heat taken by the water is $Q_u = c m_w (t - t_0)$. The efficiency of the heater is $$η = {Q_u}/{Q_f} · 100%$$',
      'Part of the heat goes to the air, the beaker and the stand, so $η$ is always less than $100%$.',
    ],
    steps: [
      'Choose a fuel. Read the starting mass of the burner $m_1$ on the balance and the water temperature $t_0$.',
      'Light the fuel. Put it out when the water has warmed by $30$–$40$ °C.',
      'Read the final water temperature $t$ and the burner mass $m_2$. Work out the fuel burned $m_f = m_1 - m_2$.',
      'Enter $t$ and $m_f$ and record them. $Q_u$, $Q_f$ and $η$ are worked out.',
      'Repeat with every fuel and compare the efficiencies.',
    ],
    questions: [
      'Which fuel gives the most heat per gram? Which heater has the highest efficiency?',
      'Why was the efficiency with wood splints the lowest?',
      'Where does the heat that does not reach the water go?',
      'How could the efficiency of the heater be raised?',
    ],
  },
};

const W = 900, H = 460, FLOOR = 430, SPEED = 10, MW = 0.2;
const BAL = { x: 300, y: 390 }, RING = 262;
const COLORS = ['#2f6fdf', '#d9822b', '#7a4fc2', '#2f8a4a'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразыдағы жанарғы, оның үстінде штатив сақинасындағы суы бар стақан, термометр және секундомер', fuel: 'Отын', light: 'Жағу', out: 'Сөндіру', t: 'Судың соңғы температурасы t', dm: 'Жанған отын массасы mо', zoom: 'Ұлғайтқыш', need: 'Алдымен отынды жағып, сөндіріңіз, сосын t пен mо-ны енгізіңіз.', ok: 'Дұрыс!', bad: (t: string, d: string) => `Қате. t = ${t} °C, mо = ${d} г.`, ready: 'Отынды таңдап, m₁ мен t₀-ді оқыңыз, сосын жағыңыз.', hot: 'Су жеткілікті қызды, жалын сөндірілді.', m1: 'm₁', col: { n: '№', f: 'Отын', dm: 'mо, г', t0: 't₀, °C', t: 't, °C', Qu: 'Qп, кДж', Qf: 'Qж, кДж', e: 'η, %', ch: 'Тексеру' }, chart: 'Пайдалы жылу мен отынның жану жылуы', g: 'г', s: 'с', water: 'Су' },
      { scene: 'A burner on a balance under a beaker of water on a ring stand, a thermometer and a stopwatch', fuel: 'Fuel', light: 'Light', out: 'Put out', t: 'Final water temperature t', dm: 'Mass of fuel burned mf', zoom: 'Magnifier', need: 'First light the fuel and put it out, then enter t and mf.', ok: 'Correct!', bad: (t: string, d: string) => `Wrong. t = ${t} °C, mf = ${d} g.`, ready: 'Choose a fuel, read m₁ and t₀, then light it.', hot: 'The water is warm enough; the flame was put out.', m1: 'm₁', col: { n: 'No.', f: 'Fuel', dm: 'mf, g', t0: 't₀, °C', t: 't, °C', Qu: 'Qu, kJ', Qf: 'Qf, kJ', e: 'η, %', ch: 'Check' }, chart: 'Useful heat against heat of combustion', g: 'g', s: 's', water: 'Water' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let fi = 0, lit = false, tau = 0, m1 = 140, t0 = 20, burned = 0;
    const fuel = () => FUELS[fi];
    const r2 = (v: number) => Math.round(v * 100) / 100;
    const m2 = () => r2(m1 - burned);
    const dmTrue = () => r2(m1 - m2());
    const temp = () => waterTemp(t0, burned, fuel().q, fuel().share, MW);
    const reset = () => { lit = false; tau = 0; burned = 0; m1 = kit.rand(120, 160, 0.01); t0 = kit.rand(17, 22, 1); tE.clear(); dE.clear(); sync(); c.msg.say(S.ready); };
    const fSel = c.select<string>({ label: S.fuel, options: FUELS.map((f, i) => ({ value: String(i), text: f[c.lang] })), value: '0', onChange: (v) => { fi = Number(v); reset(); } });
    const litB = c.button(S.light, () => { if (temp() < 85) { lit = !lit; sync(); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const tE = c.entry({ label: S.t, unit: '°C' });
    const dE = c.entry({ label: S.dm, unit: S.g });
    type Row = { f: number; dm: number; t0: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = tE.read(), d = dE.read();
      if (a === null || d === null || lit || burned <= 0) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, temp(), 1) && Math.abs(d - dmTrue()) <= 0.011;
      table.add({ f: fi, dm: d, t0, t: a, ok });
      if (d > 0) { series[fi].points.push([fuelHeat(fuel().q, d) / 1000, usefulHeat(MW, a - t0) / 1000]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(temp(), 1), c.n(dmTrue(), 2)));
      c.result({ fuel: fuel().id, dm_g: d, t0_C: t0, t_C: a, eta: d > 0 ? Math.round(efficiency(usefulHeat(MW, a - t0), fuelHeat(fuel().q, d)) * 10) / 10 : 0 });
    }, 'pri');
    const sync = () => { litB.textContent = lit ? S.out : S.light; fSel.setDisabled(lit); };
    c.panel(c.group('', fSel.el, c.acts(litB, resB)), c.group('', tE.el, dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => FUELS[r.f][c.lang] },
      { head: S.col.dm, cell: (r) => c.n(r.dm, 2) },
      { head: S.col.t0, cell: (r) => c.n(r.t0, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.Qu, cell: (r) => c.n(usefulHeat(MW, r.t - r.t0) / 1000, 1) },
      { head: S.col.Qf, cell: (r) => c.n(fuelHeat(FUELS[r.f].q, r.dm) / 1000, 1) },
      { head: S.col.e, cell: (r) => (r.dm > 0 ? c.n(efficiency(usefulHeat(MW, r.t - r.t0), fuelHeat(FUELS[r.f].q, r.dm)), 0) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Qж, кДж', 'Qf, kJ'), yLabel: c.t('Qп, кДж', 'Qu, kJ'), x: [0, 100], y: [0, 40], autoX: true, autoY: true, legend: true });
    const series = FUELS.map((f, i) => chart.add({ name: f[c.lang].split(' (')[0], color: COLORS[i], points: [], dots: true }));

    const burner = (x: number, bottom: number, T: number) => {
      const id = fuel().id;
      if (id === 'alcohol' || id === 'kerosene') {
        const y = A.spiritLamp(ctx, x, bottom, false, T, 0.3 + 0.4 * ((m2() - 100) / 60));
        if (lit) A.flame(ctx, x, y, id === 'kerosene' ? 40 : 34, T, id === 'kerosene' ? 9 : 8);
        if (id === 'kerosene' && lit) { ctx.fillStyle = 'rgba(60,60,60,0.25)'; ctx.beginPath(); ctx.ellipse(x + 4, y - 52, 8, 6, 0, 0, Math.PI * 2); ctx.fill(); }
      } else if (id === 'dry') {
        kit.box(ctx, x - 34, bottom - 10, 68, 10, D.metal, D.metalDark, 2);
        kit.box(ctx, x - 16, bottom - 22, 32, 12, '#f4f4f0', '#b9bec7', 2);
        if (lit) A.flame(ctx, x, bottom - 22, 46, T, 16);
      } else {
        kit.box(ctx, x - 34, bottom - 10, 68, 10, D.metal, D.metalDark, 2);
        for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(x - 18 + i * 12, bottom - 20); ctx.rotate(i % 2 ? 0.5 : -0.5); kit.box(ctx, -4, -14, 8, 28, '#c8a272', D.woodDark, 2); ctx.restore(); }
        if (lit) { A.flame(ctx, x - 10, bottom - 26, 56, T, 14); A.flame(ctx, x + 12, bottom - 26, 48, T + 1, 12); }
      }
    };
    c.loop((dt, T) => {
      if (lit) {
        tau += dt * SPEED; burned += fuel().rate * dt * SPEED;
        if (temp() >= 85) { lit = false; sync(); c.msg.say(S.hot); }
      }
      const t = temp();
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      A.stand(ctx, BAL.x, RING, 190, FLOOR);
      const pan = A.balance(ctx, BAL.x, BAL.y, c.n(m2(), 2), S.g, 150);
      burner(BAL.x, pan, T);
      A.beaker(ctx, BAL.x, RING, 110, 120, 70, A.waterColor(t, 0.7));
      if (t > 60) A.steam(ctx, BAL.x, RING - 125, T, (t - 60) / 30);
      const tho = { x: BAL.x + 30, top: 60, bottom: 220, t, min: 0, max: 100, minor: 1, major: 10 };
      A.thermometer(ctx, tho);
      kit.txt(ctx, `${S.water}: 200 ${S.g}`, BAL.x - 140, RING - 40, { size: 13, color: D.mute });
      A.stopwatch(ctx, 590, 150, 70, tau, S.s);
      A.thermoZoom(ctx, tho, [700, 30, 180, 150], S.zoom);
      kit.txt(ctx, `${S.m1} = ${c.n(m1, 2)} ${S.g}`, 790, 210, { size: 14 });
      kit.txt(ctx, `t₀ = ${c.n(t0, 0)} °C`, 790, 234, { size: 14 });
      kit.txt(ctx, `q = ${c.n(fuel().q / 1e7, 1)}·10⁷ ${c.t('Дж/кг', 'J/kg')}`, 790, 258, { size: 13, color: D.mute });
    });
    reset();
  },
});
