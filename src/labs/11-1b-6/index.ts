/** 11.1B-6 Transmitting electric power over distance: choose the line voltage, length and wire section, read the line current and find how much power is lost as heat in the wires. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { meterSym, needleSpot, wire, readOk, type Pt } from '../_lib/B-circuit';
import * as E from '../_lib/E-waves';
import { pu, transformerSym, house, cap, fitRange } from '../_lib/P-ac';
import { zoom, meterAC, acFlow } from '../_lib/QA-A';
import { P0, VOLTAGES, SECTIONS, RANGES, line, loss, sent, lineResistance, lineCurrent, lossShare } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электр энергиясын қашыққа беру кезіндегі сымдардағы қуат шығынын зерттеу және оның беру кернеуіне, желінің ұзындығына және сымның қимасына тәуелділігін анықтау.',
    equipment: ['Электр станциясы және жоғарылатқыш трансформатор ($6$–$220$ кВ)', 'Екі сымды алюминий электр беру желісі ($ρ = 2,8 · 10^{-8}$ Ом·м)', 'Төмендеткіш трансформатор және тұтынушылар (қала, $2$ МВт)', 'Желідегі амперметр', 'Желінің басы мен соңындағы цифрлық вольтметрлер'],
    theory: [
      'Ұзындығы $l$ екі сымды желінің кедергісі: $$R = ρ {2l}/S$$ Желімен ток $I$ өткенде сымдарда жылу түрінде $ΔP = I^2 R$ қуат бөлінеді.',
      'Станция $P = UI$ қуатын жібереді. Берілетін қуат тұрақты болғанда ток $I = P/U$, сондықтан шығын: $$ΔP = {P^2 R}/{U^2}$$ Кернеуді $10$ есе арттырсақ, шығын $100$ есе азаяды.',
      'Сондықтан станцияда кернеу жоғарылатқыш трансформатормен жүздеген киловольтқа дейін көтеріледі, ал тұтынушыларға жетер алдында төмендеткіш трансформатормен азайтылады.',
      'Желінің соңындағы кернеу басындағыдан кіші: $U_2 = U - IR$. Шығынды осы кернеу түсуімен де табуға болады: $ΔP = I(U - U_2)$.',
    ],
    steps: [
      'Желінің ұзындығын $l$ және сымның қимасын $S$ таңдаңыз. Беру кернеуін $6$ кВ етіп қойыңыз.',
      'Амперметрдің шегін таңдап, ток күшін $I$ ұлғайтқыштан оқыңыз да, кестеге жазыңыз. Кестеде $R$, $ΔP = I^2R$ және шығын үлесі $ΔP/P$ есептеледі.',
      'Барлық кернеулер үшін өлшеуді қайталаңыз. Шығын үлесінің кернеуге тәуелділігінің графигін талдаңыз.',
      'Ұзындықты немесе қиманы өзгертіп, тәжірибені қайталаңыз.',
    ],
    questions: [
      'Беру кернеуі артқанда желідегі ток пен шығын қалай өзгереді? Неліктен?',
      'Кернеуді $10$ кВ-тан $110$ кВ-қа арттырғанда шығын шамамен неше есе азаяды?',
      'Шығынды азайтудың тағы қандай жолдары бар? Неліктен сымды өте жуан етіп жасау тиімсіз?',
      'Неліктен өте жоғары кернеуді үйлерге тікелей беруге болмайды?',
    ],
  },
  en: {
    aim: 'To study the power lost in the wires when electric power is sent over a distance, and how it depends on the transmission voltage, the length of the line and the cross-section of the wire.',
    equipment: ['A power station with a step-up transformer ($6$–$220$ kV)', 'A two-wire aluminium power line ($ρ = 2.8 · 10^{-8}$ Ω·m)', 'A step-down transformer and the consumers (a town, $2$ MW)', 'An ammeter in the line', 'Digital voltmeters at the start and the end of the line'],
    theory: [
      'The resistance of a two-wire line of length $l$ is $$R = ρ {2l}/S$$ A current $I$ in the line gives out the power $ΔP = I^2 R$ as heat in the wires.',
      'The station sends the power $P = UI$. For a given power the current is $I = P/U$, so the loss is $$ΔP = {P^2 R}/{U^2}$$ Ten times the voltage means a hundred times smaller loss.',
      'This is why the voltage at the station is raised to hundreds of kilovolts by a step-up transformer and lowered by a step-down transformer before it reaches the consumers.',
      'The voltage at the end of the line is less than at the start: $U_2 = U - IR$. The loss can also be found from this voltage drop: $ΔP = I(U - U_2)$.',
    ],
    steps: [
      'Choose the length $l$ of the line and the cross-section $S$ of the wire. Set the transmission voltage to $6$ kV.',
      'Choose the ammeter range, read the current $I$ in the magnifier and record it. The table works out $R$, $ΔP = I^2R$ and the lost share $ΔP/P$.',
      'Repeat for every voltage. Study the graph of the lost share against the voltage.',
      'Change the length or the cross-section and repeat.',
    ],
    questions: [
      'How do the current in the line and the loss change when the voltage is raised? Why?',
      'About how many times smaller is the loss at $110$ kV than at $10$ kV?',
      'What other ways are there to reduce the loss? Why is it not worth making the wires very thick?',
      'Why can a very high voltage not be brought straight into homes?',
    ],
  },
};

const W = 900, H = 460, G = 400;
const MA = { x: 236, y: 10, w: 210, h: 160 };
const ZOOM: [number, number, number, number] = [470, 46, 196, 84];
const PY = [290, 420, 550, 680];
const YU = 262, YL = 292, ARM = 22, SAG = 16;
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e', '#7a4fc2', '#d9a400', '#0b7285', '#c2255c', '#868e96'];
type Row = { U: number; l: number; S: number; I: number; ok: boolean };

/** A lattice tower of height h at (x, ground y) with two cross-arms; the conductors hang on the right-hand insulators. */
function tower(c: CanvasRenderingContext2D, x: number, y: number, h: number) {
  const top = y - h, D = kit.COL;
  c.strokeStyle = D.metalDark; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(x - 24, y); c.lineTo(x - 4, top); c.lineTo(x + 4, top); c.lineTo(x + 24, y); c.stroke();
  c.lineWidth = 1;
  for (let k = 0; k < 6; k++) {
    const y1 = top + (h * k) / 6, y2 = top + (h * (k + 1)) / 6, w1 = 4 + (20 * k) / 6, w2 = 4 + (20 * (k + 1)) / 6;
    c.beginPath(); c.moveTo(x - w1, y1); c.lineTo(x + w2, y2); c.moveTo(x + w1, y1); c.lineTo(x - w2, y2); c.stroke();
  }
  for (const ya of [YU - 10, YL - 10]) {
    kit.line(c, x - ARM - 4, ya, x + ARM + 4, ya, D.metalDark, 2.4);
    for (const s of [-1, 1]) kit.line(c, x + s * ARM, ya, x + s * ARM, ya + 10, '#8aa0b8', 3.5);
  }
}

