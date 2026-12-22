/** 10.4B-5 The transformer: compare U1/U2 with N1/N2, then load the secondary and watch the output voltage and the efficiency. */
import * as kit from '../../kit';
import { TURNS, LOADS, RANGES, bestRange, secondary, current1, current2 } from './physics';
import { meterSym, needleSpot, wire, key, resistor, readOk } from '../_lib/B-circuit';
import { lcd, tag } from '../_lib/K-mag';
import { zoom, meterAC } from '../_lib/QA-A';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Трансформатордың құрылысы мен жұмыс принципін зерттеу: бос жүрісте кернеулер қатынасының орам сандарының қатынасына тең екенін тексеру және жүктеме кезінде трансформатордың ПӘК-ін анықтау.',
    equipment: ['Ажыратылатын тұйық болат өзекше', '$100$, $200$, $400$ және $800$ орамды ауыстырмалы катушкалар', 'Айнымалы кернеу көзі ($50$ Гц, $1$–$6$ В)', 'Бірнеше өлшеу шегі бар айнымалы ток вольтметрі, екі цифрлық амперметр', 'Жүктеме резисторлары ($100$, $20$, $5$ Ом), кілт, жалғағыш сымдар'],
    theory: [
      'Бірінші реттік орамадағы айнымалы ток өзекшеде айнымалы магнит ағынын тудырады. Бұл ағын екінші реттік орамды тесіп өтіп, онда ЭҚК индукциялайды. Әр орамда бірдей ЭҚК пайда болатындықтан: $$U_1/U_2 ≈ N_1/N_2 = k$$ мұндағы $k$ — трансформация коэффициенті. $k > 1$ болса трансформатор кернеуді төмендетеді, $k < 1$ болса — жоғарылатады.',
      'Ағынның бір бөлігі екінші орамнан өтпей шашырайды, сондықтан нақты трансформаторда $U_2$ сәл кіші болады. Жүктеме қосылғанда орамалардың кедергісінде кернеу түседі, $U_2$ одан әрі кемиді.',
      'Шығындар аз болса, қуаттар шамамен тең: $U_1 I_1 ≈ U_2 I_2$, сондықтан $$I_1/I_2 ≈ N_2/N_1$$ Трансформатордың ПӘК-і: $$η = {U_2 I_2}/{U_1 I_1}$$ Қуаттың бір бөлігі орамалардың қызуына және өзекшедегі құйынды токтарға жұмсалады.',
    ],
    steps: [
      'Орам сандарын $N_1$, $N_2$ таңдаңыз, жүктемені ажыратыңыз. Кернеу көзінде $U_1$ мәнін орнатыңыз.',
      'Вольтметрдің өлшеу шегін таңдап (тілше шкаладан шықпауы және тым аз ауытқымауы керек), $U_2$ мәнін оқып, кестеге жазыңыз.',
      'Орам сандарының бірнеше жұбы үшін тәжірибені қайталап, $U_1/U_2$ және $N_1/N_2$ қатынастарын салыстырыңыз.',
      'Жүктеме қосып, $U_2$ қалай өзгеретінін бақылаңыз. Вольтметрдің көрсетуімен бірге $A_1$, $A_2$ амперметрлерінің көрсетулерін $I_1$, $I_2$ жазыңыз: кестеде ПӘК $η = {U_2 I_2}/{U_1 I_1}$ есептеледі. Жүктеменің әр түрлі мәндері үшін қайталаңыз.',
    ],
    questions: [
      'Неге $U_1/U_2$ қатынасы $N_1/N_2$ қатынасына дәл тең емес?',
      'Жүктеме кедергісін азайтқанда екінші реттік кернеу мен ПӘК қалай өзгереді? Неге?',
      'Неге трансформатор тұрақты ток тізбегінде жұмыс істемейді?',
      'Неге трансформатордың өзекшесі жұқа оқшауланған пластиналардан жиналады?',
    ],
  },
  en: {
    aim: 'To study how a transformer is built and how it works: to check that at no load the ratio of the voltages equals the ratio of the numbers of turns, and to find the efficiency of the transformer under load.',
    equipment: ['A closed steel core that can be taken apart', 'Interchangeable coils of $100$, $200$, $400$ and $800$ turns', 'An AC supply ($50$ Hz, $1$–$6$ V)', 'An AC voltmeter with several ranges, two digital ammeters', 'Load resistors ($100$, $20$, $5$ Ω), a switch, connecting wires'],
    theory: [
      'The alternating current in the primary coil makes an alternating magnetic flux in the core. The flux passes through the secondary coil and induces an EMF in it. Every turn gets the same EMF, so $$U_1/U_2 ≈ N_1/N_2 = k$$ where $k$ is the turns ratio. With $k > 1$ the transformer steps the voltage down, with $k < 1$ it steps it up.',
      'Part of the flux leaks and misses the secondary coil, so in a real transformer $U_2$ is a little smaller. When a load is connected, some voltage is lost across the resistance of the windings and $U_2$ falls further.',
      'If the losses are small, the powers are nearly equal: $U_1 I_1 ≈ U_2 I_2$, so $$I_1/I_2 ≈ N_2/N_1$$ The efficiency of the transformer is $$η = {U_2 I_2}/{U_1 I_1}$$ Part of the power heats the windings and drives eddy currents in the core.',
    ],
    steps: [
      'Choose the numbers of turns $N_1$ and $N_2$ and disconnect the load. Set $U_1$ on the supply.',
      'Choose the voltmeter range (the needle must stay on the scale and not move too little), read $U_2$ and record it.',
      'Repeat for several pairs of coils and compare the ratios $U_1/U_2$ and $N_1/N_2$.',
      'Connect a load and watch how $U_2$ changes. Together with the voltmeter reading, enter the readings $I_1$, $I_2$ of the ammeters $A_1$, $A_2$: the table works out the efficiency $η = {U_2 I_2}/{U_1 I_1}$. Repeat for different loads.',
    ],
    questions: [
      'Why is $U_1/U_2$ not exactly equal to $N_1/N_2$?',
      'How do the secondary voltage and the efficiency change when the load resistance is made smaller? Why?',
      'Why does a transformer not work on direct current?',
      'Why is the core of a transformer made of thin insulated sheets?',
    ],
  },
};

