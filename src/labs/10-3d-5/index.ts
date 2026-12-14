/** 10.3D-5 Semiconductors, the p–n junction: holes and electrons, the depletion layer and the diode current in forward and reverse bias. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as M from '../_lib/D-mech';
import { width, current, barrier, W0 } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жартылай өткізгіштегі p-n ауысудың құрылысымен танысу, тура және кері кернеуде жапқыш қабаттың енінің және ток күшінің қалай өзгеретінін зерттеу.',
    equipment: ['Кремний p-n ауысуының моделі', 'Реттелетін ток көзі ($-3$…$+0,8$ В), полярлықты ауыстырғыш', 'Цифрлық вольтметр және амперметр'],
    theory: [
      'Таза кремнийге үш валентті қоспа (акцептор) енгізсе — p-типті жартылай өткізгіш шығады, онда негізгі заряд тасушылар — кемтіктер. Бес валентті қоспа (донор) енгізсе — n-типті жартылай өткізгіш, онда негізгі тасушылар — электрондар.',
      'p және n облыстары түйіскен жерде электрондар мен кемтіктер бір-біріне диффузияланып, рекомбинацияланады. Шекарада қозғалмайтын иондардан тұратын жапқыш қабат пайда болады, оның электр өрісі негізгі тасушылардың әрі қарай өтуіне кедергі жасайды. Кремний үшін потенциалдар айырмасы $≈ 0,7$ В.',
      'Тура қосқанда (p — «+»-ке, n — «−»-ке) сыртқы өріс жапқыш қабаттың өрісін әлсіретеді: қабат жіңішкереді, ток күрт өседі: $$I = I_0 (e^{{eU}/{nkT}} - 1)$$',
      'Кері қосқанда жапқыш қабат кеңейеді, тек негізгі емес тасушылардың өте аз тогы $I_0$ жүреді. Сондықтан p-n ауысу токты бір бағытта өткізеді — бұл диодтың жұмыс істеу принципі.',
    ],
    steps: [
      'Кернеуді $0$-ге қойып, p және n облыстарын, жапқыш қабатты және оның өрісін қарастырыңыз.',
      'Тура кернеуді біртіндеп $0,8$ В-қа дейін арттырыңыз. Жапқыш қабаттың ені мен ток күшін кестеге жазыңыз.',
      'Кері кернеуді $-3$ В-қа дейін арттырып, өлшеуді қайталаңыз.',
      'Графиктегі вольт-амперлік сипаттаманы талдаңыз.',
    ],
    questions: [
      'p-типті және n-типті жартылай өткізгіштерде негізгі заряд тасушылар қандай?',
      'Тура және кері кернеуде жапқыш қабаттың ені қалай өзгерді? Неге?',
      'Неге тура бағытта ток $0,5$–$0,6$ В-қа дейін өте аз, содан кейін күрт өседі?',
      'p-n ауысудың бір жақты өткізгіштігі қайда қолданылады?',
    ],
  },
  en: {
    aim: 'To get to know the structure of a p–n junction in a semiconductor and to study how the width of the depletion layer and the current change with forward and reverse voltage.',
    equipment: ['A model of a silicon p–n junction', 'An adjustable supply ($-3$…$+0.8$ V) with a polarity switch', 'A digital voltmeter and ammeter'],
    theory: [
      'Adding a trivalent impurity (an acceptor) to pure silicon gives a p-type semiconductor, where the majority charge carriers are holes. A pentavalent impurity (a donor) gives an n-type semiconductor, where the majority carriers are electrons.',
      'Where the p and n regions meet, electrons and holes diffuse into each other and recombine. At the boundary a depletion layer of fixed ions forms, and its electric field stops more majority carriers from crossing. For silicon the potential difference is $≈ 0.7$ V.',
      'In forward bias (p to “+”, n to “−”) the external field weakens the field of the depletion layer: the layer gets thinner and the current rises sharply: $$I = I_0 (e^{{eU}/{nkT}} - 1)$$',
      'In reverse bias the depletion layer gets wider and only a tiny current $I_0$ of minority carriers flows. So a p–n junction conducts in one direction only — this is how a diode works.',
    ],
    steps: [
      'Set the voltage to $0$ and look at the p and n regions, the depletion layer and its field.',
      'Raise the forward voltage step by step up to $0.8$ V. Record the width of the depletion layer and the current.',
      'Raise the reverse voltage up to $-3$ V and repeat.',
      'Study the current–voltage characteristic on the graph.',
    ],
    questions: [
      'What are the majority charge carriers in p-type and in n-type semiconductors?',
      'How did the width of the depletion layer change in forward and in reverse bias? Why?',
      'Why is the forward current very small up to $0.5$–$0.6$ V and then rises sharply?',
      'Where is the one-way conduction of a p–n junction used?',
    ],
  },
};

const W = 900, H = 460, J = 450, X0 = 90, X1 = 810, YT = 60, YB = 190;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'p және n облыстары, кемтіктер мен электрондар, жапқыш қабат, ток көзі және вольт-амперлік сипаттама', U: 'Кернеу U', V: 'В', fwd: 'Тура бағыт', rev: 'Кері бағыт', zero: 'Кернеу жоқ', dep: 'Жапқыш қабат', holes: 'кемтіктер', elec: 'электрондар', w: 'Ені', col: { n: '№', U: 'U, В', d: 'Бағыт', w: 'Жапқыш қабат, мкм', I: 'I', b: 'Тосқауыл, В' }, chart: 'p-n ауысудың вольт-амперлік сипаттамасы', mA: 'мА', uA: 'мкА', nA: 'нА', um: 'мкм', rec: 'Жазылды.' },
      { scene: 'p and n regions, holes and electrons, the depletion layer, a supply and the current–voltage curve', U: 'Voltage U', V: 'V', fwd: 'Forward bias', rev: 'Reverse bias', zero: 'No voltage', dep: 'Depletion layer', holes: 'holes', elec: 'electrons', w: 'Width', col: { n: 'No.', U: 'U, V', d: 'Bias', w: 'Depletion layer, µm', I: 'I', b: 'Barrier, V' }, chart: 'Current–voltage curve of a p–n junction', mA: 'mA', uA: 'µA', nA: 'nA', um: 'µm', rec: 'Recorded.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let U = 0;
    const amps = (I: number) => {
      const a = Math.abs(I);
      return a >= 1e-4 ? `${c.n(I * 1e3, 2)} ${S.mA}` : a >= 1e-7 ? `${c.n(I * 1e6, 2)} ${S.uA}` : `${c.n(I * 1e9, 2)} ${S.nA}`;
    };
    const dir = () => (U > 0 ? S.fwd : U < 0 ? S.rev : S.zero);
    const uS = c.slider({ label: S.U, unit: S.V, min: -3, max: 0.8, step: 0.05, value: 0, digits: 2, onInput: (v) => { U = v; } });
    type Row = { U: number; I: number };
    const pts = { name: '', color: D.red, points: [] as [number, number][], dots: true };
    const recB = c.button(c.w.record, () => {
      const I = current(U);
      table.add({ U, I });
      pts.points.push([U, I * 1e3]); chart.draw();
      c.msg.say(`${S.rec} U = ${c.n(U, 2)} ${S.V}, I = ${amps(I)}`);
      c.result({ U, I_A: I, width_um: width(U) });
    }, 'pri');
    c.panel(c.group('', uS.el), c.group('', c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 2) },
      { head: S.col.d, cell: (r) => (r.U > 0 ? S.fwd : r.U < 0 ? S.rev : S.zero) },
      { head: S.col.w, cell: (r) => c.n(width(r.U), 2) },
      { head: S.col.b, cell: (r) => c.n(barrier(r.U), 2) },
      { head: S.col.I, cell: (r) => amps(current(r.U)) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), x: [-3, 0.8], y: [-5, 60] });
    chart.add(pts);

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const holes = Array.from({ length: 34 }, () => ({ x: rnd(X0 + 8, J - 70), y: rnd(YT + 10, YB - 10) }));
    const elecs = Array.from({ length: 34 }, () => ({ x: rnd(J + 70, X1 - 8), y: rnd(YT + 10, YB - 10) }));
    c.loop((dt) => {
      const I = current(U), wpx = (60 * width(U)) / W0, f = kit.clamp(I / 0.02, 0, 1);
      st.begin();
      kit.box(ctx, 14, 14, 872, 432, '#fff', D.rule, 8);
      kit.box(ctx, X0, YT, J - X0, YB - YT, '#fdeeee', D.line, 0);
      kit.box(ctx, J, YT, X1 - J, YB - YT, '#eef2fd', D.line, 0);
      ctx.fillStyle = 'rgba(160,160,170,0.25)'; ctx.fillRect(J - wpx, YT, 2 * wpx, YB - YT);
      kit.line(ctx, J, YT, J, YB, D.mute, 1, [4, 4]);
      kit.txt(ctx, 'p', X0 + 24, YT - 18, { size: 20, weight: 700, color: D.red });
      kit.txt(ctx, 'n', X1 - 24, YT - 18, { size: 20, weight: 700, color: D.ac });
      kit.txt(ctx, `${S.dep}: ${c.n(width(U), 2)} ${S.um}`, J, YT - 18, { size: 12, weight: 600 });
      // fixed ions in the depletion layer
      const n = Math.max(1, Math.round(wpx / 14));
      for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
        const y = YT + 22 + j * 30;
        kit.txt(ctx, '−', J - 7 - i * 14, y, { size: 14, weight: 700, color: D.red });
        kit.txt(ctx, '+', J + 7 + i * 14, y, { size: 13, weight: 700, color: D.ac });
      }
      if (wpx > 20) kit.arrow(ctx, J + wpx - 6, YB - 10, J - wpx + 6, YB - 10, D.green, 1.6, 7);
      // carriers
      const v = 30 + 200 * f;
      for (const h of holes) {
        if (f > 0.002) { h.x += v * dt; if (h.x > J + 40) { h.x = X0 + 6; h.y = rnd(YT + 10, YB - 10); } }
        else { h.x += rnd(-20, 20) * dt; h.x = kit.clamp(h.x, X0 + 6, J - wpx - 6); }
        kit.circle(ctx, h.x, h.y, 4.5, '#fff', D.red, 1.6);
      }
      for (const e of elecs) {
        if (f > 0.002) { e.x -= v * dt; if (e.x < J - 40) { e.x = X1 - 6; e.y = rnd(YT + 10, YB - 10); } }
        else { e.x += rnd(-20, 20) * dt; e.x = kit.clamp(e.x, J + wpx + 6, X1 - 6); }
        kit.circle(ctx, e.x, e.y, 3.5, D.ac, null);
      }
      kit.circle(ctx, X0 + 10, YB + 18, 4.5, '#fff', D.red, 1.6); kit.txt(ctx, S.holes, X0 + 20, YB + 18, { size: 11, align: 'left', color: D.mute });
      kit.circle(ctx, X1 - 90, YB + 18, 3.5, D.ac, null); kit.txt(ctx, S.elec, X1 - 80, YB + 18, { size: 11, align: 'left', color: D.mute });
      // circuit
      const fw = U >= 0;
      B.wire(ctx, [[X0, 125], [50, 125], [50, 260], [400, 260]]);
      B.wire(ctx, [[X1, 125], [850, 125], [850, 260], [500, 260]]);
      B.cell(ctx, 400, 260, 500, 260, { plusFirst: fw, label: `${c.n(Math.abs(U), 2)} ${S.V}`, side: 1 });
      kit.txt(ctx, dir(), J, 238, { size: 13, weight: 600, color: U > 0 ? D.green : U < 0 ? D.red : D.mute });
      M.readout(ctx, 60, 320, 150, 'U', `${c.n(U, 2)} ${S.V}`);
      M.readout(ctx, 230, 320, 150, 'I', amps(I));
      // live curve
      const curve: [number, number][] = [];
      for (let u = -3; u <= 0.8001; u += 0.02) curve.push([u, current(u) * 1e3]);
      const g = M.plot(ctx, { x: 470, y: 318, w: 370, h: 94, xr: [-3, 0.8], yr: [-5, 60], xStep: 1, yStep: 20, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), fmt: (x) => kit.numShort(x, 1, c.lang), lines: [{ pts: curve, color: '#c9ccd3', width: 1.5 }] });
      kit.circle(ctx, g.X(U), g.Y(Math.min(I * 1e3, 60)), 5, D.red, null);
    });
    c.msg.say(c.t('Кернеуді өзгертіп, жапқыш қабат пен тасушылардың қозғалысын бақылаңыз.', 'Change the voltage and watch the depletion layer and the carriers.'));
  },
});
