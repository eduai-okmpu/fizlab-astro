/** 10.2C-3 First law of thermodynamics: run a process, read the thermometer, the volume scale and the manometer, work out ΔU and A from the readings and check Q = ΔU + A. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as A from '../_lib/A-heat';
import * as Dm from '../_lib/D-mech';
import * as Hg from '../_lib/H-gas';
import * as Q from '../_lib/QA-I';
import { NU, R, T0, V0, after, path, pressure, workFrom, deltaUFrom, shareU, SCALES, type Process } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Идеал газдағы изопроцестер мен адиабаталық процесте газдың күйін өлшеп, ішкі энергияның өзгерісін және газдың жұмысын есептеу, сол арқылы термодинамиканың бірінші заңын $Q = ΔU + A$ тексеру.',
    equipment: ['Поршеньді цилиндрдегі бір атомды идеал газ ($ν = 0,05$ моль)', 'Берілген жылуды есептейтін қыздырғыш', 'Термометр ($260…480$ К, бөлік құны $2$ К)', 'Манометр ($0…400$ кПа, бөлік құны $5$ кПа)', 'Цилиндрдегі көлем шкаласы (бөлік құны $0,05$ л)', 'Жылу оқшаулағыш қабық'],
    theory: [
      'Термодинамиканың бірінші заңы: газға берілген жылу мөлшері оның ішкі энергиясын арттыруға және газдың сыртқы күштерге қарсы жұмысына жұмсалады: $$Q = ΔU + A$$',
      'Бір атомды идеал газдың ішкі энергиясы тек температураға тәуелді: $$ΔU = 3/2 ν R (T_2 − T_1)$$',
      'Газдың жұмысы $p–V$ диаграммасындағы қисық астындағы ауданға тең. Изохоралық процесте $A = 0$; изобаралық процесте $A = p_1 (V_2 − V_1)$; изотермиялық процесте $A = ν R T_1 "ln" {V_2}/{V_1}$; адиабаталық процесте $Q = 0$ және $$A = 3/2 (p_1 V_1 − p_2 V_2)$$',
      'Есептеу кезінде $1$ кПа · $1$ л $= 1$ Дж екенін пайдаланыңыз. Бастапқы күй: $T_1 = 300$ К, $V_1 = 1,00$ л, $p_1 = 124,7$ кПа.',
    ],
    steps: [
      '«Процесс» тізімінен процесті таңдап, «Берілген жылу Q» жүгірткісін орнатыңыз (адиабаталық процесте — сыртқы күштің жұмысы). «Бастау» батырмасын басыңыз.',
      'Процесс аяқталған соң ұлғайтқыштар арқылы термометрден $T_2$, цилиндр шкаласынан $V_2$ және манометрден $p_2$ оқыңыз.',
      'Үш мәнді енгізіп, «Кестеге жазу» батырмасын басыңыз. Кесте $ΔU$, $A$ және $ΔU + A$ мәндерін сіздің өлшеулеріңіз бойынша есептейді; оны $Q$-мен салыстырыңыз.',
      'Әр процесте $Q$-дың үш-төрт мәнімен өлшеңіз. $ΔU$-дың $Q$-ға тәуелділік графигін қараңыз: түзудің еңісі жылудың қандай бөлігі ішкі энергияға кететінін көрсетеді.',
    ],
    questions: [
      'Өлшеулеріңізде $ΔU + A$ қосындысы $Q$-дан қаншаға ерекшеленді? Айырмашылық неден болады?',
      'Графиктегі түзулердің еңістері қандай шықты? Неге изобаралық процесте газ изохоралыққа қарағанда аз қызады?',
      'Изотермиялық процесте берілген жылу қайда жұмсалады? Мұны кестеңізбен дәлелдеңіз.',
      'Адиабаталық сығылғанда газдың температурасы неге артады? Мұны қай жерде қолданады?',
    ],
  },
  en: {
    aim: 'To measure the state of an ideal gas in the isoprocesses and in an adiabatic process, to work out the change of internal energy and the work of the gas, and so to test the first law of thermodynamics $Q = ΔU + A$.',
    equipment: ['A monatomic ideal gas ($ν = 0.05$ mol) in a cylinder with a piston', 'A heater that counts the heat given', 'A thermometer ($260…480$ K, one division $2$ K)', 'A pressure gauge ($0…400$ kPa, one division $5$ kPa)', 'A volume scale on the cylinder (one division $0.05$ L)', 'An insulating jacket'],
    theory: [
      'The first law of thermodynamics: the heat given to a gas goes into raising its internal energy and into the work the gas does against outside forces: $$Q = ΔU + A$$',
      'The internal energy of a monatomic ideal gas depends only on its temperature: $$ΔU = 3/2 ν R (T_2 − T_1)$$',
      'The work of a gas equals the area under the curve on the $p–V$ diagram. At constant volume $A = 0$; at constant pressure $A = p_1 (V_2 − V_1)$; at constant temperature $A = ν R T_1 "ln" {V_2}/{V_1}$; in an adiabatic process $Q = 0$ and $$A = 3/2 (p_1 V_1 − p_2 V_2)$$',
      'In the sums use $1$ kPa · $1$ L $= 1$ J. The starting state is $T_1 = 300$ K, $V_1 = 1.00$ L, $p_1 = 124.7$ kPa.',
    ],
    steps: [
      'Choose a process in the list "Process" and set the slider "Heat given Q" (in the adiabatic process, the work of the outside force). Press "Start".',
      'When the process is over, read with the magnifiers $T_2$ on the thermometer, $V_2$ on the cylinder scale and $p_2$ on the pressure gauge.',
      'Type in the three readings and press "Record in the table". The table works out $ΔU$, $A$ and $ΔU + A$ from your readings; compare the sum with $Q$.',
      'In each process measure with three or four values of $Q$. Look at the graph of $ΔU$ against $Q$: the slope shows what share of the heat goes into internal energy.',
    ],
    questions: [
      'By how much did $ΔU + A$ differ from $Q$ in your measurements? What causes the difference?',
      'What slopes did the lines on the graph have? Why does the gas warm less at constant pressure than at constant volume?',
      'Where does the heat go in the isothermal process? Show it with your table.',
      'Why does the temperature of a gas rise when it is compressed adiabatically? Where is this used?',
    ],
  },
};

const W = 900, H = 480, CX = 200, CW = 110, CB = 400, PXL = 120, TX = 310;
const PROCS: Process[] = ['V', 'p', 'T', 'Q'];
const TS = SCALES.T, PS = SCALES.p, VS = SCALES.V;
const GXc = 440, GYc = 128, GR = 64;
const COLS = ['#d64535', '#1d2bd8', '#2f8a4a'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Поршеньді цилиндрдегі газ, қыздырғыш, термометр, манометр, көлем шкаласы және p–V диаграмма', proc: 'Процесс', names: ['Изохоралық (V = const)', 'Изобаралық (p = const)', 'Изотермиялық (T = const)', 'Адиабаталық (Q = 0)'], E: 'Берілген жылу Q', Ead: 'Сыртқы күштің жұмысы', start: 'Бастау', eT: 'Термометр T₂', eV: 'Көлем V₂', eP: 'Манометр p₂', need: 'Үш мәнді де енгізіңіз.', first: 'Алдымен процесті өткізіңіз.', ok: (s: string, q: string) => `Дұрыс оқылды! ΔU + A = ${s} Дж, Q = ${q} Дж.`, bad: (t: string, v: string, p: string) => `Қайта оқыңыз: T₂ = ${t} К, V₂ = ${v} л, p₂ = ${p} кПа.`, heat: 'Q есептегіші', work: 'Сыртқы жұмыс', zT: 'Термометр', zV: 'Көлем', zP: 'Манометр', start0: 'Бастапқы күй', col: { n: '№', p: 'Процесс', Q: 'Q, Дж', T: 'T₂, К', V: 'V₂, л', P: 'p₂, кПа', U: 'ΔU, Дж', A: 'A, Дж', s: 'ΔU + A, Дж', ch: 'Тексеру' }, short: ['изохоралық', 'изобаралық', 'изотермиялық', 'адиабаталық'], chart: 'Ішкі энергия өзгерісінің берілген жылуға тәуелділігі', theo: 'үзік сызық — теория' },
      { scene: 'Gas in a cylinder with a piston, a heater, a thermometer, a pressure gauge, a volume scale and a p–V diagram', proc: 'Process', names: ['Isochoric (V = const)', 'Isobaric (p = const)', 'Isothermal (T = const)', 'Adiabatic (Q = 0)'], E: 'Heat given Q', Ead: 'Work of the outside force', start: 'Start', eT: 'Thermometer T₂', eV: 'Volume V₂', eP: 'Pressure gauge p₂', need: 'Type in all three readings.', first: 'Run the process first.', ok: (s: string, q: string) => `Read correctly! ΔU + A = ${s} J, Q = ${q} J.`, bad: (t: string, v: string, p: string) => `Read again: T₂ = ${t} K, V₂ = ${v} L, p₂ = ${p} kPa.`, heat: 'Q counter', work: 'Outside work', zT: 'Thermometer', zV: 'Volume', zP: 'Gauge', start0: 'Starting state', col: { n: 'No.', p: 'Process', Q: 'Q, J', T: 'T₂, K', V: 'V₂, L', P: 'p₂, kPa', U: 'ΔU, J', A: 'A, J', s: 'ΔU + A, J', ch: 'Check' }, short: ['isochoric', 'isobaric', 'isothermal', 'adiabatic'], chart: 'Change of internal energy against the heat given', theo: 'dashed: theory' },
    );
    const J = c.t('Дж', 'J'), Lu = c.t('л', 'L'), kPa = c.t('кПа', 'kPa'), Ku = c.t('К', 'K');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, E = 60, f = 0, runId = 0, done = false;
    const proc = () => PROCS[pi];
    const reset = () => { runId++; f = 0; done = false; eT.clear(); eV.clear(); eP.clear(); (eS.el.querySelector('label') as HTMLElement).textContent = proc() === 'Q' ? S.Ead : S.E; };
    const pS = c.select<string>({ label: S.proc, options: PROCS.map((_, i) => ({ value: String(i), text: S.names[i] })), value: '0', onChange: (v) => { pi = Number(v); reset(); } });
    const eS = c.slider({ label: S.E, unit: J, min: 20, max: 100, step: 10, value: E, onInput: (v) => { E = v; reset(); } });
    const goB = c.button(S.start, () => { reset(); const id = runId; kit.tween(2500, (k) => { if (id === runId) { f = k; if (k >= 1) done = true; } }); });
    const eT = c.entry({ label: S.eT, unit: Ku }), eV = c.entry({ label: S.eV, unit: Lu }), eP = c.entry({ label: S.eP, unit: kPa });
    type Row = { p: number; Q: number; T: number; V: number; P: number; U: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.first); return; }
      const t = eT.read(), v = eV.read(), p = eP.read();
      if (t === null || v === null || p === null || v <= 0) { c.msg.say(S.need); return; }
      const s = after(proc(), E), ok = Math.abs(t - s.T) <= TS.minor / 2 + 1e-9 + kit.slack(s.T) && Math.abs(v - s.V * 1000) <= VS.minor / 2 + 1e-9 + kit.slack(s.V * 1000) && Math.abs(p - s.p / 1000) <= PS.minor / 2 + 1e-9 + kit.slack(s.p / 1000);
      const U = deltaUFrom(t), Aw = workFrom(proc(), v, p);
      table.add({ p: pi, Q: s.Q, T: t, V: v, P: p, U, A: Aw, ok });
      if (pi < 3) { series[pi].points.push([s.Q, U]); series[pi].points.sort((a, b) => a[0] - b[0]); chart.draw(); }
      c.msg.say(ok ? S.ok(c.n(U + Aw, 1), c.n(s.Q, 0)) : S.bad(c.n(s.T, 0), c.n(s.V * 1000, 2), c.n(s.p / 1000, 0)));
      c.result({ process: proc(), Q_J: s.Q, T2_K: t, V2_L: v, p2_kPa: p, dU_J: U, A_J: Aw });
    }, 'pri');
    c.panel(c.group('', pS.el, eS.el, c.acts(goB)), c.group('', eT.el, eV.el, eP.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => S.short[r.p] },
      { head: S.col.Q, cell: (r) => c.n(r.Q, 0) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.V, cell: (r) => c.n(r.V, 2) },
      { head: S.col.P, cell: (r) => c.n(r.P, 0) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.A, cell: (r) => c.n(r.A, 1) },
      { head: S.col.s, cell: (r) => c.n(r.U + r.A, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: `Q, ${J}`, yLabel: `ΔU, ${J}`, x: [0, 100], y: [0, 100], legend: true });
    const series = [0, 1, 2].map((i) => chart.add({ name: S.short[i], color: COLS[i], points: [], dots: true }));
    [0, 1, 2].forEach((i) => chart.add({ name: '', color: COLS[i], points: [[0, 0], [100, 100 * shareU(PROCS[i])]], dash: [5, 4] }));
    chart.add({ name: S.theo, color: D.mute, points: [], dash: [5, 4] });
    chart.draw();

    c.view3d(() => ({ proc: proc(), E, f, done }));
    c.loop((_dt, T) => {
      st.begin();
      const s = after(proc(), E * f), heating = f > 0 && f < 1 && proc() !== 'Q', adi = proc() === 'Q';
      const top = CB - 2.5 * PXL, py = CB - s.V * 1000 * PXL, l = CX - CW / 2, rgt = CX + CW / 2;
      // cylinder, jacket, heater
      if (adi) kit.box(ctx, l - 16, top - 6, CW + 32, CB - top + 26, '#f1e6c9', D.woodDark, 8);
      I.gasCylinder(ctx, { x: CX, w: CW, top, bottom: CB, pistonY: py, T: s.T, t: T, locked: proc() === 'V' });
      kit.scale(ctx, { x: l - 6, y: CB, from: 0, to: VS.max, px: PXL, minor: VS.minor, major: VS.major, vertical: true, side: -1, size: 10, fmt: (v) => c.n(v, 1) });
      kit.txt(ctx, `V, ${Lu}`, l - 30, top - 12, { size: 11, color: D.mute });
      kit.line(ctx, l - 16, py, l + 6, py, D.red, 1.5);
      kit.box(ctx, l, CB + 6, CW, 14, heating ? `rgba(230,90,50,${0.7 + 0.2 * Math.sin(T * 9)})` : '#6b6e76', D.ink, 3);
      if (adi && f > 0 && f < 1) kit.arrow(ctx, CX + 26, py - 96, CX + 26, py - 46, D.ac, 4, 12);
      Dm.lcd(ctx, CX, CB + 46, 170, `${adi ? S.work : S.heat}: ${c.n(adi ? E * f : s.Q, 0)} ${J}`, 12);
      // thermometer in a pocket of the wall, and the manometer on a hose
      kit.box(ctx, rgt, CB - 30, TX - rgt, 14, '#c3c7cf', D.metalDark, 2);
      const th = { x: TX, top: 110, bottom: CB - 40, t: s.T, ...TS, unit: Ku };
      A.thermometer(ctx, th);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rgt + 2, CB - 6); ctx.lineTo(GXc, CB - 6); ctx.lineTo(GXc, GYc + GR + 7); ctx.stroke();
      Hg.gauge(ctx, GXc, GYc, GR, s.p / 1000, { max: PS.max, minor: PS.minor, major: PS.major, unit: kPa, lang: c.lang, title: c.t('Манометр', 'Pressure gauge') });
      // magnifiers
      const yT = A.thermoY(th, s.T), zw = 118, zh = 118;
      kit.inset(ctx, [TX - 8, yT - 22, 44, 44], [530, 20, zw, zh], () => {
        A.thermometer(ctx, { ...th, unit: '' });
        for (let v = TS.min + 10; v < TS.max; v += 20) kit.txt(ctx, String(v), TX + 21, th.bottom - (v - TS.min) * (th.bottom - th.top) / (TS.max - TS.min), { size: 6, color: D.mute, align: 'left' });
      }, S.zT);
      const gs = Hg.gaugeSpot(GXc, GYc, GR, s.p / 1000, 0, PS.max);
      kit.inset(ctx, [gs[0] + gs[2] / 2 - 26, gs[1] + gs[3] / 2 - 26, 52, 52], [656, 20, zw, zh], () => Hg.gauge(ctx, GXc, GYc, GR, s.p / 1000, { max: PS.max, minor: PS.minor, major: PS.major, unit: '', lang: c.lang }), S.zP);
      kit.inset(ctx, [l - 44, py - 22, 50, 44], [782, 20, zw, zh], () => {
        kit.scale(ctx, { x: l - 6, y: CB, from: 0, to: VS.max, px: PXL, minor: VS.minor, major: VS.major, vertical: true, side: -1, size: 10, fmt: (v) => c.n(v, 1) });
        for (let k = 1; k < 25; k++) if (k % 5) kit.txt(ctx, c.n(k / 10, 1), l - 22, CB - (k / 10) * PXL, { size: 6, color: D.mute, align: 'right' });
        kit.line(ctx, l - 16, py, l + 6, py, D.red, 1);
        kit.line(ctx, l - 2, top, l - 2, CB, D.ink, 3);
      }, S.zV);
      // p–V diagram
      const pts = path(proc(), E * f);
      const pl = Dm.plot(ctx, { x: 580, y: 176, w: 290, h: 190, xr: [0, 2.5], yr: [0, 400], xStep: 0.5, yStep: 100, xLabel: `V, ${Lu}`, yLabel: `p, ${kPa}`, fmt: (v) => c.n(v, v % 1 ? 1 : 0), lines: [{ pts, color: D.red, width: 2.5 }] });
      if (pts.length > 1) {
        ctx.fillStyle = 'rgba(214,69,53,0.15)'; ctx.beginPath(); ctx.moveTo(pl.X(pts[0][0]), pl.Y(0));
        for (const [v, p] of pts) ctx.lineTo(pl.X(v), pl.Y(p));
        ctx.lineTo(pl.X(pts[pts.length - 1][0]), pl.Y(0)); ctx.closePath(); ctx.fill();
      }
      kit.circle(ctx, pl.X(V0 * 1000), pl.Y(pressure(T0, V0) / 1000), 4, D.ink, null);
      kit.circle(ctx, pl.X(s.V * 1000), pl.Y(s.p / 1000), 5, D.red, null);
      kit.txt(ctx, S.names[pi], 725, 416, { size: 14, weight: 600, color: D.ac });
      kit.txt(ctx, `${S.start0}: T₁ = ${c.n(T0, 0)} ${Ku}, V₁ = ${c.n(V0 * 1000, 2)} ${Lu}, p₁ = ${c.n(pressure(T0, V0) / 1000, 1)} ${kPa}`, 725, 442, { size: 12, color: D.mute });
      kit.txt(ctx, `ν = ${c.n(NU, 2)} ${c.t('моль', 'mol')},  R = ${c.n(R, 3)} ${c.t('Дж/(моль·К)', 'J/(mol·K)')}`, 725, 464, { size: 12, color: D.mute });
    });
    reset();
    c.msg.say(c.t('Процесті таңдап, «Бастау» батырмасын басыңыз.', 'Choose a process and press "Start".'));
  },
});
