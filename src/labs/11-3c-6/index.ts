/** 11.3C-6 Radiometric dating: count the carbon-14 decays of old organic samples or read the lead-206 to uranium-238 ratio of rocks, and work out their ages from the decay law. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { C14, U238, MASS_G, SAMPLES, fraction, expectedCounts, ageFromActivity, ratioAt, ageFromRatio, sig4, poisson } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Радиоизотоптық әдіспен жасты анықтау: ежелгі органикалық үлгілердің көміртек-14 активтілігін өлшеп, ал тау жыныстарындағы қорғасын-206 мен уран-238 қатынасын масс-спектрометрден оқып, олардың жасын радиоактивті ыдырау заңы бойынша есептеу.',
    equipment: ['Ежелгі ағаш, сүйек, көмір үлгілері (5 г көміртек)', 'Аз фонды бета-санағыш және секундомер', 'Масс-спектрометр', 'Тау жыныстары мен метеорит үлгілері'],
    theory: [
      'Атмосферада ғарыштық сәулелер азоттан радиоактивті көміртек-14 жасайды ($T = 5730 "жыл"$). Тірі ағза оны үнемі сіңіреді, сондықтан 1 г көміртектің активтілігі тұрақты: $A_0 = 0,255 "Бк/г"$. Ағза өлгеннен кейін $"¹⁴C"$ тек ыдырайды.',
      'Ыдырау заңы $A = A_0 · 2^{−t/T}$ бойынша үлгінің жасы: $$t = T/{"ln" 2} · "ln" {A_0/A}$$ Активтілікті санағыш тіркеген импульстер санынан табады: $A = N/{m t_"с"}$.',
      'Уран-238 бірнеше ыдыраудан кейін тұрақты қорғасын-206-ға айналады ($T = 4,468·10^9 "жыл"$). Жыныс қатқанда онда қорғасын болмаған десек, $"Pb"/"U" = 2^{t/T} − 1$, яғни $$t = T/{"ln" 2} · "ln"(1 + "Pb"/"U")$$',
      'Әр әдіс өз уақыт аралығында жақсы жұмыс істейді: көміртек әдісі шамамен 50 000 жылға дейін, уран-қорғасын әдісі миллиондаған және миллиардтаған жылдар үшін.',
    ],
    steps: [
      'Үлгіні таңдаңыз. Көміртек үлгісі үшін санау уақытын таңдап, «Өлшеу» басыңыз.',
      'Санағыштың көрсетуі $N$ бойынша активтілікті $A = N/{m t_"с"}$ және жасты есептеңіз (тау жынысы үшін $"Pb"/"U"$ қатынасын дисплейден оқыңыз).',
      'Жасты енгізіп, «Кестеге жазу» басыңыз. Графиктегі курсорды жылжытып, нәтижені ыдырау қисығымен салыстырыңыз.',
      'Ең жас үлгіні әртүрлі санау уақытымен өлшеп, жас дәлдігін салыстырыңыз. Барлық үлгілер үшін қайталаңыз.',
    ],
    questions: [
      'Неге көміртек әдісімен динозавр сүйектерінің жасын анықтауға болмайды?',
      'Санау уақыты ұзарғанда жас дәлірек анықталады. Неге?',
      'Жер мен метеориттердің жасы туралы өлшеулеріңізден не айтуға болады?',
      'Көміртек әдісінде тірі ағзалардағы $A_0$ барлық дәуірде бірдей болды деп есептейміз. Бұл болжам бұзылса, нәтиже қалай өзгереді?',
    ],
  },
  en: {
    aim: 'To date samples by radioactive isotopes: measure the carbon-14 activity of ancient organic samples, read the ratio of lead-206 to uranium-238 in rocks on a mass spectrometer, and work out their ages from the law of radioactive decay.',
    equipment: ['Samples of ancient wood, bone and charcoal (5 g of carbon)', 'A low-background beta counter and a stopwatch', 'A mass spectrometer', 'Samples of rocks and a meteorite'],
    theory: [
      'In the atmosphere cosmic rays turn nitrogen into radioactive carbon-14 ($T = 5730 "years"$). A living thing keeps taking it in, so the activity of 1 g of its carbon is constant: $A_0 = 0.255 "Bq/g"$. After death the $"¹⁴C"$ only decays.',
      'From the decay law $A = A_0 · 2^{−t/T}$ the age of the sample is $$t = T/{"ln" 2} · "ln" {A_0/A}$$ The activity comes from the number of counts of the counter: $A = N/{m t_"c"}$.',
      'Uranium-238 turns, through several decays, into stable lead-206 ($T = 4.468·10^9 "years"$). If the rock had no lead when it formed, $"Pb"/"U" = 2^{t/T} − 1$, so $$t = T/{"ln" 2} · "ln"(1 + "Pb"/"U")$$',
      'Each method works in its own range of time: carbon dating up to about 50 000 years, uranium–lead dating for millions and billions of years.',
    ],
    steps: [
      'Choose a sample. For a carbon sample choose the counting time and press "Measure".',
      'From the counter reading $N$ work out the activity $A = N/{m t_"c"}$ and the age (for a rock read the ratio $"Pb"/"U"$ on the display).',
      'Enter the age and press "Record in the table". Move the cursor on the graph and compare your result with the decay curve.',
      'Measure the youngest sample with different counting times and compare how precise the age is. Repeat for all the samples.',
    ],
    questions: [
      'Why can carbon dating not give the age of dinosaur bones?',
      'The age comes out more precisely with a longer counting time. Why?',
      'What do your measurements say about the age of the Earth and of meteorites?',
      'Carbon dating assumes that $A_0$ in living things was the same in every age. How would the result change if this were not so?',
    ],
  },
};

const W = 900, H = 470;
const PX = 520, PY = 50, PW = 350, PH = 300;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Бета-санағыш немесе масс-спектрометр, деректер және ыдырау қисығы', smp: 'Үлгі', tc: 'Санау уақыты', min: 'мин', meas: 'Өлшеу', age: 'Үлгінің жасы t', yr: 'жыл', myr: 'млн жыл', first: 'Алдымен «Өлшеу» басыңыз.', need: 'Жасты енгізіңіз.', wait: 'Өлшеу жүріп жатыр…', ok: 'Дұрыс!', bad: (v: string) => `Қате. Өлшеуден шығатын жас ≈ ${v}.`, imp: 'импульстер, N', time: 'уақыт t, мин', lead: 'қорғасын қорғаныс (фонды азайтады)', scaler: 'Импульс санағышы', data: 'Деректер', bg: 'фон алынып тасталған', ms: 'Масс-спектрометр', src: 'ион көзі', mag: 'магнит', cur: (t: string, f: string) => `курсор: t = ${t}, N/N₀ = ${f}`, drag: 'Курсорды тінтуірмен жылжытыңыз', col: { i: '№', s: 'Үлгі', d: 'Өлшенді', f: 'N/N₀', a: 'Жасы', ch: 'Тексеру' }, chart: 'Аналық ядролар үлесінің уақытқа тәуелділігі (уақыт T бірлігімен)', ky: 'мың жыл', gy: 'млрд жыл' },
      { scene: 'A beta counter or a mass spectrometer, the data and the decay curve', smp: 'Sample', tc: 'Counting time', min: 'min', meas: 'Measure', age: 'Age of the sample t', yr: 'years', myr: 'Myr', first: 'Press "Measure" first.', need: 'Enter the age.', wait: 'Measuring…', ok: 'Correct!', bad: (v: string) => `Wrong. The measurement gives an age of ≈ ${v}.`, imp: 'counts, N', time: 'time t, min', lead: 'lead shield (cuts the background)', scaler: 'Pulse counter', data: 'Data', bg: 'background subtracted', ms: 'Mass spectrometer', src: 'ion source', mag: 'magnet', cur: (t: string, f: string) => `cursor: t = ${t}, N/N₀ = ${f}`, drag: 'Drag the cursor with the mouse', col: { i: 'No.', s: 'Sample', d: 'Measured', f: 'N/N₀', a: 'Age', ch: 'Check' }, chart: 'Share of parent nuclei left against time (time in half-lives T)', ky: 'thousand years', gy: 'billion years' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 1, tcMin = 30, busy = -1, cursor = 0.3;
    let meas: { si: number; N: number; r: number; fr: number; age: number; tc: number } | null = null;
    const smp = () => SAMPLES[si], isC = () => smp().m === 'C';
    const aE = c.entry({ label: S.age, unit: S.yr });
    const unitEl = aE.el.querySelector('.kit-unit');
    const setUnit = () => { if (unitEl) unitEl.textContent = isC() ? S.yr : S.myr; };
    const sSel = c.select<string>({ label: S.smp, options: SAMPLES.map((x, i) => ({ value: String(i), text: `${x[L]} (${x.m === 'C' ? '¹⁴C' : 'U–Pb'})` })), value: '1', onChange: (v) => { si = Number(v); meas = null; busy = -1; aE.clear(); setUnit(); tSel.setDisabled(!isC()); } });
    const tSel = c.select<string>({ label: S.tc, options: ['10', '30', '100'].map((v) => ({ value: v, text: `${v} ${S.min}` })), value: '30', onChange: (v) => { tcMin = Number(v); } });
    const mB = c.button(S.meas, () => {
      const tc = tcMin * 60, x = smp();
      if (x.m === 'C') {
        const n = poisson(expectedCounts(x.age, MASS_G, tc)), A = n / (MASS_G * tc);
        meas = { si, N: n, r: 0, fr: A / C14.A0, age: Math.max(0, ageFromActivity(A)), tc };
      } else {
        const r0 = ratioAt(x.age) * (1 + 0.002 * (Math.random() * 2 - 1)), r = Number(r0.toFixed(sig4(r0)));
        meas = { si, N: 0, r, fr: 1 / (1 + r), age: ageFromRatio(r), tc: 0 };
      }
      busy = 0; aE.clear(); c.msg.say(S.wait);
    }, 'pri');
    type Row = { si: number; d: string; fr: number; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!meas || busy >= 0) { c.msg.say(S.first); return; }
      const a = aE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const C = smp().m === 'C', yrs = C ? a : a * 1e6, ok = Math.abs(yrs - meas.age) <= (C ? 0.02 * meas.age + 5 : 0.01 * meas.age);
      table.add({ si, d: C ? `N = ${meas.N} (${c.n(meas.tc / 60, 0)} ${S.min})` : `Pb/U = ${c.n(meas.r, sig4(meas.r))}`, fr: meas.fr, a: yrs, ok });
      pts.points.push([yrs / (C ? C14.T : U238.T), meas.fr]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(C ? `${c.n(meas.age, 0)} ${S.yr}` : `${c.n(meas.age / 1e6, 0)} ${S.myr}`));
      c.result({ sample: smp().id, age_years: Math.round(yrs) });
    });
    c.panel(c.group('', sSel.el, tSel.el, c.acts(mB)), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SAMPLES[r.si][L] },
      { head: S.col.d, cell: (r) => r.d },
      { head: S.col.f, cell: (r) => c.n(r.fr, 3) },
      { head: S.col.a, cell: (r) => (SAMPLES[r.si].m === 'C' ? `${c.n(r.a, 0)} ${S.yr}` : `${c.n(r.a / 1e6, 0)} ${S.myr}`) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 't/T', yLabel: 'N/N₀', x: [0, 5], y: [0, 1] });
    chart.add({ name: '', color: D.ac, points: Array.from({ length: 101 }, (_, k) => [k * 0.05, fraction(k * 0.05, 1)] as [number, number]) });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();

    const axes = () => (isC() ? { x1: 40000, k: 1000, step: 5, lab: S.ky } : { x1: 5e9, k: 1e9, step: 1, lab: S.gy });
    F.dragger(st, {
      pick: (x, y) => (x >= PX - 6 && x <= PX + PW + 6 && y >= PY && y <= PY + PH ? 1 : null),
      move: (_, x) => { cursor = Math.max(0, Math.min(1, (x - PX) / PW)); },
      drop: () => {},
    });
    c.view3d(() => ({ smp: smp(), busy, meas, C: isC() }));
    c.loop((dt, T) => {
      const x = smp(), C = isC(), g = axes();
      if (busy >= 0) { busy += dt; if (busy >= 2.5) { busy = -1; c.msg.say(''); } }
      const p = busy < 0 ? 1 : busy / 2.5;
      st.begin();
      kit.txt(ctx, x[L], 240, 24, { size: 15, weight: 700 });
      if (C) {
        // low-background counter: a lead castle with the sample under a Geiger tube
        kit.box(ctx, 40, 66, 220, 176, '#8d929c', D.line, 4);
        for (let yy = 66; yy < 242; yy += 22) kit.line(ctx, 40, yy, 260, yy, 'rgba(0,0,0,0.18)', 1);
        kit.box(ctx, 66, 92, 168, 124, '#f4f5f7', D.line, 3);
        kit.txt(ctx, S.lead, 150, 256, { size: 11, color: D.mute });
        kit.box(ctx, 100, 190, 100, 14, '#5b4a3a', D.line, 3);
        kit.box(ctx, 92, 204, 116, 6, D.metal, D.metalDark, 2);
        kit.txt(ctx, `${c.n(MASS_G, 1)} ${c.t('г', 'g')} C`, 150, 182, { size: 11, color: D.mute });
        const fl = busy >= 0 && Math.sin(T * 40) > 0.6;
        kit.box(ctx, 132, 104, 36, 62, '#c9ced6', D.metalDark, 8);
        kit.box(ctx, 134, 160, 32, 6, '#7a7f89', null, 2);
        kit.line(ctx, 150, 110, 150, 158, fl ? '#ff5a3c' : '#8a909b', fl ? 2.5 : 1);
        ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(150, 104); ctx.lineTo(150, 50); ctx.lineTo(300, 50); ctx.lineTo(300, 90); ctx.stroke();
        kit.box(ctx, 290, 76, 180, 150, '#e9ecf1', D.line, 8);
        kit.txt(ctx, S.scaler, 380, 90, { size: 11, weight: 600, color: D.mute });
        N.lcd(ctx, 314, 104, 132, meas && meas.si === si ? String(Math.round(meas.N * p)) : '0', S.imp, { size: 18 });
        N.lcd(ctx, 314, 166, 132, c.n(meas ? (meas.tc / 60) * p : 0, 0), S.time, { size: 16, h: 28 });
        kit.circle(ctx, 456, 90, 5, fl ? '#ff5a3c' : '#7a2c22', D.line, 1);
      } else {
        const ox = 70, oy = 90, r6 = 150, r8 = 150 * Math.sqrt(238 / 206);
        ctx.fillStyle = 'rgba(122,79,194,0.12)'; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.arc(ox, oy, r8 + 20, 0.15, Math.PI / 2 - 0.15); ctx.closePath(); ctx.fill();
        kit.txt(ctx, S.mag, ox + 80, oy + 80, { size: 11, color: D.violet });
        kit.box(ctx, ox - 30, oy + r6 - 4, 30, r8 - r6 + 8, D.metalDark, null, 3);
        kit.txt(ctx, S.src, ox - 15, oy + r8 + 22, { size: 11, color: D.mute });
        if (busy >= 0 || meas) {
          ctx.lineWidth = 2;
          for (const [r, col] of [[r6, D.orange], [r8, D.ac]] as [number, string][]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(ox, oy, r, Math.PI / 2, Math.PI / 2 - (Math.PI / 2) * p, true); ctx.stroke(); }
        }
        kit.box(ctx, ox + r6 - 6, oy - 18, 12, 14, D.orange, null, 2); kit.box(ctx, ox + r8 - 6, oy - 18, 12, 14, D.ac, null, 2);
        kit.txt(ctx, '²⁰⁶Pb', ox + r6 - 14, oy - 30, { size: 11, color: D.orange }); kit.txt(ctx, '²³⁸U', ox + r8 + 14, oy - 30, { size: 11, color: D.ac });
        kit.txt(ctx, S.ms, 340, 70, { size: 12, color: D.mute });
        const done = meas && meas.si === si && busy < 0;
        N.lcd(ctx, 280, 110, 140, done ? c.n(meas!.r, sig4(meas!.r)) : '—', '²⁰⁶Pb / ²³⁸U');
      }
      // data card
      kit.box(ctx, 30, 300, 440, 150, '#fbfbfc', D.line, 6);
      kit.txt(ctx, S.data, 44, 318, { size: 12, weight: 700, align: 'left' });
      const lines = C
        ? [c.t(`¹⁴C: T = 5730 жыл, A₀ = ${c.n(C14.A0, 3)} Бк/г`, `¹⁴C: T = 5730 years, A₀ = ${c.n(C14.A0, 3)} Bq/g`), c.t(`Көміртек массасы m = ${c.n(MASS_G, 1)} г`, `Mass of carbon m = ${c.n(MASS_G, 1)} g`), c.t(`Санау уақыты ${tcMin} мин = ${tcMin * 60} с (${S.bg})`, `Counting time ${tcMin} min = ${tcMin * 60} s (${S.bg})`)]
        : [c.t('²³⁸U: T = 4,468·10⁹ жыл', '²³⁸U: T = 4.468·10⁹ years'), c.t('Жыныс қатқанда ²⁰⁶Pb болмаған', 'No ²⁰⁶Pb when the rock formed'), c.t('Дисплей атомдар санының қатынасын көрсетеді', 'The display shows the ratio of numbers of atoms')];
      lines.forEach((s, i) => kit.txt(ctx, s, 44, 346 + i * 26, { size: 14, align: 'left' }));
      // decay curve with a cursor
      const T0 = C ? C14.T : U238.T;
      const f = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: g.x1 / g.k, y0: 0, y1: 1, xStep: g.step, yStep: 0.25, xLabel: `t, ${g.lab}`, yLabel: 'N/N₀', fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, 2) });
      ctx.strokeStyle = D.ac; ctx.lineWidth = 2; ctx.beginPath();
      for (let k = 0; k <= 100; k++) { const t = (g.x1 * k) / 100, X = f.X(t / g.k), Y = f.Y(fraction(t, T0)); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
      ctx.stroke();
      if (meas && meas.si === si && busy < 0) { kit.line(ctx, PX, f.Y(meas.fr), PX + PW, f.Y(meas.fr), D.red, 1.5, [5, 4]); kit.txt(ctx, c.n(meas.fr, 3), PX + PW - 4, f.Y(meas.fr) - 9, { size: 11, align: 'right', color: D.red }); }
      const ct = cursor * g.x1, cx = PX + cursor * PW;
      kit.line(ctx, cx, PY, cx, PY + PH, D.green, 1.5);
      kit.circle(ctx, cx, f.Y(fraction(ct, T0)), 5, D.green, null);
      kit.txt(ctx, S.cur(`${c.n(ct / g.k, C ? 1 : 2)} ${g.lab}`, c.n(fraction(ct, T0), 3)), PX + PW / 2, PY + PH + 48, { size: 12, color: D.green });
      kit.txt(ctx, S.drag, PX + PW / 2, PY + PH + 68, { size: 11, color: D.mute });
    });
    tSel.setDisabled(false);
    c.msg.say(c.t('Үлгіні таңдап, «Өлшеу» басыңыз.', 'Choose a sample and press "Measure".'));
  },
});
