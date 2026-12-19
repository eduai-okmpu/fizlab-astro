/** 11.1B-6 Transmitting electric power over distance: choose the line voltage, length and wire section, read the line current and find how much power is lost as heat in the wires. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { meter, meterSym, needleSpot, wire, readOk } from '../_lib/B-circuit';
import { lcd } from '../_lib/K-mag';
import { pu, pylon, transformerSym, house, cap, fitRange } from '../_lib/P-ac';
import { P0, VOLTAGES, SECTIONS, RANGES, line, loss, sent, lineResistance } from './physics';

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
const MA = { x: 300, y: 12, w: 210, h: 160 };
const ZOOM: [number, number, number, number] = [528, 36, 180, 84];
const PY = [270, 400, 530, 660];
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e', '#7a4fc2', '#d9a400', '#0b7285', '#c2255c', '#868e96'];
type Row = { U: number; l: number; S: number; I: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электр станциясы, трансформаторлар, электр беру желісінің тіректері, қала, амперметр және вольтметрлер', U: 'Беру кернеуі U', l: 'Желінің ұзындығы l', S: 'Сымның қимасы S', rg: 'Амперметр шегі', I: 'Желідегі ток I', need: 'Ток күшін ампермен енгізіңіз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', small: 'Тілше тым аз ауытқыған — кішірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} А.`, st: 'Электр станциясы', up: 'жоғарылатқыш', down: 'төмендеткіш', town: 'Қала', zoom: 'Ұлғайтқыш', hot: 'Сымдар қызып кетті!', col: { n: '№', U: 'U, кВ', l: 'l, км', S: 'S, мм²', I: 'I, А', R: 'R, Ом', dP: 'ΔP = I²R, кВт', P: 'P = UI, МВт', sh: 'ΔP/P, %', ch: 'Тексеру' }, chart: 'Шығын үлесінің беру кернеуіне тәуелділігі' },
      { scene: 'A power station, transformers, pylons of a power line, a town, an ammeter and voltmeters', U: 'Transmission voltage U', l: 'Length of the line l', S: 'Wire cross-section S', rg: 'Ammeter range', I: 'Current in the line I', need: 'Enter the current in amperes.', over: 'The needle is off the scale: choose a larger range.', small: 'The needle moves too little: choose a smaller range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} A.`, st: 'Power station', up: 'step-up', down: 'step-down', town: 'Town', zoom: 'Magnifier', hot: 'The wires are overheating!', col: { n: 'No.', U: 'U, kV', l: 'l, km', S: 'S, mm²', I: 'I, A', R: 'R, Ω', dP: 'ΔP = I²R, kW', P: 'P = UI, MW', sh: 'ΔP/P, %', ch: 'Check' }, chart: 'Lost share of power against the transmission voltage' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, A = L.u('A', c.lang), kV = pu('kV', c.lang), km = pu('km', c.lang), mm2 = pu('mm2', c.lang);
    let U: number = 6, l = 50, Sx: number = 95, ri = 2, phase = 0;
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

    c.loop((dt) => {
      const q = now(), rg = RANGES[ri], shown = Math.min(q.I, rg.max * 1.05);
      phase += dt * Math.min(3, 0.4 + q.I / 60);
      st.begin();
      ctx.fillStyle = D.sky; ctx.fillRect(0, 180, W, G - 180);
      ctx.fillStyle = D.grass; ctx.fillRect(0, G, W, H - G);
      // the station and the step-up transformer
      kit.box(ctx, 24, 300, 110, 100, '#d6d9df', D.line, 3);
      kit.box(ctx, 98, 236, 18, 64, '#b9bec7', D.line, 2);
      kit.circle(ctx, 62, 350, 18, '#fff', D.ink, 2); kit.txt(ctx, 'G', 62, 351, { size: 15, weight: 700 });
      cap(ctx, S.st, 79, 418, D.ink, 11);
      transformerSym(ctx, 180, 340, 16, S.up);
      wire(ctx, [[80, 350], [150, 340]], D.ink, 1.5);
      // line: wires from the transformer through the ammeter and over the pylons
      const tips = PY.map((x) => ({ x, y: pylon(ctx, x, G, 150) }));
      const heat = Math.min(1, q.share * 2), col = `rgb(${Math.round(60 + 190 * heat)},${Math.round(64 - 30 * heat)},${Math.round(72 - 40 * heat)})`;
      for (const s of [-30, 30]) {
        const pts: [number, number][] = tips.map((p) => [p.x + s, p.y]);
        pts.push([745, 340 + s / 6]);
        ctx.strokeStyle = col; ctx.lineWidth = 2 + 2 * heat; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 18, x1, y1); }
        ctx.stroke();
        // moving charges along the top wire's spans
        for (let i = 0; i < tips.length - 1; i++) {
          const k = (phase + i * 0.37) % 1, x0 = tips[i].x + s, x1 = tips[i + 1].x + s, yy = tips[i].y + 18 * 4 * k * (1 - k) * 0.5;
          kit.circle(ctx, x0 + (x1 - x0) * k, yy + 2, 2.6, D.red, null);
        }
      }
      // the start of the two wires: one straight from the transformer, the other through the ammeter
      wire(ctx, [[205, 342], [236, 342], [236, tips[0].y], [PY[0] - 30, tips[0].y]], D.ink, 1.5);
      wire(ctx, [[180, 324], [180, 240], [186, 240]], D.ink, 1.5);
      meterSym(ctx, 186, 240, 246, 240, 'A', true, true);
      wire(ctx, [[246, 240], [PY[0] + 30, 240], [PY[0] + 30, tips[0].y]], D.ink, 1.5);
      cap(ctx, `l = ${l} ${km},  S = ${Sx} ${mm2}`, 465, 212, D.ink, 12, 600);
      if (q.share > 0.3) cap(ctx, S.hot, 465, 236, D.red, 12, 600);
      // step-down transformer and the town
      transformerSym(ctx, 760, 340, 16, S.down);
      const glow = q.Pload / P0;
      for (const [x, w] of [[810, 34], [848, 28], [880, 22]] as const) house(ctx, x, G, w, glow);
      wire(ctx, [[776, 340], [800, 360]], D.ink, 1.5);
      cap(ctx, S.town, 846, 418, D.ink, 11);
      // meters: line ammeter with magnifier, voltmeters at both ends
      const pic = () => meter(ctx, MA, shown, rg, { letter: 'A', unit: A, lang: c.lang, title: '~' });
      pic();
      kit.inset(ctx, needleSpot(MA, shown, rg), ZOOM, pic, S.zoom);
      kit.txt(ctx, 'U₁', 30, 150, { size: 14, weight: 600, align: 'left' });
      lcd(ctx, 60, 132, 150, 36, c.n(q.U / 1000, 2), kV);
      kit.txt(ctx, 'U₂', 730, 150, { size: 14, weight: 600, align: 'left' });
      lcd(ctx, 760, 132, 124, 36, c.n(Math.max(0, q.U2) / 1000, 2), kV);
      kit.txt(ctx, `P₀ = ${c.n(P0 / 1e6, 0)} ${L.u('MW', c.lang)}`, 822, 100, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Беру кернеуін өзгерте отырып, әр жолы желідегі токты амперметрден оқып жазыңыз.', 'Change the transmission voltage and each time read the current in the line on the ammeter and record it.'));
  },
});
