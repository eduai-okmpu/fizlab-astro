/** 8.5-10 Efficiency of an immersion heater: heat water in a calorimeter, read U, I, t and the temperatures, find η = Q/A. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { meterPairZ } from '../_lib/QA-J';
import { zoom } from '../_lib/QA-A';
import { timerBox } from '../_lib/QA-K';
import { heaterI, heatStep, usefulHeat, work, efficiency } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электр қыздырғыштың пайдалы әрекет коэффициентін (ПӘК) анықтау: судың алған жылу мөлшерін электр тогының жұмысымен салыстыру.',
    equipment: ['Калориметр (алюминий ішкі ыдыс)', 'Батырмалы электр қыздырғыш ($5$ Ом)', 'Реттелетін ток көзі ($0$–$12$ В)', 'Амперметр ($0$–$3$ А), вольтметр ($0$–$15$ В)', 'Термометр ($0$–$60$ °C), секундомер, су, өлшеуіш цилиндр'],
    theory: [
      'Қыздырғыштан $t$ уақыт бойы ток өткенде ток жұмыс атқарады (толық жұмыс): $$A = UIt$$',
      'Судың алған жылу мөлшері (пайдалы жұмыс): $$Q = c m (T_2 - T_1)$$ мұндағы $c = 4200$ Дж/(кг·°C) — судың меншікті жылу сыйымдылығы.',
      'Қыздырғыштың ПӘК-і: $$η = Q/A · 100%$$ Энергияның бір бөлігі калориметрді қыздыруға және қоршаған ауаға кетеді, сондықтан $η < 100%$.',
    ],
    steps: [
      'Су массасын $m$ таңдап, калориметрге су құйыңыз. Термометрден бастапқы температураны $T_1$ оқыңыз.',
      'Ток көзінің кернеуін орнатып, кілтті тұйықтаңыз: секундомер қосылады. Вольтметр мен амперметрдің көрсетулерін оқыңыз.',
      'Су $15$–$20$ °C-қа жылығанда кілтті ажыратыңыз. Соңғы температураны $T_2$ оқыңыз.',
      '$U$, $I$, $T_1$, $T_2$ мәндерін енгізіп, кестеге жазыңыз. Кестеде $Q$, $A$ және $η$ есептеледі. Басқа кернеуде немесе су массасында қайталаңыз.',
    ],
    questions: [
      'Сіз алған ПӘК неге $100%$-дан кем? Энергия қайда кетті?',
      'Қыздыру уақыты ұзарса, ПӘК қалай өзгереді? Неге?',
      'Қыздырғыштың ПӘК-ін қалай арттыруға болады?',
      'Электр шәйнегінің қуаты $2$ кВт, ПӘК-і $80%$. Оған $1$ кг су құйылған. $20$ °C-тағы суды қайнату үшін қанша уақыт керек?',
    ],
  },
  en: {
    aim: 'To find the efficiency of an electric heater by comparing the heat taken in by the water with the work done by the electric current.',
    equipment: ['A calorimeter (aluminium inner cup)', 'An immersion heater ($5$ Ω)', 'An adjustable power supply ($0$–$12$ V)', 'An ammeter ($0$–$3$ A) and a voltmeter ($0$–$15$ V)', 'A thermometer ($0$–$60$ °C), a stopwatch, water, a measuring cylinder'],
    theory: [
      'While a current flows through the heater for a time $t$, it does work (the total work): $$A = UIt$$',
      'The heat taken in by the water (the useful work) is $$Q = c m (T_2 - T_1)$$ where $c = 4200$ J/(kg·°C) is the specific heat capacity of water.',
      'The efficiency of the heater is $$η = Q/A · 100%$$ Part of the energy warms the calorimeter and the surrounding air, so $η < 100%$.',
    ],
    steps: [
      'Choose the mass of water $m$ and pour it into the calorimeter. Read the starting temperature $T_1$ on the thermometer.',
      'Set the supply voltage and close the switch: the stopwatch starts. Read the voltmeter and the ammeter.',
      'When the water is $15$–$20$ °C warmer, open the switch. Read the final temperature $T_2$.',
      'Enter $U$, $I$, $T_1$ and $T_2$ and record them. The table works out $Q$, $A$ and $η$. Repeat with another voltage or mass of water.',
    ],
    questions: [
      'Why is your efficiency less than $100%$? Where did the energy go?',
      'How does the efficiency change if the heating takes longer? Why?',
      'How could the efficiency of the heater be raised?',
      'A $2$ kW kettle with an efficiency of $80%$ holds $1$ kg of water at $20$ °C. How long does it take to bring the water to the boil?',
    ],
  },
};

const W = 900, H = 480;
const SA: B.Scale = { max: 3, minor: 0.1, major: 0.5 }, SV: B.Scale = { max: 15, minor: 0.5, major: 5 };
const TX = 250, TB = 380, TPX = 4.2; // thermometer: x, y of 10 °C, px per °C
const tY = (T: number) => TB - (T - 10) * TPX;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Калориметрдегі суды қыздыратын электр қыздырғыш, термометр, амперметр, вольтметр және секундомер', m: 'Су массасы m', kg: 'кг', Us: 'Ток көзінің кернеуі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', fresh: 'Жаңа су құю', fast: 'Жылдамдату ×10', slow: 'Қалыпты жылдамдық', U: 'Вольтметр U', I: 'Амперметр I', T1: 'Бастапқы температура T₁', T2: 'Соңғы температура T₂', zoom: 'Ұлғайтқыш', need: 'Суды қыздырып, кілтті ажыратыңыз және төрт көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (s: string) => `Қате. Дұрыс мәндер: ${s}.`, col: { n: '№', m: 'm, кг', U: 'U, В', I: 'I, А', t: 't, с', T: 'T₁ → T₂, °C', Q: 'Q, Дж', A: 'A, Дж', e: 'η, %', ch: 'Тексеру' }, chart: 'Судың температурасының уақытқа тәуелділігі', cal: 'Калориметр', heater: 'Қыздырғыш', tzoom: 'Термометр (ұлғайтылған)', sw: 'Секундомер' },
      { scene: 'An immersion heater warming water in a calorimeter, with a thermometer, an ammeter, a voltmeter and a stopwatch', m: 'Mass of water m', kg: 'kg', Us: 'Supply voltage', on: 'Close the switch', off: 'Open the switch', fresh: 'Pour in fresh water', fast: 'Speed up ×10', slow: 'Normal speed', U: 'Voltmeter U', I: 'Ammeter I', T1: 'Starting temperature T₁', T2: 'Final temperature T₂', zoom: 'Magnifier', need: 'Heat the water, open the switch and enter all four readings.', ok: 'Correct!', bad: (s: string) => `Wrong. The right values are ${s}.`, col: { n: 'No.', m: 'm, kg', U: 'U, V', I: 'I, A', t: 't, s', T: 'T₁ → T₂, °C', Q: 'Q, J', A: 'A, J', e: 'η, %', ch: 'Check' }, chart: 'Temperature of the water against time', cal: 'Calorimeter', heater: 'Heater', tzoom: 'Thermometer (close-up)', sw: 'Stopwatch' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = 0.15, Us = 10, closed = false, fast = false, t = 0, T0 = 20, T = 20, shownI = 0, shownU = 0, phase = 0, lastPt = -1;
    const U = () => (closed ? Us : 0), I = () => heaterI(U());
    const clear = () => { for (const e of [uE, iE, t1E, t2E]) e.clear(); };
    const fresh = () => { T0 = kit.rand(18, 22, 1); T = T0; t = 0; lastPt = -1; live.points = []; chart.draw(); clear(); };
    const mS = c.slider({ label: S.m, unit: S.kg, min: 0.1, max: 0.25, step: 0.05, value: m, digits: 2, onInput: (v) => { m = v; fresh(); } });
    const uS = c.slider({ label: S.Us, unit: c.t('В', 'V'), min: 4, max: 12, step: 1, value: Us, onInput: (v) => { Us = v; } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; mS.setDisabled(closed); uS.setDisabled(closed); });
    const fastB = c.button(S.fast, () => { fast = !fast; fastB.textContent = fast ? S.slow : S.fast; });
    const freshB = c.button(S.fresh, () => { if (closed) keyB.click(); fresh(); });
    const uE = c.entry({ label: S.U, unit: c.t('В', 'V') }), iE = c.entry({ label: S.I, unit: c.t('А', 'A') });
    const t1E = c.entry({ label: S.T1, unit: '°C' }), t2E = c.entry({ label: S.T2, unit: '°C' });
    type Row = { m: number; U: number; I: number; t: number; T1: number; T2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read(), a = t1E.read(), b = t2E.read();
      if (u === null || i === null || a === null || b === null || closed || t <= 0) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, Us, SV.minor) && B.readOk(i, heaterI(Us), SA.minor) && B.readOk(a, T0, 1) && B.readOk(b, T, 1);
      table.add({ m, U: u, I: i, t, T1: a, T2: b, ok });
      const Q = usefulHeat(m, a, b), A = work(u, i, t);
      const right = `U = ${c.n(Us, 1)}, I = ${c.n(kit.toDivision(heaterI(Us), SA.minor), 1)}, T₁ = ${c.n(T0, 0)}, T₂ = ${c.n(Math.round(T), 0)}`;
      c.msg.say(ok ? `${S.ok} η = ${c.n(efficiency(Q, A) * 100, 0)} %` : S.bad(right));
      c.result({ m, U: u, I: i, t, T1: a, T2: b, Q, A, eta: A > 0 ? efficiency(Q, A) : 0 });
    }, 'pri');
    c.panel(c.group('', mS.el, uS.el, c.acts(keyB, fastB), c.acts(freshB)), c.group('', uE.el, iE.el, t1E.el, t2E.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.T, cell: (r) => `${c.n(r.T1, 0)} → ${c.n(r.T2, 0)}` },
      { head: S.col.Q, cell: (r) => c.n(usefulHeat(r.m, r.T1, r.T2), 0) },
      { head: S.col.A, cell: (r) => c.n(work(r.U, r.I, r.t), 0) },
      { head: S.col.e, cell: (r) => { const A = work(r.U, r.I, r.t); return A > 0 ? c.n(efficiency(usefulHeat(r.m, r.T1, r.T2), A) * 100, 0) : '—'; } },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: 'T, °C', x: [0, 300], y: [15, 45], autoX: true, autoY: true });
    const live = chart.add({ name: '', color: '#d64535', points: [] });
    fresh();

    const level = () => 410 - m * 600;
    const thermo = () => {
      kit.box(ctx, TX - 24, tY(60) - 14, 58, TB - tY(60) + 40, '#fbfaf5', '#9aa0ab', 6);
      kit.scale(ctx, { x: TX + 7, y: TB, from: 10, to: 60, px: TPX, minor: 1, major: 10, vertical: true, side: 1, tick: 8, size: 9 });
      kit.box(ctx, TX - 4, tY(60) - 10, 8, TB - tY(60) + 20, '#ffffff', D.glass, 4);
      kit.box(ctx, TX - 2, tY(T), 4, TB + 8 - tY(T), D.red, null, 1);
      kit.circle(ctx, TX, TB + 16, 8, D.red, D.glass, 1.5);
      kit.txt(ctx, '°C', TX - 15, tY(60), { size: 9, color: D.mute });
    };
    c.view3d(() => ({ m, Us, closed, t, T0, T, I: shownI, U: shownU }));
    c.loop((dt) => {
      const k = fast ? 10 : 1, P = U() * I();
      if (closed) t += dt * k;
      T = heatStep(T, P, m, dt * k, 20);
      if (closed && t - lastPt >= 5) { lastPt = t; live.points.push([t, T]); chart.draw(); }
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 60 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 452, '#fff', D.rule, 8);
      // small schematic: supply, switch, ammeter, heater, voltmeter
      const lp: B.Pt[] = [[50, 140], [50, 40], [330, 40], [330, 140], [50, 140]];
      if (closed) B.flow(ctx, lp, phase);
      B.cell(ctx, 50, 140, 50, 40, { n: 2, plusFirst: false, label: `${c.n(Us, 0)} ${c.t('В', 'V')}`, side: -1 });
      B.key(ctx, 50, 40, 120, 40, closed, 'K');
      B.wire(ctx, [[120, 40], [170, 40]]); B.meterSym(ctx, 170, 40, 230, 40, 'A'); B.wire(ctx, [[230, 40], [330, 40], [330, 60]]);
      B.resistor(ctx, 330, 60, 330, 140, S.heater, '#fff', 1);
      B.wire(ctx, [[330, 140], [50, 140]]);
      B.wire(ctx, [[330, 56], [400, 56], [400, 70]]); B.wire(ctx, [[400, 130], [400, 140], [330, 140]]);
      B.meterSym(ctx, 400, 70, 400, 130, 'V'); B.node(ctx, 330, 56); B.node(ctx, 330, 140);
      // calorimeter
      kit.box(ctx, 110, 220, 200, 214, '#e9ecf1', D.line, 8);
      ctx.fillStyle = D.water; ctx.fillRect(132, level(), 156, 410 - level());
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 232); ctx.lineTo(130, 412); ctx.lineTo(290, 412); ctx.lineTo(290, 232); ctx.stroke();
      kit.txt(ctx, S.cal, 210, 448, { size: 11, color: D.mute });
      // heater coil and its leads
      kit.line(ctx, 160, 190, 160, 372, D.metalDark, 3); kit.line(ctx, 220, 190, 220, 372, D.metalDark, 3);
      ctx.strokeStyle = closed ? '#c2410c' : D.metalDark; ctx.lineWidth = 3; ctx.beginPath();
      for (let i = 0; i <= 40; i++) { const x = 160 + i * 1.5, y = 385 + Math.sin(i * 1.1) * 9; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      kit.circle(ctx, 160, 190, 4, '#c9ccd3', D.ink, 1.2); kit.circle(ctx, 220, 190, 4, '#c9ccd3', D.ink, 1.2);
      if (closed) for (let i = 0; i < 8; i++) { const y = 380 - ((phase * 6 + i * 23) % Math.max(10, 380 - level())); kit.circle(ctx, 170 + ((i * 37) % 50), y, 2.2, 'rgba(255,255,255,0.9)', 'rgba(92,149,200,0.8)', 1); }
      thermo();
      // meters, thermometer magnifier, stopwatch
      meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      zoom(ctx, [TX - 30, tY(T) - 30, 84, 60], [452, 306, 210, 150], thermo, S.tzoom);
      timerBox(ctx, 690, 330, 190, S.sw, c.n(t, 1), c.t('с', 's'), closed);
    });
    c.msg.say(c.t('Суды құйып, бастапқы температураны оқыңыз, сосын кілтті тұйықтаңыз.', 'Pour in the water, read the starting temperature, then close the switch.'));
  },
});