const W = 900, H = 440;
const MV = { x: 670, y: 24, w: 210, h: 160 };
const ZOOM: [number, number, number, number] = [670, 206, 210, 80];
type Row = { N1: number; N2: number; U1: number; U2: number; RL: number; I1: number | null; I2: number | null; ok: boolean };

/** A coil on a vertical limb: a former and n turns of copper wire. */
function coil(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, n: number) {
  kit.box(c, x, y, w, h, 'rgba(240,226,200,0.95)', '#8a6a3b', 4);
  const p = (h - 12) / n;
  for (let i = 0; i < n; i++) {
    const Y = y + 6 + (i + 0.5) * p;
    kit.line(c, x + 2, Y + p * 0.25, x + w - 2, Y - p * 0.25, '#b5651d', Math.min(5, p * 0.6));
  }
}

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тұйық өзекшедегі екі катушка, айнымалы кернеу көзі, вольтметр және жүктеме', N1: 'Бірінші реттік орама N₁', N2: 'Екінші реттік орама N₂', U1: 'Кернеу U₁', load: 'Жүктеме', none: 'Жоқ (бос жүріс)', ohm: 'Ом', range: 'Вольтметр шегі', U2: 'Вольтметр көрсетуі U₂', V: 'В', A: 'А', need: 'Мәнді жазыңыз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', small: 'Тілше тым аз ауытқыған — кішірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} В.`, zoom: 'Ұлғайтқыш', supply: 'Кернеу көзі', flux: 'Магнит ағыны', ideal: 'U₁/U₂ = N₁/N₂', noLoad: 'Бос жүріс', withLoad: 'Жүктемемен', chart: 'Кернеулер қатынасы мен орам сандары қатынасы', col: { n: '№', N1: 'N₁', N2: 'N₂', U1: 'U₁, В', U2: 'U₂, В', k: 'N₁/N₂', u: 'U₁/U₂', RL: 'Жүктеме, Ом', I1: 'I₁, А', I2: 'I₂, А', eta: 'η = U₂I₂/(U₁I₁), %', ch: 'Тексеру' }, i1: 'Амперметр A₁: I₁', i2: 'Амперметр A₂: I₂', needI: 'Жүктеме қосылған: I₁ және I₂ мәндерін де жазыңыз.' },
      { scene: 'Two coils on a closed core, an AC supply, a voltmeter and a load', N1: 'Primary turns N₁', N2: 'Secondary turns N₂', U1: 'Voltage U₁', load: 'Load', none: 'None (no load)', ohm: 'Ω', range: 'Voltmeter range', U2: 'Voltmeter reading U₂', V: 'V', A: 'A', need: 'Enter the value.', over: 'The needle is off the scale: choose a larger range.', small: 'The needle moves too little: choose a smaller range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} V.`, zoom: 'Magnifier', supply: 'AC supply', flux: 'Magnetic flux', ideal: 'U₁/U₂ = N₁/N₂', noLoad: 'No load', withLoad: 'With a load', chart: 'Ratio of the voltages against the turns ratio', col: { n: 'No.', N1: 'N₁', N2: 'N₂', U1: 'U₁, V', U2: 'U₂, V', k: 'N₁/N₂', u: 'U₁/U₂', RL: 'Load, Ω', I1: 'I₁, A', I2: 'I₂, A', eta: 'η = U₂I₂/(U₁I₁), %', ch: 'Check' }, i1: 'Ammeter A₁: I₁', i2: 'Ammeter A₂: I₂', needI: 'A load is connected: enter I₁ and I₂ as well.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let N1 = 400, N2 = 200, U1 = 4, RL: number = Infinity, ri = 2;
    const turns = TURNS.map((n) => ({ value: String(n), text: String(n) }));
    const n1S = c.select({ label: S.N1, options: turns, value: '400', onChange: (v) => { N1 = Number(v); clr(); } });
    const n2S = c.select({ label: S.N2, options: turns, value: '200', onChange: (v) => { N2 = Number(v); clr(); } });
    const uS = c.slider({ label: S.U1, unit: S.V, min: 1, max: 6, step: 0.5, value: 4, onInput: (v) => { U1 = v; clr(); } });
    const lS = c.select({ label: S.load, options: LOADS.map((r, i) => ({ value: String(i), text: Number.isFinite(r) ? `${r} ${S.ohm}` : S.none })), value: '0', onChange: (v) => { RL = LOADS[Number(v)]; clr(); } });
    const rS = c.select({ label: S.range, options: RANGES.map((r, i) => ({ value: String(i), text: `${c.n(r.max, r.max < 2 ? 1 : 0)} ${S.V}` })), value: '2', onChange: (v) => { ri = Number(v); } });
    const uE = c.entry({ label: S.U2, unit: S.V }), i1E = c.entry({ label: S.i1, unit: S.A }), i2E = c.entry({ label: S.i2, unit: S.A });
    const clr = () => { uE.clear(); i1E.clear(); i2E.clear(); };
    const U2now = () => secondary(U1, N1, N2, RL);
    const rec = c.button(c.w.record, () => {
      const U2 = U2now(), rg = RANGES[ri];
      if (U2 > rg.max * 1.02) { c.msg.say(S.over); return; }
      if (ri > bestRange(U2) && U2 < rg.max / 4) { c.msg.say(S.small); return; }
      const a = uE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const I1 = current1(U1, N1, N2, RL), I2 = current2(U1, N1, N2, RL), loaded = Number.isFinite(RL);
      const b1 = i1E.read(), b2 = i2E.read();
      if (loaded && (b1 === null || b2 === null || b1 <= 0 || b2 <= 0)) { c.msg.say(S.needI); return; }
      const near = (x: number | null, y: number) => x !== null && Math.abs(x - y) <= 0.0006;
      const ok = readOk(a, U2, rg.minor) && (!loaded || (near(b1, I1) && near(b2, I2)));
      table.add({ N1, N2, U1, U2: a, RL, I1: loaded ? b1 : null, I2: loaded ? b2 : null, ok });
      (loaded ? pLoad : pNo).points.push([N1 / N2, U1 / a]);
      for (const p of [pNo, pLoad]) p.points.sort((x, y) => x[0] - y[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : loaded ? S.bad(`${c.n(U2, 2)}; I₁ = ${c.n(I1, 3)}, I₂ = ${c.n(I2, 3)}`) : S.bad(c.n(U2, 2)));
      c.result({ N1, N2, U1_V: U1, U2_V: a, load_ohm: Number.isFinite(RL) ? RL : 'none' });
    }, 'pri');
    c.panel(c.group('', n1S.el, n2S.el, uS.el, lS.el), c.group('', rS.el, uE.el, i1E.el, i2E.el, c.acts(rec)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.N1, cell: (r) => String(r.N1) },
      { head: S.col.N2, cell: (r) => String(r.N2) },
      { head: S.col.U1, cell: (r) => c.n(r.U1, 1) },
      { head: S.col.U2, cell: (r) => c.n(r.U2, 2) },
      { head: S.col.k, cell: (r) => c.n(r.N1 / r.N2, 3) },
      { head: S.col.u, cell: (r) => c.n(r.U1 / r.U2, 3) },
      { head: S.col.RL, cell: (r) => (Number.isFinite(r.RL) ? String(r.RL) : '—') },
      { head: S.col.I1, cell: (r) => (r.I1 === null ? '—' : c.n(r.I1, 3)) },
      { head: S.col.I2, cell: (r) => (r.I2 === null ? '—' : c.n(r.I2, 3)) },
      { head: S.col.eta, cell: (r) => (r.I1 === null || r.I2 === null ? '—' : c.n((100 * r.U2 * r.I2) / (r.U1 * r.I1), 0)) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'N₁/N₂', yLabel: 'U₁/U₂', x: [0, 8.5], y: [0, 10], autoY: true, legend: true });
    chart.add({ name: S.ideal, color: '#9aa0ab', points: [[0, 0], [8.5, 8.5]], dots: false });
    const pNo = chart.add({ name: S.noLoad, color: '#2f6fdf', points: [], dots: true });
    const pLoad = chart.add({ name: S.withLoad, color: '#d9822b', points: [], dots: true });
    chart.draw();

    const turnsDrawn = (N: number) => 3 + 2 * Math.round(Math.log2(N / 100));
    c.view3d(() => ({ N1, N2, U1, RL, U2: U2now() }));
    c.loop((_dt, t) => {
      const U2 = U2now(), rg = RANGES[ri], I1 = current1(U1, N1, N2, RL), I2 = current2(U1, N1, N2, RL);
      st.begin();
      // supply
      kit.box(ctx, 16, 130, 120, 200, '#e9eaee', D.line, 8);
      kit.txt(ctx, S.supply, 76, 148, { size: 11, color: D.mute });
      kit.txt(ctx, '~', 76, 190, { size: 40, weight: 600 });
      lcd(ctx, 26, 240, 100, 36, c.n(U1, 1), S.V);
      kit.txt(ctx, '50 ' + c.t('Гц', 'Hz'), 76, 300, { size: 12, color: D.mute });
      // core (laminated) and the alternating flux
      kit.box(ctx, 230, 70, 280, 320, '#8d939c', D.metalDark, 4);
      kit.box(ctx, 290, 130, 160, 200, '#fff', D.metalDark, 2);
      for (let y = 78; y < 386; y += 8) { kit.line(ctx, 232, y, 290, y, 'rgba(255,255,255,0.18)', 1); kit.line(ctx, 450, y, 508, y, 'rgba(255,255,255,0.18)', 1); }
      const ph = Math.sin(2 * Math.PI * 0.5 * t), al = Math.abs(ph) * Math.min(1, 0.35 + U1 / (N1 / 100) / 8);
      if (al > 0.05) {
        const col = `rgba(29,43,216,${al.toFixed(2)})`, s = ph > 0 ? 1 : -1;
        kit.arrow(ctx, 370 - 22 * s, 100, 370 + 22 * s, 100, col, 3, 10);
        kit.arrow(ctx, 370 + 22 * s, 360, 370 - 22 * s, 360, col, 3, 10);
      }
      kit.txt(ctx, S.flux, 370, 148, { size: 11, color: D.mute });
      // windings
      coil(ctx, 220, 150, 80, 160, turnsDrawn(N1));
      coil(ctx, 440, 150, 80, 160, turnsDrawn(N2));
      kit.txt(ctx, `N₁ = ${N1}`, 260, 408, { size: 14, weight: 600 });
      kit.txt(ctx, `N₂ = ${N2}`, 480, 408, { size: 14, weight: 600 });
      meterSym(ctx, 136, 170, 220, 170, 'A₁', true, true); wire(ctx, [[136, 290], [220, 290]]);
      // secondary circuit: load (with a switch) and the voltmeter in parallel
      meterSym(ctx, 520, 170, 596, 170, 'A₂', Number.isFinite(RL), true); wire(ctx, [[596, 170], [640, 170]]); wire(ctx, [[520, 290], [640, 290]]);
      if (Number.isFinite(RL)) {
        key(ctx, 606, 170, 606, 215, true);
        resistor(ctx, 606, 215, 606, 290, `${RL} ${S.ohm}`, '#fff', 1);
        kit.circle(ctx, 606, 170, 3.5, D.ink, null); kit.circle(ctx, 606, 290, 3.5, D.ink, null);
      }
      meterSym(ctx, 640, 170, 640, 290, 'V', true, true);
      // the voltmeter face and its magnifier
      const v = Math.min(U2, rg.max * 1.05);
      const pic = () => meterAC(ctx, MV, v, rg, 'V', S.V, c.lang);
      pic();
      zoom(ctx, needleSpot(MV, v, rg), ZOOM, pic, S.zoom);
      // digital ammeters
      kit.txt(ctx, 'A₁', 680, 322, { size: 14, weight: 600, align: 'left', color: D.ac });
      lcd(ctx, 710, 304, 160, 36, c.n(I1, 3), S.A);
      kit.txt(ctx, 'A₂', 680, 372, { size: 14, weight: 600, align: 'left', color: D.ac });
      lcd(ctx, 710, 354, 160, 36, c.n(I2, 3), S.A);
      tag(ctx, c.t('Ағын бағытының өзгеруі баяулатылып көрсетілген', 'The changes of the flux are shown slowed down'), 30, 430, D.mute, 11);
    });
    c.msg.say(c.t('Орам сандарын таңдап, вольтметрдің шегін орнатыңыз да, U₂ мәнін оқыңыз.', 'Choose the coils, set the voltmeter range and read U₂.'));
  },
});
