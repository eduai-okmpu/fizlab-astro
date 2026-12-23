/** 8.1-5 Burn different fuels under 200 g of water; weigh the burner before and after; compare efficiencies. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark } from '../_lib/QA-P';
import { FUELS, fuelHeat, usefulHeat, efficiency, waterTemp } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әртүрлі отынмен суды қыздырып, қыздырғыштың пайдалы әрекет коэффициентін (ПӘК) салыстыру.',
    equipment: ['Спирт шамы, керосин шамы, құрғақ отын, ағаш жаңқалары', 'Электрондық таразы', 'Штатив сақинасы және тор', 'Суы бар стақан ($200$ г)', 'Термометр (бөлік құны $1$ °C)'],
    theory: [
      'Массасы $m_о$ отын толық жанғанда бөлінетін жылу: $$Q_ж = q m_о$$ мұндағы $q$ — отынның меншікті жану жылуы (Дж/кг).',
      'Судың алған пайдалы жылуы: $Q_п = c m_с (t - t_0)$. Қыздырғыштың ПӘК-і: $$η = {Q_п}/{Q_ж} · 100%$$',
      'Жылудың бір бөлігі ауаға, стақан мен штативке кетеді, сондықтан $η$ әрдайым $100%$-дан кем.',
    ],
    steps: [
      'Отынды таңдаңыз. Жанарғының бастапқы массасын $m_1$ таразыдан, судың температурасын $t_0$ ұлғайтқыштан оқып, енгізіңіз.',
      '«Жағу» батырмасын басыңыз. Су $20$–$30$ °C-қа қызғанда «Сөндіру» батырмасын басыңыз.',
      'Судың соңғы температурасын $t$ және жанарғының массасын $m_2$ оқып, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Көрсетулер тексеріледі (✓/✗), жанған отын массасы $m_о = m_1 - m_2$, $Q_п$, $Q_ж$ және $η$ есептеледі.',
      'Барлық отынмен қайталап, ПӘК-терді салыстырыңыз.',
    ],
    questions: [
      'Сіздің өлшеулеріңіз бойынша қай отынның ПӘК-і ең үлкен, қайсысының ең кіші шықты? Ең көп жылуды бір грамы беретін отын ең тиімді болды ма?',
      'Неге ағаш жаңқаларының ПӘК-і ең аз шықты?',
      'Жылудың қай бөлігі суға жетпей, қайда кетеді?',
      'Қыздырғыштың ПӘК-ін қалай арттыруға болады?',
    ],
  },
  en: {
    aim: 'To heat water with different fuels and compare the efficiency of the heater.',
    equipment: ['A spirit lamp, a kerosene lamp, a solid fuel tablet, wood splints', 'An electronic balance', 'A ring stand with gauze', 'A beaker of water ($200$ g)', 'A thermometer ($1$ °C divisions)'],
    theory: [
      'Burning a mass $m_f$ of fuel completely releases the heat $$Q_f = q m_f$$ where $q$ is the specific heat of combustion (J/kg).',
      'The useful heat taken by the water is $Q_u = c m_w (t - t_0)$. The efficiency of the heater is $$η = {Q_u}/{Q_f} · 100%$$',
      'Part of the heat goes to the air, the beaker and the stand, so $η$ is always less than $100%$.',
    ],
    steps: [
      'Choose a fuel. Read the starting mass of the burner $m_1$ on the balance and the water temperature $t_0$ in the magnifier, and type them in.',
      'Press "Light". When the water has warmed by $20$–$30$ °C, press "Put out".',
      'Read the final water temperature $t$ and the burner mass $m_2$ and type them in.',
      'Press "Record in the table". Your readings are checked (✓/✗); the fuel burned $m_f = m_1 - m_2$, $Q_u$, $Q_f$ and $η$ are worked out.',
      'Repeat with every fuel and compare the efficiencies.',
    ],
    questions: [
      'From your measurements, which fuel gave the highest efficiency and which the lowest? Was the fuel that gives the most heat per gram also the most efficient?',
      'Why was the efficiency with wood splints the lowest?',
      'Where does the heat that does not reach the water go?',
      'How could the efficiency of the heater be raised?',
    ],
  },
};

const W = 900, H = 460, FLOOR = 430, SPEED = 10, MW = 0.2, DIV = 1;
const BAL = { x: 300, y: 390 }, RING = 285, ROD = 130;
const COLORS = ['#2f6fdf', '#d9822b', '#7a4fc2', '#2f8a4a'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразыдағы жанарғы, оның үстінде штатив сақинасындағы суы бар стақан мен термометр', fuel: 'Отын', light: 'Жағу', out: 'Сөндіру', t0: 'Бастапқы температура t₀', t: 'Соңғы температура t', m1: 'Бастапқы масса m₁', m2: 'Соңғы масса m₂', zoom: 'Ұлғайтқыш: термометр', need: 'Алдымен отынды жағып, сөндіріңіз.', needAll: 'Төрт көрсетуді де енгізіңіз: t₀, t, m₁ және m₂.', ok: (e: string) => `Барлығы дұрыс оқылды! η = ${e} %.`, bad: (v: string) => `Қате оқылды: ${v}.`, ready: 'Отынды таңдап, m₁ мен t₀-ді оқыңыз, сосын жағыңыз.', hot: 'Су жеткілікті қызды, жалын сөндірілді.', col: { n: '№', f: 'Отын', m1: 'm₁, г', m2: 'm₂, г', dm: 'mо, г', t0: 't₀, °C', t: 't, °C', Qu: 'Qп, кДж', Qf: 'Qж, кДж', e: 'η, %', ch: 'Тексеру' }, chart: 'Пайдалы жылу мен отынның жану жылуы', g: 'г', water: 'Су, 200 г', burner: 'Жанарғы таразыда' },
      { scene: 'A burner on a balance under a beaker of water held by a ring stand, with a thermometer', fuel: 'Fuel', light: 'Light', out: 'Put out', t0: 'Starting temperature t₀', t: 'Final temperature t', m1: 'Starting mass m₁', m2: 'Final mass m₂', zoom: 'Magnifier: thermometer', need: 'First light the fuel and put it out.', needAll: 'Type in all four readings: t₀, t, m₁ and m₂.', ok: (e: string) => `All readings are correct! η = ${e} %.`, bad: (v: string) => `Misread: ${v}.`, ready: 'Choose a fuel, read m₁ and t₀, then light it.', hot: 'The water is warm enough; the flame was put out.', col: { n: 'No.', f: 'Fuel', m1: 'm₁, g', m2: 'm₂, g', dm: 'mf, g', t0: 't₀, °C', t: 't, °C', Qu: 'Qu, kJ', Qf: 'Qf, kJ', e: 'η, %', ch: 'Check' }, chart: 'Useful heat against heat of combustion', g: 'g', water: 'Water, 200 g', burner: 'Burner on the balance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let fi = 0, lit = false, m1 = 140, t0 = 20, burned = 0;
    const fuel = () => FUELS[fi];
    const r2 = (v: number) => Math.round(v * 100) / 100;
    const m2 = () => r2(m1 - burned);
    const temp = () => waterTemp(t0, burned, fuel().q, fuel().share, MW);
    const reset = () => { lit = false; burned = 0; m1 = kit.rand(120, 160, 0.01); t0 = kit.rand(17, 22, 1); for (const e of [t0E, tE, m1E, m2E]) e.clear(); sync(); c.msg.say(S.ready); };
    const fSel = c.select<string>({ label: S.fuel, options: FUELS.map((f, i) => ({ value: String(i), text: f[c.lang] })), value: '0', onChange: (v) => { fi = Number(v); reset(); } });
    const litB = c.button(S.light, () => { if (temp() < 85) { lit = !lit; sync(); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const m1E = c.entry({ label: S.m1, unit: S.g }), t0E = c.entry({ label: S.t0, unit: '°C' });
    const m2E = c.entry({ label: S.m2, unit: S.g }), tE = c.entry({ label: S.t, unit: '°C' });
    type Row = { f: number; m1: number; m2: number; t0: number; t: number; ok: boolean };
    const eta = (r: Row) => efficiency(usefulHeat(MW, r.t - r.t0), fuelHeat(FUELS[r.f].q, r.m1 - r.m2));
    const recB = c.button(c.w.record, () => {
      if (lit || burned <= 0) { c.msg.say(S.need); return; }
      const a = t0E.read(), b = tE.read(), p = m1E.read(), q = m2E.read();
      if (a === null || b === null || p === null || q === null) { c.msg.say(S.needAll); return; }
      const ok = [withinHalf(a, t0, DIV), withinHalf(b, temp(), DIV), Math.abs(p - m1) <= 0.006 + kit.slack(m1), Math.abs(q - m2()) <= 0.006] + kit.slack(m2());
      const row = { f: fi, m1: p, m2: q, t0: a, t: b, ok: ok.every(Boolean) };
      table.add(row);
      if (p > q) { series[fi].points.push([fuelHeat(fuel().q, p - q) / 1000, usefulHeat(MW, b - a) / 1000]); chart.draw(); }
      const names = [`t₀ = ${c.n(t0, 0)} °C`, `t = ${c.n(temp(), 1)} °C`, `m₁ = ${c.n(m1, 2)} ${S.g}`, `m₂ = ${c.n(m2(), 2)} ${S.g}`];
      const bad = names.filter((_, i) => !ok[i]).join(', ');
      c.msg.say(bad ? S.bad(bad) : S.ok(p > q ? c.n(eta(row), 0) : '—'));
      c.result({ fuel: fuel().id, m1_g: p, m2_g: q, t0_C: a, t_C: b, eta: p > q ? Math.round(eta(row) * 10) / 10 : 0 });
    }, 'pri');
    const sync = () => { litB.textContent = lit ? S.out : S.light; litB.setAttribute('aria-pressed', String(lit)); fSel.setDisabled(lit || burned > 0); };
    c.panel(c.group('', fSel.el, c.acts(litB, resB)), c.group('', m1E.el, t0E.el), c.group('', m2E.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => FUELS[r.f][c.lang] },
      { head: S.col.m1, cell: (r) => c.n(r.m1, 2) },
      { head: S.col.m2, cell: (r) => c.n(r.m2, 2) },
      { head: S.col.dm, cell: (r) => c.n(r.m1 - r.m2, 2) },
      { head: S.col.t0, cell: (r) => c.n(r.t0, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.Qu, cell: (r) => c.n(usefulHeat(MW, r.t - r.t0) / 1000, 1) },
      { head: S.col.Qf, cell: (r) => c.n(fuelHeat(FUELS[r.f].q, r.m1 - r.m2) / 1000, 1) },
      { head: S.col.e, cell: (r) => (r.m1 > r.m2 ? c.n(eta(r), 0) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Qж, кДж', 'Qf, kJ'), yLabel: c.t('Qп, кДж', 'Qu, kJ'), x: [0, 100], y: [0, 40], autoX: true, autoY: true, legend: true });
    const series = FUELS.map((f, i) => chart.add({ name: f[c.lang].split(' (')[0], color: COLORS[i], points: [], dots: true }));

    const burner = (x: number, bottom: number, T: number) => {
      const id = fuel().id;
      if (id === 'alcohol' || id === 'kerosene') {
        const y = A.spiritLamp(ctx, x, bottom, false, T, 0.3 + 0.4 * ((m2() - 100) / 60));
        if (lit) A.flame(ctx, x, y, id === 'kerosene' ? 40 : 34, T, id === 'kerosene' ? 9 : 8);
        if (id === 'kerosene' && lit) { ctx.fillStyle = 'rgba(60,60,60,0.25)'; ctx.beginPath(); ctx.ellipse(x + 4, y - 50, 8, 6, 0, 0, Math.PI * 2); ctx.fill(); }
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
    c.view3d(() => ({ fuel: fuel(), lit, m1, m2: m2(), t0, T: temp(), burned }));
    c.loop((dt, T) => {
      if (lit) {
        burned += fuel().rate * dt * SPEED;
        if (temp() >= 85) { lit = false; sync(); c.msg.say(S.hot); }
      }
      const t = temp();
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // ring stand: base, rod, a ring with gauze for the beaker and a clamp for the thermometer
      kit.box(ctx, ROD - 50, FLOOR - 10, 100, 10, '#9aa1ad', D.metalDark, 3);
      kit.line(ctx, ROD, FLOOR - 10, ROD, 40, D.metalDark, 6);
      kit.line(ctx, ROD, RING + 3, BAL.x - 70, RING + 3, D.metalDark, 4);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(BAL.x, RING + 3, 70, 7, 0, 0, Math.PI * 2); ctx.stroke();
      kit.box(ctx, BAL.x - 66, RING - 1, 132, 5, '#c9ccd3', D.metalDark, 1);
      const pan = A.balance(ctx, BAL.x, BAL.y, c.n(m2(), 2), S.g, 170);
      burner(BAL.x, pan, T);
      A.beaker(ctx, BAL.x, RING - 1, 110, 120, 70, A.waterColor(t, 0.7));
      if (t > 60) A.steam(ctx, BAL.x, RING - 126, T, (t - 60) / 30);
      const tho = { x: BAL.x + 28, top: 84, bottom: 244, t, min: 0, max: 100, minor: DIV, major: 10 };
      kit.line(ctx, ROD, tho.top - 8, tho.x - 8, tho.top - 8, D.metalDark, 4);
      kit.box(ctx, tho.x - 9, tho.top - 13, 18, 10, '#b9bec7', D.metalDark, 3);
      A.thermometer(ctx, tho);
      kit.txt(ctx, S.water, BAL.x - 58, RING - 30, { size: 12, color: D.mute, align: 'right' });
      kit.txt(ctx, S.burner, BAL.x, FLOOR + 18, { size: 12, color: D.mute });
      thermoLoupe(ctx, [560, 50, 170, 170], { t, minor: DIV, major: 10, every: 5, span: 16, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: 0, max: 100, spot: thermoSpot(tho) });
      // the balance display, magnified so the hundredths can be read
      kit.txt(ctx, c.t('Таразының көрсетуі', 'Balance reading'), 562, 262, { size: 11, color: D.mute, align: 'left' });
      kit.box(ctx, 560, 272, 170, 52, '#22303a', D.line, 6);
      kit.txt(ctx, `${c.n(m2(), 2)} ${S.g}`, 645, 298, { size: 24, weight: 700, color: '#7ef2a8' });
      const sup = (e: number) => String(e).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('');
      const e = Math.floor(Math.log10(fuel().q));
      kit.box(ctx, 560, 344, 300, 56, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, fuel()[c.lang], 574, 362, { size: 12, color: D.mute, align: 'left' });
      kit.txt(ctx, `q = ${c.n(fuel().q / 10 ** e, 1)}·10${sup(e)} ${c.t('Дж/кг', 'J/kg')}`, 574, 384, { size: 14, weight: 600, align: 'left' });
    });
    reset();
  },
});
