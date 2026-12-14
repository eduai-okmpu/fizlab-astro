/** 10.3C-4 Resistivity of a wire: a wire on a metre rule, a sliding contact, R = U/I for each length, ρ = RS/L. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { MATERIALS, type MatId, DIAMS, R0, rhoOf, resistance, current, rhoFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өткізгіш кедергісінің оның ұзындығына тәуелділігін зерттеп, сымның меншікті кедергісін анықтау және ол бойынша сым затын табу.',
    equipment: ['Метрлік сызғышқа керілген сымдар (нихром, константан, болат; $d = 0,3$ және $0,5$ мм)', 'Жылжымалы түйіспе', 'Реттелетін ток көзі ($1$–$4$ В), қорғаныш резистор $R_0 = 2$ Ом', 'Амперметр ($0$–$1$ А), вольтметр ($0$–$3$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Өткізгіштің кедергісі оның ұзындығына тура, көлденең қимасының ауданына кері пропорционал: $$R = {ρ L}/S$$ мұндағы $ρ$ — заттың меншікті кедергісі.',
      'Дөңгелек сымның қимасының ауданы $S = {π d^2}/4$. Кедергіні Ом заңынан табамыз: $R = U/I$. Сонда меншікті кедергі: $$ρ = {R S}/L = {U π d^2}/{4 I L}$$',
      'Мектепте меншікті кедергіні Ом·мм²/м бірлігімен өрнектейді: $1$ Ом·мм²/м $= 10^{-6}$ Ом·м. Нихром үшін $ρ ≈ 1,1$, константан үшін $0,50$, болат үшін $0,12$ Ом·мм²/м.',
    ],
    steps: [
      'Сымды және оның диаметрін таңдап, кілтті тұйықтаңыз. Амперметр мен вольтметрдің тілдері жеткілікті ауытқитындай ток көзінің кернеуін таңдаңыз.',
      'Жылжымалы түйіспені (тінтуірмен немесе сырғытпамен) жылжытып, сымның $L$ ұзындығын сызғыштан таңдаңыз.',
      'Вольтметр мен амперметрдің көрсетулерін енгізіп, кестеге жазыңыз. $5$–$6$ түрлі ұзындық үшін қайталаңыз.',
      'Кестедегі $ρ$ мәндерінің орташасын табыңыз да, кестедегі анықтамалық мәндермен салыстырып, сым затын анықтаңыз.',
    ],
    questions: [
      'Сымның кедергісі оның ұзындығына қалай тәуелді? Мұны график қалай көрсетеді?',
      'Үш сымның меншікті кедергісі қандай болып шықты? Қайсысы — нихром?',
      'Неге жуан сымның $R(L)$ графигі жатығырақ?',
      'Неге қыздыру элементтерін нихромнан, ал жалғағыш сымдарды мыстан жасайды?',
    ],
  },
  en: {
    aim: 'To study how the resistance of a conductor depends on its length, find the resistivity of a wire and use it to identify the material.',
    equipment: ['Wires stretched along a metre rule (nichrome, constantan, steel; $d = 0.3$ and $0.5$ mm)', 'A sliding contact', 'An adjustable supply ($1$–$4$ V) and a protective resistor $R_0 = 2$ Ω', 'An ammeter ($0$–$1$ A) and a voltmeter ($0$–$3$ V)', 'A switch and connecting wires'],
    theory: [
      'The resistance of a conductor is directly proportional to its length and inversely proportional to its cross-sectional area: $$R = {ρ L}/S$$ where $ρ$ is the resistivity of the material.',
      'The cross-section of a round wire is $S = {π d^2}/4$. The resistance comes from Ohm’s law: $R = U/I$. So the resistivity is $$ρ = {R S}/L = {U π d^2}/{4 I L}$$',
      'At school resistivity is often given in Ω·mm²/m: $1$ Ω·mm²/m $= 10^{-6}$ Ω·m. For nichrome $ρ ≈ 1.1$, for constantan $0.50$ and for steel $0.12$ Ω·mm²/m.',
    ],
    steps: [
      'Choose a wire and its diameter and close the switch. Choose a supply voltage that makes both needles move well across their scales.',
      'Move the sliding contact (with the mouse or the slider) to choose the length $L$ of wire on the rule.',
      'Enter the voltmeter and ammeter readings and record them. Repeat for $5$–$6$ different lengths.',
      'Find the mean of the $ρ$ values in the table, compare it with the table values and identify the material of the wire.',
    ],
    questions: [
      'How does the resistance of the wire depend on its length? How does the graph show it?',
      'What resistivities did you find for the three wires? Which one is nichrome?',
      'Why is the $R(L)$ graph of the thicker wire less steep?',
      'Why are heating elements made of nichrome but connecting wires made of copper?',
    ],
  },
};

const W = 900, H = 450, X0 = 60, PX = 3.6, YW = 330; // wire: 0 cm at X0, 3.6 px per cm, at height YW
const SA: B.Scale = { max: 1, minor: 0.02, major: 0.2 }, SV: B.Scale = { max: 3, minor: 0.05, major: 0.5 };
const COLORS = ['#2f6fdf', '#d64535', '#2f8a4a', '#d9822b', '#7a4fc2', '#1b9aaa'];
const WIRECOL: Record<MatId, string> = { nichrome: '#8a8d97', constantan: '#c08a4a', steel: '#5c6370' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Метрлік сызғышқа керілген сым, жылжымалы түйіспе, амперметр және вольтметр', wire: 'Сым', d: 'Сымның диаметрі d', mm: 'мм', L: 'Ұзындық L', cm: 'см', Us: 'Ток көзінің кернеуі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', zoom: 'Ұлғайтқыш', V: 'В', A: 'А', ohm: 'Ом', names: ['А сымы', 'Ә сымы', 'Б сымы'], need: 'Кілтті тұйықтап, екі көрсетуді енгізіңіз.', over: 'Құралдың тілі шкаладан шығып кетті! Ток көзінің кернеуін азайтыңыз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, col: { n: '№', w: 'Сым', d: 'd, мм', L: 'L, м', U: 'U, В', I: 'I, А', R: 'R = U/I, Ом', rho: 'ρ, Ом·мм²/м', ch: 'Тексеру' }, chart: 'Сым кедергісінің ұзындыққа тәуелділігі' },
      { scene: 'A wire stretched along a metre rule, a sliding contact, an ammeter and a voltmeter', wire: 'Wire', d: 'Wire diameter d', mm: 'mm', L: 'Length L', cm: 'cm', Us: 'Supply voltage', on: 'Close the switch', off: 'Open the switch', U: 'Voltmeter reading U', I: 'Ammeter reading I', zoom: 'Magnifier', V: 'V', A: 'A', ohm: 'Ω', names: ['Wire A', 'Wire B', 'Wire C'], need: 'Close the switch and enter both readings.', over: 'A needle is off the scale! Lower the supply voltage.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, col: { n: 'No.', w: 'Wire', d: 'd, mm', L: 'L, m', U: 'U, V', I: 'I, A', R: 'R = U/I, Ω', rho: 'ρ, Ω·mm²/m', ch: 'Check' }, chart: 'Resistance of the wire against length' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mat: MatId = 'nichrome', d = 0.5, L = 50, Us = 2, closed = false, shownI = 0, shownU = 0, phase = 0;
    const rho = () => rhoOf(mat);
    const I = () => (closed ? current(Us, rho(), d) : 0), U = () => I() * resistance(rho(), L / 100, d);
    const wname = (m: MatId) => S.names[MATERIALS.findIndex((x) => x.id === m)];
    const clear = () => { uE.clear(); iE.clear(); };
    const warn = () => { if (I() > SA.max || U() > SV.max) c.msg.say(S.over); };
    const mS = c.select<MatId>({ label: S.wire, options: MATERIALS.map((m) => ({ value: m.id, text: wname(m.id) })), value: mat, onChange: (v) => { mat = v; clear(); warn(); } });
    const dS = c.select<string>({ label: S.d, options: DIAMS.map((v) => ({ value: String(v), text: `${c.n(v, 1)} ${S.mm}` })), value: String(d), onChange: (v) => { d = Number(v); clear(); warn(); } });
    const lS = c.slider({ label: S.L, unit: S.cm, min: 10, max: 100, step: 1, value: L, onInput: (v) => { L = v; clear(); warn(); } });
    const uS = c.slider({ label: S.Us, unit: S.V, min: 1, max: 4, step: 0.5, value: Us, digits: 1, onInput: (v) => { Us = v; clear(); warn(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); warn(); });
    const uE = c.entry({ label: S.U, unit: S.V }), iE = c.entry({ label: S.I, unit: S.A });
    type Row = { mat: MatId; d: number; L: number; U: number; I: number; ok: boolean };
    const series = new Map<string, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed || i <= 0) { c.msg.say(S.need); return; }
      if (I() > SA.max || U() > SV.max) { c.msg.say(S.over); return; }
      const ok = B.readOk(u, U(), SV.minor) && B.readOk(i, I(), SA.minor);
      table.add({ mat, d, L, U: u, I: i, ok });
      const key = `${mat}-${d}`;
      if (!series.has(key)) series.set(key, chart.add({ name: `${wname(mat)}, ${c.n(d, 1)} ${S.mm}`, color: COLORS[series.size % COLORS.length], points: [[0, 0]] }));
      const s = series.get(key)!; s.points.push([L / 100, u / i]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), SV.minor), 2), c.n(kit.toDivision(I(), SA.minor), 2)));
      c.result({ wire: wname(mat), d_mm: d, L_m: L / 100, U: u, I: i, R: u / i, rho: rhoFrom(u, i, L / 100, d) });
    }, 'pri');
    c.panel(c.group('', mS.el, dS.el, lS.el, uS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.w, cell: (r) => wname(r.mat) },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.L, cell: (r) => c.n(r.L / 100, 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 2) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.R, cell: (r) => c.n(r.U / r.I, 2) },
      { head: S.col.rho, cell: (r) => c.n(rhoFrom(r.U, r.I, r.L / 100, r.d), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('L, м', 'L, m'), yLabel: c.t('R, Ом', 'R, Ω'), x: [0, 1], y: [0, 5], autoY: true, legend: true });

    // drag the sliding contact
    let drag = false;
    const cx = () => X0 + L * PX;
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (Math.abs(x - cx()) < 22 && Math.abs(y - YW) < 40) { drag = true; st.canvas.setPointerCapture?.(e.pointerId); } });
    st.canvas.addEventListener('pointermove', (e) => { if (!drag) return; const [x] = st.point(e); lS.set(Math.round((x - X0) / PX)); });
    st.canvas.addEventListener('pointerup', () => { drag = false; });

    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 150 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 430, 422, '#fff', D.rule, 8);
      const xe = X0 + 100 * PX;
      if (closed) B.flow(ctx, [[60, 80], [30, 80], [30, YW], [X0, YW], [xe, YW], [440, YW], [440, 80], [400, 80]], phase);
      B.wire(ctx, [[X0, YW], [30, YW], [30, 80], [60, 80]]);
      B.cell(ctx, 60, 80, 130, 80, { label: `${c.n(Us, 1)} ${S.V}`, side: 1 });
      B.key(ctx, 130, 80, 200, 80, closed, 'K');
      B.wire(ctx, [[200, 80], [215, 80]]); B.meterSym(ctx, 215, 80, 275, 80, 'A');
      B.resistor(ctx, 275, 80, 400, 80, `R₀ = ${R0} ${S.ohm}`, '#fff', 1);
      B.wire(ctx, [[400, 80], [440, 80], [440, YW], [xe, YW]]);
      // voltmeter from the left clamp to the sliding contact
      B.wire(ctx, [[X0, YW], [X0, 220], [210, 220]]); B.meterSym(ctx, 210, 220, 270, 220, 'V');
      B.wire(ctx, [[270, 220], [290, 220], [290, 262], [cx(), 262], [cx(), YW - 14]]);
      // metre rule and the wire
      kit.box(ctx, X0 - 10, YW + 6, 100 * PX + 20, 40, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X0, y: YW + 6, from: 0, to: 100, px: PX, minor: 1, major: 10, side: -1, tick: 12, size: 10 });
      kit.line(ctx, X0, YW, xe, YW, WIRECOL[mat], d > 0.4 ? 3 : 2);
      kit.box(ctx, X0 - 8, YW - 10, 12, 20, '#2f3440', D.ink, 2); kit.box(ctx, xe - 4, YW - 10, 12, 20, '#2f3440', D.ink, 2);
      kit.box(ctx, cx() - 7, YW - 22, 14, 14, D.red, D.ink, 3);
      kit.line(ctx, cx(), YW - 8, cx(), YW, D.ink, 2);
      kit.txt(ctx, `L = ${L} ${S.cm}`, Math.min(cx(), 380), YW + 72, { size: 13, weight: 600, color: D.red });
      kit.txt(ctx, `${wname(mat)}, d = ${c.n(d, 1)} ${S.mm}`, 240, 160, { size: 12, color: D.mute });
      B.meterPair(ctx, c.lang, Math.min(shownI, SA.max * 1.04), SA, Math.min(shownU, SV.max * 1.04), SV, { zoom: S.zoom });
    });
    c.msg.say(c.t('Сымды таңдап, кілтті тұйықтаңыз да, жылжымалы түйіспені жылжытыңыз.', 'Choose a wire, close the switch and move the sliding contact.'));
  },
});
