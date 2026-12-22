/** 10.2C-6 Refrigerators and heat pumps: read the electricity meter and the heat meter, find the coefficient of performance. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import * as B from '../_lib/B-circuit';
import { copMax, energies, type Mode } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тоңазытқыш пен жылу сорғысының жұмыс принципін зерттеп, олардың тиімділік коэффициентінің температураларға тәуелділігін анықтау.',
    equipment: ['Компрессор, конденсатор, дроссель және буландырғыштан тұратын тоңазытқыш қондырғы', 'Электр энергиясының есептегіші (кВт·сағ)', 'Жылу мөлшерінің есептегіші (кВт·сағ)', 'Сағат'],
    theory: [
      'Тоңазытқыш машина — кері бағытта жұмыс істейтін жылу машинасы. Компрессор $A$ жұмыс жасап, суық денеден $Q_2$ жылу алып, ыстық денеге $$Q_1 = Q_2 + A$$ жылу береді. Жылу өздігінен суық денеден ыстық денеге өтпейді: ол үшін жұмыс жасау керек (термодинамиканың екінші заңы).',
      'Тоңазытқыштың тиімділігі суық камерадан алынған жылумен бағаланады: $ε = {Q_2}/A$. Жылу сорғысы үйді жылытады, оның тиімділігі: $ε = {Q_1}/A$. Бұл коэффициент $1$-ден үлкен болады.',
      'Идеал (Карно) машина үшін ең үлкен мәндер: $$ε_т = {T_2}/{T_1 − T_2}$$ $$ε_с = {T_1}/{T_1 − T_2}$$ Температуралар айырмасы неғұрлым аз болса, тиімділік соғұрлым жоғары. Нақты машиналардың тиімділігі бұдан шамамен екі есе аз.',
    ],
    steps: [
      'Режимді (жылу сорғысы немесе тоңазытқыш) және ыстық пен суық жақтардың температураларын таңдаңыз.',
      '«1 сағат жұмыс» батырмасын басыңыз. Машина тоқтаған соң электр есептегішінен $A$ және жылу есептегішінен $Q$ мәндерін оқыңыз.',
      'Екі есептегіштің көрсетуін енгізіп, «Кестеге жазу» батырмасын басыңыз. Кесте тиімділік коэффициентін $ε = Q/A$ есептеп, идеал мәнмен салыстырады.',
      'Суық жақтың температурасын өзгертіп, өлшеуді қайталаңыз. $ε$-ның температуралар айырмасына тәуелділік графигін қараңыз.',
    ],
    questions: [
      'Неге жылу сорғысы электр жылытқышқа қарағанда үнемді? Ол энергияның сақталу заңына қайшы келмей ме?',
      'Сыртқы ауа суыған сайын жылу сорғысының тиімділігі қалай өзгерді?',
      'Тоңазытқыштың есігін ашық қалдырса, бөлме суи ма? Жауабыңызды $Q_1 = Q_2 + A$ арқылы түсіндіріңіз.',
      'Неге нақты тоңазытқыштың тиімділігі идеал мәннен аз?',
    ],
  },
  en: {
    aim: 'To study how a refrigerator and a heat pump work and how their coefficient of performance depends on the temperatures.',
    equipment: ['A refrigerating unit: compressor, condenser, expansion valve and evaporator', 'An electricity meter (kW·h)', 'A heat meter (kW·h)', 'A clock'],
    theory: [
      'A refrigerating machine is a heat engine working backwards. The compressor does work $A$, takes heat $Q_2$ from a cold body and gives the hot body the heat $$Q_1 = Q_2 + A$$ Heat does not flow by itself from a cold body to a hot one: work must be done for it (the second law of thermodynamics).',
      'A refrigerator is judged by the heat taken from its cold chamber: $ε = {Q_2}/A$. A heat pump warms a house, and its coefficient is $ε = {Q_1}/A$. These coefficients are larger than $1$.',
      'For an ideal (Carnot) machine the largest values are $$ε_r = {T_2}/{T_1 − T_2}$$ $$ε_p = {T_1}/{T_1 − T_2}$$ The smaller the temperature difference, the higher the coefficient. Real machines reach about half of it.',
    ],
    steps: [
      'Choose the mode (heat pump or refrigerator) and the temperatures of the hot and cold sides.',
      'Press "Run for 1 hour". When the machine stops, read $A$ on the electricity meter and $Q$ on the heat meter.',
      'Type in the two meter readings and press "Record in the table". The table works out the coefficient of performance $ε = Q/A$ and compares it with the ideal value.',
      'Change the cold-side temperature and repeat. Look at the graph of $ε$ against the temperature difference.',
    ],
    questions: [
      'Why is a heat pump cheaper to run than an electric heater? Does it break the law of conservation of energy?',
      'How did the coefficient of the heat pump change as the outside air got colder?',
      'If a refrigerator door is left open, does the room cool down? Explain with $Q_1 = Q_2 + A$.',
      'Why is the coefficient of a real refrigerator lower than the ideal value?',
    ],
  },
};

const W = 900, H = 460, LOOP = { x1: 150, x2: 470, y1: 140, y2: 310 };
const POWER: Record<Mode, number> = { pump: 2, fridge: 0.15 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тоңазытқыш машинаның сұлбасы: компрессор, конденсатор, дроссель, буландырғыш, электр және жылу есептегіштері', mode: 'Режим', modes: ['Жылу сорғысы (үйді жылыту)', 'Тоңазытқыш (камераны суыту)'], hot: 'Ыстық жақ t₁', cold: 'Суық жақ t₂', run: '1 сағат жұмыс', eA: 'Электр есептегіші A', eQ: 'Жылу есептегіші Q', need: 'Екі есептегіштің көрсетуін енгізіңіз.', first: 'Алдымен машинаны 1 сағат жұмыс істетіңіз.', ok: (e: string) => `Дұрыс оқылды! ε = ${e}.`, bad: (a: string, q: string) => `Қайта оқыңыз: A = ${a} кВт·сағ, Q = ${q} кВт·сағ.`, room: 'Үй ішіндегі ауа', out: 'Сыртқы ауа', kitchen: 'Бөлме ауасы', box: 'Мұздатқыш камера', comp: 'компрессор', valve: 'дроссель', cond: 'конденсатор', evap: 'буландырғыш', elec: 'Электр есептегіші A', heatQ1: 'Жылу есептегіші Q₁', heatQ2: 'Жылу есептегіші Q₂', clock: 'Уақыт', h: 'сағ', col: { n: '№', m: 'Режим', t1: 't₁, °C', t2: 't₂, °C', A: 'A, кВт·сағ', Q: 'Q, кВт·сағ', e: 'ε (өлшеу)', em: 'ε идеал', ch: 'Тексеру' }, short: ['сорғы', 'тоңазытқыш'], chart: 'Тиімділік коэффициентінің температуралар айырмасына тәуелділігі' },
      { scene: 'Diagram of a refrigerating machine: compressor, condenser, expansion valve, evaporator, electricity meter and heat meter', mode: 'Mode', modes: ['Heat pump (heating a house)', 'Refrigerator (cooling a chamber)'], hot: 'Hot side t₁', cold: 'Cold side t₂', run: 'Run for 1 hour', eA: 'Electricity meter A', eQ: 'Heat meter Q', need: 'Type in both meter readings.', first: 'First run the machine for 1 hour.', ok: (e: string) => `Read correctly! ε = ${e}.`, bad: (a: string, q: string) => `Read again: A = ${a} kW·h, Q = ${q} kW·h.`, room: 'Air in the house', out: 'Outside air', kitchen: 'Room air', box: 'Freezer chamber', comp: 'compressor', valve: 'expansion valve', cond: 'condenser', evap: 'evaporator', elec: 'Electricity meter A', heatQ1: 'Heat meter Q₁', heatQ2: 'Heat meter Q₂', clock: 'Time', h: 'h', col: { n: 'No.', m: 'Mode', t1: 't₁, °C', t2: 't₂, °C', A: 'A, kW·h', Q: 'Q, kW·h', e: 'ε (measured)', em: 'ε ideal', ch: 'Check' }, short: ['pump', 'refrigerator'], chart: 'Coefficient of performance against the temperature difference' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'pump', t1 = 22, t2 = -5, time = 0, runId = 0, running = false;
    const E = () => energies(mode, t1, t2, POWER[mode], time), Qread = () => (mode === 'pump' ? E().Q1 : E().Q2);
    const changed = () => { runId++; time = 0; running = false; eA.clear(); eQ.clear(); };
    const mS = c.select<Mode>({ label: S.mode, options: [{ value: 'pump', text: S.modes[0] }, { value: 'fridge', text: S.modes[1] }], value: 'pump', onChange: (v) => {
      mode = v; t1S.set(v === 'pump' ? 22 : 24, true); t2S.set(v === 'pump' ? -5 : -18, true); t1 = t1S.value; t2 = t2S.value; changed();
    } });
    const t1S = c.slider({ label: S.hot, unit: '°C', min: 16, max: 32, step: 1, value: t1, onInput: (v) => { t1 = v; changed(); } });
    const t2S = c.slider({ label: S.cold, unit: '°C', min: -25, max: 10, step: 1, value: t2, onInput: (v) => { t2 = v; changed(); } });
    const runB = c.button(S.run, () => { changed(); running = true; const id = runId; kit.tween(5000, (k) => { if (id === runId) { time = k; if (k >= 1) running = false; } }, kit.linear); });
    const kWh = c.t('кВт·сағ', 'kW·h');
    const eA = c.entry({ label: S.eA, unit: kWh }), eQ = c.entry({ label: S.eQ, unit: kWh });
    type Row = { m: Mode; t1: number; t2: number; A: number; Q: number; e: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (time < 1) { c.msg.say(S.first); return; }
      const a = eA.read(), q = eQ.read();
      if (a === null || q === null || a <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - E().A) <= 0.0005 + 1e-9 + kit.slack(E().A) && Math.abs(q - Qread()) <= 0.0005 + 1e-9 + kit.slack(Qread()), e = q / a;
      table.add({ m: mode, t1, t2, A: a, Q: q, e, ok });
      (mode === 'pump' ? sP : sF).points.push([t1 - t2, e]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(e, 2)) : S.bad(c.n(E().A, 3), c.n(Qread(), 3)));
      c.result({ mode, t1_C: t1, t2_C: t2, A_kWh: a, Q_kWh: q, cop: e });
    }, 'pri');
    c.panel(c.group('', mS.el, t1S.el, t2S.el, c.acts(runB)), c.group('', eA.el, eQ.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.short[r.m === 'pump' ? 0 : 1] },
      { head: S.col.t1, cell: (r) => c.n(r.t1, 0) },
      { head: S.col.t2, cell: (r) => c.n(r.t2, 0) },
      { head: S.col.A, cell: (r) => c.n(r.A, 3) },
      { head: S.col.Q, cell: (r) => c.n(r.Q, 3) },
      { head: S.col.e, cell: (r) => c.n(r.e, 2) },
      { head: S.col.em, cell: (r) => c.n(copMax(r.m, r.t1, r.t2), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 't₁ − t₂, °C', yLabel: 'ε', x: [0, 60], y: [0, 8], legend: true });
    const sP = chart.add({ name: S.short[0], color: D.red, points: [], dots: true });
    const sF = chart.add({ name: S.short[1], color: D.ac, points: [], dots: true });
    // refrigerant flow: compressor → condenser (top) → expansion valve → evaporator (bottom) → compressor
    const path: B.Pt[] = [[LOOP.x2, LOOP.y2], [LOOP.x2, LOOP.y1], [LOOP.x1, LOOP.y1], [LOOP.x1, LOOP.y2], [LOOP.x2, LOOP.y2]];

    c.view3d(() => ({ mode, t1, t2, time, running, E: E() }));
    c.loop((_dt, T) => {
      st.begin();
      const pump = mode === 'pump';
      I.reservoir(ctx, 90, 20, 440, 70, true, pump ? S.room : S.kitchen, `t₁ = ${c.n(t1, 0)} °C`);
      I.reservoir(ctx, 90, 362, 440, 70, false, pump ? S.out : S.box, `t₂ = ${c.n(t2, 0)} °C`);
      // the refrigerant loop
      B.wire(ctx, [[LOOP.x2, LOOP.y1], [LOOP.x1, LOOP.y1]], '#c0503c', 4);
      B.wire(ctx, [[LOOP.x1, LOOP.y1], [LOOP.x1, LOOP.y2]], '#8a7cc0', 4);
      B.wire(ctx, [[LOOP.x1, LOOP.y2], [LOOP.x2, LOOP.y2]], '#3d6fb8', 4);
      B.wire(ctx, [[LOOP.x2, LOOP.y2], [LOOP.x2, LOOP.y1]], '#8a7cc0', 4);
      if (running) B.flow(ctx, path, T * 60, 'rgba(20,17,15,0.7)', 28);
      // condenser and evaporator coils
      ctx.lineWidth = 3;
      for (const [y, col] of [[LOOP.y1, '#c0503c'], [LOOP.y2, '#3d6fb8']] as const) {
        ctx.strokeStyle = col; ctx.beginPath();
        for (let i = 0; i <= 16; i++) { const x = 220 + i * 12; const yy = y + (i % 2 ? 10 : -10); i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
        ctx.stroke();
      }
      kit.txt(ctx, S.cond, 316, LOOP.y1 + 26, { size: 11, color: '#9c3424' });
      kit.txt(ctx, S.evap, 316, LOOP.y2 - 26, { size: 11, color: '#244f8f' });
      // compressor and expansion valve
      kit.circle(ctx, LOOP.x2, (LOOP.y1 + LOOP.y2) / 2, 26, '#5c6370', D.ink, 1.6);
      kit.txt(ctx, 'M', LOOP.x2, (LOOP.y1 + LOOP.y2) / 2, { size: 16, weight: 700, color: '#fff' });
      kit.txt(ctx, S.comp, LOOP.x2 + 34, (LOOP.y1 + LOOP.y2) / 2 + 36, { size: 11, color: D.mute, align: 'left' });
      ctx.fillStyle = '#e9ebf0'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; const vy = (LOOP.y1 + LOOP.y2) / 2;
      ctx.beginPath(); ctx.moveTo(LOOP.x1 - 14, vy - 14); ctx.lineTo(LOOP.x1 + 14, vy + 14); ctx.lineTo(LOOP.x1 + 14, vy - 14); ctx.lineTo(LOOP.x1 - 14, vy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.txt(ctx, S.valve, LOOP.x1 - 22, vy, { size: 11, color: D.mute, align: 'right' });
      // heat and work arrows
      if (running) {
        I.heatArrow(ctx, 380, LOOP.y1 - 12, 380, 96, D.red, 'Q₁');
        I.heatArrow(ctx, 260, 356, 260, LOOP.y2 + 14, D.ac, 'Q₂');
        I.heatArrow(ctx, LOOP.x2 + 90, vy, LOOP.x2 + 30, vy, D.orange, 'A');
      }
      // meters on the right
      const e = E();
      Dm.readout(ctx, 640, 40, 230, S.elec, `${c.n(e.A, 3)} ${c.t('кВт·сағ', 'kW·h')}`);
      Dm.readout(ctx, 640, 110, 230, pump ? S.heatQ1 : S.heatQ2, `${c.n(Qread(), 3)} ${c.t('кВт·сағ', 'kW·h')}`);
      Dm.stopwatch(ctx, 755, 270, `${c.n(time, 2)} ${S.h}`, S.clock, running);
      kit.txt(ctx, `P = ${c.n(POWER[mode], 2)} ${c.t('кВт', 'kW')}`, 755, 360, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Режим мен температураларды таңдап, машинаны 1 сағат жұмыс істетіңіз.', 'Choose the mode and the temperatures, then run the machine for 1 hour.'));
  },
});
