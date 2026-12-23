/** 8.4-4 Coulomb's law: read the force on a force sensor and the distance on a ruler for two charged balls; plot |F| against r or against 1/r². */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { zoom } from '../_lib/QA-A';
import { force, fr2, kFrom, BALL_R } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі нүктелік заряд арасындағы өзара әрекеттесу күшінің зарядтар арасындағы қашықтыққа және зарядтардың шамасына тәуелділігін зерттеп, Кулон заңын тексеру.',
    equipment: ['Оқшаулағыш тұғырлардағы екі металл шар (радиусы $1,5$ см)', 'Күш датчигі және оның көрсеткіш құралы ($±10$ мН)', 'Миллиметрлік сызғыш', 'Шарларды зарядтауға арналған электрофор машинасы'],
    theory: [
      'Екі нүктелік қозғалмайтын заряд бір-біріне зарядтардың модульдерінің көбейтіндісіне тура пропорционал, арақашықтығының квадратына кері пропорционал күшпен әсер етеді (Кулон заңы): $$F = k {|q_1| |q_2|}/{r^2}$$ мұндағы $k = 9·10^9$ Н·м²/Кл².',
      'Аттас зарядтар тебіледі, әр аттас зарядтар тартылады. Күш екі зарядты қосатын түзу бойымен бағытталған.',
      'Зарядтар тұрақты болса, $F r^2$ көбейтіндісі кез келген қашықтықта бірдей. Қашықтық $2$ есе артса, күш $4$ есе кемиді.',
    ],
    steps: [
      'Шарлардың зарядтарын $q_1$ және $q_2$ таңдаңыз.',
      'Оң жақтағы шарды сырғытып (тінтуірмен немесе жүгірткімен) қашықтықты орнатыңыз. Шар центрлерінің арасындағы $r$ қашықтықты сызғыштан оқыңыз.',
      'Күш датчигінің көрсетуін $F$ оқыңыз (оң мән — тебілу, теріс мән — тартылу). Екі мәнді енгізіп, кестеге жазыңыз.',
      'Кемінде бес түрлі қашықтықта өлшеңіз. $F r^2$ бағанын салыстырыңыз. Графикті $|F|$-тің $1/{r^2}$-ге тәуелділігіне ауыстырыңыз: нүктелер координат басынан өтетін түзуге түсе ме? Сосын бір зарядты екі есе өзгертіп, күш қалай өзгергенін қараңыз.',
    ],
    questions: [
      'Қашықтық екі есе артқанда күш қалай өзгерді? Кестедегі $F r^2$ мәндері туралы не айтуға болады?',
      'Бір шардың заряды екі есе артқанда өзара әрекеттесу күші қалай өзгереді?',
      'Өлшеулеріңіз бойынша $k = {F r^2}/{|q_1| |q_2|}$ коэффициентін есептеңіз. Ол $9·10^9$ Н·м²/Кл² мәніне жақын ба?',
      'Неге Кулон заңы тек нүктелік зарядтар үшін орындалады?',
    ],
  },
  en: {
    aim: 'To study how the force between two point charges depends on the distance between them and on the size of the charges, and so to test Coulomb’s law.',
    equipment: ['Two metal balls on insulating stands (radius $1.5$ cm)', 'A force sensor with its dial ($±10$ mN)', 'A ruler marked in millimetres', 'An electrophorus machine to charge the balls'],
    theory: [
      'Two point charges at rest act on each other with a force proportional to the product of the charges and inversely proportional to the square of the distance between them (Coulomb’s law): $$F = k {|q_1| |q_2|}/{r^2}$$ where $k = 9·10^9$ N·m²/C².',
      'Like charges repel, unlike charges attract. The force acts along the line joining the two charges.',
      'For fixed charges the product $F r^2$ is the same at any distance. If the distance doubles, the force becomes $4$ times smaller.',
    ],
    steps: [
      'Choose the charges $q_1$ and $q_2$ of the balls.',
      'Set the distance by moving the right-hand ball (drag it or use the slider). Read the distance $r$ between the centres of the balls on the ruler.',
      'Read the force sensor $F$ (positive means repulsion, negative means attraction). Enter both values and record them.',
      'Measure at five or more distances and compare the $F r^2$ column. Switch the graph to $|F|$ against $1/{r^2}$: do the points lie on a straight line through the origin? Then double one charge and see how the force changes.',
    ],
    questions: [
      'How did the force change when the distance doubled? What can you say about the $F r^2$ values in the table?',
      'How does the force change when the charge of one ball is doubled?',
      'Work out $k = {F r^2}/{|q_1| |q_2|}$ from your measurements. Is it close to $9·10^9$ N·m²/C²?',
      'Why does Coulomb’s law hold only for point charges?',
    ],
  },
};

