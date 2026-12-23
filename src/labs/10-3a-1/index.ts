/** 10.3A-1 Interaction of point charges: drag a charge along a ruler, read r and the force sensor, test Coulomb's law in several media. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import * as B from '../_lib/B-circuit';
import { MEDIA, K, force, kFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі нүктелік заряд арасындағы өзара әрекеттесу күшінің қашықтыққа, зарядтардың шамасына және ортаға тәуелділігін зерттеу (Кулон заңы).',
    equipment: ['Оқшаулағыш тұғырлардағы екі зарядталған шар ($±10…±50$ нКл)', 'Сол жақ шардың тұғыры бекітілген сандық күш датчигі (мН)', 'Сантиметрлік сызғыш (бөлік құны $1$ мм)', 'Сұйық диэлектриктер құйылатын ыдыс'],
    theory: [
      'Екі нүктелік зарядтың өзара әрекеттесу күші (Кулон заңы): $$F = k {|q_1| |q_2|}/{ε r^2}$$ мұндағы $k = 1/{4π ε_0} ≈ 9·10^9$ Н·м²/Кл², $ε_0 = 8,85·10^{-12}$ Ф/м — электр тұрақтысы, $ε$ — ортаның диэлектрлік өтімділігі.',
      'Аттас зарядтар тебіледі, әр аттас зарядтар тартылады. Ньютонның үшінші заңы бойынша екі шарға әсер ететін күштер модульдері бойынша тең, бағыттары қарама-қарсы.',
      'Диэлектрик ортада күш вакуумдағыдан $ε$ есе кіші: $ε = {F_0}/F$.',
    ],
    steps: [
      'Ортаны және зарядтарды $q_1$, $q_2$ таңдаңыз. Оң жақтағы шарды сырғытып, қашықтықты өзгертіңіз.',
      'Шар центрлерінің арасындағы $r$ қашықтықты сызғыштан (ұлғайтқышпен) оқыңыз, датчиктен күшті $F$ оқыңыз. Екі мәнді енгізіп, кестеге жазыңыз.',
      'Кемінде бес қашықтықта өлшеңіз. $F(1/r^2)$ графигінің түзу екенін тексеріңіз.',
      'Ортаны өзгертіп, бір қашықтықта күштерді салыстырыңыз: $ε = {F_0}/F$.',
    ],
    questions: [
      'Қашықтық $2$ есе азайғанда күш қалай өзгерді?',
      'Кестедегі $F r^2/(q_1 q_2)$ мәні вакуумда неге тең шықты? Оны $k$-мен салыстырыңыз.',
      'Кастор майында күш неше есе кеміді? Оның диэлектрлік өтімділігі қандай?',
      'Неге диэлектрик ішінде зарядтардың өзара әрекеттесуі әлсірейді?',
    ],
  },
  en: {
    aim: 'To study how the force between two point charges depends on the distance, on the charges and on the medium (Coulomb’s law).',
    equipment: ['Two charged balls on insulating stands ($±10…±50$ nC)', 'A digital force sensor holding the left ball’s stand (mN)', 'A centimetre ruler (one division $1$ mm)', 'A tank for liquid dielectrics'],
    theory: [
      'The force between two point charges (Coulomb’s law) is $$F = k {|q_1| |q_2|}/{ε r^2}$$ where $k = 1/{4π ε_0} ≈ 9·10^9$ N·m²/C², $ε_0 = 8.85·10^{-12}$ F/m is the electric constant and $ε$ is the relative permittivity of the medium.',
      'Like charges repel, unlike charges attract. By Newton’s third law the forces on the two balls are equal in size and opposite in direction.',
      'In a dielectric the force is $ε$ times smaller than in vacuum: $ε = {F_0}/F$.',
    ],
    steps: [
      'Choose the medium and the charges $q_1$, $q_2$. Drag the right-hand ball to change the distance.',
      'Read the distance $r$ between the centres of the balls on the ruler (use the magnifier) and the force $F$ on the sensor. Type both in and record them.',
      'Measure at five or more distances. Check that the graph of $F$ against $1/r^2$ is a straight line.',
      'Change the medium and compare the forces at the same distance: $ε = {F_0}/F$.',
    ],
    questions: [
      'How did the force change when the distance was halved?',
      'What value of $F r^2/(q_1 q_2)$ did you get in vacuum? Compare it with $k$.',
      'How many times smaller was the force in castor oil? What is its relative permittivity?',
      'Why does a dielectric weaken the interaction of charges?',
    ],
  },
};

const W = 900, H = 440, X1 = 110, Y = 170, PXC = 34, RY = 240, RMIN = 3, RMAX = 19;

/** A value with three significant figures. */
const sig3 = (v: number) => { const a = Math.abs(v); return a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : a >= 0.1 ? 3 : 4; };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оқшаулағыш тұғырлардағы екі зарядталған шар, күш датчигі және сызғыш', med: 'Орта', q1: 'Заряд q₁', q2: 'Заряд q₂', rE: 'Қашықтық r', fE: 'Күш F', need: 'Екі мәнді де енгізіңіз.', ok: 'Дұрыс!', bad: (r: string, f: string) => `Тексеріңіз: r = ${r} см, F = ${f} мН.`, zoom: 'Ұлғайтқыш', sensor: 'Күш датчигі', drag: 'Оң жақ шарды тінтуірмен сырғытыңыз', rep: 'тебілу', att: 'тартылу', uC: 'нКл', col: { n: '№', m: 'Орта', q: 'q₁; q₂, нКл', r: 'r, см', F: 'F, мН', k: 'Fr²/(q₁q₂), ×10⁹ Н·м²/Кл²', ch: 'Тексеру' }, chart: 'Күштің 1/r²-ге тәуелділігі' },
      { scene: 'Two charged balls on insulating stands, a force sensor and a ruler', med: 'Medium', q1: 'Charge q₁', q2: 'Charge q₂', rE: 'Distance r', fE: 'Force F', need: 'Type in both values.', ok: 'Correct!', bad: (r: string, f: string) => `Check: r = ${r} cm, F = ${f} mN.`, zoom: 'Magnifier', sensor: 'Force sensor', drag: 'Drag the right-hand ball', rep: 'repulsion', att: 'attraction', uC: 'nC', col: { n: 'No.', m: 'Medium', q: 'q₁; q₂, nC', r: 'r, cm', F: 'F, mN', k: 'Fr²/(q₁q₂), ×10⁹ N·m²/C²', ch: 'Check' }, chart: 'Force against 1/r²' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, q1 = 20, q2 = 30, r = 10;
    const F = () => force(q1 * 1e-9, q2 * 1e-9, r / 100, MEDIA[mi].eps) * 1000; // mN
    const qOpts = [-50, -40, -30, -20, -10, 10, 20, 30, 40, 50].map((v) => ({ value: String(v), text: `${v > 0 ? '+' : '−'}${Math.abs(v)} ${S.uC}` }));
    const mS = c.select<string>({ label: S.med, options: MEDIA.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); clear(); } });
    const q1S = c.select<string>({ label: S.q1, options: qOpts, value: '20', onChange: (v) => { q1 = Number(v); clear(); } });
    const q2S = c.select<string>({ label: S.q2, options: qOpts, value: '30', onChange: (v) => { q2 = Number(v); clear(); } });
    const rE = c.entry({ label: S.rE, unit: c.t('см', 'cm') }), fE = c.entry({ label: S.fE, unit: c.t('мН', 'mN') });
    const clear = () => { rE.clear(); fE.clear(); };
    type Row = { m: number; q1: number; q2: number; r: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = rE.read(), f = fE.read();
      if (a === null || f === null || a <= 0) { c.msg.say(S.need); return; }
      const Ft = Math.abs(F()), ok = Math.abs(a - r) <= 0.05 + 1e-9 + kit.slack(r) && Math.abs(Math.abs(f) - Ft) <= 0.01 * Ft;
      table.add({ m: mi, q1, q2, r: a, F: Math.abs(f), ok });
      series[mi].points.push([1e4 / (a * a), Math.abs(f)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(r, 1), c.n(Ft, sig3(Ft))));
      c.result({ medium: MEDIA[mi].id, q1_nC: q1, q2_nC: q2, r_cm: a, F_mN: Math.abs(f) });
    }, 'pri');
    c.panel(c.group('', mS.el, q1S.el, q2S.el), c.group('', rE.el, fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (x) => MEDIA[x.m][c.lang] },
      { head: S.col.q, cell: (x) => `${c.n(x.q1, 0)}; ${c.n(x.q2, 0)}` },
      { head: S.col.r, cell: (x) => c.n(x.r, 1) },
      { head: S.col.F, cell: (x) => c.n(x.F, sig3(x.F)) },
      { head: S.col.k, cell: (x) => c.n(Math.abs(kFrom(x.F / 1000, x.r / 100, x.q1 * 1e-9, x.q2 * 1e-9)) / 1e9, 2) },
      { head: S.col.ch, cell: (x) => (x.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/r², м⁻²', '1/r², m⁻²'), yLabel: c.t('F, мН', 'F, mN'), x: [0, 1200], y: [0, 50], autoY: true, legend: true });
    const series = MEDIA.map((m, i) => chart.add({ name: m[c.lang], color: ['#2f6fdf', '#0b7285', '#d9a400', '#d9822b'][i], points: [], dots: true }));
    const x2 = () => X1 + r * PXC;
    I.drag(st, (x, y) => Math.abs(x - x2()) < 26 && Math.abs(y - Y) < 40, (x) => { r = kit.clamp(Math.round((x - X1) / PXC * 10) / 10, RMIN, RMAX); clear(); });

    const ruler = () => {
      kit.box(ctx, X1 - 14, RY, 20 * PXC + 28, 34, '#f3e3b9', D.woodDark, 2);
      for (let mm = 0; mm <= 200; mm++) {
        const x = X1 + (mm / 10) * PXC, L = mm % 10 === 0 ? 13 : mm % 5 === 0 ? 9 : 5;
        kit.line(ctx, x, RY, x, RY + L, D.ink, 1);
        if (mm % 10 === 0) kit.txt(ctx, String(mm / 10), x, RY + 23, { size: 10 });
      }
    };
    c.view3d(() => ({ med: MEDIA[mi], q1, q2, r, F: F() }));
    c.loop(() => {
      st.begin();
      const m = MEDIA[mi], X2 = x2(), f = F();
      kit.box(ctx, 40, 60, 790, 210, m.color, mi ? D.glass : D.rule, 6);
      kit.txt(ctx, `${m[c.lang]}, ε = ${c.n(m.eps, m.eps % 1 ? (m.eps < 1.01 ? 4 : 1) : 0)}`, 50, 76, { size: 12, align: 'left', color: D.mute });
      // stands
      kit.box(ctx, X1 - 4, Y + 14, 8, RY - Y - 30, '#e4d9a8', D.woodDark, 2);
      B.wire(ctx, [[X1 - 26, RY - 10], [56, RY - 10], [56, 330], [70, 330]], D.ink, 1.6);
      kit.box(ctx, X1 - 26, RY - 22, 52, 21, '#5c6370', D.ink, 3);
      kit.txt(ctx, c.t('датчик', 'sensor'), X1, RY - 11, { size: 10, color: '#fff', weight: 600 });
      kit.box(ctx, X2 - 4, Y + 14, 8, RY - Y - 14, '#e4d9a8', D.woodDark, 2);
      I.charge(ctx, X1, Y, q1, 14, 'q₁'); I.charge(ctx, X2, Y, q2, 14, 'q₂');
      const s = Math.sign(f);
      const mx = s > 0 ? 64 : Math.max(8, (X2 - X1) / 2 - 20);
      I.logArrow(ctx, X1 - 15 * s, Y, -s * Math.abs(f), 0, 0.01, mx, D.red, 2.5);
      I.logArrow(ctx, X2 + 15 * s, Y, s * Math.abs(f), 0, 0.01, mx, D.red, 2.5);
      kit.txt(ctx, s > 0 ? S.rep : S.att, (X1 + X2) / 2, Y - 34, { size: 12, color: D.red });
      ruler();
      kit.line(ctx, X2, Y + 14, X2, RY, D.ac, 1, [4, 3]);
      kit.inset(ctx, [X2 - 28, RY - 2, 56, 30], [560, 300, 300, 120], () => { ruler(); kit.line(ctx, X2, RY - 4, X2, RY + 30, D.ac, 0.6); }, S.zoom);
      Dm.readout(ctx, 70, 304, 230, S.sensor, `F = ${c.n(Math.abs(f), sig3(f))} ${c.t('мН', 'mN')}`);
      kit.txt(ctx, S.drag, 430, 316, { size: 12, color: D.mute });
      kit.txt(ctx, `k = ${c.n(K / 1e9, 2)}·10⁹ ${c.t('Н·м²/Кл²', 'N·m²/C²')}`, 430, 342, { size: 12, color: D.mute });
      kit.txt(ctx, `q₁ = ${c.n(q1, 0)} ${S.uC},  q₂ = ${c.n(q2, 0)} ${S.uC}`, 430, 368, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Шарды сырғытып, қашықтық пен күшті оқыңыз.', 'Drag the ball and read the distance and the force.'));
  },
});
