/** 11.1B-1 Resonance in an LC circuit: a series R, L, C driven by a generator; read the current on a milliammeter against frequency and find the resonance. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { meterSym, needleSpot, wire, resistor, readOk } from '../_lib/B-circuit';
import { zoom, meterAC, acFlow } from '../_lib/QA-A';
import { inductor, lcd } from '../_lib/K-mag';
import { U, LH, RCOIL, CAPS, RES, RANGES, current, resonance, quality, uC, uL } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тербелмелі контурдағы еріксіз электр тербелістерін зерттеу: ток күшінің генератор жиілігіне тәуелділігін (резонанстық қисықты) алу, резонанстық жиілікті табу және оны Томсон формуласымен салыстыру.',
    equipment: ['Дыбыс генераторы ($U = 2$ В)', 'Катушка ($L = 25$ мГн, орамасының кедергісі $10$ Ом)', 'Конденсаторлар ($0,5$; $1$; $2$ мкФ)', 'Резисторлар ($10$; $30$; $60$ Ом)', 'Айнымалы ток миллиамперметрі, екі цифрлық вольтметр'],
    theory: [
      'Тізбектей жалғанған $R$, $L$, $C$ тізбегінің толық кедергісі: $$Z = √{R^2 + (X_L - X_C)^2}, X_L = 2πνL, X_C = 1/{2πνC}$$ Ток күші $I = U/Z$.',
      'Индуктивті және сыйымдылық кедергілер тең болғанда ($X_L = X_C$) толық кедергі ең кіші ($Z = R$), ал ток күші ең үлкен болады. Бұл — кернеулер резонансы. Резонанстық жиілік: $$ν_0 = 1/{2π√{LC}}$$',
      'Резонанс кезінде конденсатор мен катушкадағы кернеулер тең және генератор кернеуінен $Q$ есе үлкен болуы мүмкін: $$Q = 1/R √{L/C}$$ Кедергі $R$ неғұрлым аз болса, резонанстық қисық соғұрлым үшкір.',
    ],
    steps: [
      'Конденсаторды $C$ және резисторды $R$ таңдаңыз. Генератор жиілігін $200$ Гц-тен бастап біртіндеп арттырыңыз.',
      'Әр жиілікте «Миллиамперметр шегін» тілше шкаладан шықпайтындай етіп таңдаңыз. Ток күшін $I$ ұлғайтқыштан оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Резонанс маңында жиілікті жиірек өзгертіңіз.',
      'Графиктен ток ең үлкен болатын жиілікті $ν_0$ табыңыз. Оны $1/{2π√{LC}}$ мәнімен салыстырыңыз.',
      'Басқа кедергімен немесе басқа конденсатормен резонанстық қисықты қайта алыңыз. Резонанста $U_C$ мен $U_L$ вольтметрлерінің көрсетулерін генератор кернеуімен $U$ салыстырыңыз.',
    ],
    questions: [
      'Резонанстық жиілік қандай шамаларға тәуелді? Кедергіге тәуелді ме?',
      'Кедергі $R$ артқанда резонанстық қисық қалай өзгереді?',
      'Неліктен резонанс кезінде конденсатордағы кернеу генератор кернеуінен үлкен болады? Бұл неге қауіпті болуы мүмкін?',
      'Радиоқабылдағышты станцияға баптау резонансқа қалай негізделген?',
    ],
  },
  en: {
    aim: 'To study forced electrical oscillations in an LC circuit: get the dependence of the current on the generator frequency (the resonance curve), find the resonance frequency and compare it with Thomson’s formula.',
    equipment: ['A signal generator ($U = 2$ V)', 'A coil ($L = 25$ mH, winding resistance $10$ Ω)', 'Capacitors ($0.5$, $1$ and $2$ µF)', 'Resistors ($10$, $30$ and $60$ Ω)', 'An AC milliammeter and two digital voltmeters'],
    theory: [
      'The impedance of a series $R$, $L$, $C$ circuit is $$Z = √{R^2 + (X_L - X_C)^2}, X_L = 2πfL, X_C = 1/{2πfC}$$ The current is $I = U/Z$.',
      'When the inductive and capacitive reactances are equal ($X_L = X_C$), the impedance is smallest ($Z = R$) and the current is largest. This is voltage resonance. The resonance frequency is $$f_0 = 1/{2π√{LC}}$$',
      'At resonance the voltages on the capacitor and the coil are equal and can be $Q$ times larger than the generator voltage: $$Q = 1/R √{L/C}$$ The smaller the resistance $R$, the sharper the resonance curve.',
    ],
    steps: [
      'Choose the capacitor $C$ and the resistor $R$. Raise the generator frequency step by step, starting at $200$ Hz.',
      'At each frequency choose a "Milliammeter range" that keeps the needle on the scale. Read the current $I$ in the magnifier, enter it and press "Record in the table". Take smaller steps near the resonance.',
      'Find on the graph the frequency $f_0$ where the current is largest. Compare it with $1/{2π√{LC}}$.',
      'Take the resonance curve again with another resistor or another capacitor. At resonance compare the readings $U_C$ and $U_L$ of the voltmeters with the generator voltage $U$.',
    ],
    questions: [
      'What does the resonance frequency depend on? Does it depend on the resistance?',
      'How does the resonance curve change when the resistance $R$ is made larger?',
      'Why is the voltage on the capacitor larger than the generator voltage at resonance? Why can this be dangerous?',
      'How is tuning a radio to a station based on resonance?',
    ],
  },
};

const W = 900, H = 450;
const MA = { x: 676, y: 140, w: 204, h: 166 };
const ZOOM: [number, number, number, number] = [676, 336, 204, 80];
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e', '#7a4fc2', '#d9a400', '#0b7285', '#c2255c', '#5c940d', '#868e96'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Генератор, резистор, катушка, конденсатор және миллиамперметрден тұратын тізбек', f: 'Генератор жиілігі ν', C: 'Конденсатор C', R: 'Резистор R', rg: 'Миллиамперметр шегі', I: 'Ток күші I', need: 'Ток күшін миллиампермен енгізіңіз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} мА.`, gen: 'Дыбыс генераторы', zoom: 'Ұлғайтқыш', col: { n: '№', C: 'C, мкФ', R: 'R, Ом', f: 'ν, Гц', I: 'I, мА', f0: 'ν₀ = 1/(2π√LC), Гц', ch: 'Тексеру' }, chart: 'Резонанстық қисықтар: ток күшінің жиілікке тәуелділігі' },
      { scene: 'A circuit of a generator, a resistor, a coil, a capacitor and a milliammeter', f: 'Generator frequency f', C: 'Capacitor C', R: 'Resistor R', rg: 'Milliammeter range', I: 'Current I', need: 'Enter the current in milliamperes.', over: 'The needle is off the scale: choose a larger range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} mA.`, gen: 'Signal generator', zoom: 'Magnifier', col: { n: 'No.', C: 'C, µF', R: 'R, Ω', f: 'f, Hz', I: 'I, mA', f0: 'f₀ = 1/(2π√LC), Hz', ch: 'Check' }, chart: 'Resonance curves: current against frequency' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, hz = L.u('Hz', c.lang), mA = L.u('mA', c.lang), om = L.u('Ohm', c.lang), uF = L.u('uF', c.lang), V = L.u('V', c.lang);
    let f = 600, Ci = 1, R: number = RES[0], ri = 2;
    const Cf = () => CAPS[Ci];
    const Rt = () => R + RCOIL;
    const Inow = () => current(f, Rt(), LH, Cf()) * 1000;
    const fS = c.slider({ label: S.f, unit: hz, min: 200, max: 2500, step: 10, value: f, onInput: (v) => { f = v; iE.clear(); } });
    const cSel = c.select<string>({ label: S.C, options: CAPS.map((q, i) => ({ value: String(i), text: `${c.n(q * 1e6, 1)} ${uF}` })), value: '1', onChange: (v) => { Ci = Number(v); iE.clear(); } });
    const rSel = c.select<string>({ label: S.R, options: RES.map((q) => ({ value: String(q), text: `${q} ${om}` })), value: String(R), onChange: (v) => { R = Number(v); iE.clear(); } });
    const rgSel = c.select<string>({ label: S.rg, options: RANGES.map((q, i) => ({ value: String(i), text: `${q.max} ${mA}` })), value: '2', onChange: (v) => { ri = Number(v); } });
    const iE = c.entry({ label: S.I, unit: mA });
    const series = new Map<string, kit.Series>();
    type Row = { C: number; R: number; f: number; I: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const I = Inow(), rg = RANGES[ri];
      if (I > rg.max * 1.02) { c.msg.say(S.over); return; }
      const a = iE.read();
      if (a === null || a < 0) { c.msg.say(S.need); return; }
      const ok = readOk(a, I, rg.minor);
      table.add({ C: Cf(), R, f, I: a, ok });
      const key = `${Ci}-${R}`;
      if (!series.has(key)) series.set(key, chart.add({ name: `${c.n(Cf() * 1e6, 1)} ${uF}, ${R} ${om}`, color: COLORS[series.size % COLORS.length], points: [], dots: true }));
      const s = series.get(key)!; s.points.push([f, a]); s.points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(I, 1)));
      c.result({ C_uF: Cf() * 1e6, R_ohm: R, f_Hz: f, I_mA: a, f0_Hz: resonance(LH, Cf()) });
    }, 'pri');
    c.panel(c.group('', fS.el, cSel.el, rSel.el), c.group('', rgSel.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.C, cell: (r) => c.n(r.C * 1e6, 1) },
      { head: S.col.R, cell: (r) => String(r.R) },
      { head: S.col.f, cell: (r) => String(r.f) },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.f0, cell: (r) => c.n(resonance(LH, r.C), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ν, Гц', 'f, Hz'), yLabel: c.t('I, мА', 'I, mA'), x: [0, 2500], y: [0, 110], legend: true });

    const sub = (a: string, b: string, x: number, y: number) => { kit.txt(ctx, a, x, y, { size: 15, weight: 600, align: 'left' }); kit.txt(ctx, b, x + 11, y + 5, { size: 11, weight: 600, align: 'left' }); };
    c.view3d(() => ({ f, C: Cf(), R, I: Inow() }));
    c.loop((_dt, t) => {
      const I = Inow(), rg = RANGES[ri], shown = Math.min(I, rg.max * 1.05);
      st.begin();
      L.generator(ctx, 20, 150, 170, S.gen, String(f), hz, f / 400);
      kit.txt(ctx, `U = ${U} ${V} (~)`, 105, 280, { size: 12, color: D.mute });
      kit.txt(ctx, `Q ≈ ${c.n(quality(Rt(), LH, Cf()), 1)}`, 105, 302, { size: 12, color: D.mute });
      // the series circuit: R, L (with its voltmeter above), C (with its voltmeter on the right), milliammeter
      const yt = 96, yb = 384, xc = 560;
      wire(ctx, [[170, 234], [204, 234], [204, yt], [226, yt]]);
      resistor(ctx, 226, yt, 326, yt, `R = ${R} ${om}`, '#fff', -1);
      inductor(ctx, 326, 496, yt, true);
      kit.txt(ctx, `L = ${LH * 1000} ${L.u('mH', c.lang)}`, 411, yt + 24, { size: 13 });
      wire(ctx, [[496, yt], [xc, yt], [xc, 160]]);
      L.capacitor(ctx, xc, 160, xc, 280, '');
      kit.txt(ctx, `C = ${c.n(Cf() * 1e6, 1)} ${uF}`, xc - 30, 220, { size: 13, align: 'right' });
      wire(ctx, [[xc, 280], [xc, yb], [436, yb]]);
      meterSym(ctx, 336, yb, 436, yb, 'mA', true, false);
      wire(ctx, [[336, yb], [144, yb], [144, 234]]);
      // voltmeters across the coil and across the capacitor
      wire(ctx, [[341, yt], [341, 40]]); wire(ctx, [[481, yt], [481, 40]]);
      meterSym(ctx, 341, 40, 481, 40, 'V', true, true);
      for (const x of [341, 481]) kit.circle(ctx, x, yt, 3.5, D.ink, null);
      wire(ctx, [[xc, 150], [626, 150], [626, 180]]); wire(ctx, [[xc, 290], [626, 290], [626, 260]]);
      meterSym(ctx, 626, 180, 626, 260, 'V', true, true);
      for (const y of [150, 290]) kit.circle(ctx, xc, y, 3.5, D.ink, null);
      kit.line(ctx, 497, 36, 676, 50, 'rgba(29,43,216,0.35)', 1, [3, 3]);
      kit.line(ctx, 642, 222, 676, 104, 'rgba(29,43,216,0.35)', 1, [3, 3]);
      // alternating current: charges swing back and forth, further when the current is larger
      const amp = Math.min(11, (I / 100) * 11), ph = 2 * Math.PI * 0.9 * t;
      acFlow(ctx, [[204, 234], [204, yt], [226, yt]], ph, amp);
      acFlow(ctx, [[496, yt], [xc, yt], [xc, 160]], ph, amp);
      acFlow(ctx, [[xc, 280], [xc, yb], [436, yb]], ph, amp);
      acFlow(ctx, [[336, yb], [144, yb], [144, 242]], ph, amp);
      // instruments: the two digital voltmeters, the milliammeter and its magnifier
      sub('U', 'L', 682, 50);
      lcd(ctx, 716, 32, 164, 36, c.n(uL(f, Rt(), LH, Cf()), 2), V);
      sub('U', 'C', 682, 104);
      lcd(ctx, 716, 86, 164, 36, c.n(uC(f, Rt(), LH, Cf()), 2), V);
      const pic = () => meterAC(ctx, MA, shown, rg, 'mA', mA, c.lang);
      pic();
      zoom(ctx, needleSpot(MA, shown, rg), ZOOM, pic, S.zoom);
    });
    c.msg.say(c.t('Жиілікті өзгерте отырып, әр жолы ток күшін миллиамперметрден оқып жазыңыз.', 'Change the frequency and each time read the current on the milliammeter and record it.'));
  },
});
