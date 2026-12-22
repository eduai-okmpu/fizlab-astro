/** 10.3D-5 Semiconductors, the p–n junction: holes, electrons and the depletion layer; measure the current–voltage curve of a silicon and a germanium diode in forward and reverse bias. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import * as Q from '../_lib/QA-J';
import { W0, MATS, type Mat, R_SERIES, diodeI, widthM, operating } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жартылай өткізгіштегі p-n ауысудың құрылысымен танысу, тура және кері кернеуде жапқыш қабаттың енінің және ток күшінің қалай өзгеретінін зерттеу.',
    equipment: ['Кремний және германий диодтары, p-n ауысудың моделі', 'Реттелетін ток көзі ($0$…$5$ В), полярлықты ауыстырғыш', 'Шектеуші резистор ($100$ Ом)', 'Вольтметр ($0$–$1$ В және $0$–$5$ В)', 'Миллиамперметр ($0$–$50$ мА) және микроамперметр ($0$–$5$ мкА)'],
    theory: [
      'Таза кремнийге үш валентті қоспа (акцептор) енгізсе — p-типті жартылай өткізгіш шығады, онда негізгі заряд тасушылар — кемтіктер. Бес валентті қоспа (донор) енгізсе — n-типті жартылай өткізгіш, онда негізгі тасушылар — электрондар.',
      'p және n облыстары түйіскен жерде электрондар мен кемтіктер бір-біріне диффузияланып, рекомбинацияланады. Шекарада қозғалмайтын иондардан тұратын жапқыш қабат пайда болады, оның электр өрісі негізгі тасушылардың әрі қарай өтуіне кедергі жасайды. Кремний үшін потенциалдар айырмасы $≈ 0,7$ В, германий үшін $≈ 0,3$ В.',
      'Тура қосқанда (p — «+»-ке, n — «−»-ке) сыртқы өріс жапқыш қабаттың өрісін әлсіретеді: қабат жіңішкереді, ток күрт өседі: $$I = I_0 (e^{{eU}/{nkT}} - 1)$$',
      'Кері қосқанда жапқыш қабат кеңейеді, тек негізгі емес тасушылардың өте аз тогы $I_0$ жүреді (кремнийде наноамперлер, германийде микроамперлер). Сондықтан p-n ауысу токты бір бағытта өткізеді — бұл диодтың жұмыс істеу принципі.',
    ],
    steps: [
      'Кремний диодын таңдап, «Тура қосу» күйінде ток көзінің кернеуін $0$-ден біртіндеп арттырыңыз. Модельде жапқыш қабат пен тасушылардың қозғалысын бақылаңыз.',
      'Әр кернеуде вольтметр мен миллиамперметрдің көрсетуін ұлғайтқыштар арқылы оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Диодтағы кернеу $U$ ток көзінің кернеуінен аз, өйткені оның бір бөлігі резисторға түседі.',
      '«Кері қосу» күйіне ауысыңыз: енді ток микроамперметрмен өлшенеді. Кернеуді $5$ В-қа дейін арттырып, өлшеуді қайталаңыз.',
      'Германий диодымен тәжірибені қайталаңыз. Екі графикте тура және кері тармақтарды салыстырыңыз, әр диодтың ашылу кернеуін табыңыз.',
    ],
    questions: [
      'p-типті және n-типті жартылай өткізгіштерде негізгі заряд тасушылар қандай?',
      'Тура және кері кернеуде жапқыш қабаттың ені қалай өзгерді? Неге?',
      'Сіздің өлшеулеріңіз бойынша кремний мен германий диодтарының ашылу кернеуі қандай? Неге олар әр түрлі?',
      'Кері бағыттағы токты тура бағыттағы токпен салыстырыңыз ($5$ В-та): неше есе аз? p-n ауысудың бір жақты өткізгіштігі қайда қолданылады?',
    ],
  },
  en: {
    aim: 'To get to know the structure of a p–n junction in a semiconductor and to study how the width of the depletion layer and the current change with forward and reverse voltage.',
    equipment: ['A silicon and a germanium diode, a model of the p–n junction', 'An adjustable supply ($0$…$5$ V) with a polarity switch', 'A limiting resistor ($100$ Ω)', 'A voltmeter ($0$–$1$ V and $0$–$5$ V)', 'A milliammeter ($0$–$50$ mA) and a microammeter ($0$–$5$ µA)'],
    theory: [
      'Adding a trivalent impurity (an acceptor) to pure silicon gives a p-type semiconductor, where the majority charge carriers are holes. A pentavalent impurity (a donor) gives an n-type semiconductor, where the majority carriers are electrons.',
      'Where the p and n regions meet, electrons and holes diffuse into each other and recombine. At the boundary a depletion layer of fixed ions forms, and its electric field stops more majority carriers from crossing. For silicon the potential difference is $≈ 0.7$ V, for germanium $≈ 0.3$ V.',
      'In forward bias (p to “+”, n to “−”) the external field weakens the field of the depletion layer: the layer gets thinner and the current rises sharply: $$I = I_0 (e^{{eU}/{nkT}} - 1)$$',
      'In reverse bias the depletion layer gets wider and only a tiny current $I_0$ of minority carriers flows (nanoamperes in silicon, microamperes in germanium). So a p–n junction conducts in one direction only — this is how a diode works.',
    ],
    steps: [
      'Choose the silicon diode and, in “Forward bias”, raise the supply voltage from $0$ step by step. Watch the depletion layer and the carriers in the model.',
      'At each voltage read the voltmeter and the milliammeter through the magnifiers, enter the readings and press “Record in the table”. The voltage $U$ across the diode is smaller than the supply voltage, because part of it is across the resistor.',
      'Switch to “Reverse bias”: now the current is measured with the microammeter. Raise the voltage up to $5$ V and repeat.',
      'Repeat with the germanium diode. Compare the forward and reverse branches on the two graphs and find the opening voltage of each diode.',
    ],
    questions: [
      'What are the majority charge carriers in p-type and in n-type semiconductors?',
      'How did the width of the depletion layer change in forward and in reverse bias? Why?',
      'From your measurements, what are the opening voltages of the silicon and the germanium diodes? Why are they different?',
      'Compare the reverse current with the forward current (at $5$ V): how many times smaller is it? Where is the one-way conduction of a p–n junction used?',
    ],
  },
};

const W = 900, H = 470, X0 = 40, X1 = 520, JX = 280, YT = 52, YB = 156;
type Mode = 'fwd' | 'rev';
const SC = {
  fwd: { A: { max: 50, minor: 1, major: 10 } as B.Scale, V: { max: 1, minor: 0.02, major: 0.2 } as B.Scale },
  rev: { A: { max: 5, minor: 0.1, major: 1 } as B.Scale, V: { max: 5, minor: 0.1, major: 1 } as B.Scale },
};
const MA: B.MeterGeo = { x: 548, y: 14, w: 168, h: 136 }, MV: B.MeterGeo = { x: 548, y: 236, w: 168, h: 136 };
const MC: Record<Mat, string> = { si: '#2f6fdf', ge: '#d9822b' };
type Row = { m: Mat; mode: Mode; U: number; I: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'p және n облыстары, кемтіктер мен электрондар, жапқыш қабат, диод, резистор, ток көзі, амперметр және вольтметр', m: 'Диод', mats: { si: 'Кремний (Si)', ge: 'Германий (Ge)' } as Record<Mat, string>, mode: 'Қосу', fwd: 'Тура қосу', rev: 'Кері қосу', E: 'Ток көзінің кернеуі', V: 'В', eU: 'Вольтметр көрсетуі U', eI: 'Амперметр көрсетуі I', mA: 'мА', uA: 'мкА', dep: 'Жапқыш қабат', holes: 'кемтіктер', elec: 'электрондар', um: 'мкм', zoom: 'Ұлғайтқыш', field: 'ауысу өрісі', need: 'Екі көрсетуді де енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. Дұрыс мәндер: U = ${u}, I = ${i}.`, col: { n: '№', m: 'Диод', d: 'Қосу', U: 'U, В', I: 'I', Ru: 'R = U/I, Ом', w: 'Жапқыш қабат, мкм', ch: 'Тексеру' }, chF: 'Тура тармақ: I(U)', chR: 'Кері тармақ: I(U)', model: 'p-n ауысу моделі', sch: 'Өлшеу сұлбасы' },
      { scene: 'p and n regions, holes and electrons, the depletion layer, a diode, a resistor, a supply, an ammeter and a voltmeter', m: 'Diode', mats: { si: 'Silicon (Si)', ge: 'Germanium (Ge)' } as Record<Mat, string>, mode: 'Connection', fwd: 'Forward bias', rev: 'Reverse bias', E: 'Supply voltage', V: 'V', eU: 'Voltmeter reading U', eI: 'Ammeter reading I', mA: 'mA', uA: 'µA', dep: 'Depletion layer', holes: 'holes', elec: 'electrons', um: 'µm', zoom: 'Magnifier', field: 'junction field', need: 'Enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. The right values are U = ${u}, I = ${i}.`, col: { n: 'No.', m: 'Diode', d: 'Bias', U: 'U, V', I: 'I', Ru: 'R = U/I, Ω', w: 'Depletion layer, µm', ch: 'Check' }, chF: 'Forward branch: I(U)', chR: 'Reverse branch: I(U)', model: 'Model of the p–n junction', sch: 'Measuring circuit' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m: Mat = 'si', mode: Mode = 'fwd', E = 0, shA = 0, shV = 0, phase = 0;
    const sgn = () => (mode === 'fwd' ? 1 : -1);
    const Ud = () => operating(m, sgn() * E), Id = () => diodeI(m, Ud());
    /** What the meters show: |U| in V and |I| in mA (forward) or µA (reverse). */
    const readU = () => Math.abs(Ud()), readI = () => Math.abs(Id()) * (mode === 'fwd' ? 1e3 : 1e6);
    const clear = () => { uE.clear(); iE.clear(); };
    const mS = c.select<Mat>({ label: S.m, options: (['si', 'ge'] as Mat[]).map((v) => ({ value: v, text: S.mats[v] })), value: m, onChange: (v) => { m = v; clear(); } });
    const dS = c.select<Mode>({ label: S.mode, options: [{ value: 'fwd', text: S.fwd }, { value: 'rev', text: S.rev }], value: mode, onChange: (v) => { mode = v; clear(); iUnit.textContent = v === 'fwd' ? S.mA : S.uA; } });
    const eS = c.slider({ label: S.E, unit: S.V, min: 0, max: 5, step: 0.1, value: 0, digits: 1, onInput: (v) => { E = v; clear(); } });
    const uE = c.entry({ label: S.eU, unit: S.V }), iE = c.entry({ label: S.eI, unit: S.mA });
    const iUnit = iE.el.querySelector('.kit-unit') as HTMLElement;
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || u < 0 || i < 0) { c.msg.say(S.need); return; }
      const sc = SC[mode], ok = B.readOk(u, readU(), sc.V.minor) && B.readOk(i, readI(), sc.A.minor);
      const k = mode === 'fwd' ? 1e-3 : 1e-6, s = sgn();
      table.add({ m, mode, U: s * u, I: s * i * k, ok });
      (mode === 'fwd' ? fw : rv)[m].points.push(mode === 'fwd' ? [u, i] : [-u, -i]);
      (mode === 'fwd' ? fw : rv)[m].points.sort((p, q) => p[0] - q[0]);
      chF.draw(); chR.draw();
      const unit = mode === 'fwd' ? S.mA : S.uA;
      c.msg.say(ok ? S.ok : S.bad(`${c.n(kit.toDivision(readU(), sc.V.minor), 2)} ${S.V}`, `${c.n(kit.toDivision(readI(), sc.A.minor), 1)} ${unit}`));
      c.result({ diode: m, bias: mode, U_V: s * u, I_A: s * i * k });
    }, 'pri');
    c.panel(c.group('', mS.el, dS.el, eS.el), c.group('', uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => r.m === 'si' ? 'Si' : 'Ge' },
      { head: S.col.d, cell: (r) => (r.mode === 'fwd' ? S.fwd : S.rev) },
      { head: S.col.U, cell: (r) => c.n(r.U, 2) },
      { head: S.col.I, cell: (r) => (r.mode === 'fwd' ? `${c.n(r.I * 1e3, 0)} ${S.mA}` : `${c.n(r.I * 1e6, 1)} ${S.uA}`) },
      { head: S.col.Ru, cell: (r) => (Math.abs(r.I) > 1e-12 ? c.n(r.U / r.I, 0) : '∞') },
      { head: S.col.w, cell: (r) => c.n(widthM(r.m, r.U), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chF = c.chart({ title: S.chF, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), x: [0, 1], y: [0, 50], legend: true });
    const chR = c.chart({ title: S.chR, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мкА', 'I, µA'), x: [-5, 0], y: [-5, 0], legend: true });
    const fw = { si: chF.add({ name: 'Si', color: MC.si, points: [] }), ge: chF.add({ name: 'Ge', color: MC.ge, points: [] }) };
    const rv = { si: chR.add({ name: 'Si', color: MC.si, points: [] }), ge: chR.add({ name: 'Ge', color: MC.ge, points: [] }) };
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const holes = Array.from({ length: 26 }, () => ({ x: rnd(X0 + 8, JX - 60), y: rnd(YT + 10, YB - 10) }));
    const elecs = Array.from({ length: 26 }, () => ({ x: rnd(JX + 60, X1 - 8), y: rnd(YT + 10, YB - 10) }));

    c.view3d(() => ({ m, mode, E, Ud: Ud(), Id: Id() }));
    c.loop((dt) => {
      const U = Ud(), I = Id(), sc = SC[mode], wpx = Math.min(110, (26 * widthM(m, U)) / W0), f = kit.clamp(I / 0.02, 0, 1);
      shA += (readI() - shA) * Math.min(1, dt * 6); shV += (readU() - shV) * Math.min(1, dt * 6);
      phase += dt * 60 * f;
      st.begin();
      kit.box(ctx, 14, 14, 872, 442, '#fff', D.rule, 8);
      // ── model of the junction ──
      kit.txt(ctx, S.model, X0, 24, { size: 11, align: 'left', color: D.mute });
      kit.box(ctx, X0, YT, JX - X0, YB - YT, '#fdeeee', D.line, 0);
      kit.box(ctx, JX, YT, X1 - JX, YB - YT, '#eef2fd', D.line, 0);
      ctx.fillStyle = 'rgba(160,160,170,0.28)'; ctx.fillRect(JX - wpx, YT, 2 * wpx, YB - YT);
      kit.txt(ctx, 'p', X0 + 60, YT - 12, { size: 18, weight: 700, color: D.red });
      kit.txt(ctx, 'n', X1 - 60, YT - 12, { size: 18, weight: 700, color: D.ac });
      kit.txt(ctx, `${S.dep}: ${c.n(widthM(m, U), 2)} ${S.um}`, JX, YT - 12, { size: 12, weight: 600, align: 'center' });
      const n = Math.max(1, Math.round(wpx / 13));
      for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
        const y = YT + 20 + j * 30;
        kit.txt(ctx, '−', JX - 7 - i * 13, y, { size: 14, weight: 700, color: D.red });
        kit.txt(ctx, '+', JX + 7 + i * 13, y, { size: 13, weight: 700, color: D.ac });
      }
      if (wpx > 18) { kit.arrow(ctx, JX + wpx - 4, YB - 9, JX - wpx + 4, YB - 9, D.green, 1.6, 7); }
      const v = 20 + 200 * f;
      for (const h of holes) {
        if (f > 0.002) { h.x += v * dt; if (h.x > JX + 30) { h.x = X0 + 6; h.y = rnd(YT + 10, YB - 10); } }
        else { h.x += rnd(-20, 20) * dt; h.x = kit.clamp(h.x, X0 + 6, JX - wpx - 6); }
        kit.circle(ctx, h.x, h.y, 4.5, '#fff', D.red, 1.6);
      }
      for (const e of elecs) {
        if (f > 0.002) { e.x -= v * dt; if (e.x < JX - 30) { e.x = X1 - 6; e.y = rnd(YT + 10, YB - 10); } }
        else { e.x += rnd(-20, 20) * dt; e.x = kit.clamp(e.x, JX + wpx + 6, X1 - 6); }
        kit.circle(ctx, e.x, e.y, 3.5, D.ac, null);
      }
      kit.circle(ctx, X0 + 8, YB + 16, 4.5, '#fff', D.red, 1.6); kit.txt(ctx, S.holes, X0 + 18, YB + 16, { size: 11, align: 'left', color: D.mute });
      kit.circle(ctx, X1 - 96, YB + 16, 3.5, D.ac, null); kit.txt(ctx, S.elec, X1 - 86, YB + 16, { size: 11, align: 'left', color: D.mute });
      kit.line(ctx, JX + 30, YB + 16, JX - 30, YB + 16, D.green, 1.6); kit.arrow(ctx, JX - 20, YB + 16, JX - 30, YB + 16, D.green, 1.6, 7);
      kit.txt(ctx, S.field, JX + 36, YB + 16, { size: 11, align: 'left', color: D.green });
      // ── measuring circuit: supply → resistor → ammeter → diode (voltmeter across it) → back ──
      kit.txt(ctx, S.sch, X0, 212, { size: 11, align: 'left', color: D.mute });
      const yT = 250, yB = 420, xL = 70, xD = 400, xR = 490;
      B.cell(ctx, xL, 390, xL, 280, { plusFirst: mode === 'rev' });
      kit.txt(ctx, `${c.n(E, 1)} ${S.V}`, xL - 20, 335, { size: 13, align: 'right' });
      B.wire(ctx, [[xL, 280], [xL, yT], [120, yT]]);
      B.resistor(ctx, 120, yT, 220, yT, `R = ${R_SERIES} ${c.t('Ом', 'Ω')}`, '#fff', -1);
      B.wire(ctx, [[220, yT], [240, yT]]);
      B.meterSym(ctx, 240, yT, 310, yT, mode === 'fwd' ? 'mA' : 'µA', true, true);
      B.wire(ctx, [[310, yT], [xD, yT], [xD, 290]]);
      J.diodeSym(ctx, xD, 290, xD, 380, m === 'si' ? 'Si' : 'Ge', -1);
      B.wire(ctx, [[xD, 380], [xD, yB], [xL, yB], [xL, 390]]);
      B.wire(ctx, [[xD, 300 - 10], [xR, 290], [xR, 312]]); B.wire(ctx, [[xR, 368], [xR, 380], [xD, 380]]);
      B.meterSym(ctx, xR, 312, xR, 368, 'V', true, true);
      B.node(ctx, xD, 290); B.node(ctx, xD, 380);
      if (I > 2e-4) B.flow(ctx, sgn() > 0 ? [[xL, 280], [xL, yT], [xD, yT], [xD, 380], [xD, yB], [xL, yB], [xL, 390]] : [[xL, 390], [xL, yB], [xD, yB], [xD, 290], [xD, yT], [xL, yT], [xL, 280]], phase);
      // ── meters with magnifiers ──
      Q.meterZ(ctx, MA, shA, sc.A, { letter: mode === 'fwd' ? 'mA' : 'µA', unit: mode === 'fwd' ? S.mA : S.uA, lang: c.lang }, [726, 40, 156, 82], S.zoom);
      Q.meterZ(ctx, MV, shV, sc.V, { letter: 'V', unit: S.V, lang: c.lang }, [726, 262, 156, 82], S.zoom);
      kit.txt(ctx, mode === 'fwd' ? S.fwd : S.rev, 715, 210, { size: 13, weight: 700, color: mode === 'fwd' ? D.green : D.red });
    });
    c.msg.say(c.t('Диод пен қосу тәсілін таңдап, ток көзінің кернеуін өзгертіңіз де, екі аспаптың көрсетуін жазыңыз.', 'Choose a diode and the bias, change the supply voltage and record the readings of both meters.'));
  },
});
