/** 10.3D-1 Current–voltage curves of a lamp, a resistor and a diode: forward and reverse connection, I(U) graphs. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import * as Q from '../_lib/QA-J';
import { type Elem, current, staticR, uMax, R_RES, LAMP } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Резистордың, қыздыру шамының және жартылай өткізгішті диодтың вольт-амперлік сипаттамаларын тәжірибе жүзінде алып, оларды салыстыру.',
    equipment: ['Резистор ($20$ Ом)', 'Қыздыру шамы ($6$ В; $0,3$ А)', 'Кремний диоды', 'Ток көзі және потенциометр', 'Миллиамперметр ($0$–$100$ мА және $0$–$500$ мА)', 'Вольтметр ($0$–$1$ В және $0$–$6$ В)', 'Полярлықты ауыстырғыш'],
    theory: [
      'Вольт-амперлік сипаттама (ВАС) — элементтегі ток күшінің оған түсірілген кернеуге тәуелділігі $I(U)$.',
      'Металл резистордың кедергісі тұрақты, сондықтан оның ВАС-ы — координат басынан өтетін түзу: $I = U/R$.',
      'Шамның қылы қызған сайын оның кедергісі артады, сондықтан ВАС иіліп, жатыңқы бола береді. Шамның кедергісі $R = U/I$ кернеу өскен сайын артады.',
      'Диод токты бір бағытта ғана жақсы өткізеді. Тура жалғағанда ток $0,5$–$0,6$ В-тан кейін күрт өседі: $$I = I_0 (e^{{eU}/{nkT}} - 1)$$ Кері жалғағанда ток іс жүзінде нөлге тең.',
    ],
    steps: [
      'Элементті және полярлықты таңдаңыз. Потенциометр жүгірткісін жылжытып, кернеуді біртіндеп арттырыңыз.',
      'Әр жолы вольтметр мен миллиамперметр көрсетулерін (таңбасыз) енгізіп, кестеге жазыңыз. Кері жалғағанда кестеге теріс таңбамен жазылады.',
      'Әр элемент үшін тура және кері бағытта $5$–$7$ нүкте алыңыз. Диод үшін $0,4$–$0,8$ В аралығында нүктелерді жиірек алыңыз.',
      'Үш графикті салыстырыңыз. Кестеде $R = U/I$ есептеледі.',
    ],
    questions: [
      'Қай элементтің ВАС-ы түзу? Неге?',
      'Шамның кедергісі кернеу өскенде қалай өзгереді? Мұның себебі неде?',
      'Диодтың тура және кері бағыттағы кедергілерін салыстырыңыз. Диодты қайда қолданады?',
      'Диодқа $0,8$ В-тан көп тура кернеуді неге шектеусіз беруге болмайды?',
    ],
  },
  en: {
    aim: 'To obtain by experiment the current–voltage curves of a resistor, a filament lamp and a semiconductor diode, and to compare them.',
    equipment: ['A resistor ($20$ Ω)', 'A filament lamp ($6$ V, $0.3$ A)', 'A silicon diode', 'A power supply and a potentiometer', 'A milliammeter ($0$–$100$ mA and $0$–$500$ mA)', 'A voltmeter ($0$–$1$ V and $0$–$6$ V)', 'A polarity switch'],
    theory: [
      'The current–voltage characteristic of an element is how the current in it depends on the voltage across it, $I(U)$.',
      'A metal resistor has a fixed resistance, so its curve is a straight line through the origin: $I = U/R$.',
      'As the lamp filament heats up its resistance grows, so the curve bends and gets flatter. The resistance of the lamp $R = U/I$ rises with the voltage.',
      'A diode conducts well in one direction only. In forward bias the current rises sharply above $0.5$–$0.6$ V: $$I = I_0 (e^{{eU}/{nkT}} - 1)$$ In reverse bias the current is practically zero.',
    ],
    steps: [
      'Choose the element and the polarity. Move the potentiometer slider to raise the voltage step by step.',
      'Each time enter the voltmeter and milliammeter readings (without a sign) and record them. In reverse they are recorded with a minus sign.',
      'Take $5$–$7$ points for each element in both directions. For the diode take points closer together between $0.4$ and $0.8$ V.',
      'Compare the three graphs. The table works out $R = U/I$.',
    ],
    questions: [
      'Which element has a straight-line characteristic? Why?',
      'How does the resistance of the lamp change as the voltage rises? What causes this?',
      'Compare the forward and reverse resistance of the diode. What are diodes used for?',
      'Why must the forward voltage on the diode not be raised much above $0.8$ V without a limit?',
    ],
  },
};

const W = 900, H = 450;
const COLORS: Record<Elem, string> = { resistor: '#2f6fdf', lamp: '#d9822b', diode: '#d64535' };
const sV = (e: Elem, fwd: boolean): B.Scale => (e === 'diode' && fwd ? { max: 1, minor: 0.02, major: 0.2 } : { max: 6, minor: 0.2, major: 1 });
const sA = (e: Elem): B.Scale => (e === 'diode' ? { max: 100, minor: 2, major: 20 } : { max: 500, minor: 10, major: 100 });

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Потенциометр, зерттелетін элемент, миллиамперметр және вольтметр', el: 'Элемент', names: { resistor: 'Резистор', lamp: 'Шам', diode: 'Диод' } as Record<Elem, string>, pol: 'Полярлық', fwd: 'Тура', rev: 'Кері', k: 'Жүгірткінің орны', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', U: 'Вольтметр көрсетуі U', I: 'Миллиамперметр көрсетуі I', V: 'В', mA: 'мА', zoom: 'Ұлғайтқыш', need: 'Кілтті тұйықтап, екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} мА.`, col: { n: '№', e: 'Элемент', U: 'U, В', I: 'I, мА', R: 'R = U/I, Ом', ch: 'Тексеру' }, chart: 'Вольт-амперлік сипаттамалар', ohm: 'Ом', pot: 'Потенциометр' },
      { scene: 'A potentiometer, the element under test, a milliammeter and a voltmeter', el: 'Element', names: { resistor: 'Resistor', lamp: 'Lamp', diode: 'Diode' } as Record<Elem, string>, pol: 'Polarity', fwd: 'Forward', rev: 'Reverse', k: 'Slider position', on: 'Close the switch', off: 'Open the switch', U: 'Voltmeter reading U', I: 'Milliammeter reading I', V: 'V', mA: 'mA', zoom: 'Magnifier', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} mA.`, col: { n: 'No.', e: 'Element', U: 'U, V', I: 'I, mA', R: 'R = U/I, Ω', ch: 'Check' }, chart: 'Current–voltage characteristics', ohm: 'Ω', pot: 'Potentiometer' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let el: Elem = 'lamp', fwd = true, k = 0.5, closed = false, shownI = 0, shownU = 0, phase = 0;
    const Umag = () => (closed ? k * uMax(el, fwd) : 0);
    const Us = () => (fwd ? 1 : -1) * Umag();
    const ImA = () => current(el, Us()) * 1000;
    const clear = () => { uE.clear(); iE.clear(); };
    const eS = c.select<Elem>({ label: S.el, options: (['lamp', 'resistor', 'diode'] as Elem[]).map((v) => ({ value: v, text: S.names[v] })), value: el, onChange: (v) => { el = v; clear(); } });
    const pS = c.select<string>({ label: S.pol, options: [{ value: 'f', text: S.fwd }, { value: 'r', text: S.rev }], value: 'f', onChange: (v) => { fwd = v === 'f'; clear(); } });
    const kS = c.slider({ label: S.k, unit: '%', min: 0, max: 100, step: 5, value: 50, onInput: (v) => { k = v / 100; clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const uE = c.entry({ label: S.U, unit: S.V }), iE = c.entry({ label: S.I, unit: S.mA });
    type Row = { el: Elem; U: number; I: number; ok: boolean };
    const series = new Map<Elem, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed) { c.msg.say(S.need); return; }
      const sv = sV(el, fwd), sa = sA(el), ok = B.readOk(u, Umag(), sv.minor) && B.readOk(i, Math.abs(ImA()), sa.minor);
      const sg = fwd ? 1 : -1;
      table.add({ el, U: sg * u, I: sg * i, ok });
      if (!series.has(el)) series.set(el, chart.add({ name: S.names[el], color: COLORS[el], points: [[0, 0]] }));
      const s = series.get(el)!; s.points.push([sg * u, sg * i]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(Umag(), sv.minor), 2), c.n(kit.toDivision(Math.abs(ImA()), sa.minor), 0)));
      c.result({ element: el, U: sg * u, I_mA: sg * i });
    }, 'pri');
    c.panel(c.group('', eS.el, pS.el, kS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB)));
    const rCell = (r: Row) => { const R = staticR(r.U, r.I / 1000); return Number.isFinite(R) ? c.n(R, R < 100 ? 1 : 0) : '∞'; };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.e, cell: (r) => S.names[r.el] },
      { head: S.col.U, cell: (r) => c.n(r.U, 2) },
      { head: S.col.I, cell: (r) => c.n(r.I, 0) },
      { head: S.col.R, cell: rCell },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), x: [-6, 6], y: [-300, 300], legend: true });

    c.view3d(() => ({ el, fwd, closed, U: Us(), I: ImA() }));
    c.loop((dt) => {
      const sa = sA(el), sv = sV(el, fwd);
      const Ia = Math.abs(ImA());
      shownI += (Ia - shownI) * Math.min(1, dt * 6); shownU += (Umag() - shownU) * Math.min(1, dt * 6);
      phase += Math.min(Ia / sa.max, 1) * 80 * dt * (fwd ? 1 : -1);
      st.begin();
      kit.box(ctx, 14, 14, 424, 422, '#fff', D.rule, 8);
      const wy = 187 - 44 * k;
      if (closed && Ia > 0.5) B.flow(ctx, [[170, wy], [200, wy], [200, 100], [330, 100], [330, 270], [130, 270]], phase);
      B.cell(ctx, 50, 270, 50, 60, { plusFirst: false });
      kit.txt(ctx, `6 ${S.V}`, 62, 196, { size: 13, align: 'left' });
      B.key(ctx, 50, 60, 130, 60, closed, 'K');
      B.resistor(ctx, 130, 60, 130, 270);
      kit.arrow(ctx, 172, wy, 142, wy, D.ink, 1.8, 8);
      B.wire(ctx, [[170, wy], [200, wy], [200, 100], [222, 100]]); B.meterSym(ctx, 222, 100, 282, 100, 'mA'); B.wire(ctx, [[282, 100], [330, 100]]);
      if (el === 'resistor') B.resistor(ctx, 330, 100, 330, 270, `${R_RES} ${S.ohm}`, '#fff', 1);
      else if (el === 'lamp') B.lamp(ctx, 330, 100, 330, 270, Math.abs(current('lamp', Us()) * Us()) / (LAMP.U * LAMP.I), `${LAMP.U} ${S.V}`, 1);
      else J.diodeSym(ctx, 330, fwd ? 100 : 270, 330, fwd ? 270 : 100, 'VD', fwd ? 1 : -1);
      B.wire(ctx, [[330, 130], [390, 130], [390, 155]]); B.meterSym(ctx, 390, 155, 390, 215, 'V'); B.wire(ctx, [[390, 215], [390, 240], [330, 240]]);
      B.node(ctx, 330, 130); B.node(ctx, 330, 240);
      B.wire(ctx, [[330, 270], [50, 270]]); B.node(ctx, 130, 270);
      kit.txt(ctx, `${S.names[el]} · ${S.pol}: ${(fwd ? S.fwd : S.rev).toLowerCase()}`, 226, 306, { size: 14, weight: 600, color: COLORS[el] });
      kit.txt(ctx, `U = 0…${c.n(uMax(el, fwd), 1)} ${S.V}`, 226, 328, { size: 12, color: D.mute });
      B.rheostatPic(ctx, 90, 384, 270, k, S.pot);
      Q.meterPairZ(ctx, c.lang, shownI, sa, shownU, sv, { aLetter: 'mA', aUnit: S.mA, zoom: S.zoom });
      const ym = el === 'diode' ? 100 : 400;
      Q.miniPlot(ctx, { x: 520, y: 318, w: 340, h: 92, xr: el === 'diode' ? [-6, 1] : [-6, 6], yr: [-ym, ym], xStep: el === 'diode' ? 1 : 2, yStep: ym / 2, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), lang: c.lang, title: `${S.names[el]}: I(U)`, sets: [{ pts: (series.get(el)?.points ?? []).slice(1), color: COLORS[el] }] });
    });
    c.msg.say(c.t('Элементті таңдап, кілтті тұйықтаңыз және кернеуді біртіндеп арттырыңыз.', 'Choose an element, close the switch and raise the voltage step by step.'));
  },
});
