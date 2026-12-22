/** 8.3-3 The four-stroke engine: stop the model at any moment, name the stroke, read the piston depth on a ruler and the gas pressure on a manometer, and build the p–V diagram of the cycle. */
import * as kit from '../../kit';
import * as Hg from '../_lib/H-gas';
import * as K from '../_lib/QA-K';
import { zoom } from '../_lib/QA-A';
import { STROKES, strokeAt, valves, pistonX, depth, chamber, cylVolume, pistonArea, gasPressure, ratioFrom, BORE, STROKE_MM, ROD, type Stroke } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Төрт тактілі іштен жанатын қозғалтқыштың жұмыс циклін модельде зерттеу: әр тактіні клапандар мен поршеньнің қозғалысы бойынша анықтау, поршень орны мен цилиндрдегі газ қысымын өлшеп, циклдің p–V диаграммасын салу және сығу дәрежесін табу.',
    equipment: ['Іштен жанатын қозғалтқыштың қима моделі (цилиндр диаметрі $d = 80$ мм, поршень жүрісі $80$ мм)', 'Цилиндр қақпағына орнатылған манометр ($0$–$10$ МПа)', 'Поршень орнын өлшейтін миллиметрлік сызғыш'],
    theory: [
      'Іштен жанатын қозғалтқышта отын цилиндрдің ішінде жанады. Жанған газдың ішкі энергиясы поршеньді итеріп, механикалық жұмысқа айналады. Поршень шатун арқылы иінді білікті айналдырады.',
      'Бір цикл төрт тактіден тұрады, бұл кезде білік екі айналым ($720°$) жасайды. $1$ — сору: кіргізу клапаны ашық, поршень төмен жүріп, жанғыш қоспаны сорады. $2$ — сығу: клапандар жабық, поршень жоғары жүріп, қоспаны сығады. $3$ — жұмыс жүрісі: ұшқын қоспаны тұтатады, ыстық газ поршеньді төмен итереді. $4$ — шығару: шығару клапаны ашық, поршень жоғары жүріп, пайдаланылған газды шығарады.',
      'Поршеньнің үстіндегі газдың көлемі $V = S h$, мұндағы $S = {π d^2}/4$ — поршень ауданы, $h$ — цилиндр қақпағынан поршеньге дейінгі қашықтық. Поршень ең төменгі нүктеде тұрғандағы көлемнің $V_1$ ең жоғарғы нүктедегі көлемге $V_2$ қатынасы — сығу дәрежесі: $$ε = {V_1}/{V_2}$$ Бензин қозғалтқыштарында $ε = 8$–$12$, дизельдерде $ε = 14$–$22$. Сығу дәрежесі неғұрлым үлкен болса, ПӘК соғұрлым жоғары.',
      'Қысымның көлемге тәуелділігінің графигі (p–V диаграммасы) тұйық сызық болады. Жұмыс жүрісіндегі қысым сығу кезіндегіден әлдеқайда үлкен, сондықтан газ поршеньге сығуға жұмсалғаннан көп жұмыс жасайды.',
    ],
    steps: [
      '«Тоқтату» батырмасын басып, клапандардың, поршеньнің, иінді біліктің және манометр тілшесінің қозғалысын бақылаңыз. «Іске қосу» батырмасы модельді қайта жүргізеді.',
      'Модельді тоқтатып, «−5°» және «+5°» батырмаларымен білікті кез келген бұрышқа бұраңыз. Клапандар мен поршеньнің қозғалыс бағытына қарап тактіні анықтап, тізімнен таңдаңыз.',
      'Поршеньнің орнын $h$ (мм) сызғыштан, газ қысымын $p$ (МПа) манометрден ұлғайтқыштар арқылы оқып, енгізіңіз. «Кестеге жазу» батырмасын басыңыз: көлем $V = S h$ есептеледі, нүкте p–V графигіне түседі.',
      'Әр тактіден бірнеше нүкте жазыңыз, оның ішінде поршеньнің ең жоғарғы ($φ = 0°$, $360°$) және ең төменгі ($φ = 180°$, $540°$) орындарын. Кестеден $V_1$, $V_2$ және $ε$ табыңыз. Сығу дәрежесін өзгертіп, жұмыс жүрісінің басындағы қысымды салыстырыңыз.',
    ],
    questions: [
      'Қай тактілерде клапандардың екеуі де жабық? Сол тактілерде газ қысымы қалай өзгерді?',
      'Кестеңіз бойынша $V_1$, $V_2$ және сығу дәрежесін $ε = {V_1}/{V_2}$ табыңыз. Цилиндрдің жұмыс көлемі $V_1 − V_2$ неге тең?',
      'Графигіңізде бірдей көлемдегі сығу және жұмыс жүрісі кезіндегі қысымдарды салыстырыңыз. Неге жұмыс жүрісінде қысым үлкен?',
      'Бір цикл кезінде иінді білік неше айналым жасайды? Қалған үш тактіде білік қандай энергия есебінен айналады?',
    ],
  },
  en: {
    aim: 'To study the cycle of a four-stroke internal combustion engine on a model: to identify each stroke from the valves and the motion of the piston, to measure the position of the piston and the gas pressure in the cylinder, to draw the p–V diagram of the cycle and to find the compression ratio.',
    equipment: ['A cross-section model of an internal combustion engine (bore $d = 80$ mm, stroke $80$ mm)', 'A manometer on the cylinder head ($0$–$10$ MPa)', 'A millimetre ruler showing the position of the piston'],
    theory: [
      'In an internal combustion engine the fuel burns inside the cylinder. The internal energy of the burnt gas pushes the piston and turns into mechanical work. The piston turns the crankshaft through the connecting rod.',
      'One cycle has four strokes, while the shaft makes two turns ($720°$). $1$ — intake: the intake valve is open, the piston moves down and draws in the fuel mixture. $2$ — compression: both valves are shut, the piston moves up and squeezes the mixture. $3$ — power: a spark ignites the mixture and the hot gas pushes the piston down. $4$ — exhaust: the exhaust valve is open, the piston moves up and pushes out the burnt gas.',
      'The volume of gas above the piston is $V = S h$, where $S = {π d^2}/4$ is the area of the piston and $h$ the distance from the cylinder head to the piston. The ratio of the volume with the piston at its lowest point $V_1$ to the volume with the piston at its highest point $V_2$ is the compression ratio: $$ε = {V_1}/{V_2}$$ Petrol engines have $ε = 8$–$12$, diesel engines $ε = 14$–$22$. The higher the compression ratio, the higher the efficiency.',
      'The graph of pressure against volume (the p–V diagram) is a closed loop. In the power stroke the pressure is much higher than during compression, so the gas does more work on the piston than was spent on squeezing it.',
    ],
    steps: [
      'Press "Pause" and "Run" to stop and restart the model. Watch the valves, the piston, the crankshaft and the needle of the manometer.',
      'With the model stopped, turn the shaft to any angle with "−5°" and "+5°". Decide which stroke it is from the valves and the direction the piston moves, and choose it in the list.',
      'Read the position of the piston $h$ (mm) on the ruler and the gas pressure $p$ (MPa) on the manometer through the magnifiers and enter them. Press "Record in the table": the volume $V = S h$ is worked out and the point goes on the p–V graph.',
      'Record several points in every stroke, including the highest ($φ = 0°$, $360°$) and lowest ($φ = 180°$, $540°$) positions of the piston. Find $V_1$, $V_2$ and $ε$ from the table. Change the compression ratio and compare the pressure at the start of the power stroke.',
    ],
    questions: [
      'In which strokes are both valves shut? How did the gas pressure change in those strokes?',
      'From your table find $V_1$, $V_2$ and the compression ratio $ε = {V_1}/{V_2}$. What is the working volume of the cylinder, $V_1 − V_2$?',
      'On your graph compare the pressures at the same volume during compression and during the power stroke. Why is the pressure higher in the power stroke?',
      'How many turns does the crankshaft make in one cycle? What keeps the shaft turning in the other three strokes?',
    ],
  },
};

