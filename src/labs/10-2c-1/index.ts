/** 10.2C-1 Specific heat capacity: an electric heater warms a lagged metal block; read U, I, t and T. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as B from '../_lib/B-circuit';
import { METALS, MASS, current, power, temperature, specificHeat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Металл кесектің меншікті жылусыйымдылығын электр қыздырғыш арқылы анықтау.',
    equipment: ['Массасы $1$ кг металл кесектер (алюминий, болат, мыс, жез)', 'Электр қыздырғыш және ток көзі', 'Амперметр мен вольтметр', 'Термометр ($0…100$ °C) және секундомер', 'Жылу оқшаулағыш қабық'],
    theory: [
      'Денені $ΔT$-ға қыздыру үшін қажет жылу мөлшері $$Q = c m ΔT$$ мұндағы $c$ — заттың меншікті жылусыйымдылығы, Дж/(кг·К).',
      'Қыздырғыш $t$ уақытта $Q = U I t$ энергия бөледі. Жылу шығыны аз болса, бұл энергия кесекті қыздыруға кетеді, сондықтан $$c = {U I t}/{m ΔT}$$',
      'Шығын бар кезде кесек біршама аз қызады, сондықтан есептелген $c$ кесте мәнінен сәл үлкен шығады. Сол себепті кесекті оқшаулайды және өлшеуді ұзақ жүргізбейді.',
    ],
    steps: [
      'Металды және кернеуді таңдаңыз. Қыздыру басталмай тұрып $t = 0$ кезіндегі термометр көрсетуін, $U$ мен $I$ мәндерін жазып, «Кестеге жазу» батырмасын басыңыз.',
      '«Қыздыру» батырмасын басыңыз. Уақыт жылдамдатылған. Шамамен әр $60$ с сайын «Кідірту» басып, термометр көрсетуін оқыңыз да, кестеге жазыңыз.',
      'Әр жол үшін $c = {U I t}/{m (T − T_0)}$ есептеледі. Нәтижені кесте мәнімен салыстырыңыз.',
      'Басқа металмен тәжірибені қайталаңыз. $T(t)$ графиктерінің көлбеулігін салыстырыңыз.',
    ],
    questions: [
      'Қай металдың графигі ең тік көтеріледі? Неге?',
      'Өлшеулеріңіз бойынша алюминийдің меншікті жылусыйымдылығы қандай шықты? Кестедегі мәннен айырмасы неліктен?',
      'Неге өлшеу ұзаққа созылған сайын есептелген $c$ артады?',
      'Кернеуді екі есе арттырса, қуат қалай өзгереді? Кесек қанша жылдам қызады?',
    ],
  },
  en: {
    aim: 'To find the specific heat capacity of a metal block heated by an electric heater.',
    equipment: ['Metal blocks of mass $1$ kg (aluminium, steel, copper, brass)', 'An electric heater and a power supply', 'An ammeter and a voltmeter', 'A thermometer ($0…100$ °C) and a stopwatch', 'An insulating jacket'],
    theory: [
      'The heat needed to warm a body by $ΔT$ is $$Q = c m ΔT$$ where $c$ is the specific heat capacity of the substance, J/(kg·K).',
      'In a time $t$ the heater gives out the energy $Q = U I t$. If little heat is lost, it all goes into the block, so $$c = {U I t}/{m ΔT}$$',
      'With some heat loss the block warms a little less, so the value of $c$ comes out slightly larger than the table value. That is why the block is lagged and the run is kept short.',
    ],
    steps: [
      'Choose the metal and the voltage. Before heating, enter the thermometer reading at $t = 0$, and $U$ and $I$, and press "Record in the table".',
      'Press "Heat". Time runs faster than real time. About every $60$ s press "Pause", read the thermometer and record it.',
      'For each row $c = {U I t}/{m (T − T_0)}$ is worked out. Compare it with the table value.',
      'Repeat with another metal. Compare how steep the $T(t)$ graphs are.',
    ],
    questions: [
      'Which metal’s graph rises most steeply? Why?',
      'What value of the specific heat of aluminium did you get? Why does it differ from the table value?',
      'Why does the value of $c$ grow the longer the run lasts?',
      'If the voltage is doubled, how does the power change? How much faster does the block warm?',
    ],
  },
};

const W = 900, H = 480, SPEED = 20, TMAX = 600;
const TH = { min: 0, max: 100, minor: 1, major: 10 };
const SA: B.Scale = { max: 5, minor: 0.1, major: 1, digits: 1 }, SV: B.Scale = { max: 15, minor: 0.5, major: 5, digits: 0 };
const MA: B.MeterGeo = { x: 330, y: 96, w: 176, h: 140 }, MV: B.MeterGeo = { x: 524, y: 96, w: 176, h: 140 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оқшауланған металл кесек, қыздырғыш, термометр, амперметр, вольтметр және секундомер', metal: 'Металл', U: 'Ток көзінің кернеуі', heat: 'Қыздыру', pause: 'Кідірту', again: 'Жаңа кесек', eU: 'Вольтметр U', eI: 'Амперметр I', eT: 'Термометр T', zoom: 'Ұлғайтқыш', need: 'Үш мәнді де енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string, t: string) => `Тексеріңіз: U = ${u} В, I = ${i} А, T = ${t} °C.`, stopFirst: 'Алдымен «Кідірту» басыңыз.', done: 'Өлшеу аяқталды. Жаңа кесекпен қайталаңыз.', block: 'кесек, 1 кг', heater: 'қыздырғыш', col: { n: '№', m: 'Металл', t: 't, с', U: 'U, В', I: 'I, А', T: 'T, °C', c: 'c, Дж/(кг·К)', ct: 'c кесте', ch: 'Тексеру' }, chart: 'Кесек температурасының уақытқа тәуелділігі' },
      { scene: 'A lagged metal block, a heater, a thermometer, an ammeter, a voltmeter and a stopwatch', metal: 'Metal', U: 'Supply voltage', heat: 'Heat', pause: 'Pause', again: 'New block', eU: 'Voltmeter U', eI: 'Ammeter I', eT: 'Thermometer T', zoom: 'Magnifier', need: 'Type in all three values.', ok: 'Correct!', bad: (u: string, i: string, t: string) => `Check: U = ${u} V, I = ${i} A, T = ${t} °C.`, stopFirst: 'Press "Pause" first.', done: 'The run is over. Repeat with a new block.', block: 'block, 1 kg', heater: 'heater', col: { n: 'No.', m: 'Metal', t: 't, s', U: 'U, V', I: 'I, A', T: 'T, °C', c: 'c, J/(kg·K)', ct: 'c table', ch: 'Check' }, chart: 'Block temperature against time' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, U = 12, t = 0, run = false, T0 = 20, T0typed: number | null = null;
    const I = () => current(U), Tnow = () => temperature(T0, power(U, I()), t, METALS[mi].c);
    const fresh = () => { run = false; t = 0; T0 = kit.rand(17, 24, 1); T0typed = null; uS.setDisabled(false); eT.clear(); heatB.textContent = S.heat; };
    const mS = c.select<string>({ label: S.metal, options: METALS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); fresh(); } });
    const uS = c.slider({ label: S.U, unit: c.t('В', 'V'), min: 6, max: 12, step: 0.5, value: U, digits: 1, onInput: (v) => { U = v; } });
    const heatB = c.button(S.heat, () => {
      if (t >= TMAX) { c.msg.say(S.done); return; }
      run = !run; uS.setDisabled(true); heatB.textContent = run ? S.pause : S.heat;
    });
    const newB = c.button(S.again, () => fresh(), 'ghost');
    const eU = c.entry({ label: S.eU, unit: c.t('В', 'V') }), eI = c.entry({ label: S.eI, unit: c.t('А', 'A') }), eT = c.entry({ label: S.eT, unit: '°C' });
    type Row = { m: number; t: number; U: number; I: number; T: number; c: number | null; ok: boolean };
    const series = METALS.map((m) => ({ name: m[c.lang], color: m.color === '#c9ced6' ? '#4f7cc9' : m.color, points: [] as [number, number][], dots: true }));
    const recB = c.button(c.w.record, () => {
      if (run) { c.msg.say(S.stopFirst); return; }
      const u = eU.read(), i = eI.read(), T = eT.read();
      if (u === null || i === null || T === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, U, SV.minor) && B.readOk(i, I(), SA.minor) && A.readOk(T, Tnow(), TH.minor);
      if (t === 0) T0typed = T;
      const cc = t > 0 && T0typed !== null && T > T0typed ? specificHeat(u, i, t, MASS, T - T0typed) : null;
      table.add({ m: mi, t, U: u, I: i, T, c: cc, ok });
      series[mi].points.push([t, T]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(U, 1), c.n(I(), 1), c.n(Tnow(), 0)));
      c.result({ metal: METALS[mi].id, t_s: t, U_V: u, I_A: i, T_C: T, c: cc ?? '' });
      eT.clear();
    }, 'pri');
    c.panel(c.group('', mS.el, uS.el, c.acts(heatB, newB)), c.group('', eU.el, eI.el, eT.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => METALS[r.m][c.lang] },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.c, cell: (r) => (r.c === null ? '—' : c.n(r.c, 0)) },
      { head: S.col.ct, cell: (r) => c.n(METALS[r.m].c, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: 'T, °C', x: [0, 600], y: [0, 100], legend: true });
    series.forEach((s) => chart.add(s));

    c.view3d(() => ({ met: METALS[mi], U, I: I(), t, run, T: Tnow() }));
    c.loop((dt, Tt) => {
      if (run) { t = Math.min(TMAX, t + dt * SPEED); if (t >= TMAX || Tnow() >= 99) { run = false; heatB.textContent = S.heat; c.msg.say(S.done); } }
      st.begin();
      const m = METALS[mi], T = Tnow();
      // lagged block on a stand
      kit.box(ctx, 40, 250, 240, 170, '#f1e6c9', D.woodDark, 10);
      kit.box(ctx, 62, 270, 196, 136, m.color, D.metalDark, 4);
      kit.txt(ctx, `${m[c.lang]} ${S.block}`, 160, 392, { size: 12, weight: 600 });
      kit.box(ctx, 30, 420, 260, 14, D.table, D.line, 2);
      // heater in its hole
      const glow = run ? 0.5 + 0.2 * Math.sin(Tt * 8) : 0;
      kit.box(ctx, 211, 200, 18, 140, run ? `rgba(235,${Math.round(110 - 60 * glow)},60,0.95)` : '#8e939c', D.ink, 4);
      kit.txt(ctx, S.heater, 252, 214, { size: 11, color: D.mute });
      // thermometer in the other hole
      const th = { x: 100, top: 40, bottom: 300, t: T, ...TH };
      A.thermometer(ctx, th);
      // circuit: heater and ammeter in series with the supply, voltmeter across the heater
      kit.box(ctx, 330, 360, 130, 60, '#e9ebf0', D.line, 6);
      kit.txt(ctx, c.t('Ток көзі', 'Power supply'), 395, 382, { size: 12, weight: 600 });
      kit.txt(ctx, `6…12 ${c.t('В', 'V')}`, 395, 402, { size: 11, color: D.mute });
      B.wire(ctx, [[215, 200], [215, 180], [310, 180], [310, 250], [MA.x + 24, 250], [MA.x + 24, MA.y + MA.h - 13]], D.red, 1.8);
      B.wire(ctx, [[MA.x + MA.w - 24, MA.y + MA.h - 13], [MA.x + MA.w - 24, 390], [460, 390]], D.red, 1.8);
      B.wire(ctx, [[225, 200], [225, 190], [300, 190], [300, 440], [MV.x + MV.w - 24, 440], [MV.x + MV.w - 24, MV.y + MV.h - 13]], D.ink, 1.8);
      B.wire(ctx, [[300, 390], [330, 390]], D.ink, 1.8);
      B.wire(ctx, [[MV.x + 24, MV.y + MV.h - 13], [MV.x + 24, 264], [310, 264], [310, 250]], D.red, 1.2);
      B.node(ctx, 310, 250); B.node(ctx, 300, 390);
      B.meter(ctx, MA, I(), SA, { letter: 'A', unit: c.t('А', 'A'), lang: c.lang });
      B.meter(ctx, MV, U, SV, { letter: 'V', unit: c.t('В', 'V'), lang: c.lang });
      kit.inset(ctx, B.needleSpot(MA, I(), SA), [MA.x, 14, MA.w, 70], () => B.meter(ctx, MA, I(), SA, { letter: 'A', lang: c.lang }), S.zoom);
      kit.inset(ctx, B.needleSpot(MV, U, SV), [MV.x, 14, MV.w, 70], () => B.meter(ctx, MV, U, SV, { letter: 'V', lang: c.lang }), S.zoom);
      A.thermoZoom(ctx, th, [720, 14, 160, 220], S.zoom);
      A.stopwatch(ctx, 800, 330, 52, t, c.t('с', 's'));
      kit.txt(ctx, `t = ${c.n(t, 0)} ${c.t('с', 's')}`, 800, 412, { size: 14, weight: 600, color: run ? D.red : D.ink });
      kit.txt(ctx, `m = ${c.n(MASS, 0)} ${c.t('кг', 'kg')}`, 800, 436, { size: 12, color: D.mute });
    });
    fresh();
    c.msg.say(c.t('Алдымен t = 0 кезіндегі көрсетулерді жазыңыз, сосын «Қыздыру» басыңыз.', 'First record the readings at t = 0, then press "Heat".'));
  },
});
