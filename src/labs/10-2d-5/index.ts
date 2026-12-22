/** 10.2D-5 Saturated and unsaturated vapour: compress water vapour at a fixed temperature and read the manometer. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import { satPressure, waterMass, pressure, liquidMass, satDensity, RANGES } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты температурада су буын сыққанда қысымның көлемге тәуелділігін зерттеп, қаныққан және қанықпаған будың қасиеттерін салыстыру.',
    equipment: ['Поршеньді цилиндрдегі аз мөлшер су және оның буы', 'Тұрақты температура ұстайтын су қабы (термостат)', 'Манометр', 'Цилиндрдегі көлем шкаласы'],
    theory: [
      'Сұйықпен динамикалық тепе-теңдікте тұрған бу қаныққан бу деп аталады: бірлік уақытта сұйықтан қанша молекула ұшып шықса, буға сонша молекула қайтып оралады.',
      'Қанықпаған бу идеал газ сияқты: тұрақты температурада $p V = "const"$ (Бойль–Мариотт заңы). Сыққанда оның қысымы артады.',
      'Қаныққан будың қысымы $p_0$ көлемге тәуелді емес, тек температураға тәуелді. Қаныққан буды сыққанда оның бір бөлігі сұйыққа айналады, ал қысым өзгермейді. Температура артқанда $p_0$ тез өседі.',
    ],
    steps: [
      'Температураны таңдаңыз. Поршеньді ең жоғарғы күйге ($V = 3$ л) қойыңыз.',
      'Көлемді $0,2$ л қадаммен азайтыңыз. Әр жолы манометр көрсетуін $p$ оқып, енгізіңіз және кестеге жазыңыз.',
      'Цилиндрде су тамшылары пайда болған сәтті байқаңыз. Осы кездегі көлем мен қысымды белгілеңіз.',
      'Басқа температурада тәжірибені қайталап, $p(V)$ графиктерін салыстырыңыз.',
    ],
    questions: [
      'Графиктің қай бөлігінде бу қанықпаған, қай бөлігінде қаныққан? Неге?',
      'Неге қаныққан будың қысымы сыққанда өзгермейді?',
      'Қаныққан будың қысымы температураға қалай тәуелді? Өлшеулеріңізден мысал келтіріңіз.',
      'Неге қаныққан бу үшін Бойль–Мариотт заңы орындалмайды?',
    ],
  },
  en: {
    aim: 'To study how the pressure of water vapour depends on its volume at a fixed temperature, and to compare saturated and unsaturated vapour.',
    equipment: ['A little water and its vapour in a cylinder with a piston', 'A water jacket that keeps the temperature fixed (thermostat)', 'A pressure gauge', 'A volume scale on the cylinder'],
    theory: [
      'Vapour in dynamic equilibrium with its liquid is called saturated: as many molecules return from the vapour to the liquid each second as leave the liquid.',
      'Unsaturated vapour behaves like an ideal gas: at a fixed temperature $p V = "const"$ (Boyle’s law). When compressed, its pressure rises.',
      'The pressure of saturated vapour $p_0$ does not depend on the volume, only on the temperature. When saturated vapour is compressed, part of it turns into liquid and the pressure stays the same. As the temperature rises, $p_0$ grows quickly.',
    ],
    steps: [
      'Choose the temperature. Move the piston to the top ($V = 3$ L).',
      'Reduce the volume in steps of $0.2$ L. Each time read the gauge $p$, type it in and record it.',
      'Notice the moment drops of water appear in the cylinder. Note the volume and pressure at that moment.',
      'Repeat at another temperature and compare the $p(V)$ graphs.',
    ],
    questions: [
      'In which part of the graph is the vapour unsaturated and in which saturated? Why?',
      'Why does the pressure of saturated vapour not change when it is compressed?',
      'How does the pressure of saturated vapour depend on the temperature? Give an example from your measurements.',
      'Why does Boyle’s law not hold for saturated vapour?',
    ],
  },
};

const W = 900, H = 480, CX = 170, CB = 420, PXL = 100, TEMPS = [20, 40, 60, 80];
const MG: B.MeterGeo = { x: 400, y: 30, w: 220, h: 164 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Су қабындағы поршеньді цилиндр, су буы, манометр және қаныққан бу қысымының графигі', T: 'Температура', V: 'Көлем V', eP: 'Манометр көрсетуі p', need: 'Қысымды енгізіңіз.', ok: 'Дұрыс!', bad: (p: string) => `Қате. p = ${p} кПа.`, sat: 'бу қаныққан — су тамшылары пайда болды', unsat: 'бу қанықпаған', zoom: 'Ұлғайтқыш', gauge: 'Манометр', psat: 'Қаныққан бу қысымы', kPa: 'кПа', water: 'су', col: { n: '№', t: 't, °C', V: 'V, л', p: 'p, кПа', pV: 'pV, Дж', st: 'Күйі', ch: 'Тексеру' }, s1: 'қаныққан', s0: 'қанықпаған', chart: 'Тұрақты температурадағы будың қысымы p(V)' },
      { scene: 'A cylinder with a piston in a water jacket, water vapour, a pressure gauge and a graph of saturated vapour pressure', T: 'Temperature', V: 'Volume V', eP: 'Gauge reading p', need: 'Type in the pressure.', ok: 'Correct!', bad: (p: string) => `Wrong. p = ${p} kPa.`, sat: 'saturated: drops of water have formed', unsat: 'unsaturated vapour', zoom: 'Magnifier', gauge: 'Pressure gauge', psat: 'Saturated vapour pressure', kPa: 'kPa', water: 'water', col: { n: 'No.', t: 't, °C', V: 'V, L', p: 'p, kPa', pV: 'pV, J', st: 'State', ch: 'Check' }, s1: 'saturated', s0: 'unsaturated', chart: 'Pressure of the vapour at a fixed temperature, p(V)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let t = 40, V = 3, shown = 0;
    const p = () => pressure(V * 1e-3, t), rng = (): B.Range => ({ min: 0, ...RANGES[t], digits: RANGES[t].minor < 1 ? 1 : 0 });
    const tS = c.select<string>({ label: S.T, options: TEMPS.map((x) => ({ value: String(x), text: `${x} °C` })), value: '40', onChange: (v) => { t = Number(v); eP.clear(); } });
    const vS = c.slider({ label: S.V, unit: c.t('л', 'L'), min: 0.4, max: 3, step: 0.2, value: V, digits: 1, onInput: (v) => { V = v; eP.clear(); } });
    const eP = c.entry({ label: S.eP, unit: S.kPa });
    type Row = { t: number; V: number; p: number; sat: boolean; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eP.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(a, p(), RANGES[t].minor);
      const sat = liquidMass(V * 1e-3, t) > 0;
      table.add({ t, V, p: a, sat, ok });
      series[TEMPS.indexOf(t)].points.push([V, a]); series[TEMPS.indexOf(t)].points.sort((x, y) => x[0] - y[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(p(), 1)));
      c.result({ t_C: t, V_L: V, p_kPa: a, saturated: sat ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', tS.el, vS.el), c.group('', eP.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.V, cell: (r) => c.n(r.V, 1) },
      { head: S.col.p, cell: (r) => c.n(r.p, 1) },
      { head: S.col.pV, cell: (r) => c.n(r.p * r.V, 2) },
      { head: S.col.st, cell: (r) => (r.sat ? S.s1 : S.s0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('V, л', 'V, L'), yLabel: c.t('p, кПа', 'p, kPa'), x: [0, 3], y: [0, 50], legend: true });
    const series = TEMPS.map((x, i) => chart.add({ name: `${x} °C`, color: ['#2f6fdf', '#0b7285', '#d9822b', '#d64535'][i], points: [], dots: true }));

    c.view3d(() => ({ t, V, p: p() }));
    c.loop((dt, T) => {
      shown += (p() - shown) * Math.min(1, dt * 6);
      st.begin();
      const top = CB - 3 * PXL - 10, py = CB - V * PXL, liq = liquidMass(V * 1e-3, t), m = waterMass(t);
      // thermostat jacket
      const warm = (t - 20) / 60;
      kit.box(ctx, CX - 95, top - 4, 190, CB - top + 24, `rgba(${Math.round(150 + 90 * warm)},${Math.round(200 - 60 * warm)},${Math.round(235 - 110 * warm)},0.35)`, D.line, 8);
      kit.txt(ctx, `${t} °C`, CX - 101, top + 12, { size: 12, weight: 600, align: 'right', color: D.red });
      const vapour = Math.round(10 + 40 * (1 - liq / m) * Math.min(1, 1.2 / V));
      I.gasCylinder(ctx, { x: CX, w: 120, top, bottom: CB, pistonY: py, T: t + 273, t: T, n: vapour, gas: 'rgba(235,242,250,0.9)' });
      if (liq > 0) {
        const lh = 3 + 30 * (liq / m);
        ctx.fillStyle = D.water; ctx.fillRect(CX - 60, CB - lh, 120, lh);
        for (let i = 0; i < 8; i++) kit.circle(ctx, CX - 50 + I.hash(i) * 100, py + 6 + I.hash(i + 9) * (CB - py - lh - 12), 2.5, D.water, null);
      }
      kit.scale(ctx, { x: CX - 62, y: CB, from: 0, to: 3, px: PXL, minor: 0.1, major: 0.5, vertical: true, side: -1, size: 10, fmt: (v) => c.n(v, 1) });
      kit.txt(ctx, c.t('V, л', 'V, L'), CX - 84, top - 16, { size: 11, color: D.mute });
      B.wire(ctx, [[CX + 60, CB - 20], [330, CB - 20], [330, MG.y + MG.h], [MG.x + MG.w / 2, MG.y + MG.h]], D.metalDark, 3);
      kit.txt(ctx, liq > 0 ? S.sat : S.unsat, CX, CB + 36, { size: 12, weight: 600, color: liq > 0 ? D.ac : D.mute });
      // gauge and its magnifier
      kit.txt(ctx, S.gauge, MG.x + MG.w / 2, MG.y - 14, { size: 12, weight: 600, color: D.mute });
      B.dial(ctx, MG, shown, rng(), { letter: 'p', unit: S.kPa, lang: c.lang });
      const ds = B.dialSpot(MG, shown, rng());
      kit.inset(ctx, [ds[0] - 8, ds[1] - 10, ds[2] + 16, ds[3] + 12], [MG.x, MG.y + MG.h + 14, MG.w, 90], () => B.dial(ctx, MG, shown, rng(), { letter: 'p', lang: c.lang }), S.zoom);
      // saturated vapour pressure curve with the current temperature marked
      const pts: [number, number][] = Array.from({ length: 41 }, (_, i) => [i * 2.5, satPressure(i * 2.5)]);
      const pl = Dm.plot(ctx, { x: 680, y: 40, w: 190, h: 170, xr: [0, 100], yr: [0, 100], xStep: 20, yStep: 20, xLabel: 't, °C', yLabel: `p₀, ${S.kPa}`, fmt: (v) => c.n(v, 0), lines: [{ pts, color: D.ac }] });
      kit.circle(ctx, pl.X(t), pl.Y(satPressure(t)), 5, D.red, null);
      kit.txt(ctx, S.psat, 775, 248, { size: 12, color: D.mute });
      kit.txt(ctx, `m = ${c.n(m * 1e6, 1)} ${c.t('мг', 'mg')} (${S.water})`, 680, 300, { size: 13, align: 'left' });
      kit.txt(ctx, `ρ₀ = ${c.n(satDensity(t), 1)} ${c.t('г/м³', 'g/m³')}`, 680, 326, { size: 13, align: 'left' });
      kit.txt(ctx, `V = ${c.n(V, 1)} ${c.t('л', 'L')}`, 680, 352, { size: 13, align: 'left', weight: 600 });
    });
    c.msg.say(c.t('Температураны таңдап, көлемді біртіндеп азайтыңыз.', 'Choose the temperature and reduce the volume step by step.'));
  },
});
