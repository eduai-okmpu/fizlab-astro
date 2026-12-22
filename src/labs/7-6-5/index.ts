/** 7.6-5 Pressure of a solid: the same brick on different faces presses differently on foam. */
import * as kit from '../../kit';
import { BRICK, FACES, faceArea, pressure, stackWeight, dent } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қатты дененің қысымы тірек ауданына және басу күшіне қалай тәуелді екенін зерттеу.',
    equipment: ['Кірпіштер ($20 × 10 × 5$ см, массасы $1,8$ кг)', 'Көбік (поролон) төсеніш', 'Сызғыш'],
    theory: [
      'Бетке перпендикуляр әсер ететін күштің сол беттің ауданына қатынасы қысым деп аталады: $$p = F/S$$ Қысымның бірлігі — паскаль: $1$ Па $= 1$ Н/м².',
      'Күш бірдей болса, аудан неғұрлым кіші болса, қысым соғұрлым үлкен. Аудан бірдей болса, қысым күшке тура пропорционал.',
      'Кірпіштің салмағы $F = mg$. Ауданды м²-мен жазу керек: $1$ см² $= 0,0001$ м².',
    ],
    steps: [
      'Кірпішті бір қырына қойып, тірек ауданын $S$ сызғыштағы өлшемдерден есептеңіз.',
      'Қысымды $$p = F/S$$ арқылы есептеп, паскальмен жазыңыз. Поролонның басылу тереңдігі кестеге жазылады.',
      'Кірпішті басқа қырларына қойыңыз. Сосын үстіне екінші, үшінші кірпішті қойып қайталаңыз.',
      'График $d(p)$ бойынша басылу тереңдігі қысымға қалай тәуелді екенін анықтаңыз.',
    ],
    questions: [
      'Кірпіш қай қырында тұрғанда поролонды ең көп басты? Неге?',
      'Кірпіштер саны екі есе артқанда қысым қалай өзгерді?',
      'Неге пышақты қайрайды, ал шаңғының ені кең болады?',
    ],
  },
  en: {
    aim: 'To find how the pressure of a solid depends on the contact area and on the force.',
    equipment: ['Bricks ($20 × 10 × 5$ cm, mass $1.8$ kg)', 'A foam mat', 'A ruler'],
    theory: [
      'Pressure is the force acting at right angles to a surface divided by the area of that surface: $$p = F/S$$ Its unit is the pascal: $1$ Pa $= 1$ N/m².',
      'For the same force, the smaller the area, the larger the pressure. For the same area, the pressure is proportional to the force.',
      'The weight of a brick is $F = mg$. The area must be in m²: $1$ cm² $= 0.0001$ m².',
    ],
    steps: [
      'Stand the brick on one face and work out the contact area $S$ from the sizes on the ruler.',
      'Work out the pressure with $$p = F/S$$ and enter it in pascals. The depth of the dent in the foam goes into the table.',
      'Stand the brick on its other faces. Then put a second and a third brick on top and repeat.',
      'Use the $d(p)$ graph to find how the depth of the dent depends on the pressure.',
    ],
    questions: [
      'On which face did the brick squash the foam most? Why?',
      'How did the pressure change when the number of bricks doubled?',
      'Why are knives sharpened, and why are skis wide?',
    ],
  },
};

