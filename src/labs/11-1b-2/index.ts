/** 11.1B-2 How a transformer is built and how it works: assemble the core (closed, without the yoke, or none), choose secondary taps and read U₂; watch the no-load primary current. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { meterSym, needleSpot, wire, readOk } from '../_lib/B-circuit';
import { zoom, meterAC } from '../_lib/QA-A';
import { lcd } from '../_lib/K-mag';
import { CORES, PRIMARY, TAPS, RANGES, secondary, noLoadCurrent, bestRange } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Трансформатордың құрылысымен танысу: өзекшенің рөлін анықтау, екінші реттік кернеудің екінші реттік орам санына тәуелділігін зерттеу және трансформация коэффициентін табу.',
    equipment: ['Ажыратылатын болат өзекше (П-тәрізді бөлігі мен жапқышы)', '$200$ және $400$ орамды бірінші реттік катушкалар', 'Тармақтары бар екінші реттік катушка ($50$–$800$ орам)', 'Айнымалы кернеу көзі ($50$ Гц)', 'Айнымалы ток вольтметрі, амперметр'],
    theory: [
      'Трансформатор тұйық болат өзекшеден және оған кигізілген екі орамадан тұрады. Бірінші реттік орамадағы айнымалы ток өзекшеде айнымалы магнит ағынын тудырады; ағын екінші реттік орамада ЭҚК индукциялайды. Әр орамда бірдей ЭҚК пайда болады, сондықтан $$U_1/U_2 = N_1/N_2 = K$$',
      'Өзекше магнит ағынын шоғырландырып, оны екінші орамаға жеткізеді. Жапқышты алса немесе өзекшені мүлдем алып тастаса, ағынның көп бөлігі шашырайды, $U_2$ күрт кемиді.',
      'Бос жүрісте бірінші реттік орамадан шағын магниттеуші ток өтеді, оны орамның индуктивтік кедергісі $X_L = 2πνL$ шектейді. Өзекшесіз катушканың индуктивтілігі аз, сондықтан ток өте үлкен болып, орама қызып кетеді.',
      'Өзекше құйынды токтарды азайту үшін бір-бірінен оқшауланған жұқа болат пластиналардан жиналады.',
    ],
    steps: [
      'Өзекшені жинаңыз: «Тұйық өзекше» күйін таңдаңыз. Бірінші реттік орамды $N_1$ және кернеуді $U_1$ таңдаңыз.',
      'Екінші реттік катушканың тармағын $N_2$ таңдап, вольтметр шегін орнатыңыз да, $U_2$ мәнін оқып кестеге жазыңыз. Барлық тармақтар үшін қайталаңыз.',
      'Жапқышты алып («Жапқышсыз»), сосын өзекшесіз тәжірибені қайталаңыз. Бірінші реттік токтың $I_1$ қалай өзгеретінін бақылаңыз.',
      'Графиктерді салыстырыңыз: $U_2(N_2)$ түзуінің еңісі өзекшенің түріне қалай тәуелді?',
    ],
    questions: [
      'Тұйық өзекшеде $U_2$ кернеуі $N_2$-ге қалай тәуелді? Трансформация коэффициентін табыңыз.',
      'Жапқышты алғанда және өзекшені алып тастағанда $U_2$ неліктен кемиді?',
      'Неліктен өзекшесіз трансформаторды желіге қосуға болмайды?',
      'Кернеуді жоғарылату үшін трансформаторды қалай жинау керек? Төмендету үшін ше?',
    ],
  },
  en: {
    aim: 'To see how a transformer is built: find out what the core does, study how the secondary voltage depends on the number of secondary turns, and find the turns ratio.',
    equipment: ['A steel core that comes apart (a U-shaped part and a yoke)', 'Primary coils of $200$ and $400$ turns', 'A secondary coil with taps ($50$–$800$ turns)', 'An AC supply ($50$ Hz)', 'An AC voltmeter and an ammeter'],
    theory: [
      'A transformer is a closed steel core with two windings on it. The alternating current in the primary winding makes an alternating magnetic flux in the core; the flux induces an EMF in the secondary winding. Every turn gets the same EMF, so $$U_1/U_2 = N_1/N_2 = K$$',
      'The core gathers the magnetic flux and carries it to the secondary winding. Without the yoke, or without any core, most of the flux leaks away and $U_2$ falls sharply.',
      'At no load only a small magnetising current flows in the primary; it is limited by the inductive reactance of the winding $X_L = 2πfL$. A coil without a core has a small inductance, so the current is very large and the winding overheats.',
      'The core is made of thin insulated steel sheets to reduce eddy currents.',
    ],
    steps: [
      'Assemble the core: choose "Closed core". Choose the primary winding $N_1$ and the voltage $U_1$.',
      'Choose a tap $N_2$ of the secondary coil, set the voltmeter range, read $U_2$ and record it. Repeat for all taps.',
      'Take the yoke off ("Without the yoke"), then remove the core, and repeat. Watch how the primary current $I_1$ changes.',
      'Compare the graphs: how does the gradient of the $U_2(N_2)$ line depend on the core?',
    ],
    questions: [
      'How does $U_2$ depend on $N_2$ with the closed core? Find the turns ratio.',
      'Why does $U_2$ fall when the yoke is removed, and when the core is removed?',
      'Why must a transformer never be connected to the mains without its core?',
      'How should a transformer be assembled to step the voltage up? To step it down?',
    ],
  },
};

const W = 900, H = 460;
const MV = { x: 660, y: 200, w: 210, h: 160 };
const ZOOM: [number, number, number, number] = [660, 40, 210, 96];
const COLORS = ['#2f6fdf', '#d9822b', '#868e96'];
type Row = { core: number; N1: number; U1: number; N2: number; U2: number; ok: boolean };

/** A coil on a limb: former and turns. */
function coil(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, n: number) {
  kit.box(c, x, y, w, h, 'rgba(240,226,200,0.95)', '#8a6a3b', 4);
  const p = (h - 12) / n;
  for (let i = 0; i < n; i++) { const Y = y + 6 + (i + 0.5) * p; kit.line(c, x + 2, Y + p * 0.25, x + w - 2, Y - p * 0.25, '#b5651d', Math.min(5, p * 0.6)); }
}

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ажыратылатын өзекше, бірінші реттік катушка, тармақтары бар екінші реттік катушка, вольтметр және амперметр', core: 'Өзекше', cores: ['Тұйық өзекше', 'Жапқышсыз', 'Өзекшесіз'], N1: 'Бірінші реттік орама N₁', U1: 'Кернеу U₁', tap: 'Екінші реттік тармақ N₂', rg: 'Вольтметр шегі', U2: 'Вольтметр көрсетуі U₂', need: 'Кернеуді вольтпен енгізіңіз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', small: 'Тілше тым аз ауытқыған — кішірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} В.`, supply: 'Кернеу көзі', zoom: 'Ұлғайтқыш', yoke: 'Жапқыш', hot: 'Орама қызып жатыр!', col: { n: '№', core: 'Өзекше', N1: 'N₁', U1: 'U₁, В', N2: 'N₂', U2: 'U₂, В', K: 'K = U₁/U₂', Ni: 'N₁/N₂', ch: 'Тексеру' }, chart: 'Екінші реттік кернеудің орам санына тәуелділігі' },
      { scene: 'A core that comes apart, a primary coil, a secondary coil with taps, a voltmeter and an ammeter', core: 'Core', cores: ['Closed core', 'Without the yoke', 'No core'], N1: 'Primary turns N₁', U1: 'Voltage U₁', tap: 'Secondary tap N₂', rg: 'Voltmeter range', U2: 'Voltmeter reading U₂', need: 'Enter the voltage in volts.', over: 'The needle is off the scale: choose a larger range.', small: 'The needle moves too little: choose a smaller range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} V.`, supply: 'AC supply', zoom: 'Magnifier', yoke: 'Yoke', hot: 'The winding is overheating!', col: { n: 'No.', core: 'Core', N1: 'N₁', U1: 'U₁, V', N2: 'N₂', U2: 'U₂, V', K: 'K = U₁/U₂', Ni: 'N₁/N₂', ch: 'Check' }, chart: 'Secondary voltage against the number of secondary turns' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, V = L.u('V', c.lang);
    let ci = 0, N1: number = 400, U1 = 6, N2: number = 200, ri = 2, yoke = 0;
    const k = () => CORES[ci];
    const U2now = () => secondary(U1, N1, N2, k().k);
    const coreSel = c.select<string>({ label: S.core, options: S.cores.map((q, i) => ({ value: String(i), text: q })), value: '0', onChange: (v) => { ci = Number(v); uE.clear(); } });
    const n1Sel = c.select<string>({ label: S.N1, options: PRIMARY.map((q) => ({ value: String(q), text: String(q) })), value: '400', onChange: (v) => { N1 = Number(v); uE.clear(); } });
    const uS = c.slider({ label: S.U1, unit: V, min: 2, max: 8, step: 1, value: U1, onInput: (v) => { U1 = v; uE.clear(); } });
    const tSel = c.select<string>({ label: S.tap, options: TAPS.map((q) => ({ value: String(q), text: String(q) })), value: '200', onChange: (v) => { N2 = Number(v); uE.clear(); } });
    const rSel = c.select<string>({ label: S.rg, options: RANGES.map((q, i) => ({ value: String(i), text: `${q.max} ${V}` })), value: '2', onChange: (v) => { ri = Number(v); } });
    const uE = c.entry({ label: S.U2, unit: V });
    const recB = c.button(c.w.record, () => {
      const U2 = U2now(), rg = RANGES[ri];
      if (U2 > rg.max * 1.02) { c.msg.say(S.over); return; }
      if (ri > bestRange(U2) && U2 < rg.max / 4) { c.msg.say(S.small); return; }
      const a = uE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const ok = readOk(a, U2, rg.minor);
      table.add({ core: ci, N1, U1, N2, U2: a, ok });
      pts[ci].points.push([N2, a]); pts[ci].points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(U2, 2)));
      c.result({ core: k().id, N1, U1_V: U1, N2, U2_V: a });
    }, 'pri');
    c.panel(c.group('', coreSel.el, n1Sel.el, uS.el), c.group('', tSel.el, rSel.el, uE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.core, cell: (r) => S.cores[r.core] },
      { head: S.col.N1, cell: (r) => String(r.N1) },
      { head: S.col.U1, cell: (r) => String(r.U1) },
      { head: S.col.N2, cell: (r) => String(r.N2) },
      { head: S.col.U2, cell: (r) => c.n(r.U2, 2) },
      { head: S.col.K, cell: (r) => c.n(r.U1 / r.U2, 2) },
      { head: S.col.Ni, cell: (r) => c.n(r.N1 / r.N2, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'N₂', yLabel: c.t('U₂, В', 'U₂, V'), x: [0, 850], y: [0, 35], legend: true });
    const pts = CORES.map((_, i) => chart.add({ name: S.cores[i], color: COLORS[i], points: [], dots: true }));

    c.view3d(() => ({ N1, N2, U1, U2: U2now(), yoke, ci }));
    c.loop((dt, t) => {
      const U2 = U2now(), rg = RANGES[ri], I1 = noLoadCurrent(U1, N1, k().lm);
      yoke += ((ci === 1 ? 1 : 0) - yoke) * Math.min(1, dt * 4);
      st.begin();
      // supply and the primary ammeter
      kit.box(ctx, 24, 150, 120, 170, '#e9eaee', D.line, 8);
      kit.txt(ctx, S.supply, 84, 166, { size: 11, color: D.mute });
      kit.txt(ctx, '~', 84, 200, { size: 36, weight: 600 });
      lcd(ctx, 34, 236, 100, 34, c.n(U1, 1), V);
      kit.txt(ctx, `50 ${L.u('Hz', c.lang)}`, 84, 296, { size: 12, color: D.mute });
      kit.txt(ctx, 'I₁', 30, 382, { size: 14, weight: 600, align: 'left' });
      kit.line(ctx, 181, 214, 150, 362, 'rgba(29,43,216,0.35)', 1, [3, 3]);
      lcd(ctx, 52, 364, 130, 36, I1 < 1 ? c.n(I1 * 1000, 0) : c.n(I1, 2), I1 < 1 ? L.u('mA', c.lang) : L.u('A', c.lang));
      if (I1 > 0.5) kit.txt(ctx, S.hot, 120, 420, { size: 12, weight: 600, color: D.red });
      // core: U-shaped part, and the yoke on top (lifted off when removed)
      if (ci !== 2) {
        kit.box(ctx, 230, 330, 280, 56, '#8d939c', D.metalDark, 3);
        kit.box(ctx, 230, 136, 56, 220, '#8d939c', D.metalDark, 3);
        kit.box(ctx, 454, 136, 56, 220, '#8d939c', D.metalDark, 3);
        for (let y = 142; y < 384; y += 8) { kit.line(ctx, 232, y, 284, y, 'rgba(255,255,255,0.18)', 1); kit.line(ctx, 456, y, 508, y, 'rgba(255,255,255,0.18)', 1); }
      }
      if (ci !== 2) {
        const yy = 80 - yoke * 56;
        kit.box(ctx, 230, yy, 280, 56, '#9aa0aa', D.metalDark, 3); kit.txt(ctx, S.yoke, 370, yy + 28, { size: 11, color: '#fff' });
      }
      // flux arrows: strong in a closed core, weak otherwise
      const ph = Math.sin(2 * Math.PI * 0.5 * t), al = Math.abs(ph) * (0.15 + 0.85 * k().k);
      if (ci !== 2 && al > 0.06) { const s = ph > 0 ? 1 : -1, col = `rgba(29,43,216,${al.toFixed(2)})`; kit.arrow(ctx, 370 + 22 * s, 358, 370 - 22 * s, 358, col, 3, 10); if (ci === 0) kit.arrow(ctx, 370 - 22 * s, 108, 370 + 22 * s, 108, col, 3, 10); }
      // windings
      const nd = (N: number) => 4 + Math.round(N / 80);
      coil(ctx, 218, 170, 80, 150, nd(N1));
      coil(ctx, 442, 160, 80, 170, 14);
      kit.txt(ctx, `N₁ = ${N1}`, 258, 410, { size: 14, weight: 600 });
      meterSym(ctx, 144, 200, 218, 200, 'A', true, true); wire(ctx, [[144, 290], [218, 290]]);
      // secondary taps along the right side of the coil (0 at the bottom)
      const tapY = (n: number) => 330 - ((TAPS.indexOf(n as (typeof TAPS)[number]) + 1) * 156) / TAPS.length;
      const yt = tapY(N2);
      wire(ctx, [[542, yt], [585, yt], [585, 400], [MV.x + 24, 400], [MV.x + 24, MV.y + MV.h - 7]], D.red, 1.6);
      wire(ctx, [[542, 330], [575, 330], [575, 420], [MV.x + MV.w - 24, 420], [MV.x + MV.w - 24, MV.y + MV.h - 7]], D.ink, 1.6);
      TAPS.forEach((n) => {
        const y = tapY(n), on = n === N2;
        kit.line(ctx, 522, y, 534, y, D.ink, 1.2);
        kit.circle(ctx, 538, y, 4, on ? D.red : '#fff', D.ink, 1.2);
        kit.txt(ctx, String(n), 548, y, { size: 10, align: 'left', color: on ? D.red : D.mute, bg: '#fff' });
      });
      kit.line(ctx, 522, 330, 534, 330, D.ink, 1.2); kit.circle(ctx, 538, 330, 4, '#fff', D.ink, 1.2); kit.txt(ctx, '0', 548, 330, { size: 10, align: 'left', color: D.mute, bg: '#fff' });
      kit.txt(ctx, `N₂ = ${N2}`, 482, 410, { size: 14, weight: 600 });
      // voltmeter and its magnifier
      const v = Math.min(U2, rg.max * 1.05);
      const pic = () => meterAC(ctx, MV, v, rg, 'V', V, c.lang);
      pic();
      zoom(ctx, needleSpot(MV, v, rg), ZOOM, pic, S.zoom);
    });
    c.msg.say(c.t('Өзекшені жинап, екінші реттік тармақтарды ауыстыра отырып, U₂ кернеуін өлшеңіз.', 'Assemble the core and measure U₂ for different secondary taps.'));
  },
});
