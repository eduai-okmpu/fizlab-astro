/** 8.3-4 Efficiency of a heat engine: a model engine lifts a load with the heat Q₁; η = mgh/Q₁ against the ideal 1 − T₂/T₁. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as J from '../_lib/QA-J';
import { zoom } from '../_lib/QA-A';
import { G, toKelvin, efficiency, idealEfficiency, modelEfficiency, liftWork, heatToCooler, ENGINES } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жылу қозғалтқышы моделінің пайдалы әрекет коэффициентін (ПӘК) анықтау және оның қыздырғыш пен салқындатқыштың температураларына тәуелділігін зерттеу.',
    equipment: ['Жылу қозғалтқышының моделі', 'Температурасы реттелетін қыздырғыш және салқындатқыш', 'Жылу мөлшерін өлшегіш (джоульметр)', 'Шығыр, жүктер', 'Сызғыш'],
    theory: [
      'Жылу қозғалтқышы қыздырғыштан $Q_1$ жылу алып, оның бір бөлігін механикалық жұмысқа $A$ айналдырады, қалғанын $Q_2$ салқындатқышқа береді: $A = Q_1 − Q_2$. Жұмыстық дене — газ немесе бу.',
      'Қозғалтқыштың ПӘК-і: $$η = A/{Q_1} · 100% = {Q_1 − Q_2}/{Q_1} · 100%$$ Жүкті $h$ биіктікке көтергенде жасалған пайдалы жұмыс $A = m g h$.',
      'ПӘК әрқашан $100%$-дан кем. Температурасы $T_1$ қыздырғыш пен $T_2$ салқындатқыш арасында жұмыс істейтін қозғалтқыштың ең үлкен мүмкін ПӘК-і (идеал қозғалтқыш): $$η_{"max"} = 1 − {T_2}/{T_1}$$ мұнда $T$ — абсолют температура. Нақты қозғалтқыштың ПӘК-і үйкеліс пен жылу шығынына байланысты одан да аз.',
    ],
    steps: [
      'Қыздырғыштың $t_1$ және салқындатқыштың $t_2$ температураларын, жүктің массасын $m$ және берілетін жылуды $Q_1$ таңдаңыз.',
      '«Іске қосу» батырмасын басыңыз. Джоульметр $Q_1$ мәніне жеткенде қозғалтқыш тоқтайды.',
      'Жүктің көтерілу биіктігін $h$ ұлғайтқыш арқылы сызғыштан оқып, енгізіңіз. «Кестеге жазу» батырмасын басыңыз: $A$ мен $η$ есептеледі.',
      '$t_1$ мен $t_2$-ні өзгертіп, тәжірибені қайталаңыз. Өлшенген ПӘК-ті $η_{"max"}$-пен салыстырыңыз.',
    ],
    questions: [
      'Қыздырғыштың температурасын арттырғанда ПӘК қалай өзгерді? Салқындатқыштың температурасын арттырғанда ше?',
      'Неге қозғалтқыштың ПӘК-і ешқашан $η_{"max"}$-тан, тіпті $100%$-дан аспайды?',
      'Салқындатқыш неге қажет? Қозғалтқыш салқындатқышсыз жұмыс істей ала ма?',
      'Бу машинасының, бензин және дизель қозғалтқыштарының ПӘК-тері қандай? Олардың ПӘК-ін қалай арттыруға болады?',
    ],
  },
  en: {
    aim: 'To find the efficiency of a model heat engine and how it depends on the temperatures of the heater and the cooler.',
    equipment: ['A model heat engine', 'A heater and a cooler with adjustable temperatures', 'A heat meter (joulemeter)', 'A winch and loads', 'A ruler'],
    theory: [
      'A heat engine takes heat $Q_1$ from the heater, turns part of it into mechanical work $A$ and gives the rest $Q_2$ to the cooler: $A = Q_1 − Q_2$. The working body is a gas or steam.',
      'The efficiency of an engine is $$η = A/{Q_1} · 100% = {Q_1 − Q_2}/{Q_1} · 100%$$ The useful work in lifting a load to a height $h$ is $A = m g h$.',
      'The efficiency is always less than $100%$. The largest possible efficiency of an engine working between a heater at $T_1$ and a cooler at $T_2$ (an ideal engine) is $$η_{"max"} = 1 − {T_2}/{T_1}$$ where $T$ is the absolute temperature. A real engine does even worse because of friction and heat losses.',
    ],
    steps: [
      'Choose the heater temperature $t_1$, the cooler temperature $t_2$, the mass of the load $m$ and the heat to give $Q_1$.',
      'Press "Run". The engine stops when the joulemeter reaches $Q_1$.',
      'Read the height $h$ the load has risen on the ruler through the magnifier, type it in and press "Record in the table": $A$ and $η$ are worked out.',
      'Change $t_1$ and $t_2$ and repeat. Compare the measured efficiency with $η_{"max"}$.',
    ],
    questions: [
      'How did the efficiency change when the heater temperature was raised? And when the cooler temperature was raised?',
      'Why can the efficiency of an engine never exceed $η_{"max"}$, let alone $100%$?',
      'Why is a cooler needed? Can an engine work without one?',
      'What are the efficiencies of a steam engine, a petrol engine and a diesel engine? How can they be raised?',
    ],
  },
};

const W = 900, H = 470, FLOOR = 440, PXM = 250, LX = 572, RX = 612, EX = 160, EY = 232, DX = 380;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жылу қозғалтқышының сұлбасы: қыздырғыш, жұмыстық дене, салқындатқыш; шығыр жүкті көтереді, сызғыш, ұлғайтқыш және джоульметр', t1: 'Қыздырғыш t₁', t2: 'Салқындатқыш t₂', m: 'Жүктің массасы m', kg: 'кг', K: 'К', q: 'Берілетін жылу Q₁', J: 'Дж', go: 'Іске қосу', reading: 'Көтерілу биіктігі h', cm: 'см', zoom: 'Ұлғайтқыш', zoomR: 'Ұлғайтқыш: сызғыш', heater: 'Қыздырғыш', cooler: 'Салқындатқыш', body: 'Жұмыстық дене', meter: 'Джоульметр', ready: 'Температураларды, жүкті және жылуды таңдап, «Іске қосу» батырмасын басыңыз.', running: 'Қозғалтқыш жұмыс істеп тұр...', done: 'Қозғалтқыш тоқтады. Жүктің биіктігін оқыңыз.', first: 'Алдымен қозғалтқышты іске қосып, тоқтағанша күтіңіз.', need: 'Биіктікті енгізіңіз.', ok: (e: string) => `Дұрыс оқылды. η = ${e} %.`, bad: (v: string) => `Қате оқылды: h = ${v} см.`, real: 'Нақты қозғалтқыштардың ПӘК-і', col: { n: '№', t1: 't₁, °C', t2: 't₂, °C', m: 'm, кг', Q: 'Q₁, Дж', h: 'h, см', A: 'A, Дж', Q2: 'Q₂, Дж', e: 'η, %', em: 'ηmax, %', ch: 'Тексеру' }, chart: 'Өлшенген ПӘК пен идеал қозғалтқыштың ПӘК-і', eq: 'η = ηmax', meas: 'өлшеулер' },
      { scene: 'A heat engine scheme: heater, working body, cooler; a winch lifts a load, a ruler, a magnifier and a joulemeter', t1: 'Heater t₁', t2: 'Cooler t₂', m: 'Mass of the load m', kg: 'kg', K: 'K', q: 'Heat given Q₁', J: 'J', go: 'Run', reading: 'Height risen h', cm: 'cm', zoom: 'Magnifier', zoomR: 'Magnifier: ruler', heater: 'Heater', cooler: 'Cooler', body: 'Working body', meter: 'Joulemeter', ready: 'Choose the temperatures, the load and the heat, then press "Run".', running: 'The engine is running...', done: 'The engine has stopped. Read the height of the load.', first: 'Run the engine first and wait until it stops.', need: 'Type in the height.', ok: (e: string) => `Read correctly. η = ${e} %.`, bad: (v: string) => `Misread: h = ${v} cm.`, real: 'Efficiency of real engines', col: { n: 'No.', t1: 't₁, °C', t2: 't₂, °C', m: 'm, kg', Q: 'Q₁, J', h: 'h, cm', A: 'A, J', Q2: 'Q₂, J', e: 'η, %', em: 'ηmax, %', ch: 'Check' }, chart: 'Measured efficiency against the ideal engine', eq: 'η = ηmax', meas: 'measurements' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let t1 = 250, t2 = 20, m = 1, Q1 = 30, q = 0, phase: 'ready' | 'run' | 'done' = 'ready', ang = 0;
    const eta = () => modelEfficiency(t1, t2), hNow = () => (eta() * q) / (m * G);
    const reset = () => { q = 0; phase = 'ready'; eH.clear(); goB.disabled = false; c.msg.say(S.ready); };
    const t1S = c.slider({ label: S.t1, unit: '°C', min: 100, max: 400, step: 10, value: t1, onInput: (v) => { t1 = v; reset(); } });
    const t2S = c.slider({ label: S.t2, unit: '°C', min: 0, max: 60, step: 5, value: t2, onInput: (v) => { t2 = v; reset(); } });
    const mSel = c.select<string>({ label: S.m, options: ['1', '1.5', '2'].map((v) => ({ value: v, text: `${c.n(Number(v), 1)} ${S.kg}` })), value: '1', onChange: (v) => { m = Number(v); reset(); } });
    const qSel = c.select<string>({ label: S.q, options: ['20', '30', '40'].map((v) => ({ value: v, text: `${v} ${S.J}` })), value: '30', onChange: (v) => { Q1 = Number(v); reset(); } });
    const goB = c.button(S.go, () => { if (phase === 'ready') { phase = 'run'; goB.disabled = true; c.msg.say(S.running); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const eH = c.entry({ label: S.reading, unit: S.cm });
    type Row = { t1: number; t2: number; m: number; Q: number; h: number; ok: boolean };
    const calc = (r: Row) => { const A = liftWork(r.m, r.h / 100); return { A, Q2: heatToCooler(r.Q, A), e: efficiency(A, r.Q) * 100, em: idealEfficiency(r.t1, r.t2) * 100 }; };
    const recB = c.button(c.w.record, () => {
      if (phase !== 'done') { c.msg.say(S.first); return; }
      const a = eH.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, hNow() * 100, 1), row = { t1, t2, m, Q: Q1, h: a, ok }, r = calc(row);
      table.add(row); pts.points.push([r.em, r.e]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(r.e, 1)) : S.bad(c.n(hNow() * 100, 1)));
      c.result({ t1_C: t1, t2_C: t2, m_kg: m, Q1_J: Q1, h_cm: a, eta_pct: r.e, etaMax_pct: r.em, ok: ok ? 1 : 0 });
      eH.clear();
    }, 'pri');
    c.panel(c.group('', t1S.el, t2S.el, mSel.el, qSel.el, c.acts(goB, resB)), c.group('', eH.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t1, cell: (r) => c.n(r.t1, 0) },
      { head: S.col.t2, cell: (r) => c.n(r.t2, 0) },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.Q, cell: (r) => c.n(r.Q, 0) },
      { head: S.col.h, cell: (r) => c.n(r.h, 0) },
      { head: S.col.A, cell: (r) => c.n(calc(r).A, 2) },
      { head: S.col.Q2, cell: (r) => c.n(calc(r).Q2, 2) },
      { head: S.col.e, cell: (r) => c.n(calc(r).e, 1) },
      { head: S.col.em, cell: (r) => c.n(calc(r).em, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ηmax, %', 'ηmax, %'), yLabel: 'η, %', x: [0, 60], y: [0, 60], legend: true });
    chart.add({ name: S.eq, color: D.mute, points: [[0, 0], [60, 60]], dash: [5, 4] });
    const pts = chart.add({ name: S.meas, color: D.red, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ t1, t2, m, Q1, q, phase, ang, h: hNow() }));
    c.loop((dt) => {
      if (phase === 'run') { q = Math.min(Q1, q + dt * 6); ang += dt * 5; if (q >= Q1) { phase = 'done'; c.msg.say(S.done); } }
      const e = eta(), on = phase === 'run', yb = FLOOR - hNow() * PXM;
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // heater, working body, cooler and the flows of energy
      kit.box(ctx, 40, 36, 240, 56, `rgba(214,69,53,${0.25 + 0.5 * (t1 - 100) / 300})`, D.red, 8);
      kit.txt(ctx, `${S.heater}: T₁ = ${c.n(toKelvin(t1), 0)} ${S.K}`, EX, 64, { size: 13, weight: 600 });
      kit.box(ctx, 40, 372, 240, 56, `rgba(126,186,236,${0.8 - 0.5 * t2 / 60})`, D.ac, 8);
      kit.txt(ctx, `${S.cooler}: T₂ = ${c.n(toKelvin(t2), 0)} ${S.K}`, EX, 400, { size: 13, weight: 600 });
      // energy flows drawn to scale (width ∝ energy): Q₁ in, A out to the winch, Q₂ to the cooler
      const k = 1.1, wQ1 = Q1 * k, wA = e * Q1 * k, wQ2 = (1 - e) * Q1 * k, a0 = on ? 0.95 : 0.55;
      ctx.globalAlpha = a0;
      kit.box(ctx, EX - wQ1 / 2, 92, wQ1, EY - 44 - 92 - 8, D.red, null, 0);
      kit.box(ctx, EX - wQ2 / 2, EY + 44, wQ2, 352 - EY - 44 - 14, D.ac, null, 0);
      kit.box(ctx, EX + 44, EY - wA / 2, DX - 18 - 12 - EX - 44, wA, D.green, null, 0);
      ctx.globalAlpha = 1;
      kit.arrow(ctx, EX, EY - 60, EX, EY - 42, D.red, 2, 14);
      kit.arrow(ctx, EX, 352 - 16, EX, 370, D.ac, 2, 14);
      kit.arrow(ctx, DX - 32, EY, DX - 18, EY, D.green, 2, 12);
      kit.txt(ctx, 'Q₁', EX + wQ1 / 2 + 12, 140, { size: 15, weight: 600, color: D.red, align: 'left' });
      kit.txt(ctx, 'Q₂', EX + wQ2 / 2 + 12, 318, { size: 15, weight: 600, color: D.ac, align: 'left' });
      kit.txt(ctx, 'A', (EX + DX) / 2, EY - wA / 2 - 11, { size: 15, weight: 600, color: D.green });
      kit.circle(ctx, EX, EY, 44, '#f5f6f8', D.line, 2);
      for (let k = 0; k < 6; k++) { const a = ang + (k * Math.PI) / 3; kit.line(ctx, EX, EY, EX + 40 * Math.cos(a), EY + 40 * Math.sin(a), D.metalDark, 2); }
      kit.txt(ctx, S.body, EX - 56, EY, { size: 11, color: D.mute, align: 'right' });
      // belt to the winch drum, rope over the pulley to the load
      kit.line(ctx, EX, EY - 44, DX, EY - 18, D.line, 1.5); kit.line(ctx, EX, EY + 44, DX, EY + 18, D.line, 1.5);
      kit.circle(ctx, DX, EY, 18, D.metal, D.metalDark, 1.5);
      kit.line(ctx, 520, 40, 600, 40, D.metalDark, 5); kit.line(ctx, 560, 40, 560, 60, D.metalDark, 3);
      kit.circle(ctx, 560, 60, 12, D.metal, D.metalDark, 1.5);
      kit.line(ctx, DX, EY - 18, 548, 60, D.ink, 1.2); kit.line(ctx, LX, 60, LX, yb - 30, D.ink, 1.2);
      kit.box(ctx, LX - 20, yb - 30, 40, 30, '#b9bec7', D.line, 3);
      kit.txt(ctx, `${c.n(m, 1)} ${S.kg}`, LX, yb - 15, { size: 11, weight: 600 });
      const ruler = () => {
        kit.box(ctx, RX, FLOOR - 120 * PXM / 100 - 8, 30, 120 * PXM / 100 + 8, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: RX, y: FLOOR, from: 0, to: 120, px: PXM / 100, minor: 1, major: 10, vertical: true, side: 1, tick: 10, size: 10 });
        kit.line(ctx, LX + 20, yb, RX, yb, D.red, 1);
      };
      ruler();
      kit.txt(ctx, S.cm, RX + 15, FLOOR - 120 * PXM / 100 - 18, { size: 11, color: D.mute });
      zoom(ctx, [LX + 4, yb - 26, 70, 52], [680, 160, 200, 148], () => { kit.box(ctx, LX - 20, yb - 30, 40, 30, '#b9bec7', D.line, 3); ruler(); }, S.zoomR);
      // joulemeter and real engines
      kit.box(ctx, 680, 36, 200, 92, '#22303a', D.line, 8);
      kit.txt(ctx, S.meter, 780, 54, { size: 12, color: '#b8c4cc' });
      kit.txt(ctx, `${c.n(q, 1)} ${S.J}`, 780, 92, { size: 28, weight: 600, color: '#7ef2a8' });
      if (on) kit.circle(ctx, 866, 50, 4, '#ff5a3c', null);
      kit.txt(ctx, `ηmax = 1 − T₂/T₁ = ${c.n(idealEfficiency(t1, t2) * 100, 0)} %`, 680, 336, { size: 13, weight: 600, align: 'left' });
      J.panel(ctx, 296, 290, 248, 130, S.real);
      ENGINES.forEach((g, i) => {
        const y = 326 + i * 24;
        kit.txt(ctx, g[c.lang], 306, y, { size: 12, align: 'left' });
        kit.box(ctx, 430, y - 6, g.eta * 2, 12, D.orange, null, 2);
        kit.txt(ctx, `${g.eta} %`, 436 + g.eta * 2, y, { size: 11, align: 'left', color: D.mute });
      });
    });
    c.msg.say(S.ready);
  },
});