const W = 900, H = 420, PX = 5, RPX = 13; // px per cm for the bricks and for the face sketch

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Поролон төсеніштің үстіндегі кірпіш', face: 'Тірек қыры', n: 'Кірпіш саны', p: 'Қысым p', need: 'Қысымды жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. p = ${v} Па.`, col: { n: '№', f: 'Қыры', k: 'Кірпіш', F: 'F, Н', S: 'S, м²', p: 'p, Па', d: 'd, мм', ch: 'Тексеру' }, chart: 'Басылу тереңдігінің қысымға тәуелділігі', zoom: 'Ұлғайтқыш' },
      { scene: 'A brick on a foam mat', face: 'Face', n: 'Number of bricks', p: 'Pressure p', need: 'Enter the pressure.', ok: 'Correct!', bad: (v: string) => `Wrong. p = ${v} Pa.`, col: { n: 'No.', f: 'Face', k: 'Bricks', F: 'F, N', S: 'S, m²', p: 'p, Pa', d: 'd, mm', ch: 'Check' }, chart: 'Depth of dent against pressure', zoom: 'Magnifier' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let fi = 0, n = 1, shown = 0;
    const f = () => FACES[fi];
    const p = () => pressure(stackWeight(n), faceArea(f().x, f().y));
    const fS = c.select<string>({ label: S.face, options: FACES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { fi = Number(v); pE.clear(); } });
    const nS = c.slider({ label: S.n, min: 1, max: 3, step: 1, value: 1, onInput: (v) => { n = v; pE.clear(); } });
    const pE = c.entry({ label: S.p, unit: c.t('Па', 'Pa') });
    type Row = { f: number; n: number; p: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - p()) <= 0.03 * p() + kit.slack(p());
      table.add({ f: fi, n, p: a, ok });
      pts.points.push([p() / 1000, dent(p())]); pts.points.sort((q, r) => q[0] - r[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(p(), 0)));
      c.result({ face: f().id, bricks: n, p: a });
    }, 'pri');
    c.panel(c.group('', fS.el, nS.el), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => FACES[r.f][c.lang] },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.F, cell: (r) => c.n(stackWeight(r.n), 1) },
      { head: S.col.S, cell: (r) => c.n(faceArea(FACES[r.f].x, FACES[r.f].y), 4) },
      { head: S.col.p, cell: (r) => c.n(r.p, 0) },
      { head: S.col.d, cell: (r) => c.n(dent(pressure(stackWeight(r.n), faceArea(FACES[r.f].x, FACES[r.f].y))), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('p, кПа', 'p, kPa'), yLabel: c.t('d, мм', 'd, mm'), x: [0, 12], y: [0, 24], legend: false });
    const pts = chart.add({ name: 'd(p)', color: D.ac, points: [], dots: true });

    c.view3d(() => ({ fi, n, d: shown, f: f(), p: p() }));
    c.loop((dt) => {
      shown += (dent(p()) - shown) * Math.min(1, dt * 4);
      st.begin();
      const FOAM = 330, FX = 160, FW = 560, mmPx = 1.6;
      // foam mat with a dent under the brick
      const w = f().x * PX, hgt = (fi === 0 ? BRICK.c : fi === 1 ? BRICK.b : BRICK.a) * PX;
      const bx = FX + FW / 2 - w / 2, sink = shown * mmPx;
      ctx.fillStyle = '#f6e58d'; ctx.strokeStyle = '#c9b458'; ctx.lineWidth = 1.5; ctx.beginPath();
      ctx.moveTo(FX, FOAM); ctx.lineTo(bx - 20, FOAM); ctx.quadraticCurveTo(bx, FOAM, bx, FOAM + sink); ctx.lineTo(bx + w, FOAM + sink);
      ctx.quadraticCurveTo(bx + w, FOAM, bx + w + 20, FOAM); ctx.lineTo(FX + FW, FOAM); ctx.lineTo(FX + FW, FOAM + 60); ctx.lineTo(FX, FOAM + 60); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let k = 0; k < n; k++) {
        const top = FOAM + sink - hgt * (k + 1);
        kit.box(ctx, bx, top, w, hgt, '#c0563b', '#7f2f1f', 2);
      }
      // brick sizes in the corner, drawn with a ruler
      kit.ruler(ctx, 40, 40, 20, RPX);
      const bw2 = f().x * RPX, bh2 = f().y * RPX;
      kit.box(ctx, 40, 80, bw2, bh2, 'rgba(192,86,59,0.25)', '#7f2f1f', 2);
      kit.txt(ctx, c.t('Тірек қыры:', 'Contact face:'), 40, 72, { align: 'left', size: 12, color: D.mute });
      kit.txt(ctx, `${f().x} ${c.t('см', 'cm')}`, 40 + bw2 / 2, 80 + bh2 + 12, { size: 12 });
      kit.txt(ctx, `${f().y} ${c.t('см', 'cm')}`, 40 + bw2 + 24, 80 + bh2 / 2, { size: 12 });
      kit.txt(ctx, `F = ${n} · mg = ${c.n(stackWeight(n), 1)} ${c.t('Н', 'N')}`, 620, 60, { size: 14, weight: 600 });
      kit.txt(ctx, `d = ${c.n(shown, 1)} ${c.t('мм', 'mm')}`, 620, 86, { size: 13, color: D.mute });
    });
    c.msg.say(c.t('Тірек ауданын есептеп, қысымды жазыңыз.', 'Work out the contact area and enter the pressure.'));
  },
});
