/** 10.2A-4 Stern's experiment: measure the shift of the silver strip on a rotating cylinder and find the speed of the atoms. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import { R_OUT, R_IN, meanSpeed, shift, speedFrom, stripShape } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Штерн тәжірибесін модельдеу: айналатын цилиндрдегі күміс жолағының ығысуын өлшеп, күміс атомдарының жылдамдығын анықтау.',
    equipment: ['Ортақ осьте айналатын екі цилиндр (ішкісінде саңылау бар), ішінде вакуум', 'Күміспен қапталған платина сым (ток арқылы қыздырылады)', 'Айналу жиілігін өлшегіш', 'Миллиметрлік шкаласы бар ұлғайтқыш'],
    theory: [
      'Қыздырылған сымнан ұшып шыққан күміс атомдары ішкі цилиндрдің саңылауы арқылы өтіп, сыртқы цилиндрге қонады. Цилиндрлер тұрғанда жолақ саңылаудың дәл қарсысында пайда болады.',
      'Цилиндрлер жиілігі $n$ болып айналғанда атомдар $t = {R - r}/v$ уақыт ұшады. Осы уақытта сыртқы цилиндр $s = ωRt$ доғаға бұрылады, сондықтан жолақ ығысады: $$s = {2πnR(R - r)}/v$$',
      'Осыдан атомдардың жылдамдығы: $$v = {2πnR(R - r)}/s$$ Атомдардың жылдамдықтары әр түрлі болғандықтан жолақ жайылады, ал оның ортасы орташа жылдамдыққа $‹v› = √{{8kT}/{πm_0}}$ сәйкес келеді.',
    ],
    steps: [
      'Сымның температурасын $T$ орнатып, цилиндрлер тұрғанда «Сымды қыздыру» батырмасын басыңыз. Жолақтың нөлдік орнын белгілеңіз.',
      'Айналу жиілігін $n$ орнатып, жолақ қайта пайда болғанша күтіңіз.',
      'Ұлғайтылған шкала бойынша жолақ ортасының ығысуын $s$ (мм) өлшеп, жазыңыз. Кестеде $v$ есептеледі.',
      'Тәжірибені әр түрлі жиіліктер мен температуралар үшін қайталаңыз. $s(n)$ графигін талдаңыз.',
    ],
    questions: [
      'Неге цилиндрлер айналғанда жолақ ығысады? Қай жаққа?',
      'Айналу жиілігін $2$ есе арттырғанда ығысу қалай өзгереді?',
      'Неге жолақтың шеттері бұлыңғыр? Бұл молекулалар жылдамдықтары туралы не айтады?',
      'Неге тәжірибе вакуумда жүргізіледі?',
    ],
  },
  en: {
    aim: 'To model Stern’s experiment: to measure the shift of the silver strip on a rotating cylinder and to find the speed of the silver atoms.',
    equipment: ['Two cylinders on a common axis (the inner one has a slit), in a vacuum', 'A platinum wire coated with silver, heated by a current', 'A rotation counter', 'A magnifier with a millimetre scale'],
    theory: [
      'Silver atoms leave the hot wire, pass through the slit in the inner cylinder and stick to the outer cylinder. When the cylinders are still, the strip forms straight opposite the slit.',
      'When the cylinders turn at frequency $n$, the atoms fly for $t = {R - r}/v$. In this time the outer cylinder turns through an arc $s = ωRt$, so the strip shifts by $$s = {2πnR(R - r)}/v$$',
      'So the speed of the atoms is $$v = {2πnR(R - r)}/s$$ The atoms have different speeds, so the strip is blurred; its middle matches the mean speed $‹v› = √{{8kT}/{πm_0}}$.',
    ],
    steps: [
      'Set the wire temperature $T$ and press "Heat the wire" with the cylinders still. Note the zero position of the strip.',
      'Set the rotation frequency $n$ and wait for the strip to form again.',
      'Measure the shift $s$ (mm) of the middle of the strip on the magnified scale and enter it. The table works out $v$.',
      'Repeat for other frequencies and temperatures. Study the graph of $s$ against $n$.',
    ],
    questions: [
      'Why does the strip shift when the cylinders turn? Which way?',
      'How does the shift change when the frequency is doubled?',
      'Why are the edges of the strip blurred? What does this tell us about molecular speeds?',
      'Why is the experiment done in a vacuum?',
    ],
  },
};

const W = 900, H = 450, CX = 220, CY = 245, PXR = 1700, SX0 = 470, SW = 400, SY = 150, SH = 90, S0 = -4, S1 = 16, MMPX = SW / (S1 - S0), SLIT = 0.0003;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штерн қондырғысы: айналатын екі цилиндр, қызған сым және сыртқы цилиндрдегі күміс жолағы', T: 'Сым температурасы T', n: 'Айналу жиілігі n', rev: 'айн/с', heat: 'Сымды қыздыру', off: 'Қыздыруды тоқтату', s: 'Ығысу s', need: 'Алдымен жолақты алып, оның ығысуын жазыңыз.', ok: 'Дұрыс өлшедіңіз!', bad: (v: string) => `Қате. Жолақ ортасы ${v} мм-ге ығысқан.`, still: 'Цилиндрлер айналмай тұр: ығысу нөлге тең, жылдамдықты анықтау мүмкін емес.', strip: 'Сыртқы цилиндрдің ішкі беті (ұлғайтылған)', zero: 'n = 0', top: 'Жоғарыдан көрінісі', wire: 'сым', slit: 'саңылау', col: { n: '№', T: 'T, К', f: 'n, айн/с', s: 's, мм', v: 'v, м/с', vt: '‹v› теория, м/с', ch: 'Тексеру' }, chart: 'Жолақ ығысуының айналу жиілігіне тәуелділігі', theory: 'теория' },
      { scene: 'Stern’s apparatus: two rotating cylinders, a hot wire and the silver strip on the outer cylinder', T: 'Wire temperature T', n: 'Rotation frequency n', rev: 'rev/s', heat: 'Heat the wire', off: 'Stop heating', s: 'Shift s', need: 'Grow a strip first, then enter its shift.', ok: 'Measured correctly!', bad: (v: string) => `Wrong. The middle of the strip moved by ${v} mm.`, still: 'The cylinders are not turning: the shift is zero, so no speed can be found.', strip: 'Inside of the outer cylinder (magnified)', zero: 'n = 0', top: 'View from above', wire: 'wire', slit: 'slit', col: { n: 'No.', T: 'T, K', f: 'n, rev/s', s: 's, mm', v: 'v, m/s', vt: '‹v› theory, m/s', ch: 'Check' }, chart: 'Shift of the strip against rotation frequency', theory: 'theory' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let T = 1200, n = 0, hot = false, dose = 0, ref = 0, ang = 0;
    const atoms: { r: number; a: number; v: number }[] = [];
    const shape = () => { const [m, sd] = stripShape(n, T); return [m, Math.hypot(sd, SLIT)] as const; };
    const tS = c.slider({ label: S.T, unit: c.t('К', 'K'), min: 1000, max: 1300, step: 50, value: T, onInput: (q) => { T = q; dose = 0; sE.clear(); line.points = theory(); chart.draw(); } });
    const nS = c.slider({ label: S.n, unit: S.rev, min: 0, max: 50, step: 5, value: 0, onInput: (q) => { n = q; dose = 0; sE.clear(); } });
    const heatB = c.button(S.heat, () => { hot = !hot; heatB.textContent = hot ? S.off : S.heat; });
    const sE = c.entry({ label: S.s, unit: c.t('мм', 'mm') });
    type Row = { T: number; n: number; s: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = sE.read();
      if (a === null || dose < 0.5) { c.msg.say(S.need); return; }
      if (n === 0) { c.msg.say(S.still); return; }
      const truth = shape()[0] * 1000, ok = Math.abs(a - truth) <= 0.5 + 1e-9 + kit.slack(truth);
      table.add({ T, n, s: a, ok });
      dots.points.push([n, a]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(truth, 1)));
      c.result({ T, n, s_mm: a, v: a > 0 ? speedFrom(n, a / 1000) : 0 });
    }, 'pri');
    c.panel(c.group('', tS.el, nS.el, c.acts(heatB)), c.group('', sE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.f, cell: (r) => c.n(r.n, 0) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.v, cell: (r) => (r.s > 0 ? c.n(speedFrom(r.n, r.s / 1000), 0) : '—') },
      { head: S.col.vt, cell: (r) => c.n(meanSpeed(r.T), 0) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('n, айн/с', 'n, rev/s'), yLabel: c.t('s, мм', 's, mm'), x: [0, 50], y: [0, 10], legend: true });
    const theory = (): [number, number][] => [[0, 0], [50, shift(50, meanSpeed(T)) * 1000]];
    const line = chart.add({ name: S.theory, color: D.mute, points: theory(), dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();

    const band = (mid: number, sd: number, amount: number, color: [number, number, number]) => {
      for (let x = SX0; x < SX0 + SW; x += 2) {
        const s = S0 + (x - SX0) / MMPX, g = Math.exp(-0.5 * ((s - mid * 1000) / (sd * 1000)) ** 2) * amount;
        if (g < 0.02) continue;
        ctx.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${Math.min(0.92, g)})`; ctx.fillRect(x, SY + 10, 2, SH - 20);
      }
    };
    c.view3d(() => ({ T, n, hot, dose, ang, sh: shape() }));
    c.loop((dt) => {
      if (hot) { dose = Math.min(1, dose + dt * 0.25); if (n === 0) ref = Math.min(1, ref + dt * 0.25); }
      ang += 2 * Math.PI * (n / 25) * dt;
      if (hot && Math.random() < 0.6) atoms.push({ r: R_IN, a: -Math.PI / 2 + (Math.random() - 0.5) * 0.03, v: meanSpeed(T) * (0.6 + Math.random() * 0.8) });
      for (const p of atoms) p.r += p.v * dt * 0.00015;
      // atoms stick to the outer cylinder; faster ones overtake slower ones, so check each
      for (let i = atoms.length - 1; i >= 0; i--) if (atoms[i].r > R_OUT - 0.002) atoms.splice(i, 1);
      st.begin();
      // top view: the outer and inner cylinders turn together (picture slowed down)
      kit.txt(ctx, S.top, CX, 30, { size: 12, weight: 600 });
      kit.circle(ctx, CX, CY, R_OUT * PXR, '#f5f6f8', D.line, 3);
      kit.circle(ctx, CX, CY, R_IN * PXR, '#fff', D.line, 2);
      const lag = shape()[0] / R_OUT;
      ctx.strokeStyle = 'rgba(120,124,134,0.9)'; ctx.lineWidth = 6;
      if (dose > 0) { ctx.globalAlpha = dose; ctx.beginPath(); ctx.arc(CX, CY, R_OUT * PXR - 4, -Math.PI / 2 - lag - 0.03, -Math.PI / 2 - lag + 0.03); ctx.stroke(); ctx.globalAlpha = 1; }
      for (const p of atoms) kit.circle(ctx, CX + Math.cos(p.a) * p.r * PXR, CY + Math.sin(p.a) * p.r * PXR, 2, '#8a8f99', null);
      for (let i = 0; i < 12; i++) { const a = ang + (i * Math.PI) / 6; kit.line(ctx, CX + Math.cos(a) * (R_OUT * PXR + 6), CY + Math.sin(a) * (R_OUT * PXR + 6), CX + Math.cos(a) * (R_OUT * PXR + 14), CY + Math.sin(a) * (R_OUT * PXR + 14), D.metalDark, 2); }
      ctx.fillStyle = '#fff'; ctx.fillRect(CX - 3, CY - R_IN * PXR - 3, 6, 6);
      kit.circle(ctx, CX, CY, 5, hot ? D.orange : D.metalDark, null);
      kit.txt(ctx, S.wire, CX, CY + R_IN * PXR + 12, { size: 10, color: D.mute });
      kit.txt(ctx, S.slit, CX + 22, CY - R_IN * PXR - 10, { size: 10, color: D.mute, align: 'left' });
      if (n > 0) { ctx.strokeStyle = D.ac; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(CX, CY, R_OUT * PXR + 26, -0.6, 0.6); ctx.stroke(); kit.arrow(ctx, CX + Math.cos(0.5) * (R_OUT * PXR + 26), CY + Math.sin(0.5) * (R_OUT * PXR + 26), CX + Math.cos(0.62) * (R_OUT * PXR + 26), CY + Math.sin(0.62) * (R_OUT * PXR + 26), D.ac, 2, 9); kit.txt(ctx, 'ω', CX + R_OUT * PXR + 40, CY, { size: 14, color: D.ac }); }
      // the strip, unrolled and magnified, with a millimetre scale
      kit.txt(ctx, S.strip, SX0, SY - 40, { size: 12, weight: 600, align: 'left' });
      kit.box(ctx, SX0, SY, SW, SH, '#f2f0ea', D.line, 2);
      band(0, SLIT, ref * 0.6, [150, 160, 180]);
      band(shape()[0], shape()[1], dose * 0.9, [60, 64, 74]); // darkest in the middle, fading to the edges
      if (ref > 0.05) kit.txt(ctx, S.zero, SX0 + (0 - S0) * MMPX, SY + SH + 46, { size: 11, color: D.mute });
      kit.scale(ctx, { x: SX0, y: SY + SH, from: S0, to: S1, px: MMPX, minor: 0.5, major: 2, side: -1, tick: 10, size: 10, fmt: (v) => c.n(v, 0) });
      kit.txt(ctx, c.t('мм', 'mm'), SX0 + SW, SY + SH + 34, { size: 11, color: D.mute, align: 'right' });
      kit.line(ctx, SX0 + (0 - S0) * MMPX, SY - 6, SX0 + (0 - S0) * MMPX, SY + SH + 4, D.red, 1, [4, 3]);
      kit.arrow(ctx, SX0 + SW - 10, SY - 16, SX0 + SW - 80, SY - 16, D.ac, 2, 8);
      kit.txt(ctx, c.t('айналу', 'rotation'), SX0 + SW - 90, SY - 16, { size: 11, color: D.ac, align: 'right' });
      E.lcd(ctx, 560, 340, 160, `n = ${c.n(n, 0)} ${S.rev}`, { label: c.t('Жиілік өлшегіш', 'Rotation counter') });
      E.lcd(ctx, 760, 340, 160, `T = ${c.n(T, 0)} ${c.t('К', 'K')}`, { label: c.t('Сым', 'Wire') });
      kit.txt(ctx, `R = ${c.n(R_OUT * 100, 0)} ${c.t('см', 'cm')},  r = ${c.n(R_IN * 100, 0)} ${c.t('см', 'cm')}`, SX0, 400, { size: 13, align: 'left' });
    });
    c.msg.say(c.t('Алдымен цилиндрлер тұрғанда сымды қыздырып, жолақтың нөлдік орнын көріңіз.', 'First heat the wire with the cylinders still to see the zero position of the strip.'));
  },
});
