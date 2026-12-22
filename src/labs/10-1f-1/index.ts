/** 10.1F-1 Steel balls fall in glycerine: time them between two marks and find how the steady speed depends on the radius. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { LIQUIDS, RADII, STEEL, MARKS, terminalSpeed, viscosityFrom, relaxTime } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұтқыр сұйықта құлаған шардың орныққан жылдамдығының оның радиусына тәуелділігін зерттеу және сұйықтың тұтқырлығын анықтау.',
    equipment: ['Глицерин (кастор майы) құйылған биік цилиндр, екі резеңке сақина-белгі', 'Радиустары әр түрлі болат шарлар', 'Секундомер, сызғыш', 'Микрометр (шар радиусын өлшеуге)'],
    theory: [
      'Сұйықта қозғалған шарға Стокс кедергі күші әсер етеді: $F = 6πηrv$, мұндағы $η$ — сұйықтың тұтқырлығы, $r$ — шардың радиусы.',
      'Шар тез арада орныққан жылдамдықпен бірқалыпты қозғала бастайды: ауырлық күші ығыстырушы күш пен кедергі күшінің қосындысына тең болады. Сонда $$v = {2 r^2 g (ρ_"ш" - ρ_"с")}/{9η}$$',
      'Демек орныққан жылдамдық радиустың квадратына пропорционал: $v ∼ r^2$. Белгілер арасындағы қашықтық $l$ мен уақыт $t$ бойынша $v = l/t$, ал тұтқырлық: $$η = {2 r^2 g (ρ_"ш" - ρ_"с")}/{9v}$$',
    ],
    steps: [
      'Сұйықты және шардың радиусын таңдаңыз. Белгілер арасы $l = 20$ см.',
      '«Шарды тастау» батырмасын басыңыз. Шар жоғарғы белгіден өткенде секундомерді қосып, төменгі белгіден өткенде тоқтатыңыз.',
      'Секундомер көрсетуін $t$ жазыңыз. Кестеде $v = l/t$ және тұтқырлық $η$ есептеледі.',
      'Тәжірибені барлық радиустар үшін қайталаңыз. $v(r^2)$ графигінің түзу екенін тексеріңіз.',
    ],
    questions: [
      'Шардың орныққан жылдамдығы радиусқа қалай тәуелді? График түзу бола ма?',
      'Неге уақытты сұйықтың бетінен емес, біраз төмен орналасқан белгіден бастап өлшейді?',
      'Тұтқырлықтың өлшенген мәндері бірдей шықты ма? Айырмашылық неден?',
      'Глицеринді қыздырса, шар жылдамырақ құлай ма? Неге?',
    ],
  },
  en: {
    aim: 'To find how the steady speed of a ball falling in a viscous liquid depends on its radius, and to measure the viscosity of the liquid.',
    equipment: ['A tall cylinder of glycerine (castor oil) with two rubber-ring marks', 'Steel balls of different radius', 'A stopwatch and a ruler', 'A micrometer (to measure the radius of a ball)'],
    theory: [
      'A ball moving in a liquid feels Stokes’ drag: $F = 6πηrv$, where $η$ is the viscosity of the liquid and $r$ the radius of the ball.',
      'The ball soon falls at a steady (terminal) speed: its weight is balanced by the buoyant force and the drag. Then $$v = {2 r^2 g (ρ_"b" - ρ_"l")}/{9η}$$',
      'So the terminal speed is proportional to the square of the radius: $v ∼ r^2$. From the distance between the marks $l$ and the time $t$, $v = l/t$, and the viscosity is $$η = {2 r^2 g (ρ_"b" - ρ_"l")}/{9v}$$',
    ],
    steps: [
      'Choose the liquid and the radius of the ball. The marks are $l = 20$ cm apart.',
      'Press "Drop a ball". Start the stopwatch when the ball passes the upper mark and stop it at the lower mark.',
      'Enter the stopwatch reading $t$. The table works out $v = l/t$ and the viscosity $η$.',
      'Repeat for every radius. Check that the graph of $v$ against $r^2$ is a straight line.',
    ],
    questions: [
      'How does the terminal speed depend on the radius? Is the graph a straight line?',
      'Why is the time measured from a mark below the surface rather than from the surface?',
      'Did you get the same viscosity every time? Why do the values differ?',
      'Would a ball fall faster in warm glycerine? Why?',
    ],
  },
};

const W = 900, H = 470, CX = 230, SURF = 52, PXCM = 8, M1 = SURF + 10 * PXCM, M2 = M1 + MARKS * 100 * PXCM, BOT = SURF + 48 * PXCM;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Глицерин құйылған биік цилиндр, екі белгі, құлап бара жатқан болат шар және секундомер', liq: 'Сұйық', r: 'Шар радиусы', mm: 'мм', drop: 'Шарды тастау', sw: 'Секундомер: қосу / тоқтату', zero: 'Нөлдеу', t: 'Уақыт t', need: 'Шарды тастап, оның белгілер арасындағы қозғалыс уақытын өлшеңіз.', ok: 'Дұрыс жазылды.', bad: (v: string) => `Секундомер ${v} с көрсетіп тұр.`, off: (v: string) => `Секундомер дәл қосылмаған сияқты: шар белгілер арасын ${v} с-та өтті. Қайталаңыз.`, mark: (i: number) => `${i}-белгі`, col: { n: '№', l: 'Сұйық', r: 'r, мм', t: 't, с', v: 'v = l/t, см/с', vt: 'v теория, см/с', eta: 'η, Па·с', ch: 'Тексеру' }, chart: 'Орныққан жылдамдықтың шар радиусының квадратына тәуелділігі', theory: 'теория' },
      { scene: 'A tall cylinder of glycerine with two marks, a falling steel ball and a stopwatch', liq: 'Liquid', r: 'Ball radius', mm: 'mm', drop: 'Drop a ball', sw: 'Stopwatch: start / stop', zero: 'Reset', t: 'Time t', need: 'Drop a ball and time it between the marks.', ok: 'Recorded correctly.', bad: (v: string) => `The stopwatch shows ${v} s.`, off: (v: string) => `The stopwatch seems badly timed: the ball took ${v} s between the marks. Try again.`, mark: (i: number) => `mark ${i}`, col: { n: 'No.', l: 'Liquid', r: 'r, mm', t: 't, s', v: 'v = l/t, cm/s', vt: 'v theory, cm/s', eta: 'η, Pa·s', ch: 'Check' }, chart: 'Terminal speed against the square of the ball radius', theory: 'theory' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const watch = new E.Watch();
    let li = 0, ri = 2, y = -1, tf = 0, t1 = -1, t2 = -1;
    const L = () => LIQUIDS[li], r = () => RADII[ri] / 1000;
    const vT = () => terminalSpeed(r(), STEEL, L().rho, L().eta);
    const reset = () => { y = -1; tf = 0; t1 = t2 = -1; watch.reset(); tE.clear(); };
    const lSel = c.select<string>({ label: S.liq, options: LIQUIDS.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => { li = Number(q); reset(); line.points = curve(); chart.draw(); } });
    const rSel = c.select<string>({ label: S.r, options: RADII.map((q, i) => ({ value: String(i), text: `${c.n(q, 1)} ${S.mm}` })), value: '2', onChange: (q) => { ri = Number(q); reset(); } });
    const dropB = c.button(S.drop, () => { y = 0; tf = 0; t1 = t2 = -1; });
    const swB = c.button(S.sw, () => watch.toggle());
    const zB = c.button(S.zero, () => watch.reset(), 'ghost');
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    type Row = { l: number; r: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = tE.read();
      if (a === null || watch.on || watch.t === 0) { c.msg.say(S.need); return; }
      const read = Math.abs(a - watch.reading) <= 0.01 + 1e-9 + kit.slack(watch.reading);
      const tTrue = t1 >= 0 && t2 >= 0 ? t2 - t1 : MARKS / vT();
      const timed = Math.abs(watch.reading - tTrue) <= Math.max(0.3, tTrue * 0.05);
      table.add({ l: li, r: RADII[ri], t: a, ok: read && timed });
      dots.points.push([RADII[ri] ** 2, (MARKS / a) * 100]); chart.draw();
      c.msg.say(!read ? S.bad(c.n(watch.reading, 2)) : timed ? S.ok : S.off(c.n(tTrue, 2)));
      c.result({ liquid: L().id, r_mm: RADII[ri], t: a });
    }, 'pri');
    c.panel(c.group('', lSel.el, rSel.el, c.acts(dropB)), c.group('', c.acts(swB, zB), tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (q) => LIQUIDS[q.l][c.lang] },
      { head: S.col.r, cell: (q) => c.n(q.r, 1) },
      { head: S.col.t, cell: (q) => c.n(q.t, 2) },
      { head: S.col.v, cell: (q) => c.n((MARKS / q.t) * 100, 2) },
      { head: S.col.vt, cell: (q) => c.n(terminalSpeed(q.r / 1000, STEEL, LIQUIDS[q.l].rho, LIQUIDS[q.l].eta) * 100, 2) },
      { head: S.col.eta, cell: (q) => c.n(viscosityFrom(q.r / 1000, MARKS / q.t, STEEL, LIQUIDS[q.l].rho), 2) },
      { head: S.col.ch, cell: (q) => G.mark(q.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r², мм²', 'r², mm²'), yLabel: c.t('v, см/с', 'v, cm/s'), x: [0, 10], y: [0, 15], legend: true });
    const curve = (): [number, number][] => [[0, 0], [10, terminalSpeed(Math.sqrt(10) / 1000, STEEL, L().rho, L().eta) * 100]];
    const line = chart.add({ name: S.theory, color: D.mute, points: curve(), dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ L: L(), r: r(), y, tf, t1, t2, v: vT() }));
    c.loop((dt) => {
      watch.tick(dt);
      if (y >= 0) {
        tf += dt;
        const tau = relaxTime(r(), STEEL, L().eta);
        const before = y;
        y = Math.min((BOT - SURF) / PXCM / 100 - r(), vT() * (tf - tau * (1 - Math.exp(-tf / tau))));
        const Y0 = SURF + before * 100 * PXCM, Y1 = SURF + y * 100 * PXCM;
        if (t1 < 0 && Y0 < M1 && Y1 >= M1) t1 = tf; if (t2 < 0 && Y0 < M2 && Y1 >= M2) t2 = tf;
      }
      st.begin();
      kit.box(ctx, CX - 90, BOT + 4, 180, 12, D.wood, D.woodDark, 2);
      ctx.fillStyle = L().color; ctx.fillRect(CX - 40, SURF, 80, BOT - SURF);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(CX - 40, SURF - 26); ctx.lineTo(CX - 40, BOT); ctx.lineTo(CX + 40, BOT); ctx.lineTo(CX + 40, SURF - 26); ctx.stroke();
      for (const [i, Y] of [[1, M1], [2, M2]] as [number, number][]) {
        kit.box(ctx, CX - 44, Y - 3, 88, 6, '#3d4048', null, 2);
        kit.txt(ctx, S.mark(i), CX - 52, Y, { size: 11, color: D.mute, align: 'right' });
      }
      // ruler beside the cylinder: 0 cm at the surface
      kit.box(ctx, CX + 52, SURF - 6, 34, 48 * PXCM + 12, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: CX + 52, y: SURF, from: 0, to: 48, px: PXCM, minor: 1, major: 5, vertical: true, down: true, side: 1, tick: 9, size: 9 });
      kit.txt(ctx, c.t('см', 'cm'), CX + 69, SURF - 14, { size: 10, color: D.mute });
      if (y >= 0) {
        const Y = SURF + y * 100 * PXCM, R = Math.max(3, RADII[ri] * 3);
        kit.circle(ctx, CX, Y, R, '#9aa0aa', D.metalDark, 1.2);
        kit.circle(ctx, CX - R * 0.35, Y - R * 0.35, R * 0.3, 'rgba(255,255,255,0.8)', null);
      } else kit.circle(ctx, CX, SURF - 40, Math.max(3, RADII[ri] * 3), '#9aa0aa', D.metalDark, 1.2);
      E.stopwatch(ctx, 470, 110, watch.reading, c.lang, watch.on);
      Q.infoCard(ctx, 580, 40, 300, [
        [L()[c.lang], `${c.t('ρс', 'ρl')} = ${c.n(L().rho, 0)} ${c.t('кг/м³', 'kg/m³')}`],
        [c.t('болат шар', 'steel ball'), `${c.t('ρш', 'ρb')} = ${c.n(STEEL, 0)} ${c.t('кг/м³', 'kg/m³')}`],
        [c.t('шар радиусы', 'ball radius'), `r = ${c.n(RADII[ri], 1)} ${S.mm}`],
        [c.t('белгілер арасы', 'between the marks'), `l = ${c.n(MARKS * 100, 0)} ${c.t('см', 'cm')}`],
      ], { gap: 22, size: 12 });
      // forces on the ball: weight down; buoyancy and Stokes drag up (drag grows with speed until they balance)
      const px0 = 420, py0 = 214, pw = 460, ph = 230, bx = px0 + 120, by = py0 + 112, mgL = 86;
      kit.box(ctx, px0, py0, pw, ph, '#fbfcfe', D.rule, 6);
      kit.txt(ctx, c.t('Шарға әсер ететін күштер', 'Forces on the ball'), px0 + 12, py0 + 16, { size: 12, weight: 600, align: 'left' });
      const vNow = y >= 0 ? vT() * (1 - Math.exp(-tf / relaxTime(r(), STEEL, L().eta))) : 0;
      const fa = (mgL * L().rho) / STEEL, fs = y >= 0 && y < (BOT - SURF) / PXCM / 100 - r() - 1e-6 ? mgL * (1 - L().rho / STEEL) * (vNow / vT()) : 0;
      kit.circle(ctx, bx, by, 14, '#9aa0aa', D.metalDark, 1.2);
      kit.arrow(ctx, bx, by + 14, bx, by + 14 + mgL, D.red, 3, 10);
      kit.txt(ctx, 'mg', bx + 12, by + 14 + mgL - 8, { size: 13, weight: 600, color: D.red, align: 'left' });
      kit.arrow(ctx, bx - 8, by - 14, bx - 8, by - 14 - fa, D.green, 3, 8);
      kit.txt(ctx, c.t('FА', 'FA'), bx - 18, by - 14 - fa / 2, { size: 13, weight: 600, color: D.green, align: 'right' });
      if (fs > 1) { kit.arrow(ctx, bx + 8, by - 14, bx + 8, by - 14 - fs, D.ac, 3, 10); kit.txt(ctx, c.t('FС', 'FS'), bx + 18, by - 14 - fs / 2, { size: 13, weight: 600, color: D.ac, align: 'left' }); }
      const lines = c.t(['mg — ауырлық күші', 'FА — Архимед күші', 'FС = 6πηrv — Стокс күші', 'FА + FС = mg болғанда', 'шар бірқалыпты құлайды'], ['mg: weight', 'FA: buoyant force', 'FS = 6πηrv: Stokes drag', 'when FA + FS = mg the ball', 'falls at a steady speed']);
      lines.forEach((q, i) => kit.txt(ctx, q, px0 + 230, py0 + 56 + i * 24, { size: 12, align: 'left', color: i < 3 ? [D.red, D.green, D.ac][i] : D.ink, weight: i < 3 ? 400 : 600 }));
    });
    c.msg.say(c.t('Шарды тастап, оны белгілер арасында секундомермен өлшеңіз.', 'Drop a ball and time it between the marks with the stopwatch.'));
  },
});
