/** 8.5-11 How many metres of wire are on the coil? R from U and I, d with a micrometer or by winding turns, L = RS/ρ, checked against N × mean turn length. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { meterPairZ } from '../_lib/QA-J';
import { zoom } from '../_lib/QA-A';
import { COILS, lengthFromR, resistance, outerD, estimate, trueLength } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Катушкаға оралған мыс сымның ұзындығын катушканы тарқатпай анықтау: сымның кедергісін амперметр мен вольтметр арқылы, диаметрін микрометрмен немесе орамдарды санау арқылы өлшеу.',
    equipment: ['Мыс сым оралған катушка (үш түрлі)', 'Ток көзі ($0$–$4$ В), кілт', 'Амперметр ($0$–$1$ А), вольтметр ($0$–$6$ В)', 'Микрометр', 'Қарындаш және миллиметрлік сызғыш', 'Штангенциркуль (катушканың өлшемдері)'],
    theory: [
      'Катушка сымының кедергісін Ом заңынан табамыз: $$R = U/I$$',
      'Сымның кедергісі оның ұзындығына, көлденең қимасының ауданына және затына тәуелді: $R = {ρ L}/S$. Бұдан сымның ұзындығы: $$L = {R S}/ρ$$ мұндағы мыстың меншікті кедергісі $ρ = 0,017$ Ом·мм²/м.',
      'Дөңгелек сымның көлденең қимасының ауданы: $$S = {π d^2}/4$$ Диаметрді микрометрмен өлшейді немесе сымның $N$ орамын қарындашқа тығыз орап, орама ұзындығын $ℓ$ сызғышпен өлшейді: $d = ℓ/N$.',
      'Тексеру үшін ұзындықты катушканың өлшемдерінен де бағалауға болады. Бір қабаттағы орам саны $b/d$, қабат саны ${D_2 - D_1}/{2d}$, бір орамның орташа ұзындығы $$l_"орт" = {π (D_1 + D_2)}/2$$ сонда $L ≈ N l_"орт"$.',
    ],
    steps: [
      'Катушканы таңдап, кілтті тұйықтаңыз. Амперметр тілі неғұрлым көп ауытқитындай ток көзінің кернеуін орнатыңыз да, вольтметр мен амперметрдің көрсетулерін $U$ және $I$ енгізіңіз.',
      'Сымның диаметрін өлшеу тәсілін таңдаңыз. Микрометрде: сабақтағы шкаладан миллиметрлер мен жарты миллиметрлерді, барабаннан жүзден бір үлестерін оқыңыз. Қарындашта: орам санын $N$ таңдап, орама ұзындығын $ℓ$ сызғыштан оқыңыз.',
      'Нәтижені кестеге жазыңыз. Кестеде $R$, $S$, $L = {R S}/ρ$ және өлшемдер бойынша баға $N l_"орт"$ есептеледі.',
      'Басқа катушкалармен қайталаңыз. Екі тәсілмен табылған ұзындықтарды салыстырыңыз.',
    ],
    questions: [
      'Екі тәсілмен табылған ұзындықтар неге сәл өзгеше? Қайсысы дәлірек?',
      'Диаметрді өлшеудегі $2%$ қателік ұзындықтың қателігіне қалай әсер етеді? Неге?',
      'Неге орам санын көбірек алған сайын диаметр дәлірек анықталады?',
      'Сымның изоляциясы (лак қабаты) өлшеу нәтижесіне қалай әсер етеді?',
    ],
  },
  en: {
    aim: 'To find the length of the copper wire on a coil without unwinding it: measure the resistance of the wire with an ammeter and a voltmeter, and its diameter with a micrometer or by counting turns.',
    equipment: ['Coils wound with copper wire (three kinds)', 'A power supply ($0$–$4$ V) and a switch', 'An ammeter ($0$–$1$ A) and a voltmeter ($0$–$6$ V)', 'A micrometer', 'A pencil and a ruler marked in millimetres', 'A vernier caliper (the size of the coil)'],
    theory: [
      'The resistance of the wire on the coil comes from Ohm’s law: $$R = U/I$$',
      'The resistance of a wire depends on its length, its cross-sectional area and its material: $R = {ρ L}/S$. So the length of the wire is $$L = {R S}/ρ$$ where the resistivity of copper is $ρ = 0.017$ Ω·mm²/m.',
      'The cross-sectional area of a round wire is $$S = {π d^2}/4$$ The diameter is measured with a micrometer, or by winding $N$ turns of the wire tightly on a pencil and measuring the length of the winding $ℓ$ with a ruler: $d = ℓ/N$.',
      'As a check, the length can also be estimated from the size of the coil. There are $b/d$ turns in a layer and ${D_2 - D_1}/{2d}$ layers, and a turn is on average $$l_"mean" = {π (D_1 + D_2)}/2$$ long, so $L ≈ N l_"mean"$.',
    ],
    steps: [
      'Choose a coil and close the switch. Set the supply voltage so that the ammeter needle moves as far as possible, then enter the voltmeter and ammeter readings $U$ and $I$.',
      'Choose how to measure the diameter of the wire. With the micrometer, read whole and half millimetres on the sleeve and hundredths on the thimble. With the pencil, choose the number of turns $N$ and read the length of the winding $ℓ$ on the ruler.',
      'Record the result. The table works out $R$, $S$, $L = {R S}/ρ$ and the estimate from the size of the coil, $N l_"mean"$.',
      'Repeat with the other coils. Compare the lengths found in the two ways.',
    ],
    questions: [
      'Why do the two lengths differ a little? Which one is more accurate?',
      'How does a $2%$ error in the diameter affect the length? Why?',
      'Why does winding more turns give a more accurate diameter?',
      'How does the insulation of the wire (the enamel) affect the result?',
    ],
  },
};

const W = 900, H = 500, MK = 26; // micrometer: px per mm on the sleeve
const SA: B.Scale = { max: 1, minor: 0.02, major: 0.2 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
type Way = 'mic' | 'wind';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Катушка, амперметр, вольтметр, микрометр немесе қарындаш пен сызғыш', coil: 'Катушка', Us: 'Ток көзінің кернеуі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', way: 'Диаметрді өлшеу', mic: 'Микрометрмен', wind: 'Қарындашқа орап', N: 'Орам саны N', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', d: 'Микрометр көрсетуі d', l: 'Орама ұзындығы ℓ', mm: 'мм', zoom: 'Ұлғайтқыш', need: 'Кілтті тұйықтап, барлық көрсетулерді енгізіңіз.', ok: 'Дұрыс!', bad: (s: string) => `Қате. Дұрыс мәндер: ${s}.`, col: { n: '№', k: 'Катушка', U: 'U, В', I: 'I, А', R: 'R = U/I, Ом', d: 'd, мм', L: 'L = RS/ρ, м', N: 'N', E: 'N·lорт, м', ch: 'Тексеру' }, coilL: 'Катушка', rho: 'ρ(мыс) = 0,017 Ом·мм²/м', V: 'В', A: 'А' },
      { scene: 'A coil, an ammeter, a voltmeter, a micrometer or a pencil and a ruler', coil: 'Coil', Us: 'Supply voltage', on: 'Close the switch', off: 'Open the switch', way: 'Measure the diameter', mic: 'With the micrometer', wind: 'By winding on a pencil', N: 'Number of turns N', U: 'Voltmeter reading U', I: 'Ammeter reading I', d: 'Micrometer reading d', l: 'Length of the winding ℓ', mm: 'mm', zoom: 'Magnifier', need: 'Close the switch and enter all the readings.', ok: 'Correct!', bad: (s: string) => `Wrong. The right values are ${s}.`, col: { n: 'No.', k: 'Coil', U: 'U, V', I: 'I, A', R: 'R = U/I, Ω', d: 'd, mm', L: 'L = RS/ρ, m', N: 'N', E: 'N·lmean, m', ch: 'Check' }, coilL: 'Coil', rho: 'ρ(copper) = 0.017 Ω·mm²/m', V: 'V', A: 'A' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, Us = 3, closed = false, way: Way = 'mic', N = 20, shownI = 0, shownU = 0, phase = 0;
    const k = () => COILS[ci], R = () => resistance(trueLength(k()), k().d);
    const U = () => (closed ? Us : 0), I = () => U() / R();
    const clear = () => { for (const e of [uE, iE, dE, lE]) e.clear(); };
    const cS = c.select<string>({ label: S.coil, options: COILS.map((_, i) => ({ value: String(i), text: `${S.coil} ${i + 1}` })), value: '0', onChange: (v) => { ci = Number(v); clear(); } });
    const uS = c.slider({ label: S.Us, unit: S.V, min: 1, max: 4, step: 0.5, value: Us, digits: 1, onInput: (v) => { Us = v; uE.clear(); iE.clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; uE.clear(); iE.clear(); });
    const wS = c.select<Way>({ label: S.way, options: [{ value: 'mic', text: S.mic }, { value: 'wind', text: S.wind }], value: way, onChange: (v) => { way = v; show(); } });
    const nS = c.slider({ label: S.N, unit: '', min: 10, max: 40, step: 5, value: N, onInput: (v) => { N = v; lE.clear(); } });
    const uE = c.entry({ label: S.U, unit: S.V }), iE = c.entry({ label: S.I, unit: S.A });
    const dE = c.entry({ label: S.d, unit: S.mm }), lE = c.entry({ label: S.l, unit: S.mm });
    const show = () => { dE.el.style.display = way === 'mic' ? '' : 'none'; lE.el.style.display = way === 'wind' ? '' : 'none'; nS.el.style.display = way === 'wind' ? '' : 'none'; };
    type Row = { ci: number; U: number; I: number; d: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read(), dd = dE.read(), ll = lE.read();
      const d = way === 'mic' ? dd : ll === null ? null : ll / N;
      if (u === null || i === null || d === null || !closed || i <= 0 || d <= 0) { c.msg.say(S.need); return; }
      const dOk = way === 'mic' ? B.readOk(d, k().d, 0.01) : B.readOk(ll!, N * k().d, 1);
      const ok = B.readOk(u, Us, SV.minor) && B.readOk(i, I(), SA.minor) && dOk;
      table.add({ ci, U: u, I: i, d, ok });
      const right = `U = ${c.n(Us, 1)}, I = ${c.n(kit.toDivision(I(), SA.minor), 2)}, ${way === 'mic' ? `d = ${c.n(k().d, 2)}` : `ℓ = ${c.n(Math.round(N * k().d), 0)}`}`;
      c.msg.say(ok ? S.ok : S.bad(right));
      c.result({ coil: ci + 1, U: u, I: i, R: u / i, d, L: lengthFromR(u / i, d), Lest: estimate(k().D1, outerD(k()), k().b, d).L });
    }, 'pri');
    c.panel(c.group('', cS.el, uS.el, c.acts(keyB)), c.group('', wS.el, nS.el, uE.el, iE.el, dE.el, lE.el, c.acts(recB)));
    show();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => String(r.ci + 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.R, cell: (r) => c.n(r.U / r.I, 1) },
      { head: S.col.d, cell: (r) => c.n(r.d, 3) },
      { head: S.col.L, cell: (r) => c.n(lengthFromR(r.U / r.I, r.d), 1) },
      { head: S.col.N, cell: (r) => c.n(estimate(COILS[r.ci].D1, outerD(COILS[r.ci]), COILS[r.ci].b, r.d).N, 0) },
      { head: S.col.E, cell: (r) => c.n(estimate(COILS[r.ci].D1, outerD(COILS[r.ci]), COILS[r.ci].b, r.d).L, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const mm = (v: number) => `${c.n(v, 0)} ${S.mm}`;
    const coilSym = (x1: number, x2: number, y: number) => {
      const n = 5, w = (x2 - x1 - 20) / n;
      B.wire(ctx, [[x1, y], [x1 + 10, y]]); B.wire(ctx, [[x2 - 10, y], [x2, y]]);
      ctx.strokeStyle = D.ink; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i < n; i++) ctx.arc(x1 + 10 + w * (i + 0.5), y, w / 2, Math.PI, 0);
      ctx.stroke();
    };
    const spool = () => {
      const q = k(), D2 = outerD(q), s = 4, x0 = 70, cy = 380, bw = q.b * s, h1 = (q.D1 * s) / 2, h2 = (D2 * s) / 2;
      kit.box(ctx, x0 - 14, cy - h1, bw + 28, 2 * h1, '#e4d9a8', D.woodDark, 2);
      for (const sg of [-1, 1]) {
        const y = sg < 0 ? cy - h2 : cy + h1;
        ctx.fillStyle = '#c87533'; ctx.fillRect(x0, y, bw, h2 - h1);
        ctx.strokeStyle = '#8a4b1c'; ctx.lineWidth = 0.8;
        for (let X = x0 + 3; X < x0 + bw; X += 4) { ctx.beginPath(); ctx.moveTo(X, y); ctx.lineTo(X, y + h2 - h1); ctx.stroke(); }
      }
      kit.box(ctx, x0 - 6, cy - h2 - 8, 6, 2 * h2 + 16, '#2f3440', null, 1); kit.box(ctx, x0 + bw, cy - h2 - 8, 6, 2 * h2 + 16, '#2f3440', null, 1);
      const xr = x0 + bw + 30;
      kit.arrow(ctx, x0 + bw / 2, cy - h2 - 20, x0, cy - h2 - 20, D.ac, 1.4, 7); kit.arrow(ctx, x0 + bw / 2, cy - h2 - 20, x0 + bw, cy - h2 - 20, D.ac, 1.4, 7);
      kit.txt(ctx, `b = ${mm(q.b)}`, x0 + bw / 2, cy - h2 - 32, { size: 12, color: D.ac, bg: '#fff' });
      for (const [h, lab, xx] of [[h2, `D₂ = ${mm(D2)}`, xr], [h1, `D₁ = ${mm(q.D1)}`, xr + 86]] as [number, string, number][]) {
        kit.line(ctx, x0 + bw, cy - h, xx, cy - h, D.ac, 0.8, [3, 3]); kit.line(ctx, x0 + bw, cy + h, xx, cy + h, D.ac, 0.8, [3, 3]);
        kit.arrow(ctx, xx, cy, xx, cy - h, D.ac, 1.4, 7); kit.arrow(ctx, xx, cy, xx, cy + h, D.ac, 1.4, 7);
        kit.txt(ctx, lab, xx + 6, h === h1 ? cy - 10 : cy + 12, { size: 12, align: 'left', color: D.ac, bg: '#fff' });
      }
      kit.txt(ctx, S.rho, 26, 476, { size: 11, align: 'left', color: D.mute });
    };
    const micrometer = (d: number) => {
      const sx = 600, y = 400, ex = sx + d * MK;
      kit.box(ctx, 470, 360, 16, 80, '#9aa0ab', D.ink, 3);
      ctx.strokeStyle = '#5c6370'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(478, 436); ctx.lineTo(478, 462); ctx.lineTo(560, 462); ctx.lineTo(560, 418); ctx.stroke();
      kit.circle(ctx, 492, y, 5 + d * 2, '#c87533', '#8a4b1c', 1);
      kit.box(ctx, 486, y - 6, 6, 12, '#c9ccd3', D.ink, 1); kit.box(ctx, 497 + d * 4, y - 6, sx - 497 - d * 4, 12, '#c9ccd3', D.ink, 1);
      kit.box(ctx, sx, y - 16, 150, 32, '#e9ebef', D.ink, 2);
      kit.line(ctx, sx, y, sx + 150, y, D.ink, 1);
      for (let v = 0; v <= 5.5; v += 0.5) {
        const X = sx + v * MK, whole = Math.abs(v - Math.round(v)) < 1e-9;
        kit.line(ctx, X, y, X, whole ? y - 9 : y + 7, D.ink, 1);
        if (whole && Math.round(v) % 5 === 0) kit.txt(ctx, String(Math.round(v)), X, y - 13, { size: 9 });
      }
      kit.box(ctx, ex, y - 26, 110, 52, '#cfd3da', D.ink, 4);
      const frac = ((d * 100) % 50 + 50) % 50;
      for (let j = -4; j <= 4; j++) {
        const v = Math.round(frac) + j, Y = y + (frac - v) * 5;
        const vv = ((v % 50) + 50) % 50;
        kit.line(ctx, ex, Y, ex + (vv % 5 === 0 ? 12 : 7), Y, D.ink, 1);
        if (vv % 5 === 0) kit.txt(ctx, String(vv), ex + 15, Y, { size: 8, align: 'left' });
      }
      kit.box(ctx, ex + 110, y - 14, 40, 28, '#9aa0ab', D.ink, 3);
    };
    const pencil = (d: number) => {
      const x0 = 480, px = 9, y = 330;
      kit.box(ctx, 466, y - 9, 380, 18, '#f2c14e', '#9b7a4f', 2);
      for (let i = 0; i < N; i++) { const x = x0 + (i + 0.5) * d * px; kit.line(ctx, x, y - 11, x, y + 11, i % 2 ? '#a9622a' : '#c87533', Math.max(1.2, d * px * 0.9)); }
      kit.ruler(ctx, x0, y + 14, 3, 10 * px);
    };
    c.view3d(() => ({ ci, coil: k(), Us, closed, way, N, I: shownI, U: shownU }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 200 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 230, '#fff', D.rule, 8);
      kit.box(ctx, 14, 256, 424, 230, '#fff', D.rule, 8);
      kit.box(ctx, 452, 290, 434, 196, '#fff', D.rule, 8);
      // circuit
      if (closed) B.flow(ctx, [[60, 200], [60, 60], [330, 60], [330, 200], [60, 200]], phase);
      B.cell(ctx, 60, 200, 60, 60, { n: 3, plusFirst: false, label: `${c.n(Us, 1)} ${S.V}`, side: -1 });
      B.key(ctx, 60, 60, 140, 60, closed, 'K');
      B.wire(ctx, [[140, 60], [200, 60]]); B.meterSym(ctx, 200, 60, 260, 60, 'A'); B.wire(ctx, [[260, 60], [330, 60], [330, 100]]);
      B.wire(ctx, [[330, 100], [330, 110]]); B.wire(ctx, [[330, 170], [330, 200], [60, 200]]);
      ctx.save(); ctx.translate(330, 140); ctx.rotate(Math.PI / 2); coilSym(-30, 30, 0); ctx.restore();
      kit.txt(ctx, `${S.coilL} ${ci + 1}`, 312, 140, { size: 13, align: 'right' });
      B.wire(ctx, [[330, 90], [400, 90], [400, 110]]); B.wire(ctx, [[400, 170], [400, 190], [330, 190]]);
      B.meterSym(ctx, 400, 110, 400, 170, 'V'); B.node(ctx, 330, 90); B.node(ctx, 330, 190);
      spool();
      meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      // diameter
      const d = k().d;
      if (way === 'mic') {
        micrometer(d);
        zoom(ctx, [600 + d * MK - 22, 376, 50, 48], [772, 318, 104, 100], () => micrometer(d), S.zoom);
        kit.txt(ctx, S.mic, 470, 306, { size: 12, align: 'left', color: D.mute });
      } else {
        pencil(d);
        zoom(ctx, [480 + N * d * 9 - 26, 322, 52, 46], [552, 394, 260, 86], () => pencil(d), S.zoom);
        kit.txt(ctx, `${S.wind}: N = ${N}`, 470, 306, { size: 12, align: 'left', color: D.mute });
      }
    });
    c.msg.say(c.t('Катушканы таңдап, кілтті тұйықтаңыз да, аспаптардың көрсетулерін оқыңыз.', 'Choose a coil, close the switch and read the meters.'));
  },
});
