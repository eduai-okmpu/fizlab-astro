/** 10.1C-7 The parallel axis theorem: hang a bar (or disc) on holes at distance d from its centre, time 10 swings, find I = T²mgd/4π² and plot I against d². */
import * as kit from '../../kit';
import { G, BODIES, steiner, period, inertiaFrom, fitLine } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { infoCard } from '../_lib/QA-G';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Физикалық маятниктің тербеліс периоды арқылы дененің әр түрлі осьтерге қатысты инерция моментін анықтау және Штейнер теоремасын тексеру.',
    equipment: ['Бойында тесіктері бар металл сызғыш ($m = 0,40$ кг, $l = 1$ м) және тесіктері бар диск ($m = 1,0$ кг, $R = 15$ см)', 'Горизонталь ось (ілгіш)', 'Секундомер'],
    theory: [
      'Штейнер теоремасы: масса центрінен $d$ қашықтықта жатқан параллель оське қатысты инерция моменті $$I = I_c + md^2$$ мұндағы $I_c$ — масса центрі арқылы өтетін оське қатысты инерция моменті.',
      'Масса центрінен $d$ қашықтықтағы осьте ілінген дене — физикалық маятник. Кіші тербелістердің периоды: $$T = 2π√{I/{mgd}}$$ Одан $$I = {T^2 mgd}/{4π^2}$$',
      'Теорема дұрыс болса, $I(d^2)$ графигі — түзу: оның көлбеулігі дененің массасына $m$, ал осьпен қиылысу нүктесі $I_c$-ға тең. Сызғыш үшін $I_c = {ml^2}/12$, диск үшін $I_c = {mR^2}/2$.',
    ],
    steps: [
      'Денені таңдап, оны масса центрінен $d$ қашықтықтағы тесікке іліңіз.',
      '«10 тербеліс өлшеу» басыңыз. Секундомер көрсетуін $t$ енгізіп, кестеге жазыңыз. Кестеде $T = t/10$ және $I$ есептеледі.',
      'Барлық тесіктер үшін қайталаңыз. $I(d^2)$ графигінің түзу екенін тексеріңіз.',
      'Графиктен $I_c$ мен $m$ табыңыз (олар кесте астында көрсетіледі) да, теориялық мәндермен салыстырыңыз.',
    ],
    questions: [
      'Неліктен $I(d^2)$ графигі түзу сызық болады?',
      'Графиктен табылған $I_c$ пен $m$ теориялық мәндерге қаншалықты жақын?',
      'Сызғыш қай тесікте ең жылдам тербеледі? Масса центріне өте жақын осьте период неге артады?',
      'Масса центрі арқылы өтетін оське қатысты инерция моменті неге ең кіші?',
    ],
  },
  en: {
    aim: 'To find the moment of inertia of a body about different axes from the period of a physical pendulum, and to check the parallel axis theorem.',
    equipment: ['A metal bar with holes along it ($m = 0.40$ kg, $l = 1$ m) and a disc with holes ($m = 1.0$ kg, $R = 15$ cm)', 'A horizontal pin to hang them on', 'A stopwatch'],
    theory: [
      'The parallel axis theorem: the moment of inertia about an axis parallel to one through the centre of mass, at distance $d$ from it, is $$I = I_c + md^2$$ where $I_c$ is the moment of inertia about the axis through the centre of mass.',
      'A body hung on an axis at distance $d$ from its centre of mass is a physical pendulum. The period of small swings is $$T = 2π√{I/{mgd}}$$ So $$I = {T^2 mgd}/{4π^2}$$',
      'If the theorem holds, the graph of $I(d^2)$ is a straight line: its slope equals the mass $m$ of the body, and it cuts the axis at $I_c$. For the bar $I_c = {ml^2}/12$, for the disc $I_c = {mR^2}/2$.',
    ],
    steps: [
      'Choose a body and hang it on the hole at distance $d$ from its centre of mass.',
      'Press “Time 10 swings”. Enter the stopwatch reading $t$ and record it. The table works out $T = t/10$ and $I$.',
      'Repeat for every hole. Check that the graph of $I(d^2)$ is a straight line.',
      'Find $I_c$ and $m$ from the graph (they are shown under the table) and compare them with theory.',
    ],
    questions: [
      'Why is the graph of $I(d^2)$ a straight line?',
      'How close are $I_c$ and $m$ found from the graph to the theoretical values?',
      'On which hole does the bar swing fastest? Why does the period grow for an axis very close to the centre of mass?',
      'Why is the moment of inertia about the axis through the centre of mass the smallest?',
    ],
  },
};