const W = 900, H = 460, X1 = 122, PX = 22, BY = 214, RY = 340, BR = BALL_R * 100 * PX;
const RNG: B.Range = { min: -10, max: 10, minor: 0.2, major: 2, digits: 0 };
const MG: B.MeterGeo = { x: 664, y: 14, w: 222, h: 176 };
const RMIN = 5, RMAX = 20;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оқшаулағыш тұғырлардағы екі зарядталған шар, күш датчигі, сызғыш және көрсеткіш құрал', q1: 'Сол жақ шардың заряды q₁', q2: 'Оң жақ шардың заряды q₂', r: 'Қашықтық', cm: 'см', nC: 'нКл', mN: 'мН', rE: 'Сызғыштан r', fE: 'Датчик көрсетуі F', zF: 'Ұлғайтқыш: күш', zR: 'Ұлғайтқыш: сызғыш', sensor: 'күш датчигі', meter: 'Күш, мН', rep: '+ тебілу', att: '− тартылу', ok: 'Дұрыс!', bad: (r: string, f: string) => `Қате. r = ${r} см, F = ${f} мН.`, need: 'Екі көрсетуді де енгізіңіз.', col: { n: '№', q: 'q₁; q₂, нКл', r: 'r, см', F: 'F, мН', Fr: 'F·r², мН·см²', k: 'k, ×10⁹ Н·м²/Кл²', ch: 'Тексеру' }, chart: 'Күштің қашықтыққа тәуелділігі', chartInv: 'Күштің 1/r²-ге тәуелділігі', axis: 'График', byR: '|F| — r', byInv: '|F| — 1/r²', drag: 'Оң жақ шарды тінтуірмен сырғытыңыз', theo: 'Кулон заңы', meas: 'өлшеулер', zero: 'Бір шар зарядталмаған: күш нөлге тең.' },
      { scene: 'Two charged balls on insulating stands, a force sensor, a ruler and the sensor dial', q1: 'Charge of the left ball q₁', q2: 'Charge of the right ball q₂', r: 'Distance', cm: 'cm', nC: 'nC', mN: 'mN', rE: 'Ruler reading r', fE: 'Sensor reading F', zF: 'Magnifier: force', zR: 'Magnifier: ruler', sensor: 'force sensor', meter: 'Force, mN', rep: '+ repulsion', att: '− attraction', ok: 'Correct!', bad: (r: string, f: string) => `Wrong. r = ${r} cm, F = ${f} mN.`, need: 'Enter both readings.', col: { n: 'No.', q: 'q₁; q₂, nC', r: 'r, cm', F: 'F, mN', Fr: 'F·r², mN·cm²', k: 'k, ×10⁹ N·m²/C²', ch: 'Check' }, chart: 'Force against distance', chartInv: 'Force against 1/r²', axis: 'Graph', byR: '|F| against r', byInv: '|F| against 1/r²', drag: 'Drag the right-hand ball with the mouse', theo: 'Coulomb’s law', meas: 'measurements', zero: 'One ball is not charged: the force is zero.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let q1 = 40, q2 = 30, r = 8, shown = 0, drag = false, inv = false;
    const F = () => force(q1 * 1e-9, q2 * 1e-9, r / 100) * 1000; // mN, + = repulsion
    const fmtQ = (q: number) => (q > 0 ? '+' : '') + c.n(q, 0);
    const clear = () => { rE.clear(); fE.clear(); };
    const s1 = c.slider({ label: S.q1, unit: S.nC, min: -50, max: 50, step: 10, value: q1, onInput: (v) => { q1 = v; clear(); replot(); } });
    const s2 = c.slider({ label: S.q2, unit: S.nC, min: -50, max: 50, step: 10, value: q2, onInput: (v) => { q2 = v; clear(); replot(); } });
    const sr = c.slider({ label: S.r, unit: S.cm, min: RMIN, max: RMAX, step: 0.1, value: r, digits: 1, onInput: (v) => { r = v; clear(); } });
    const ax = c.select<'r' | 'inv'>({ label: S.axis, options: [{ value: 'r', text: S.byR }, { value: 'inv', text: S.byInv }], value: 'r', onChange: (v) => { inv = v === 'inv'; replot(); } });
    const rE = c.entry({ label: S.rE, unit: S.cm }), fE = c.entry({ label: S.fE, unit: S.mN });
    type Row = { q1: number; q2: number; r: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const rr = rE.read(), ff = fE.read();
      if (rr === null || ff === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(rr, r, 0.1) && B.readOk(ff, F(), RNG.minor);
      table.add({ q1, q2, r: rr, F: ff, ok });
      replot();
      c.msg.say(!q1 || !q2 ? S.zero : ok ? S.ok : S.bad(c.n(r, 1), c.n(kit.toDivision(F(), RNG.minor), 1)));
      c.result({ q1_nC: q1, q2_nC: q2, r_cm: rr, F_mN: ff, Fr2: fr2(ff, rr) });
    }, 'pri');
    c.panel(c.group('', s1.el, s2.el, sr.el), c.group('', rE.el, fE.el, c.acts(recB), ax.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.q, cell: (x) => `${fmtQ(x.q1)}; ${fmtQ(x.q2)}` },
      { head: S.col.r, cell: (x) => c.n(x.r, 1) },
      { head: S.col.F, cell: (x) => c.n(x.F, 1) },
      { head: S.col.Fr, cell: (x) => c.n(fr2(x.F, x.r), 0) },
      { head: S.col.k, cell: (x) => (x.q1 && x.q2 ? c.n(kFrom(x.F * 1e-3, x.r / 100, x.q1 * 1e-9, x.q2 * 1e-9) / 1e9, 1) : '—') },
      { head: S.col.ch, cell: (x) => (x.ok ? '✓' : '✗') },
    ]);
    // two graphs: |F| against r and against 1/r²; the select shows one of them
    const chR = c.chart({ title: S.chart, xLabel: c.t('r, см', 'r, cm'), yLabel: c.t('|F|, мН', '|F|, mN'), x: [0, RMAX], y: [0, 10], legend: true });
    const cR = chR.add({ name: S.theo, color: '#9aa6c0', points: [], dash: [5, 4] }), dR = chR.add({ name: S.meas, color: D.ac, points: [], dots: true });
    const chI = c.chart({ title: S.chartInv, xLabel: c.t('1/r², 1/см²', '1/r², 1/cm²'), yLabel: c.t('|F|, мН', '|F|, mN'), x: [0, 0.04], y: [0, 10], legend: true });
    const cI = chI.add({ name: S.theo, color: '#9aa6c0', points: [], dash: [5, 4] }), dI = chI.add({ name: S.meas, color: D.ac, points: [], dots: true });
    function replot() {
      chR.el.parentElement!.style.display = inv ? 'none' : '';
      chI.el.parentElement!.style.display = inv ? '' : 'none';
      for (const [ch, dots, curve, iv] of [[chR, dR, cR, false], [chI, dI, cI, true]] as const) {
        const f = (rr: number) => (iv ? 1 / (rr * rr) : rr);
        dots.points = table.rows.map((x) => [f(x.r), Math.abs(x.F)] as [number, number]);
        const lo = f(iv ? RMAX : RMIN), hi = f(iv ? RMIN : RMAX);
        curve.points = q1 && q2 ? Array.from({ length: 80 }, (_, i) => { const u = lo + (i * (hi - lo)) / 79, rr = iv ? 1 / Math.sqrt(u) : u; return [u, Math.abs(force(q1 * 1e-9, q2 * 1e-9, rr / 100)) * 1000] as [number, number]; }) : [];
        ch.draw();
      }
    }
    replot();

    // drag the right-hand ball
    const x2 = () => X1 + r * PX;
    st.canvas.style.cursor = 'grab';
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (Math.abs(x - x2()) < BR + 10 && y > BY - BR - 10 && y < RY) drag = true; });
    const move = (e: PointerEvent) => { if (!drag) return; const [x] = st.point(e); sr.set(Math.round(kit.clamp((x - X1) / PX, RMIN, RMAX) * 10) / 10, true); r = sr.value; clear(); };
    const up = () => { drag = false; };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    c.onDestroy(() => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); });

    const rulerAt = () => kit.ruler(ctx, X1, RY, 22, PX);
    c.view3d(() => ({ q1, q2, r, F: F() }));
    c.loop((dt) => {
      shown += (F() - shown) * Math.min(1, dt * 5);
      st.begin();
      J.panel(ctx, 14, 14, 636, 432);
      kit.box(ctx, 0, H - 14, W, 14, D.table, null, 0);
      // force sensor on its stand, holding ball 1 on an insulating rod
      kit.box(ctx, 24, BY - 24, 58, 48, '#2f3440', D.ink, 6);
      kit.circle(ctx, 70, BY - 12, 3, '#7ef2a8', null);
      kit.box(ctx, 44, BY + 24, 18, RY - 24 - BY - 24, '#b9bec7', D.line, 2);
      kit.box(ctx, 26, RY - 24, 54, 10, '#8a919c', D.ink, 2);
      kit.txt(ctx, S.sensor, 53, RY + 4, { size: 11, color: D.mute });
      kit.line(ctx, 82, BY, X1 - BR, BY, '#e4d9a8', 6);
      B.wire(ctx, [[53, BY - 24], [53, 70], [MG.x, 70]], D.line, 1.5);
      // rail and the sliding stand of ball 2
      kit.box(ctx, 96, RY - 14, 540, 8, '#c9ccd3', D.line, 3);
      const Xb = x2();
      kit.box(ctx, Xb - 4, BY + BR, 8, RY - 22 - BY - BR, '#e4d9a8', D.woodDark, 2);
      kit.box(ctx, Xb - 22, RY - 24, 44, 10, '#5c6370', D.ink, 2);
      B.chargedBall(ctx, X1, BY, BR, q1 * 1e-9, 8e-9, '#c9ccd3');
      B.chargedBall(ctx, Xb, BY, BR, q2 * 1e-9, 8e-9, '#c9ccd3');
      kit.txt(ctx, `q₁ = ${fmtQ(q1)} ${S.nC}`, X1, BY - BR - 16, { size: 12, weight: 600 });
      kit.txt(ctx, `q₂ = ${fmtQ(q2)} ${S.nC}`, Xb, BY - BR - 16, { size: 12, weight: 600 });
      // equal and opposite forces
      const f = F(), gap = Xb - X1 - 2 * BR - 10, Lf = f > 0 ? Math.min(70, f * 10) : Math.min(gap / 2, -f * 10);
      if (Lf > 4) {
        const sgn = f > 0 ? 1 : -1, y = BY + BR + 18;
        kit.arrow(ctx, X1, y, X1 - sgn * Lf, y, D.red, 2.4, 9);
        kit.arrow(ctx, Xb, y, Xb + sgn * Lf, y, D.red, 2.4, 9);
        kit.txt(ctx, 'F', X1 - sgn * (Lf + 10), y, { size: 13, weight: 700, color: D.red });
        kit.txt(ctx, 'F', Xb + sgn * (Lf + 10), y, { size: 13, weight: 700, color: D.red });
      }
      // ruler with the centre marks
      rulerAt();
      kit.line(ctx, X1, BY, X1, RY, D.ac, 1, [4, 3]); kit.line(ctx, Xb, BY, Xb, RY, D.ac, 1, [4, 3]);
      kit.txt(ctx, S.drag, 368, 422, { size: 12, color: D.mute });
      // dial and magnifiers
      J.dialZ(ctx, MG, shown, RNG, { letter: 'F', unit: S.mN, lang: c.lang, title: S.meter }, [664, 222, 222, 84], S.zF);
      kit.txt(ctx, S.att, MG.x + 16, MG.y + MG.h - 46, { size: 10, align: 'left', color: D.mute });
      kit.txt(ctx, S.rep, MG.x + MG.w - 16, MG.y + MG.h - 46, { size: 10, align: 'right', color: D.mute });
      zoom(ctx, [Xb - 32, RY - 2, 64, 30], [664, 338, 222, 104], () => { rulerAt(); kit.line(ctx, Xb, RY - 4, Xb, RY + 30, D.ac, 0.8, [2, 2]); }, S.zR);
    });
    c.msg.say(c.t('Зарядтарды таңдап, шарды сырғытып, сызғыш пен датчиктің көрсетулерін оқыңыз.', 'Choose the charges, move the ball and read the ruler and the force sensor.'));
  },
});