/** Points of a sagging span from (x0, y) to (x1, y). */
const span = (x0: number, x1: number, y: number, sag: number): Pt[] => Array.from({ length: 13 }, (_, i) => { const k = i / 12; return [x0 + (x1 - x0) * k, y + 4 * sag * k * (1 - k)] as Pt; });

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электр станциясы, трансформаторлар, электр беру желісінің тіректері, қала, амперметр және вольтметрлер', U: 'Беру кернеуі U', l: 'Желінің ұзындығы l', S: 'Сымның қимасы S', rg: 'Амперметр шегі', I: 'Желідегі ток I', need: 'Ток күшін ампермен енгізіңіз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', small: 'Тілше тым аз ауытқыған — кішірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} А.`, st: 'Электр станциясы', up: 'жоғарылатқыш', down: 'төмендеткіш', town: 'Қала', zoom: 'Ұлғайтқыш', hot: 'Сымдар қызып кетті!', u1: 'Желі басындағы кернеу U₁', u2: 'Желі соңындағы кернеу U₂', theo: 'теория', col: { n: '№', U: 'U, кВ', l: 'l, км', S: 'S, мм²', I: 'I, А', R: 'R, Ом', dP: 'ΔP = I²R, кВт', P: 'P = UI, МВт', sh: 'ΔP/P, %', ch: 'Тексеру' }, chart: 'Шығын үлесінің беру кернеуіне тәуелділігі' },
      { scene: 'A power station, transformers, pylons of a power line, a town, an ammeter and voltmeters', U: 'Transmission voltage U', l: 'Length of the line l', S: 'Wire cross-section S', rg: 'Ammeter range', I: 'Current in the line I', need: 'Enter the current in amperes.', over: 'The needle is off the scale: choose a larger range.', small: 'The needle moves too little: choose a smaller range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} A.`, st: 'Power station', up: 'step-up', down: 'step-down', town: 'Town', zoom: 'Magnifier', hot: 'The wires are overheating!', u1: 'Voltage at the start U₁', u2: 'Voltage at the end U₂', theo: 'theory', col: { n: 'No.', U: 'U, kV', l: 'l, km', S: 'S, mm²', I: 'I, A', R: 'R, Ω', dP: 'ΔP = I²R, kW', P: 'P = UI, MW', sh: 'ΔP/P, %', ch: 'Check' }, chart: 'Lost share of power against the transmission voltage' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, A = L.u('A', c.lang), kV = pu('kV', c.lang), km = pu('km', c.lang), mm2 = pu('mm2', c.lang);
    let U: number = 6, l = 50, Sx: number = 95, ri = 2;
    const now = () => line(U, l, Sx);
    const uSel = c.select<string>({ label: S.U, options: VOLTAGES.map((q) => ({ value: String(q), text: `${q} ${kV}` })), value: '6', onChange: (v) => { U = Number(v); iE.clear(); } });
    const lS = c.slider({ label: S.l, unit: km, min: 10, max: 100, step: 10, value: l, onInput: (v) => { l = v; iE.clear(); } });
    const sSel = c.select<string>({ label: S.S, options: SECTIONS.map((q) => ({ value: String(q), text: `${q} ${mm2}` })), value: '95', onChange: (v) => { Sx = Number(v); iE.clear(); } });
    const rgSel = c.select<string>({ label: S.rg, options: RANGES.map((q, i) => ({ value: String(i), text: `${q.max} ${A}` })), value: '2', onChange: (v) => { ri = Number(v); } });
    const iE = c.entry({ label: S.I, unit: A });
    const series = new Map<string, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const I = now().I, rg = RANGES[ri];
      if (I > rg.max * 1.02) { c.msg.say(S.over); return; }
      if (ri > fitRange(I, RANGES) && I < rg.max / 5) { c.msg.say(S.small); return; }
      const a = iE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const ok = readOk(a, I, rg.minor), R = lineResistance(l, Sx);
      table.add({ U, l, S: Sx, I: a, ok });
      const key = `${l}-${Sx}`;
      if (!series.has(key)) series.set(key, chart.add({ name: `${l} ${km}, ${Sx} ${mm2}`, color: COLORS[series.size % COLORS.length], points: [], dots: true }));
      const s = series.get(key)!; s.points.push([U, (100 * loss(a, R)) / sent(U * 1000, a)]); s.points.sort((p, q) => p[0] - q[0]);
      if (!theo.has(key)) {
        const th = chart.add({ name: '', color: s.color, points: [], dash: [5, 4] });
        for (let u = 6; u <= 220; u += 2) th.points.push([u, 100 * lossShare(u * 1000, lineCurrent(u * 1000, l, Sx), R)]);
        theo.set(key, th);
      }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(I, 1)));
      c.result({ U_kV: U, l_km: l, S_mm2: Sx, I_A: a, R_ohm: R, loss_kW: loss(a, R) / 1000, loss_percent: (100 * loss(a, R)) / sent(U * 1000, a) });
    }, 'pri');
    c.panel(c.group('', uSel.el, lS.el, sSel.el), c.group('', rgSel.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.U, cell: (r) => String(r.U) },
      { head: S.col.l, cell: (r) => String(r.l) },
      { head: S.col.S, cell: (r) => String(r.S) },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.R, cell: (r) => c.n(lineResistance(r.l, r.S), 1) },
      { head: S.col.dP, cell: (r) => c.n(loss(r.I, lineResistance(r.l, r.S)) / 1000, 1) },
      { head: S.col.P, cell: (r) => c.n(sent(r.U * 1000, r.I) / 1e6, 2) },
      { head: S.col.sh, cell: (r) => c.n((100 * loss(r.I, lineResistance(r.l, r.S))) / sent(r.U * 1000, r.I), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, кВ', 'U, kV'), yLabel: 'ΔP/P, %', x: [0, 230], y: [0, 100], legend: true });

    const theo = new Map<string, kit.Series>();
    let swing = 0;
    c.view3d(() => ({ U, l, Sx }));
    c.loop((dt) => {
      const q = now(), rg = RANGES[ri], shown = Math.min(q.I, rg.max * 1.05);
      swing += dt * 2 * Math.PI * 0.8;
      st.begin();
      ctx.fillStyle = D.sky; ctx.fillRect(0, 184, W, G - 184);
      ctx.fillStyle = D.grass; ctx.fillRect(0, G, W, H - G);
      // the station: a hall with a chimney, the generator inside
      kit.box(ctx, 96, 250, 20, 70, '#b9bec7', D.line, 2);
      kit.box(ctx, 20, 300, 120, 100, '#d6d9df', D.line, 3);
      for (const x of [36, 104]) kit.box(ctx, x, 318, 20, 22, '#eef3fb', D.line, 2);
      kit.circle(ctx, 80, 362, 17, '#fff', D.ink, 2); kit.txt(ctx, 'G', 80, 363, { size: 15, weight: 700 });
      cap(ctx, S.st, 80, 418, D.ink, 11);
      transformerSym(ctx, 180, 362, 16);
      cap(ctx, S.up, 192, 438, D.mute, 11);
      wire(ctx, [[97, 362], [155, 362]], D.ink, 1.6);
      // pylons and the two wires of the line; they redden as they heat up
      for (const x of PY) tower(ctx, x, G, 164);
      const heat = Math.min(1, q.share * 2), col = `rgb(${Math.round(60 + 190 * heat)},${Math.round(64 - 30 * heat)},${Math.round(72 - 40 * heat)})`;
      const amp = Math.min(10, 2 + q.I / 40);
      for (const y of [YU, YL]) {
        const pts: Pt[] = [];
        for (let i = 0; i < PY.length - 1; i++) pts.push(...span(PY[i] + ARM, PY[i + 1] + ARM, y, SAG));
        ctx.strokeStyle = col; ctx.lineWidth = 2 + 2 * heat; ctx.beginPath(); pts.forEach(([x, yy], i) => (i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); ctx.stroke();
        acFlow(ctx, pts, swing, amp, 'rgba(29,43,216,0.85)', 30);
      }
      // from the step-up transformer to the first pylon: the upper wire goes through the ammeter
      wire(ctx, [[189, 346], [189, YU], [200, YU]], D.ink, 1.6);
      meterSym(ctx, 200, YU, 256, YU, 'A', true, true);
      wire(ctx, [[256, YU], [PY[0] + ARM, YU]], D.ink, 1.6);
      wire(ctx, [[196, 362], [222, 362], [222, YL], [PY[0] + ARM, YL]], D.ink, 1.6);
      // from the last pylon down to the step-down transformer and the town
      const xe = PY[PY.length - 1] + ARM;
      wire(ctx, [[xe, YU], [761, YU], [761, 346]], col, 1.8);
      wire(ctx, [[xe, YL], [740, YL], [740, 362], [745, 362]], col, 1.8);
      transformerSym(ctx, 770, 362, 16);
      cap(ctx, S.down, 760, 438, D.mute, 11);
      wire(ctx, [[795, 362], [810, 362], [810, 386]], D.ink, 1.6);
      const glow = q.Pload / P0;
      for (const [x, w] of [[818, 34], [854, 28], [884, 22]] as const) house(ctx, x, G, w, glow);
      cap(ctx, S.town, 852, 418, D.ink, 11);
      cap(ctx, `l = ${l} ${km},  S = ${Sx} ${mm2}`, 485, 206, D.ink, 12, 600);
      if (q.share > 0.3) cap(ctx, S.hot, 485, 230, D.red, 12, 600);
      // instruments: the line ammeter with its magnifier, and the voltages at both ends
      const pic = () => meterAC(ctx, MA, shown, rg, 'A', A, c.lang);
      pic();
      zoom(ctx, needleSpot(MA, shown, rg), ZOOM, pic, S.zoom);
      kit.line(ctx, 228, YU - 16, 300, MA.y + MA.h, 'rgba(29,43,216,0.35)', 1, [3, 3]);
      E.lcd(ctx, 110, 92, 150, `${c.n(q.U / 1000, 2)} ${kV}`, { h: 40, size: 20, label: S.u1 });
      E.lcd(ctx, 790, 92, 150, `${c.n(Math.max(0, q.U2) / 1000, 2)} ${kV}`, { h: 40, size: 20, label: S.u2 });
      kit.txt(ctx, `P₀ = ${c.n(P0 / 1e6, 0)} ${L.u('MW', c.lang)}`, 790, 132, { size: 11, color: D.mute });
    });
    c.msg.say(c.t('Беру кернеуін өзгерте отырып, әр жолы желідегі токты амперметрден оқып жазыңыз.', 'Change the transmission voltage and each time read the current in the line on the ammeter and record it.'));
  },
});