const W = 900, H = 490, PV: [number, number] = [260, 190], N = 10, FAST = 3, AMP = 0.12;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тесікке ілінген физикалық маятник (сызғыш немесе диск) және секундомер', body: 'Дене', d: 'Ось пен масса центрінің арақашықтығы d', cm: 'см', go: '10 тербеліс өлшеу', t: '10 тербеліс уақыты t', sec: 'с', need: 'Алдымен 10 тербелісті өлшеп, уақытты енгізіңіз.', ok: (i: string) => `Дұрыс! I = ${i} кг·м².`, bad: (t: string) => `Қате. t = ${t} с.`, sw: 'Тербеліс', cm2: 'масса центрі', fit: (ic: string, m: string, ict: string) => `Графиктен: Ic ≈ ${ic} кг·м², m ≈ ${m} кг (теория: Ic = ${ict} кг·м²).`, col: { n: '№', b: 'Дене', d: 'd, м', d2: 'd², м²', t: 't, с', T: 'T, с', I: 'I = T²mgd/4π², кг·м²', Is: 'Ic + md², кг·м²', ch: 'Тексеру' }, chart: 'Инерция моментінің d² шамасына тәуелділігі', start: 'Денені таңдап, тесікті таңдаңыз да, 10 тербелістің уақытын өлшеңіз.' },
      { scene: 'A physical pendulum (a bar or a disc) hung on a hole, and a stopwatch', body: 'Body', d: 'Distance from the axis to the centre of mass d', cm: 'cm', go: 'Time 10 swings', t: 'Time of 10 swings t', sec: 's', need: 'Time 10 swings first, then enter the time.', ok: (i: string) => `Correct! I = ${i} kg·m².`, bad: (t: string) => `Wrong. t = ${t} s.`, sw: 'Swings', cm2: 'centre of mass', fit: (ic: string, m: string, ict: string) => `From the graph: Ic ≈ ${ic} kg·m², m ≈ ${m} kg (theory: Ic = ${ict} kg·m²).`, col: { n: 'No.', b: 'Body', d: 'd, m', d2: 'd², m²', t: 't, s', T: 'T, s', I: 'I = T²mgd/4π², kg·m²', Is: 'Ic + md², kg·m²', ch: 'Check' }, chart: 'Moment of inertia against d²', start: 'Choose the body and a hole, then time 10 swings.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 0, hi = 3, tm = 0, state: 'idle' | 'run' | 'done' = 'idle';
    const b = () => BODIES[bi], d = () => b().holes[hi];
    const T = () => period(steiner(b().Ic, b().m, d()), b().m, d());
    const tRead = () => Math.round(N * T() * 100) / 100;
    const back = () => { state = 'idle'; tm = 0; tE.clear(); };
    const dOpts = () => b().holes.map((h, i) => ({ value: String(i), text: `${c.n(h * 100, 0)} ${S.cm}` }));
    let dS = c.select<string>({ label: S.d, options: dOpts(), value: '3', onChange: (q) => { hi = Math.min(Number(q), b().holes.length - 1); back(); } });
    const bS = c.select<string>({ label: S.body, options: BODIES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => {
      bi = Number(q); hi = Math.min(hi, b().holes.length - 1); back();
      const nd = c.select<string>({ label: S.d, options: dOpts(), value: String(hi), onChange: (v) => { hi = Math.min(Number(v), b().holes.length - 1); back(); } });
      dS.el.replaceWith(nd.el); dS = nd;
    } });
    const goB = c.button(S.go, () => { back(); state = 'run'; }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.sec });
    type Row = { b: number; d: number; t: number; ok: boolean };
    const series = BODIES.map(() => null as kit.Series | null);
    const fitS = BODIES.map(() => null as kit.Series | null);
    const fitNote = c.note('');
    const recB = c.button(c.w.record, () => {
      const t = tE.read();
      if (state !== 'done' || t === null || t <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(t - tRead()) <= 0.006 + kit.slack(tRead()), I = inertiaFrom(t / N, b().m, d());
      table.add({ b: bi, d: d(), t, ok });
      const sr = series[bi] ??= chart.add({ name: b()[c.lang], color: ['#2f6fdf', '#e8590c'][bi], points: [], dots: true });
      sr.points.push([d() * d(), I]); sr.points.sort((p, q) => p[0] - q[0]);
      const f = fitLine(sr.points), fl = fitS[bi] ??= chart.add({ name: '', color: ['#a5d8ff', '#ffc078'][bi], points: [] });
      fl.points = sr.points.length >= 2 ? [[0, f.b], [0.21, f.b + 0.21 * f.a]] : [];
      chart.draw();
      if (sr.points.length >= 2) fitNote.set(S.fit(c.n(f.b, 4), c.n(f.a, 2), c.n(b().Ic, 4)));
      c.msg.say(ok ? S.ok(c.n(I, 4)) : S.bad(c.n(tRead(), 2)));
      c.result({ body: b().id, d: d(), t, T: t / N, I, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', bS.el, dS.el, c.acts(goB)), c.group('', tE.el, c.acts(recB), fitNote.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BODIES[r.b][c.lang] },
      { head: S.col.d, cell: (r) => c.n(r.d, 2) },
      { head: S.col.d2, cell: (r) => c.n(r.d * r.d, 4) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(r.t / N, 3) },
      { head: S.col.I, cell: (r) => c.n(inertiaFrom(r.t / N, BODIES[r.b].m, r.d), 4) },
      { head: S.col.Is, cell: (r) => c.n(steiner(BODIES[r.b].Ic, BODIES[r.b].m, r.d), 4) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('d², м²', 'd², m²'), yLabel: c.t('I, кг·м²', 'I, kg·m²'), x: [0, 0.21], y: [0, 0.12], legend: true });

    const body = (ang: number) => {
      ctx.save(); ctx.translate(...PV); ctx.rotate(ang);
      if (b().id === 'rod') {
        const px = 280, top = (d() - b().size / 2) * px, len = b().size * px;
        kit.box(ctx, -11, top, 22, len, '#ced4da', D.metalDark, 3);
        for (const h of b().holes) { kit.circle(ctx, 0, (d() - h) * px, 3.5, '#fff', D.metalDark, 1); kit.circle(ctx, 0, (d() + h) * px, 3.5, '#fff', D.metalDark, 1); }
        kit.circle(ctx, 0, d() * px, 4, D.red, null);
      } else {
        const px = 800, R = b().size * px;
        kit.circle(ctx, 0, d() * px, R, '#dee2e6', D.metalDark, 2);
        for (const h of b().holes) kit.circle(ctx, 0, (d() - h) * px, 4, '#fff', D.metalDark, 1);
        kit.circle(ctx, 0, d() * px, 5, D.red, null);
      }
      // dimension line: the distance d from the axis to the centre of mass
      const px = b().id === 'rod' ? 280 : 800, ox = b().id === 'rod' ? -30 : -(b().size * 800 + 16), dd = d() * px;
      kit.line(ctx, ox - 6, 0, 6, 0, D.ac, 1, [2, 2]); kit.line(ctx, ox - 6, dd, 0, dd, D.ac, 1, [2, 2]);
      kit.arrow(ctx, ox, dd / 2, ox, 1, D.ac, 1.4, 7); kit.arrow(ctx, ox, dd / 2, ox, dd - 1, D.ac, 1.4, 7);
      ctx.translate(ox - 12, dd / 2); ctx.rotate(-ang); kit.txt(ctx, 'd', 0, 0, { size: 14, weight: 700, color: D.ac, bg: 'rgba(255,255,255,0.85)' });
      ctx.restore();
    };
    c.view3d(() => ({ b: b(), d: d(), T: T(), tm, state }));
    c.loop((dt) => {
      if (state === 'run') { tm += dt * FAST; if (tm >= N * T()) { tm = tRead(); state = 'done'; } }
      st.begin();
      // support
      kit.box(ctx, 40, PV[1] - 120, 14, H - PV[1] + 100, '#adb5bd', D.metalDark, 2);
      kit.box(ctx, 40, PV[1] - 6, PV[0] - 30, 12, '#adb5bd', D.metalDark, 2);
      const ang = state === 'run' ? AMP * Math.cos((2 * Math.PI * tm) / T()) : AMP;
      body(ang);
      kit.circle(ctx, PV[0], PV[1], 5, D.ink, null);
      const px = b().id === 'rod' ? 280 : 800, cmx = PV[0] - Math.sin(ang) * d() * px, cmy = PV[1] + Math.cos(ang) * d() * px;
      kit.line(ctx, PV[0], PV[1], PV[0], PV[1] + 300, D.mute, 0.8, [3, 4]);
      kit.txt(ctx, S.cm2, cmx + 14, cmy, { size: 11, color: D.red, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      stopwatch(ctx, 620, 110, c.n(state === 'idle' ? 0 : Math.min(tm, tRead()), 2), c.t('секундомер, с', 'stopwatch, s'), state === 'run');
      kit.txt(ctx, `${S.sw}: ${state === 'idle' ? 0 : Math.min(N, Math.floor(tm / T() + 1e-6))} / ${N}`, 620, 198, { size: 13 });
      infoCard(ctx, 500, 236, 370, [
        [b()[c.lang], D.ink, true],
        `m = ${c.n(b().m, 2)} ${c.t('кг', 'kg')},  d = ${c.n(d() * 100, 0)} ${S.cm} = ${c.n(d(), 2)} ${c.t('м', 'm')}`,
        [`g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, D.mute],
        [c.t('Ауытқу бұрышы кіші (≈ 7°)', 'Small swing (≈ 7°)'), D.mute],
      ]);
    });
    c.msg.say(S.start);
  },
});
