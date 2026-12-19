/** 11.1B-4 R, L and C in an AC circuit: switch in a resistor, a coil or a capacitor, change the frequency, read the current and find each element's resistance to AC; watch the phase on a scope. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { meter, meterSym, needleSpot, wire, resistor, readOk } from '../_lib/B-circuit';
import { scopeScreen, scopeTrace, inductor } from '../_lib/K-mag';
import { cap } from '../_lib/P-ac';
import { U, R, LH, CF, RCOIL, ELEMENTS, RANGES, type Element, xL, xC, impedance, current, phase, fromReadings } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Айнымалы ток тізбегіндегі резистордың, катушканың және конденсатордың кедергісінің жиілікке тәуелділігін зерттеу, ток пен кернеу арасындағы фазалар ығысуын бақылау.',
    equipment: ['Дыбыс генераторы ($U = 5$ В, $50$–$1000$ Гц)', 'Резистор ($R = 100$ Ом)', 'Катушка ($L = 0,2$ Гн, орамасының кедергісі $8$ Ом)', 'Конденсатор ($C = 2$ мкФ)', 'Айнымалы ток миллиамперметрі, ауыстырып-қосқыш, екі сәулелі осциллограф'],
    theory: [
      'Резистордың кедергісі (активті кедергі) жиілікке тәуелді емес, ток пен кернеу фазалас өзгереді: $I = U/R$.',
      'Катушканың индуктивтік кедергісі жиілікке тура пропорционал: $$X_L = 2πνL$$ Катушкадағы ток кернеуден фаза бойынша $π/2$-ге қалып қояды.',
      'Конденсатордың сыйымдылық кедергісі жиілікке кері пропорционал: $$X_C = 1/{2πνC}$$ Конденсатордағы ток кернеуден фаза бойынша $π/2$-ге озады.',
      'Кез келген элемент үшін кедергіні әсерлік кернеу мен токтан табамыз: $X = U/I$.',
    ],
    steps: [
      'Ауыстырып-қосқышпен резисторды қосыңыз. Жиілікті $50$ Гц-тен $1000$ Гц-ке дейін өзгертіп, әр жолы токты $I$ миллиамперметрден оқып, кестеге жазыңыз.',
      'Катушканы, содан кейін конденсаторды қосып, өлшеулерді қайталаңыз. Тілше шкаладан шықса, үлкенірек шекті таңдаңыз.',
      'Кестедегі $X = U/I$ мәндерін есептелген $X_L$, $X_C$ мәндерімен салыстырыңыз. $X(ν)$ графиктерін талдаңыз.',
      'Осциллографтан әр элемент үшін ток (қызыл) пен кернеудің (жасыл) фазалар ығысуын анықтаңыз.',
    ],
    questions: [
      'Үш элементтің қайсысының кедергісі жиілікке тәуелді емес? Қайсысы жиілік артқанда артады, қайсысы кемиді?',
      'Неліктен катушка тұрақты токты еркін өткізеді, ал жоғары жиілікті токты нашар өткізеді?',
      'Конденсатор арқылы тұрақты ток өтпейді. Ал айнымалы ток неге өтеді?',
      'Қандай жиілікте катушка мен конденсатордың кедергілері тең болады? Оны $1/{2π√{LC}}$ мәнімен салыстырыңыз.',
    ],
  },
  en: {
    aim: 'To study how the resistance of a resistor, a coil and a capacitor to alternating current depends on frequency, and to see the phase shift between current and voltage.',
    equipment: ['A signal generator ($U = 5$ V, $50$–$1000$ Hz)', 'A resistor ($R = 100$ Ω)', 'A coil ($L = 0.2$ H, winding resistance $8$ Ω)', 'A capacitor ($C = 2$ µF)', 'An AC milliammeter, a selector switch and a two-channel oscilloscope'],
    theory: [
      'The resistance of a resistor does not depend on frequency, and the current is in phase with the voltage: $I = U/R$.',
      'The inductive reactance of a coil is proportional to frequency: $$X_L = 2πfL$$ The current in a coil lags behind the voltage by $π/2$.',
      'The capacitive reactance is inversely proportional to frequency: $$X_C = 1/{2πfC}$$ The current through a capacitor leads the voltage by $π/2$.',
      'For any element the resistance to AC is found from the rms voltage and current: $X = U/I$.',
    ],
    steps: [
      'Switch in the resistor. Change the frequency from $50$ Hz to $1000$ Hz; each time read the current $I$ on the milliammeter and record it.',
      'Switch in the coil, then the capacitor, and repeat. If the needle goes off the scale, choose a larger range.',
      'Compare the values $X = U/I$ in the table with the calculated $X_L$ and $X_C$. Study the graphs of $X(f)$.',
      'On the oscilloscope find, for each element, the phase shift between the current (red) and the voltage (green).',
    ],
    questions: [
      'Which of the three elements has a resistance that does not depend on frequency? Which one grows with frequency, and which one falls?',
      'Why does a coil pass direct current easily but high-frequency current poorly?',
      'Direct current cannot flow through a capacitor. Why can alternating current?',
      'At what frequency are the reactances of the coil and the capacitor equal? Compare it with $1/{2π√{LC}}$.',
    ],
  },
};

const W = 900, H = 460;
const MA = { x: 650, y: 20, w: 220, h: 170 };
const ZOOM: [number, number, number, number] = [650, 200, 220, 84];
const SC = { x: 250, y: 296, w: 360, h: 130, nx: 8, ny: 4 };
const BR: Record<Element, number> = { R: 50, L: 110, C: 170 };
const COLORS: Record<Element, string> = { R: '#2f6fdf', L: '#d9822b', C: '#2b8a3e' };
type Row = { el: Element; f: number; I: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Дыбыс генераторы, миллиамперметр, ауыстырып-қосқыш, резистор, катушка, конденсатор және осциллограф', f: 'Генератор жиілігі ν', el: 'Қосылған элемент', els: ['Резистор R', 'Катушка L', 'Конденсатор C'], rg: 'Миллиамперметр шегі', I: 'Ток күші I', need: 'Ток күшін миллиампермен енгізіңіз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} мА.`, gen: 'Дыбыс генераторы', zoom: 'Ұлғайтқыш', scope: 'u (жасыл), i (қызыл)', ph: ['фазалас', 'ток қалып қояды', 'ток озады'], col: { n: '№', el: 'Элемент', f: 'ν, Гц', I: 'I, мА', X: 'X = U/I, Ом', Xt: 'Есептелген X, Ом', ch: 'Тексеру' }, chart: 'Элементтердің кедергісінің жиілікке тәуелділігі' },
      { scene: 'A signal generator, a milliammeter, a selector switch, a resistor, a coil, a capacitor and an oscilloscope', f: 'Generator frequency f', el: 'Element switched in', els: ['Resistor R', 'Coil L', 'Capacitor C'], rg: 'Milliammeter range', I: 'Current I', need: 'Enter the current in milliamperes.', over: 'The needle is off the scale: choose a larger range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} mA.`, gen: 'Signal generator', zoom: 'Magnifier', scope: 'u (green), i (red)', ph: ['in phase', 'current lags', 'current leads'], col: { n: 'No.', el: 'Element', f: 'f, Hz', I: 'I, mA', X: 'X = U/I, Ω', Xt: 'Calculated X, Ω', ch: 'Check' }, chart: 'Resistance of the elements to AC against frequency' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, hz = L.u('Hz', c.lang), mA = L.u('mA', c.lang), om = L.u('Ohm', c.lang), V = L.u('V', c.lang);
    let f = 200, el: Element = 'R', ri = 2, sw = BR.R;
    const Inow = () => current(el, f) * 1000;
    const fS = c.slider({ label: S.f, unit: hz, min: 50, max: 1000, step: 50, value: f, onInput: (v) => { f = v; iE.clear(); } });
    const eSel = c.select<Element>({ label: S.el, options: ELEMENTS.map((q, i) => ({ value: q, text: S.els[i] })), value: 'R', onChange: (v) => { el = v; iE.clear(); } });
    const rgSel = c.select<string>({ label: S.rg, options: RANGES.map((q, i) => ({ value: String(i), text: `${q.max} ${mA}` })), value: '2', onChange: (v) => { ri = Number(v); } });
    const iE = c.entry({ label: S.I, unit: mA });
    const recB = c.button(c.w.record, () => {
      const I = Inow(), rg = RANGES[ri];
      if (I > rg.max * 1.02) { c.msg.say(S.over); return; }
      const a = iE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const ok = readOk(a, I, rg.minor);
      table.add({ el, f, I: a, ok });
      pts[el].points.push([f, fromReadings(U, a / 1000)]); pts[el].points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(I, 1)));
      c.result({ element: el, f_Hz: f, I_mA: a, X_ohm: fromReadings(U, a / 1000), X_calc_ohm: impedance(el, f) });
    }, 'pri');
    c.panel(c.group('', fS.el, eSel.el), c.group('', rgSel.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.el, cell: (r) => r.el },
      { head: S.col.f, cell: (r) => String(r.f) },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.X, cell: (r) => c.n(fromReadings(U, r.I / 1000), 0) },
      { head: S.col.Xt, cell: (r) => c.n(r.el === 'R' ? R : r.el === 'L' ? xL(r.f) : xC(r.f), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ν, Гц', 'f, Hz'), yLabel: c.t('X, Ом', 'X, Ω'), x: [0, 1000], y: [0, 1700], legend: true });
    const pts = Object.fromEntries(ELEMENTS.map((q, i) => [q, chart.add({ name: S.els[i], color: COLORS[q], points: [], dots: true })])) as Record<Element, kit.Series>;

    c.loop((dt, t) => {
      const I = Inow(), rg = RANGES[ri], shown = Math.min(I, rg.max * 1.05), phi = phase(el, f);
      sw += (BR[el] - sw) * Math.min(1, dt * 8);
      st.begin();
      L.generator(ctx, 20, 40, 170, S.gen, String(f), hz, f / 200);
      kit.txt(ctx, `U = ${U} ${V}`, 105, 166, { size: 12, color: D.mute });
      // circuit: generator → milliammeter → switch → one of three branches → back
      wire(ctx, [[170, 124], [200, 124], [200, 110], [220, 110]]);
      meterSym(ctx, 220, 110, 320, 110, 'mA', true, true);
      wire(ctx, [[320, 110], [380, 110]]);
      kit.circle(ctx, 380, 110, 4, D.ink, null);
      kit.line(ctx, 380, 110, 430, sw, D.ink, 2.5);
      for (const q of ELEMENTS) {
        const y = BR[q], on = q === el;
        kit.circle(ctx, 432, y, 4, on ? D.red : '#fff', D.ink, 1.4);
        if (q === 'R') resistor(ctx, 436, y, 600, y, `R = ${R} ${om}`, '#fff', -1);
        else if (q === 'L') { inductor(ctx, 436, 600, y, false, 4); kit.txt(ctx, `L = ${c.n(LH, 1)} ${L.u('H', c.lang)}`, 518, y - 22, { size: 12 }); }
        else L.capacitor(ctx, 436, y, 600, y, `C = ${c.n(CF * 1e6, 0)} ${L.u('uF', c.lang)}`);
      }
      wire(ctx, [[600, BR.R], [600, 240], [144, 240], [144, 124]]);
      kit.circle(ctx, 600, BR.L, 3.5, D.ink, null); kit.circle(ctx, 600, BR.C, 3.5, D.ink, null);
      // a moving pulse of current on the bottom wire, as fast as the current is large
      const g = Math.min(1, I / 80) * (0.5 + 0.5 * Math.sin(2 * Math.PI * t));
      if (g > 0.03) wire(ctx, [[560, 240], [200, 240]], `rgba(214,69,53,${(0.6 * g).toFixed(2)})`, 4);
      // milliammeter and its magnifier
      const pic = () => meter(ctx, MA, shown, rg, { letter: 'mA', unit: mA, lang: c.lang, title: '~' });
      pic();
      kit.inset(ctx, needleSpot(MA, shown, rg), ZOOM, pic, S.zoom);
      // phasor diagram: U along the rotating vector, I shifted by φ
      const wt = 0.8 * t;
      kit.circle(ctx, 120, 370, 70, '#f8f9fa', D.rule, 1);
      L.phasor(ctx, 120, 370, 62, wt, D.green, 'U');
      L.phasor(ctx, 120, 370, 46, wt + phi, D.red, 'I');
      cap(ctx, Math.abs(phi) < 0.1 ? S.ph[0] : phi < 0 ? S.ph[1] : S.ph[2], 120, 452, D.ink, 12, 600);
      // oscilloscope: two periods of u(t) and i(t)
      scopeScreen(ctx, SC, S.scope);
      scopeTrace(ctx, SC, (u) => 1.6 * Math.sin(4 * Math.PI * u), '#2b8a3e');
      scopeTrace(ctx, SC, (u) => 1.1 * Math.sin(4 * Math.PI * u + phi), D.red);
      kit.txt(ctx, `φ = ${c.n((phi * 180) / Math.PI, 0)}°`, 760, 310, { size: 14, weight: 600 });
      if (el === 'L') kit.txt(ctx, `${c.t('орама', 'winding')}: r = ${RCOIL} ${om}`, 760, 334, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Элементті таңдап, жиілікті өзгерте отырып, ток күшін миллиамперметрден оқып жазыңыз.', 'Choose an element, change the frequency and each time read the current on the milliammeter and record it.'));
  },
});
