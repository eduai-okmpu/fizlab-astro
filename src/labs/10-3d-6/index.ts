/** 10.3D-6 The transistor as a switch and an amplifier: base and collector currents of an n–p–n transistor, β = I_C/I_B. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import * as M from '../_lib/D-mech';
import * as Q from '../_lib/QA-J';
import { VCC, RB, RC, BETAS, baseCurrent, collectorCurrent, iSat, uce, mode, gain, gainFit } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'n-p-n транзистордың база тогы мен коллектор тогын өлшеп, ток бойынша күшейту коэффициентін анықтау және транзистордың кілт ретінде жұмысын зерттеу.',
    equipment: ['n-p-n кремний транзисторы', 'Реттелетін ток көзі ($0$…$3$ В) және $9$ В батарея', 'Резисторлар: $47$ кОм (база) және $1$ кОм (коллектор), жарықдиод', 'Микроамперметр ($0$…$50$ мкА), миллиамперметр ($0$…$10$ мА)'],
    theory: [
      'Транзистор — үш облысты жартылай өткізгіш аспап: эмиттер, база және коллектор. n-p-n транзисторда база — жіңішке p-облыс. Эмиттер ауысуы тура бағытта, коллектор ауысуы кері бағытта қосылады.',
      'База-эмиттер кернеуі $≈ 0,7$ В-тан аз болса, база тогы жоқ, транзистор жабық (кілт ажыратылған). Кернеу артқанда эмиттерден базаға келген электрондардың көбі жіңішке базадан өтіп, коллекторға жетеді.',
      'Белсенді режимде аз база тогы әлдеқайда үлкен коллектор тогын басқарады: $$I_К = β I_Б$$ мұндағы $β$ — ток бойынша күшейту коэффициенті (әдетте $50$–$300$).',
      'Коллектор тогы жүктеме шектейтін ең үлкен мәнге жеткенде транзистор қаныққан күйге көшеді (кілт тұйықталған): $$I_К = {U - U_"жд" - 0,2 "В"}/{R_К}$$ мұндағы $U = 9$ В — батарея кернеуі, $U_"жд" ≈ 1,8$ В — жанып тұрған жарықдиодтағы кернеу. Бұл кезде база тогын арттырғанмен коллектор тогы өспейді.',
    ],
    steps: [
      'Транзисторды таңдап, кіріс кернеуін $0$-ден бастап біртіндеп арттырыңыз. Жарықдиодты бақылаңыз.',
      'Әр жолы микроамперметр мен миллиамперметр көрсетулерін ұлғайтқыштар арқылы оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз.',
      'Белсенді және қаныққан режимдерде $6$–$8$ нүкте алыңыз.',
      'Графиктің түзу бөлігінен $β = {I_К}/{I_Б}$ мәнін анықтаңыз. Басқа транзистормен қайталаңыз.',
    ],
    questions: [
      'Неге $0,7$ В-тан төмен кернеуде база тогы да, коллектор тогы да нөлге тең?',
      'Тәжірибеде $β$ неге тең болды? Барлық нүктелерде ол бірдей ме? Неге?',
      'Транзистор қай режимде кілт, қай режимде күшейткіш ретінде жұмыс істейді?',
      'Неге база тізбегіне үлкен кедергілі резистор қосылады?',
    ],
  },
  en: {
    aim: 'To measure the base and collector currents of an n–p–n transistor, find its current gain and study how the transistor works as a switch.',
    equipment: ['An n–p–n silicon transistor', 'An adjustable supply ($0$…$3$ V) and a $9$ V battery', 'Resistors: $47$ kΩ (base) and $1$ kΩ (collector), an LED', 'A microammeter ($0$…$50$ µA), a milliammeter ($0$…$10$ mA)'],
    theory: [
      'A transistor is a semiconductor device with three regions: the emitter, the base and the collector. In an n–p–n transistor the base is a thin p-region. The emitter junction is forward biased and the collector junction is reverse biased.',
      'While the base–emitter voltage is below $≈ 0.7$ V there is no base current and the transistor is off (the switch is open). As the voltage rises, most electrons that enter the base from the emitter cross the thin base and reach the collector.',
      'In the active region a small base current controls a much larger collector current: $$I_C = β I_B$$ where $β$ is the current gain (usually $50$–$300$).',
      'When the collector current reaches the largest value the load allows, the transistor saturates (the switch is closed): $$I_C = {U - U_"LED" - 0.2 "V"}/{R_C}$$ where $U = 9$ V is the battery voltage and $U_"LED" ≈ 1.8$ V is the voltage across the glowing LED. Then a larger base current no longer raises the collector current.',
    ],
    steps: [
      'Choose a transistor and raise the input voltage from $0$ step by step. Watch the LED.',
      'Each time read the microammeter and the milliammeter through the magnifiers, enter the readings and press “Record in the table”.',
      'Take $6$–$8$ points in the active and in the saturated region.',
      'Find $β = {I_C}/{I_B}$ from the straight part of the graph. Repeat with another transistor.',
    ],
    questions: [
      'Why are both the base and the collector current zero below $0.7$ V?',
      'What value of $β$ did you get? Is it the same at all points? Why?',
      'In which region does the transistor work as a switch, and in which as an amplifier?',
      'Why is a resistor of high resistance put in the base circuit?',
    ],
  },
};

const W = 900, H = 450;
const SA: B.Scale = { max: 50, minor: 1, major: 10, digits: 0 };
const SM: B.Scale = { max: 10, minor: 0.2, major: 2, digits: 0 };
const COLORS = ['#2f6fdf', '#d64535', '#2e9e5b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Транзисторлы кілт: кіріс көзі, микроамперметр, база резисторы, n-p-n транзистор, жарықдиод, миллиамперметр және 9 В батарея', tr: 'Транзистор', nm: (i: number) => `Транзистор №${i + 1}`, U: 'Кіріс кернеуі', V: 'В', uA: 'мкА', mA: 'мА', kOhm: 'кОм', ib: 'Микроамперметр көрсетуі', ic: 'Миллиамперметр көрсетуі', zoom: 'Ұлғайтқыш', modes: { off: 'Жабық (кілт ажыратылған)', active: 'Белсенді режим (күшейткіш)', sat: 'Қанығу (кілт тұйықталған)' }, need: 'Екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Қате. База тогы ${a} мкА, коллектор тогы ${b} мА.`, col: { n: '№', t: 'Транзистор', U: 'U, В', ib: 'База тогы, мкА', ic: 'Коллектор тогы, мА', b: 'β', ch: 'Тексеру' }, chart: 'Коллектор тогының база тогына тәуелділігі', fit: (n: string, b: string) => `${n}: белсенді режимдегі нүктелер бойынша β ≈ ${b}`, live: 'Коллектор тогы мен кіріс кернеуі', uce: 'Коллектор–эмиттер' },
      { scene: 'A transistor switch: input supply, microammeter, base resistor, n–p–n transistor, LED, milliammeter and a 9 V battery', tr: 'Transistor', nm: (i: number) => `Transistor No. ${i + 1}`, U: 'Input voltage', V: 'V', uA: 'µA', mA: 'mA', kOhm: 'kΩ', ib: 'Microammeter reading', ic: 'Milliammeter reading', zoom: 'Magnifier', modes: { off: 'Off (switch open)', active: 'Active region (amplifier)', sat: 'Saturation (switch closed)' }, need: 'Enter both readings.', ok: 'Correct!', bad: (a: string, b: string) => `Wrong. Base current ${a} µA, collector current ${b} mA.`, col: { n: 'No.', t: 'Transistor', U: 'U, V', ib: 'Base current, µA', ic: 'Collector current, mA', b: 'β', ch: 'Check' }, chart: 'Collector current against base current', fit: (n: string, b: string) => `${n}: from the active-region points β ≈ ${b}`, live: 'Collector current and input voltage', uce: 'Collector–emitter' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ti = 1, U = 0, sIb = 0, sIc = 0, ph1 = 0, ph2 = 0;
    const beta = () => BETAS[ti];
    const Ib = () => baseCurrent(U) * 1e6, Ic = () => collectorCurrent(U, beta()) * 1e3;
    const clear = () => { bE.clear(); cE.clear(); };
    const tS = c.select<string>({ label: S.tr, options: BETAS.map((_, i) => ({ value: String(i), text: S.nm(i) })), value: '1', onChange: (v) => { ti = Number(v); clear(); } });
    const uS = c.slider({ label: S.U, unit: S.V, min: 0, max: 3, step: 0.1, value: 0, digits: 1, onInput: (v) => { U = v; clear(); } });
    const bE = c.entry({ label: S.ib, unit: S.uA }), cE = c.entry({ label: S.ic, unit: S.mA });
    type Row = { t: number; U: number; ib: number; ic: number; ok: boolean };
    const series = new Map<number, kit.Series>();
    const note = c.note('');
    const recB = c.button(c.w.record, () => {
      const ib = bE.read(), ic = cE.read();
      if (ib === null || ic === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(ib, Ib(), SA.minor) && B.readOk(ic, Ic(), SM.minor);
      table.add({ t: ti, U, ib, ic, ok });
      if (!series.has(ti)) series.set(ti, chart.add({ name: S.nm(ti), color: COLORS[ti], points: [[0, 0]] }));
      const s = series.get(ti)!; s.points.push([ib, ic]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      const act = table.rows.filter((r) => r.t === ti && r.ib > 0 && r.ic < iSat() * 1e3 * 0.95).map((r) => [r.ib, r.ic / 1000 * 1e6] as [number, number]);
      if (act.length >= 2) note.set(S.fit(S.nm(ti), c.n(gainFit(act), 0)));
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(Ib(), SA.minor), 0), c.n(kit.toDivision(Ic(), SM.minor), 1)));
      c.result({ transistor: ti + 1, U, Ib_uA: ib, Ic_mA: ic });
    }, 'pri');
    c.panel(c.group('', tS.el, uS.el), c.group('', bE.el, cE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => String(r.t + 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.ib, cell: (r) => c.n(r.ib, 0) },
      { head: S.col.ic, cell: (r) => c.n(r.ic, 1) },
      { head: S.col.b, cell: (r) => (r.ib > 0 ? c.n(gain(r.ib, r.ic * 1000), 0) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('База тогы, мкА', 'Base current, µA'), yLabel: c.t('Коллектор тогы, мА', 'Collector current, mA'), x: [0, 50], y: [0, 10], legend: true });

    c.view3d(() => ({ beta: beta(), U, Ib: Ib(), Ic: Ic() }));
    c.loop((dt) => {
      const ib = Ib(), ic = Ic(), md = mode(U, beta());
      sIb += (ib - sIb) * Math.min(1, dt * 6); sIc += (ic - sIc) * Math.min(1, dt * 6);
      ph1 += (ib / SA.max) * 60 * dt; ph2 += (ic / SM.max) * 90 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 422, '#fff', D.rule, 8);
      if (ib > 0.5) B.flow(ctx, [[90, 300], [90, 270], [234, 270], [290, 270], [290, 400], [90, 400], [90, 370]], ph1);
      if (ic > 0.05) B.flow(ctx, [[400, 180], [400, 50], [290, 50], [290, 224], [290, 400], [400, 400], [400, 260]], ph2);
      // input circuit
      B.wire(ctx, [[90, 400], [90, 370]]);
      B.cell(ctx, 90, 370, 90, 300, { plusFirst: false, label: `${c.n(U, 1)} ${S.V}`, side: 1 });
      B.wire(ctx, [[90, 300], [90, 270], [104, 270]]);
      B.meterSym(ctx, 104, 270, 158, 270, S.uA);
      B.wire(ctx, [[158, 270], [166, 270]]);
      B.resistor(ctx, 166, 270, 226, 270, `${RB / 1000} ${S.kOhm}`, '#fff', -1);
      B.wire(ctx, [[226, 270], [234, 270]]);
      J.npnSym(ctx, 280, 270);
      B.wire(ctx, [[290, 316], [290, 400]]);
      // collector circuit
      B.wire(ctx, [[90, 400], [400, 400], [400, 260]]); B.node(ctx, 290, 400);
      B.cell(ctx, 400, 260, 400, 180, { plusFirst: false, label: `${VCC} ${S.V}`, side: 1 });
      B.wire(ctx, [[400, 180], [400, 50], [380, 50]]);
      B.meterSym(ctx, 380, 50, 320, 50, S.mA);
      B.wire(ctx, [[320, 50], [290, 50], [290, 64]]);
      B.resistor(ctx, 290, 64, 290, 124, `${RC / 1000} ${S.kOhm}`, '#fff', 1);
      B.wire(ctx, [[290, 124], [290, 140]]);
      J.ledSym(ctx, 290, 140, 290, 196, ic / (iSat() * 1e3));
      B.wire(ctx, [[290, 196], [290, 224]]);
      kit.txt(ctx, S.modes[md], 150, 170, { size: 12, weight: 600, color: md === 'off' ? D.mute : md === 'sat' ? D.green : D.ac });
      kit.txt(ctx, `${S.uce}: ${c.n(uce(U, beta()), 1)} ${S.V}`, 150, 194, { size: 12, color: D.mute });
      // meters
      Q.meterZ(ctx, B.METER_A, sIb, SA, { letter: S.uA, unit: S.uA, lang: c.lang }, [452, 200, 200, 80], S.zoom);
      Q.meterZ(ctx, B.METER_V, sIc, SM, { letter: S.mA, unit: S.mA, lang: c.lang }, [682, 200, 200, 80], S.zoom);
      // live curve I_C(U)
      const curve: [number, number][] = [];
      for (let u = 0; u <= 3.0001; u += 0.05) curve.push([u, collectorCurrent(u, beta()) * 1e3]);
      kit.txt(ctx, S.live, 670, 304, { size: 11, color: D.mute });
      const g = M.plot(ctx, { x: 500, y: 320, w: 350, h: 80, xr: [0, 3], yr: [0, 10], xStep: 0.5, yStep: 5, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), fmt: (x) => kit.numShort(x, 1, c.lang), lines: [{ pts: curve, color: '#c9ccd3', width: 1.5 }] });
      kit.circle(ctx, g.X(U), g.Y(ic), 5, D.red, null);
    });
    c.msg.say(c.t('Кіріс кернеуін біртіндеп арттырып, екі аспаптың көрсетуін жазыңыз.', 'Raise the input voltage step by step and record both meter readings.'));
  },
});
