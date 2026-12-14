/** 8.4-4 Coulomb's law: read the force on a force sensor and the distance on a ruler for two charged balls. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { force, fr2, kFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі нүктелік заряд арасындағы өзара әрекеттесу күшінің зарядтар арасындағы қашықтыққа және зарядтардың шамасына тәуелділігін зерттеп, Кулон заңын тексеру.',
    equipment: ['Оқшаулағыш тұғырлардағы екі кішкене металл шар', 'Күш датчигі және оның көрсеткіш құралы ($±50$ мН)', 'Миллиметрлік сызғыш', 'Шарларды зарядтауға арналған электрофор машинасы'],
    theory: [
      'Екі нүктелік қозғалмайтын заряд бір-біріне зарядтардың модульдерінің көбейтіндісіне тура пропорционал, ара қашықтығының квадратына кері пропорционал күшпен әсер етеді (Кулон заңы): $$F = k {|q_1| |q_2|}/{r^2}$$ мұндағы $k = 9·10^9$ Н·м²/Кл².',
      'Аттас зарядтар тебіледі, әр аттас зарядтар тартылады. Күш екі зарядты қосатын түзу бойымен бағытталған.',
      'Зарядтар тұрақты болса, $F r^2$ көбейтіндісі кез келген қашықтықта бірдей. Қашықтық $2$ есе артса, күш $4$ есе кемиді.',
    ],
    steps: [
      'Шарлардың зарядтарын $q_1$ және $q_2$ таңдаңыз.',
      'Оң жақтағы шарды сырғытып (тышқанмен немесе жүгірткімен) қашықтықты орнатыңыз. Шар центрлерінің арасындағы $r$ қашықтықты сызғыштан оқыңыз.',
      'Күш датчигінің көрсетуін $F$ оқыңыз (оң мән — тебілу, теріс мән — тартылу). Екі мәнді енгізіп, кестеге жазыңыз.',
      'Кемінде бес түрлі қашықтықта өлшеңіз. $F r^2$ бағанын салыстырыңыз. Сосын бір зарядты екі есе өзгертіп, күш қалай өзгергенін қараңыз.',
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
    equipment: ['Two small metal balls on insulating stands', 'A force sensor with its dial ($±50$ mN)', 'A ruler marked in millimetres', 'An electrophorus machine to charge the balls'],
    theory: [
      'Two point charges at rest act on each other with a force proportional to the product of the charges and inversely proportional to the square of the distance between them (Coulomb’s law): $$F = k {|q_1| |q_2|}/{r^2}$$ where $k = 9·10^9$ N·m²/C².',
      'Like charges repel, unlike charges attract. The force acts along the line joining the two charges.',
      'For fixed charges the product $F r^2$ is the same at any distance. If the distance doubles, the force becomes $4$ times smaller.',
    ],
    steps: [
      'Choose the charges $q_1$ and $q_2$ of the balls.',
      'Set the distance by moving the right-hand ball (drag it or use the slider). Read the distance $r$ between the centres of the balls on the ruler.',
      'Read the force sensor $F$ (positive means repulsion, negative means attraction). Enter both values and record them.',
      'Measure at five or more distances and compare the $F r^2$ column. Then double one charge and see how the force changes.',
    ],
    questions: [
      'How did the force change when the distance doubled? What can you say about the $F r^2$ values in the table?',
      'How does the force change when the charge of one ball is doubled?',
      'Work out $k = {F r^2}/{|q_1| |q_2|}$ from your measurements. Is it close to $9·10^9$ N·m²/C²?',
      'Why does Coulomb’s law hold only for point charges?',
    ],
  },
};

const W = 900, H = 460, X1 = 150, PX = 30, BY = 190, BR = 13, RY = 300;
const RNG: B.Range = { min: -50, max: 50, minor: 1, major: 10, digits: 0 };
const MG: B.MeterGeo = { x: 664, y: 14, w: 222, h: 176 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оқшаулағыш тұғырлардағы екі зарядталған шар, күш датчигі, сызғыш және көрсеткіш құрал', q1: 'Сол жақ шардың заряды q₁', q2: 'Оң жақ шардың заряды q₂', r: 'Қашықтық', cm: 'см', nC: 'нКл', mN: 'мН', rE: 'Сызғыштан r', fE: 'Датчик көрсетуі F', zoom: 'Ұлғайтқыш', sensor: 'Күш датчигі', meter: 'Күш, мН', rep: '+ тебілу', att: '− тартылу', ok: 'Дұрыс!', bad: (r: string, f: string) => `Қате. r = ${r} см, F = ${f} мН.`, need: 'Екі көрсетуді де енгізіңіз.', col: { n: '№', q: 'q₁; q₂, нКл', r: 'r, см', F: 'F, мН', Fr: 'F·r², мН·см²', k: 'k, ×10⁹ Н·м²/Кл²', ch: 'Тексеру' }, chart: 'Күштің қашықтыққа тәуелділігі', drag: 'Оң жақ шарды сырғытыңыз' },
      { scene: 'Two charged balls on insulating stands, a force sensor, a ruler and the sensor dial', q1: 'Charge of the left ball q₁', q2: 'Charge of the right ball q₂', r: 'Distance', cm: 'cm', nC: 'nC', mN: 'mN', rE: 'Ruler reading r', fE: 'Sensor reading F', zoom: 'Magnifier', sensor: 'Force sensor', meter: 'Force, mN', rep: '+ repulsion', att: '− attraction', ok: 'Correct!', bad: (r: string, f: string) => `Wrong. r = ${r} cm, F = ${f} mN.`, need: 'Enter both readings.', col: { n: 'No.', q: 'q₁; q₂, nC', r: 'r, cm', F: 'F, mN', Fr: 'F·r², mN·cm²', k: 'k, ×10⁹ N·m²/C²', ch: 'Check' }, chart: 'Force against distance', drag: 'Drag the right-hand ball' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let q1 = 40, q2 = 40, r = 6, shown = 0, drag = false;
    const F = () => force(q1 * 1e-9, q2 * 1e-9, r / 100) * 1000; // mN, + = repulsion
    const fmtQ = (q: number) => (q > 0 ? '+' : '') + c.n(q, 0);
    const clear = () => { rE.clear(); fE.clear(); };
    const theory = () => { curve.points = Array.from({ length: 60 }, (_, i) => { const x = 3 + (i * 12) / 59; return [x, Math.abs(force(q1 * 1e-9, q2 * 1e-9, x / 100)) * 1000] as [number, number]; }); chart.draw(); };
    const s1 = c.slider({ label: S.q1, unit: S.nC, min: -60, max: 60, step: 10, value: q1, onInput: (v) => { q1 = v; clear(); theory(); } });
    const s2 = c.slider({ label: S.q2, unit: S.nC, min: -60, max: 60, step: 10, value: q2, onInput: (v) => { q2 = v; clear(); theory(); } });
    const sr = c.slider({ label: S.r, unit: S.cm, min: 3, max: 15, step: 0.5, value: r, digits: 1, onInput: (v) => { r = v; clear(); } });
    const rE = c.entry({ label: S.rE, unit: S.cm }), fE = c.entry({ label: S.fE, unit: S.mN });
    type Row = { q1: number; q2: number; r: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const rr = rE.read(), ff = fE.read();
      if (rr === null || ff === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(rr, r, 0.1) && B.readOk(ff, F(), RNG.minor);
      table.add({ q1, q2, r: rr, F: ff, ok });
      dots.points.push([rr, Math.abs(ff)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(r, 1), c.n(kit.toDivision(F(), 1), 0)));
      c.result({ q1_nC: q1, q2_nC: q2, r_cm: rr, F_mN: ff, Fr2: fr2(ff, rr) });
    }, 'pri');
    c.panel(c.group('', s1.el, s2.el, sr.el), c.group('', rE.el, fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.q, cell: (x) => `${fmtQ(x.q1)}; ${fmtQ(x.q2)}` },
      { head: S.col.r, cell: (x) => c.n(x.r, 1) },
      { head: S.col.F, cell: (x) => c.n(x.F, 0) },
      { head: S.col.Fr, cell: (x) => c.n(fr2(x.F, x.r), 0) },
      { head: S.col.k, cell: (x) => (x.q1 && x.q2 ? c.n(kFrom(x.F * 1e-3, x.r / 100, x.q1 * 1e-9, x.q2 * 1e-9) / 1e9, 1) : '—') },
      { head: S.col.ch, cell: (x) => (x.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, см', 'r, cm'), yLabel: c.t('|F|, мН', '|F|, mN'), x: [0, 15], y: [0, 40] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const curve = chart.add({ name: '', color: '#2f6fdf', points: [], dash: [5, 4] });
    theory();

    // drag the right-hand ball
    const x2 = () => X1 + r * PX;
    st.canvas.style.cursor = 'grab';
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (Math.abs(x - x2()) < 26 && y > BY - 30 && y < RY) drag = true; });
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const [x] = st.point(e);
      sr.set(Math.round(kit.clamp((x - X1) / PX, 3, 15) * 2) / 2);
    };
    const up = () => { drag = false; };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    c.onDestroy(() => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); });

    const rulerAt = (x: number, y: number) => kit.ruler(ctx, x, y, 16, PX);
    c.loop((dt) => {
      shown += (F() - shown) * Math.min(1, dt * 5);
      st.begin();
      kit.box(ctx, 14, 14, 636, 432, '#fff', D.rule, 8);
      kit.box(ctx, 0, H - 14, W, 14, D.table, null, 0);
      // sensor with a rod to ball 1
      kit.box(ctx, 34, BY - 22, 54, 44, '#2f3440', D.ink, 6);
      kit.txt(ctx, S.sensor, 61, RY + 6, { size: 11, color: D.mute });
      kit.box(ctx, 52, BY + 22, 18, RY - BY - 34, '#b9bec7', D.line, 2);
      kit.line(ctx, 88, BY, X1 - BR, BY, '#e4d9a8', 5);
      B.wire(ctx, [[61, BY - 22], [61, 60], [MG.x, 60]], D.line, 1.5);
      // rail and ball 2 stand
      kit.box(ctx, 96, RY - 18, 520, 10, '#c9ccd3', D.line, 3);
      const X = x2();
      kit.box(ctx, X - 4, BY + BR, 8, RY - 18 - BY - BR, '#e4d9a8', D.woodDark, 2);
      kit.box(ctx, X - 18, RY - 22, 36, 8, '#5c6370', D.ink, 2);
      B.chargedBall(ctx, X1, BY, BR, q1 * 1e-9, 10e-9, '#c9ccd3');
      B.chargedBall(ctx, X, BY, BR, q2 * 1e-9, 10e-9, '#c9ccd3');
      kit.txt(ctx, `q₁ = ${fmtQ(q1)} ${S.nC}`, X1 + 10, BY - 46, { size: 12, align: 'right' });
      kit.txt(ctx, `q₂ = ${fmtQ(q2)} ${S.nC}`, X - 10, BY - 46, { size: 12, align: 'left' });
      // force arrows (on each ball, equal and opposite)
      const f = F(), gap = X - X1 - 2 * BR - 8, L = f > 0 ? Math.min(100, f * 4, 640 - X - BR) : Math.min(gap / 2, -f * 4);
      if (Math.abs(f) > 0.3) {
        const s = f > 0 ? 1 : -1;
        kit.arrow(ctx, X1, BY - 30, X1 - s * L, BY - 30, D.red, 2.2, 9);
        kit.arrow(ctx, X, BY - 30, X + s * L, BY - 30, D.red, 2.2, 9);
      }
      // ruler with the centre marks
      rulerAt(X1, RY);
      kit.line(ctx, X1, BY, X1, RY, D.ac, 1, [4, 3]); kit.line(ctx, X, BY, X, RY, D.ac, 1, [4, 3]);
      kit.txt(ctx, S.drag, 330, 420, { size: 12, color: D.mute });
      // dial and magnifiers
      B.dial(ctx, MG, shown, RNG, { letter: 'F', unit: S.mN, lang: c.lang, title: S.meter });
      kit.txt(ctx, S.rep, MG.x + MG.w - 14, MG.y + MG.h + 12, { size: 11, align: 'right', color: D.mute });
      kit.txt(ctx, S.att, MG.x + 14, MG.y + MG.h + 12, { size: 11, align: 'left', color: D.mute });
      kit.inset(ctx, B.dialSpot(MG, shown, RNG), [664, 214, 222, 96], () => B.dial(ctx, MG, shown, RNG, { letter: 'F', lang: c.lang }), S.zoom);
      kit.inset(ctx, [X - 30, RY - 4, 60, 34], [664, 326, 222, 120], () => { rulerAt(X1, RY); kit.line(ctx, X, BY, X, RY + 30, D.ac, 0.6, [2, 2]); }, S.zoom);
    });
    c.msg.say(c.t('Зарядтарды таңдап, шарды сырғытып, сызғыш пен датчиктің көрсетулерін оқыңыз.', 'Choose the charges, move the ball and read the ruler and the force sensor.'));
  },
});