const W = 900, H = 500, CX = 200, CY = 405, R = 60, L = R * ROD, PIN = 22, PXMM = (2 * R) / STROKE_MM, BW = BORE * PXMM;
const XL = CX - BW / 2, XR = CX + BW / 2, RX = XR + 30; // ruler board left edge
const GX = 474, GY = 176, GR = 76, PMAX = 10;
const PV: K.Win = { x: 650, y: 344, w: 224, h: 112, x0: 0, x1: 500, y0: 0, y1: 9 };
const GAS: Record<Stroke, string> = { intake: 'rgba(140,205,160,0.55)', compression: 'rgba(110,185,135,0.75)', power: 'rgba(236,128,58,0.72)', exhaust: 'rgba(150,152,162,0.6)' };
const mod = (a: number) => ((a % 720) + 720) % 720;
type C2 = CanvasRenderingContext2D;

/** A thin copper pressure tube along a path. */
function tube(c: C2, pts: [number, number][]) {
  c.strokeStyle = '#b5651d'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
}

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Төрт тактілі қозғалтқыштың қимасы: цилиндр, поршень, клапандар, шатун, иінді білік, миллиметрлік сызғыш, манометр, ұлғайтқыштар және p–V диаграммасы', eps: 'Сығу дәрежесі ε', speed: 'Модель жылдамдығы', rev: 'айн/с', go: 'Іске қосу', pause: 'Тоқтату', ans: 'Такт (жауабыңыз)', st: { intake: 'сору', compression: 'сығу', power: 'жұмыс жүрісі', exhaust: 'шығару' }, hE: 'Поршень орны h', pE: 'Газ қысымы p', mm: 'мм', MPa: 'МПа', run: 'Алдымен модельді тоқтатыңыз.', need: 'Тактіні таңдап, h пен p мәндерін енгізіңіз.', okAll: 'Дұрыс! Такт та, көрсетулер де дұрыс.', badSt: (s: string) => `Такт қате: бұл — ${s}. Клапандар мен поршеньнің бағытына қараңыз.`, badRd: (h: string, p: string) => `Көрсетулер қате: h = ${h} мм, p = ${p} МПа.`, inV: 'кіргізу клапаны', exV: 'шығару клапаны', open: 'ашық', shut: 'жабық', plug: 'оталдыру шамы', piston: 'поршень', rod: 'шатун', shaft: 'иінді білік', gauge: 'Манометр', zG: 'Ұлғайтқыш: манометр', zR: 'Ұлғайтқыш: сызғыш', pv: 'p–V диаграммасы', up: 'поршень жоғары қозғалады', down: 'поршень төмен қозғалады', top: 'поршень ең жоғарғы нүктеде', low: 'поршень ең төменгі нүктеде', mix: 'жанғыш қоспа', burnt: 'жанған ыстық газ', spent: 'пайдаланылған газ', area: (s: string) => `d = ${BORE} мм,  S = ${s} см²`, col: { n: '№', phi: 'φ, °', s: 'Такт', h: 'h, мм', V: 'V, см³', p: 'p, МПа', ch: 'Көрсетулер' }, chart: 'Цилиндрдегі газ қысымының көлемге тәуелділігі (p–V диаграммасы)', meas: 'өлшеулер', ideal: 'модельдің циклі', res: (v1: string, v2: string, e: string, vh: string) => `Кестеден: $V_1 = ${v1} "см"^3$, $V_2 = ${v2} "см"^3$, $ε = {V_1}/{V_2} ≈ ${e}$, жұмыс көлемі $V_1 − V_2 ≈ ${vh} "см"^3$` },
      { scene: 'A cross-section of a four-stroke engine: cylinder, piston, valves, connecting rod, crankshaft, a millimetre ruler, a manometer, magnifiers and the p–V diagram', eps: 'Compression ratio ε', speed: 'Model speed', rev: 'rev/s', go: 'Run', pause: 'Pause', ans: 'Stroke (your answer)', st: { intake: 'intake', compression: 'compression', power: 'power', exhaust: 'exhaust' }, hE: 'Piston position h', pE: 'Gas pressure p', mm: 'mm', MPa: 'MPa', run: 'Pause the model first.', need: 'Choose the stroke and enter h and p.', okAll: 'Correct! Both the stroke and the readings are right.', badSt: (s: string) => `Wrong stroke: this is ${s}. Look at the valves and the direction of the piston.`, badRd: (h: string, p: string) => `Wrong readings: h = ${h} mm, p = ${p} MPa.`, inV: 'intake valve', exV: 'exhaust valve', open: 'open', shut: 'shut', plug: 'spark plug', piston: 'piston', rod: 'connecting rod', shaft: 'crankshaft', gauge: 'Manometer', zG: 'Magnifier: manometer', zR: 'Magnifier: ruler', pv: 'p–V diagram', up: 'the piston moves up', down: 'the piston moves down', top: 'the piston is at its highest point', low: 'the piston is at its lowest point', mix: 'fuel mixture', burnt: 'hot burnt gas', spent: 'spent gas', area: (s: string) => `d = ${BORE} mm,  S = ${s} cm²`, col: { n: 'No.', phi: 'φ, °', s: 'Stroke', h: 'h, mm', V: 'V, cm³', p: 'p, MPa', ch: 'Readings' }, chart: 'Gas pressure in the cylinder against volume (p–V diagram)', meas: 'measurements', ideal: 'cycle of the model', res: (v1: string, v2: string, e: string, vh: string) => `From the table: $V_1 = ${v1} "cm"^3$, $V_2 = ${v2} "cm"^3$, $ε = {V_1}/{V_2} ≈ ${e}$, working volume $V_1 − V_2 ≈ ${vh} "cm"^3$` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let eps = 9, spd = 0.2, phi = 30, run = true, ans: Stroke = 'intake', shownP = gasPressure(30, 9), lastPhi = -1;
    const trail: [number, number][] = [];
    const clear = () => { hE.clear(); pE.clear(); };
    const epsS = c.slider({ label: S.eps, unit: '', min: 6, max: 11, step: 0.5, value: eps, onInput: (v) => { eps = v; trail.length = 0; clear(); ideal(); } });
    const spS = c.slider({ label: S.speed, unit: S.rev, min: 0.05, max: 0.5, step: 0.05, value: spd, digits: 2, onInput: (v) => { spd = v; } });
    const setRun = (on: boolean) => { run = on; goB.textContent = run ? S.pause : S.go; if (!run) clear(); };
    const goB = c.button(S.pause, () => setRun(!run));
    const nudge = (d: number) => { phi = (Math.round(mod(phi + d) / 5) * 5) % 720; setRun(false); clear(); };
    const backB = c.button('−5°', () => nudge(-5), 'ghost'), fwdB = c.button('+5°', () => nudge(5), 'ghost');
    const aSel = c.select<Stroke>({ label: S.ans, options: STROKES.map((s) => ({ value: s, text: S.st[s] })), value: 'intake', onChange: (v) => { ans = v; } });
    const hE = c.entry({ label: S.hE, unit: S.mm }), pE = c.entry({ label: S.pE, unit: S.MPa });
    const res = c.note('');
    type Row = { phi: number; a: Stroke; s: Stroke; h: number; p: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (run) { c.msg.say(S.run); return; }
      const h = hE.read(), p = pE.read();
      if (h === null || p === null) { c.msg.say(S.need); return; }
      const s = strokeAt(phi), hT = depth(phi, eps), pT = gasPressure(phi, eps);
      const ok = Math.abs(h - hT) <= 0.5 + 1e-9 + kit.slack(hT) && Math.abs(p - pT) <= 0.1 + 1e-9 + kit.slack(pT);
      table.add({ phi, a: ans, s, h, p, ok });
      dots.points.push([cylVolume(h), p]); chart.draw();
      const vs = table.rows.map((r) => cylVolume(r.h)), v1 = Math.max(...vs), v2 = Math.min(...vs);
      if (v1 - v2 > 100 && v2 > 0) res.set(S.res(c.n(v1, 0), c.n(v2, 0), c.n(ratioFrom(v1, v2), 1), c.n(v1 - v2, 0)));
      c.msg.say(s !== ans ? S.badSt(S.st[s]) : ok ? S.okAll : S.badRd(c.n(Math.round(hT), 0), c.n(pT, 1)));
      c.result({ phi_deg: phi, answer: ans, stroke: s, h_mm: h, V_cm3: cylVolume(h), p_MPa: p, ok: ok && s === ans ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', epsS.el, spS.el, c.acts(goB, backB, fwdB)), c.group('', aSel.el, hE.el, pE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.phi, cell: (r) => c.n(r.phi, 0) },
      { head: S.col.s, cell: (r) => `${S.st[r.a]} ${r.a === r.s ? '✓' : '✗'}` },
      { head: S.col.h, cell: (r) => c.n(r.h, 0) },
      { head: S.col.V, cell: (r) => c.n(cylVolume(r.h), 0) },
      { head: S.col.p, cell: (r) => c.n(r.p, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('V, см³', 'V, cm³'), yLabel: c.t('p, МПа', 'p, MPa'), x: [0, 500], y: [0, 9], legend: true });
    const cyc = chart.add({ name: S.ideal, color: '#b9c0cc', points: [], dash: [5, 4] });
    const dots = chart.add({ name: S.meas, color: D.red, points: [], dots: true });
    const ideal = () => { cyc.points = Array.from({ length: 241 }, (_, i) => { const f = i * 3 + 0.01; return [cylVolume(depth(f, eps)), gasPressure(f, eps)] as [number, number]; }); chart.draw(); };
    ideal();

    const gOpt = { max: PMAX, minor: 0.2, major: 1, unit: S.MPa, lang: c.lang };
    c.view3d(() => ({ eps, phi, run, p: gasPressure(phi, eps), st: strokeAt(phi), V: cylVolume(depth(phi, eps)) }));
    c.loop((dt, T) => {
      if (run) phi = mod(phi + dt * spd * 360);
      const s = strokeAt(phi), v = valves(phi), a = (phi * Math.PI) / 180, p = gasPressure(phi, eps);
      shownP += (p - shownP) * Math.min(1, dt * 14);
      if (!run) shownP = p;
      const ch = chamber(eps) * PXMM, head = CY - L - R - PIN - ch;
      const pinY = CY - pistonX(phi, R, L), crown = pinY - PIN;
      st.begin();
      kit.box(ctx, 0, H - 6, W, 6, D.table, null, 0);
      // cylinder walls, gas, head with ports and valves
      const bot = head + ch + STROKE_MM * PXMM + 58;
      kit.box(ctx, XL - 22, head, 22, bot - head, '#d5d8de', D.metalDark, 3);
      kit.box(ctx, XR, head, 22, bot - head, '#d5d8de', D.metalDark, 3);
      ctx.fillStyle = '#fbfcfd'; ctx.fillRect(XL, head, BW, bot - head);
      ctx.fillStyle = GAS[s]; ctx.fillRect(XL, head, BW, crown - head);
      if (s === 'power' && phi < 392) { ctx.fillStyle = `rgba(255,205,70,${0.9 * (1 - (phi - 360) / 32)})`; ctx.fillRect(XL, head, BW, crown - head); }
      kit.box(ctx, XL - 34, head - 40, BW + 68, 40, '#c9cdd5', D.metalDark, 4);
      kit.box(ctx, XL - 110, head - 34, 104, 22, v.intake ? GAS.intake : '#eceef2', D.metalDark, 2);
      kit.box(ctx, XR + 6, head - 34, 104, 22, v.exhaust ? GAS.exhaust : '#eceef2', D.metalDark, 2);
      if (v.intake) for (let i = 0; i < 3; i++) { const x = XL - 102 + ((T * 50 + i * 30) % 84); kit.arrow(ctx, x, head - 23, x + 14, head - 23, D.green, 1.6, 6); }
      if (v.exhaust) for (let i = 0; i < 3; i++) { const x = XR + 14 + ((T * 50 + i * 30) % 80); kit.arrow(ctx, x, head - 23, x + 14, head - 23, D.metalDark, 1.6, 6); }
      const lift = (open: boolean, from: number) => (open ? 10 * Math.sin(((phi - from) / 180) * Math.PI) : 0);
      for (const [x, open, from] of [[XL + 26, v.intake, 0], [XR - 26, v.exhaust, 540]] as [number, boolean, number][]) {
        const y = head + lift(open, from);
        kit.line(ctx, x, y, x, head - 58, D.metalDark, 4);
        kit.box(ctx, x - 17, y - 4, 34, 6, D.metal, D.metalDark, 2);
      }
      kit.box(ctx, CX - 20, head - 52, 12, 52, '#f0e9d8', D.line, 2);
      if (s === 'power' && phi < 368) for (let i = 0; i < 6; i++) kit.line(ctx, CX - 14, head + 2, CX - 14 + 16 * Math.cos(i * 1.05 + T * 9), head + 2 + 12 * Math.abs(Math.sin(i * 1.05 + T * 9)), D.orange, 2);
      // manometer and its tube from the head
      tube(ctx, [[CX + 12, head - 40], [CX + 12, 16], [GX, 16], [GX, GY - GR - 7]]);
      Hg.gauge(ctx, GX, GY, GR, shownP, gOpt);
      kit.txt(ctx, S.gauge, GX + 12, 36, { size: 12, weight: 600, align: 'left' });
      // piston, rod, crank with its counterweight
      kit.box(ctx, XL + 2, crown, BW - 4, 46, D.metal, D.metalDark, 3);
      for (let i = 0; i < 3; i++) kit.line(ctx, XL + 2, crown + 7 + 6 * i, XR - 2, crown + 7 + 6 * i, D.metalDark, 1);
      const kx = CX + R * Math.sin(a), ky = CY - R * Math.cos(a);
      kit.circle(ctx, CX, CY, R + 14, '#e4e6eb', D.metalDark, 1.5);
      kit.circle(ctx, CX - (R - 14) * Math.sin(a), CY + (R - 14) * Math.cos(a), 18, '#c3c7cf', null);
      kit.line(ctx, CX, pinY, kx, ky, D.metalDark, 10);
      kit.line(ctx, CX, CY, kx, ky, '#5b616b', 14);
      kit.circle(ctx, kx, ky, 6, '#fff', D.line); kit.circle(ctx, CX, pinY, 6, '#fff', D.line); kit.circle(ctx, CX, CY, 8, D.metalDark, null);
      // millimetre ruler (zero at the head) with a pointer from the piston crown
      const ruler = () => {
        kit.box(ctx, RX, head - 6, 34, STROKE_MM * PXMM + ch + 24, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: RX, y: head, from: 0, to: 100, px: PXMM, minor: 1, major: 10, vertical: true, down: true, side: 1, tick: 10, size: 9 });
        kit.line(ctx, XR - 4, crown, RX + 12, crown, D.red, 1.4);
      };
      ruler();
      kit.txt(ctx, S.mm, RX + 17, head + 100 * PXMM + 26, { size: 10, color: D.mute });
      // labels
      const lab = (t: string, x: number, y: number, al: CanvasTextAlign = 'left') => kit.txt(ctx, t, x, y, { size: 11, color: D.mute, align: al, bg: 'rgba(255,255,255,0.85)' });
      lab(S.inV, XL - 70, head + 14, 'center'); kit.txt(ctx, v.intake ? S.open : S.shut, XL - 70, head + 30, { size: 11, weight: 600, color: v.intake ? D.green : D.mute });
      lab(`${S.exV}: ${v.exhaust ? S.open : S.shut}`, XR + 58, head - 50, 'center');
      lab(S.plug, CX - 26, head - 64, 'right');
      kit.txt(ctx, S.piston, CX - 32, crown + 34, { size: 11, color: D.ink }); lab(S.rod, CX - 18, (pinY + ky) / 2 - 8, 'right'); lab(S.shaft, CX + R + 20, CY + 36);
      // a card under the manometer: angle, direction of the piston, piston area
      const ph = phi % 360, sn = Math.sin(a);
      const dTxt = ph < 2.5 || ph > 357.5 ? S.top : Math.abs(ph - 180) < 2.5 ? S.low : sn > 0 ? S.down : S.up;
      const Y0 = 300;
      kit.box(ctx, 356, Y0, 236, 166, D.soft, D.rule, 6);
      kit.txt(ctx, `φ = ${c.n(phi, 0)}°`, 370, Y0 + 22, { size: 16, weight: 700, align: 'left' });
      kit.txt(ctx, dTxt, 370, Y0 + 48, { size: 12, align: 'left' });
      if (dTxt === S.down || dTxt === S.up) kit.arrow(ctx, 572, dTxt === S.down ? Y0 + 12 : Y0 + 34, 572, dTxt === S.down ? Y0 + 34 : Y0 + 12, D.ac, 2.4, 8);
      kit.txt(ctx, S.area(c.n(pistonArea(), 1)), 370, Y0 + 72, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `ε = ${c.n(eps, 1)}`, 370, Y0 + 92, { size: 12, align: 'left', color: D.mute });
      ([[GAS.compression, S.mix], [GAS.power, S.burnt], [GAS.exhaust, S.spent]] as [string, string][]).forEach(([col, t], i) => {
        kit.box(ctx, 370, Y0 + 106 + i * 19, 22, 13, col, D.rule, 2);
        kit.txt(ctx, t, 400, Y0 + 113 + i * 19, { size: 11, align: 'left', color: D.mute });
      });
      // magnifiers
      const ga = Math.PI * 0.75 + 1.5 * Math.PI * (kit.clamp(shownP, 0, PMAX) / PMAX), gw = 100, gh = gw * (118 / 270);
      zoom(ctx, [GX + (GR - 20) * Math.cos(ga) - gw / 2, GY + (GR - 20) * Math.sin(ga) - gh / 2, gw, gh], [612, 36, 270, 118], () => Hg.gauge(ctx, GX, GY, GR, shownP, gOpt), S.zG);
      zoom(ctx, [RX - 22, crown - 13, 74, 28], [612, 192, 270, 102], () => ruler(), S.zR);
      // live p–V diagram
      kit.txt(ctx, S.pv, 612, PV.y - 26, { size: 11, color: D.mute, align: 'left' });
      K.axes(ctx, PV, { xl: c.t('V, см³', 'V, cm³'), yl: c.t('p, МПа', 'p, MPa'), lang: c.lang, dx: 100, dy: 3 });
      const V = cylVolume(depth(phi, eps));
      if (phi !== lastPhi) { trail.push([V, p]); if (trail.length > 220) trail.shift(); lastPhi = phi; }
      K.plotPts(ctx, PV, trail, 'rgba(214,69,53,0.5)', 1.6);
      kit.circle(ctx, K.wx(PV, V), K.wy(PV, Math.min(p, PV.y1)), 5, D.red, '#fff', 1.5);
    });
    c.msg.say(c.t('Модельді бақылап, тоқтатыңыз да, тактіні анықтап, көрсетулерді оқыңыз.', 'Watch the model, pause it, name the stroke and read the instruments.'));
  },
});
