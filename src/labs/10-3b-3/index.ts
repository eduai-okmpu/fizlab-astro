/** 10.3B-3 Charging and discharging a capacitor: U(t) on a voltmeter and a live graph, τ = RC from the curve. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import * as Q from '../_lib/QA-J';
import * as M from '../_lib/D-mech';
import { E, RS, CS, tau, uAt, current, tauFromPoint, ONE_TAU } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Конденсатордың резистор арқылы зарядталуы мен разрядталуы кезінде оның кернеуінің уақытқа тәуелділігін зерттеу және уақыт тұрақтысын $τ = RC$ тексеру.',
    equipment: ['Ток көзі ($ℰ = 6$ В)', 'Резисторлар ($4,7$; $10$; $22$ кОм)', 'Электролиттік конденсаторлар ($100$; $220$; $470$ мкФ)', 'Екі позициялы ауыстырып-қосқыш', 'Вольтметр ($0$–$6$ В)', 'Нөлі ортада орналасқан миллиамперметр', 'Секундомер'],
    theory: [
      'Конденсатор резистор арқылы зарядталғанда ток бірден тоқтамайды: кернеу $U$ артқан сайын резистордағы кернеу $ℰ - U$ мен ток азаяды. Сондықтан кернеу көрсеткіштік заңмен өседі: $$U = ℰ (1 - e^{-t/τ})$$',
      'Разрядталғанда кернеу көрсеткіштік заңмен кемиді: $$U = U_0 e^{-t/τ}$$',
      'Уақыт тұрақтысы $$τ = R C$$ Бір $τ$ уақытта зарядталу кезінде кернеу $ℰ$-нің $63%$-ына жетеді, разрядталу кезінде бастапқы мәннің $37%$-ына дейін кемиді. Шамамен $5τ$ уақытта процесс аяқталады.',
      'Графиктегі бір нүктеден уақыт тұрақтысын табуға болады. Зарядталу үшін $$τ = t/{"ln"{ℰ/{ℰ - U}}}$$',
    ],
    steps: [
      '$R$ мен $C$ таңдаңыз. «Зарядтау» батырмасын басыңыз: ауыстырып-қосқыш ток көзіне қосылады, секундомер іске қосылады.',
      'Кез келген сәтте «Тоқтата тұру» батырмасын басып, вольтметр көрсетуін енгізіңіз де, нүктені кестеге жазыңыз. Әр процесте $4$–$5$ нүкте алыңыз.',
      'Конденсатор зарядталған соң «Разрядтау» батырмасын басып, разрядталу қисығы үшін де өлшеңіз. Миллиамперметрді бақылаңыз: зарядталу мен разрядталу кезінде ток қай бағытта жүреді және уақыт өте қалай өзгереді?',
      'Басқа $R$ мен $C$ үшін қайталаңыз. Кестедегі $τ = RC$ мен нүктеден табылған $τ$-ді салыстырыңыз.',
    ],
    questions: [
      'Кернеу $ℰ$-нің $63%$-ына жеткенге дейінгі уақыт $RC$-ге тең екенін тәжірибе растады ма?',
      '$R$ немесе $C$ екі есе артса, зарядталу қисығы қалай өзгереді?',
      'Неге зарядталудың басында ток ең үлкен, ал соңында нөлге ұмтылады?',
      '$R = 10$ кОм, $C = 470$ мкФ болса, конденсатор шамамен қанша уақытта толық зарядталады?',
    ],
  },
  en: {
    aim: 'To study how the voltage on a capacitor changes with time while it charges and discharges through a resistor, and to check the time constant $τ = RC$.',
    equipment: ['A power supply ($ℰ = 6$ V)', 'Resistors ($4.7$, $10$ and $22$ kΩ)', 'Electrolytic capacitors ($100$, $220$ and $470$ µF)', 'A two-way switch', 'A voltmeter ($0$–$6$ V)', 'A centre-zero milliammeter', 'A stopwatch'],
    theory: [
      'When a capacitor charges through a resistor, the current does not stop at once: as the voltage $U$ rises, the voltage across the resistor $ℰ - U$ and the current fall. So the voltage rises exponentially: $$U = ℰ (1 - e^{-t/τ})$$',
      'When it discharges, the voltage falls exponentially: $$U = U_0 e^{-t/τ}$$',
      'The time constant is $$τ = R C$$ In one $τ$ the voltage reaches $63%$ of $ℰ$ when charging, or falls to $37%$ of its starting value when discharging. After about $5τ$ the process is over.',
      'One point of the graph gives the time constant. For charging $$τ = t/{"ln"{ℰ/{ℰ - U}}}$$',
    ],
    steps: [
      'Choose $R$ and $C$. Press “Charge”: the switch connects the supply and the stopwatch starts.',
      'At any moment press “Pause”, enter the voltmeter reading and record the point. Take $4$–$5$ points in each process.',
      'When the capacitor is charged, press “Discharge” and measure the discharge curve too. Watch the milliammeter: which way does the current flow while charging and while discharging, and how does it change with time?',
      'Repeat for other values of $R$ and $C$. Compare $τ = RC$ in the table with $τ$ found from each point.',
    ],
    questions: [
      'Did the experiment confirm that the time to reach $63%$ of $ℰ$ equals $RC$?',
      'How does the charging curve change if $R$ or $C$ is doubled?',
      'Why is the current largest at the start of charging and close to zero at the end?',
      'With $R = 10$ kΩ and $C = 470$ µF, roughly how long does the capacitor take to charge fully?',
    ],
  },
};

const W = 900, H = 460;
const SV: B.Scale = { max: 6, minor: 0.1, major: 1 };
const COLORS = ['#2f6fdf', '#d64535', '#2f8a4a', '#d9822b', '#7a4fc2', '#1b9aaa'];
const SPANS: [number, number][] = [[2.5, 0.5], [5, 1], [10, 2], [20, 5], [30, 5], [60, 10]];
type Mode = 'idle' | 'charge' | 'discharge';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ток көзі, ауыстырып-қосқыш, резистор, конденсатор, вольтметр, секундомер және кернеудің уақытқа тәуелділік графигі', R: 'Резистор R', C: 'Конденсатор C', kOhm: 'кОм', uF: 'мкФ', ch: 'Зарядтау', dis: 'Разрядтау', pause: 'Тоқтата тұру', go: 'Жалғастыру', U: 'Вольтметр көрсетуі U', V: 'В', s: 'с', zoom: 'Ұлғайтқыш', needPause: 'Алдымен «Тоқтата тұру» батырмасын басыңыз.', need: 'Вольтметр көрсетуін енгізіңіз.', idle: 'Алдымен зарядтауды немесе разрядтауды бастаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Вольтметр ${v} В көрсетіп тұр.`, amm: 'Миллиамперметрдің нөлі ортада: зарядталу тогы — оңға, разрядталу тогы — солға', names: { charge: 'Зарядталу', discharge: 'Разрядталу', idle: '' } as Record<Mode, string>, col: { n: '№', p: 'Процесс', R: 'R, кОм', C: 'C, мкФ', t: 't, с', U: 'U, В', RC: 'τ = RC, с', tp: 'τ (нүктеден), с', ch: 'Тексеру' }, chart: 'Конденсатор кернеуінің уақытқа тәуелділігі', I: 'I', mA: 'мА' },
      { scene: 'A supply, a two-way switch, a resistor, a capacitor, a voltmeter, a stopwatch and a graph of voltage against time', R: 'Resistor R', C: 'Capacitor C', kOhm: 'kΩ', uF: 'µF', ch: 'Charge', dis: 'Discharge', pause: 'Pause', go: 'Continue', U: 'Voltmeter reading U', V: 'V', s: 's', zoom: 'Magnifier', needPause: 'Press “Pause” first.', need: 'Enter the voltmeter reading.', idle: 'Start charging or discharging first.', ok: 'Correct!', bad: (v: string) => `Wrong. The voltmeter shows ${v} V.`, amm: 'The milliammeter has its zero in the middle: charging current to the right, discharging current to the left', names: { charge: 'Charging', discharge: 'Discharging', idle: '' } as Record<Mode, string>, col: { n: 'No.', p: 'Process', R: 'R, kΩ', C: 'C, µF', t: 't, s', U: 'U, V', RC: 'τ = RC, s', tp: 'τ (from point), s', ch: 'Check' }, chart: 'Capacitor voltage against time', I: 'I', mA: 'mA' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let R = 10, C = 220, mode: Mode = 'idle', paused = false, t = 0, U = 0, U0 = 0, run = 0, phase = 0;
    let trace: [number, number][] = [];
    const T = () => tau(R, C), Uend = () => (mode === 'charge' ? E : 0);
    const start = (m: Mode) => { mode = m; U0 = U; t = 0; paused = false; run++; trace = [[0, U]]; pB.textContent = S.pause; uE.clear(); };
    const rS = c.select<string>({ label: S.R, options: RS.map((v) => ({ value: String(v), text: `${c.n(v, v < 10 ? 1 : 0)} ${S.kOhm}` })), value: String(R), onChange: (v) => { R = Number(v); if (mode !== 'idle') start(mode); } });
    const cS = c.select<string>({ label: S.C, options: CS.map((v) => ({ value: String(v), text: `${v} ${S.uF}` })), value: String(C), onChange: (v) => { C = Number(v); if (mode !== 'idle') start(mode); } });
    const chB = c.button(S.ch, () => start('charge'));
    const dB = c.button(S.dis, () => start('discharge'));
    const pB = c.button(S.pause, () => { if (mode === 'idle') return; paused = !paused; pB.textContent = paused ? S.go : S.pause; });
    const uE = c.entry({ label: S.U, unit: S.V });
    type Row = { mode: Mode; R: number; C: number; t: number; U: number; U0: number; ok: boolean };
    const series = new Map<number, kit.Series>();
    const recB = c.button(c.w.record, () => {
      if (mode === 'idle') { c.msg.say(S.idle); return; }
      if (!paused) { c.msg.say(S.needPause); return; }
      const v = uE.read();
      if (v === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(v, U, SV.minor);
      table.add({ mode, R, C, t, U: v, U0, ok });
      if (!series.has(run)) series.set(run, chart.add({ name: `${c.n(R, R < 10 ? 1 : 0)} ${S.kOhm}, ${C} ${S.uF}`, color: COLORS[series.size % COLORS.length], points: [], dots: true }));
      series.get(run)!.points.push([t, v]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U, SV.minor), 1)));
      c.result({ process: mode, R_kOhm: R, C_uF: C, t, U: v, tauRC: T(), tauPoint: tauFromPoint(t, v, U0, Uend()) });
    }, 'pri');
    c.panel(c.group('', rS.el, cS.el, c.acts(chB, dB, pB)), c.group('', uE.el, c.acts(recB)));
    const tpCell = (r: Row) => { const v = tauFromPoint(r.t, r.U, r.U0, r.mode === 'charge' ? E : 0); return Number.isFinite(v) && v > 0 && r.t > 0 ? c.n(v, 2) : '—'; };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => S.names[r.mode] },
      { head: S.col.R, cell: (r) => c.n(r.R, r.R < 10 ? 1 : 0) },
      { head: S.col.C, cell: (r) => String(r.C) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 2) },
      { head: S.col.RC, cell: (r) => c.n(tau(r.R, r.C), 2) },
      { head: S.col.tp, cell: tpCell },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: c.t('U, В', 'U, V'), x: [0, 20], y: [0, 6], autoX: true, legend: true });

    const loopPath: B.Pt[] = [[200, 100], [350, 100], [350, 230], [60, 230], [60, 60], [150, 60]];
    const disPath: B.Pt[] = [[350, 230], [350, 100], [200, 100], [150, 140], [120, 140], [120, 230], [350, 230]];
    c.view3d(() => ({ R, C, mode, t, U, T: T() }));
    c.loop((dt) => {
      if (mode !== 'idle' && !paused) {
        t += dt; U = uAt(t, U0, Uend(), T());
        const last = trace[trace.length - 1];
        if (t - last[0] > Math.max(0.03, T() / 40) && t < 6 * T()) trace.push([t, U]);
      }
      const I = mode === 'idle' ? 0 : current(U, Uend(), R);
      if (!paused) phase += I * 60 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 450, 432, '#fff', D.rule, 8);
      if (mode === 'charge') B.flow(ctx, loopPath, phase);
      if (mode === 'discharge') B.flow(ctx, disPath, -phase);
      B.cell(ctx, 60, 230, 60, 60, { plusFirst: false });
      kit.txt(ctx, `ℰ = ${E} ${S.V}`, 68, 176, { size: 12, align: 'left' });
      B.wire(ctx, [[60, 60], [150, 60]]);
      B.wire(ctx, [[150, 140], [120, 140], [120, 230]]); B.node(ctx, 120, 230);
      kit.circle(ctx, 150, 60, 3.5, '#fff', D.ink, 1.5); kit.circle(ctx, 150, 140, 3.5, '#fff', D.ink, 1.5);
      const ly = mode === 'discharge' ? 140 : mode === 'charge' ? 60 : 92;
      kit.line(ctx, 200, 100, mode === 'idle' ? 160 : 150, ly, D.ink, 2.5); kit.circle(ctx, 200, 100, 3.5, D.ink, null);
      B.resistor(ctx, 200, 100, 350, 100, `R = ${c.n(R, R < 10 ? 1 : 0)} ${S.kOhm}`, '#fff', -1);
      J.capSym(ctx, 350, 100, 350, 230, `C = ${C} ${S.uF}`, 1);
      B.wire(ctx, [[350, 230], [270, 230]]); B.meterSym(ctx, 270, 230, 210, 230, 'mA'); B.wire(ctx, [[210, 230], [60, 230]]);
      B.wire(ctx, [[350, 100], [420, 100], [420, 130]]); B.meterSym(ctx, 420, 130, 420, 200, 'V'); B.wire(ctx, [[420, 200], [420, 230], [350, 230]]);
      B.node(ctx, 350, 100); B.node(ctx, 350, 230);
            // live graph
      const [span, step] = SPANS.find(([sp]) => sp >= 5 * T()) ?? SPANS[SPANS.length - 1];
      const g = M.plot(ctx, { x: 70, y: 290, w: 370, h: 120, xr: [0, span], yr: [0, 6], xStep: step, yStep: 1, xLabel: c.t('t, с', 't, s'), yLabel: c.t('U, В', 'U, V'), fmt: (v) => B.tidy(v, 1, c.lang), lines: [{ pts: trace, color: D.red, width: 2.2 }] });
      if (mode !== 'idle') {
        const y63 = mode === 'charge' ? U0 + (E - U0) * ONE_TAU : U0 * (1 - ONE_TAU);
        kit.line(ctx, 70, g.Y(y63), 440, g.Y(y63), D.ac, 1, [4, 4]);
        kit.line(ctx, g.X(Math.min(T(), span)), 290, g.X(Math.min(T(), span)), 410, D.ac, 1, [4, 4]);
        kit.txt(ctx, 'τ', g.X(Math.min(T(), span)) + 8, 298, { size: 12, color: D.ac });
      }
      Q.meterZ(ctx, { x: 480, y: 14, w: 200, h: 160 }, U, SV, { letter: 'V', unit: S.V, lang: c.lang }, [480, 200, 200, 76], S.zoom);
      B.dial(ctx, { x: 480, y: 292, w: 200, h: 146 }, I, { min: -1.5, max: 1.5, minor: 0.1, major: 0.5, digits: 1 }, { letter: 'mA', unit: S.mA, lang: c.lang });
      kit.txtWrap(ctx, S.amm, 790, 330, 170, { size: 12, color: D.mute, align: 'center' });
      B.stopwatch(ctx, 790, 100, t, c.lang, mode !== 'idle' && !paused);
      kit.txt(ctx, `τ = RC = ${c.n(T(), 2)} ${S.s}`, 790, 170, { size: 13, weight: 600 });
      if (mode !== 'idle') kit.txt(ctx, S.names[mode], 790, 196, { size: 13, color: mode === 'charge' ? D.red : D.ac });
      if (paused) kit.txt(ctx, S.pause, 790, 220, { size: 12, color: D.orange });
    });
    c.msg.say(c.t('R мен C таңдап, «Зарядтау» батырмасын басыңыз.', 'Choose R and C and press “Charge”.'));
  },
});
