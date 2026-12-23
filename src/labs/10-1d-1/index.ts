/** 10.1D-1 Adding forces at an angle: a ring held by three spring balances on a board; read the third balance and compare with R = √(F1² + F2² + 2F1F2 cos α). */
import * as kit from '../../kit';
import { rad, deg, resultant, angleToF1, vec } from './physics';
import { mark } from '../_lib/D-mech';
import { springBalance, angleArc, force } from '../_lib/QA-G';
import { magnifier } from '../_lib/QA-E';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір нүктеге бұрыш жасай әсер ететін екі күштің тең әрекетті күшін үш динамометрдің көмегімен тәжірибе жүзінде анықтап, параллелограмм ережесімен салыстыру.',
    equipment: ['Тақта мен түйреуіштер', 'Үш динамометр (бөлік құны $0,1$ Н)', 'Сақина мен жіптер', 'Транспортир'],
    theory: [
      'Күш — векторлық шама. Бір нүктеге әсер ететін екі күштің тең әрекетті күші параллелограмм ережесімен табылады: ол күштерге салынған параллелограмның диагоналы.',
      'Күштердің арасындағы бұрыш $α$ болса, косинустар теоремасы бойынша $$R = √{F_1^2 + F_2^2 + 2F_1 F_2 "cos" α}$$',
      'Сақина тыныштықта тұрса, оған әсер ететін үш күштің векторлық қосындысы нөлге тең: $$F_1 + F_2 + F_3 = 0 "(векторлар)"$$ Демек үшінші динамометр $F_1$ мен $F_2$ күштерінің тең әрекетті күшіне шамасы тең, ал бағыты қарама-қарсы күш көрсетеді.',
    ],
    steps: [
      'Бірінші және екінші динамометрдің күштерін $F_1$, $F_2$ және олардың арасындағы бұрышты $α$ орнатыңыз.',
      'Сақина тепе-теңдікте тұр. Үшінші динамометрдің көрсетуін $F_3$ ұлғайтқыштан оқып, енгізіңіз де, кестеге жазыңыз.',
      'Кестеде косинустар теоремасымен есептелген $R$ шығады. $F_3$ пен $R$-ді салыстырыңыз. «Векторларды көрсету» арқылы параллелограмды қараңыз.',
      'Бұрышты $30°$-тан $120°$-қа дейін өзгертіп, тәжірибені қайталаңыз.',
    ],
    questions: [
      'Екі күштің арасындағы бұрыш артқанда тең әрекетті күш қалай өзгереді?',
      'Тең әрекетті күш қандай бұрышта ең үлкен, қандай бұрышта ең кіші болады?',
      'Неліктен үшінші динамометр тең әрекетті күшке тең күш көрсетеді?',
      '$F_1 = F_2 = F$ және $α = 120°$ болса, тең әрекетті күш неге тең?',
    ],
  },
  en: {
    aim: 'To find by experiment, with three spring balances, the resultant of two forces acting at an angle on one point, and to compare it with the parallelogram rule.',
    equipment: ['A board and pins', 'Three spring balances (division $0.1$ N)', 'A ring and threads', 'A protractor'],
    theory: [
      'Force is a vector. The resultant of two forces acting on one point is found by the parallelogram rule: it is the diagonal of the parallelogram built on the forces.',
      'If the angle between the forces is $α$, the cosine rule gives $$R = √{F_1^2 + F_2^2 + 2F_1 F_2 "cos" α}$$',
      'If the ring is at rest, the vector sum of the three forces on it is zero: $$F_1 + F_2 + F_3 = 0 "(vectors)"$$ So the third balance shows a force equal in size to the resultant of $F_1$ and $F_2$ and opposite in direction.',
    ],
    steps: [
      'Set the forces of the first and second balances $F_1$, $F_2$ and the angle $α$ between them.',
      'The ring is in equilibrium. Read the third balance $F_3$ in the magnifier, enter it and record it.',
      'The table gives $R$ from the cosine rule. Compare $F_3$ with $R$. Use “Show vectors” to see the parallelogram.',
      'Change the angle from $30°$ to $120°$ and repeat.',
    ],
    questions: [
      'How does the resultant change when the angle between the two forces grows?',
      'At what angle is the resultant largest, and at what angle smallest?',
      'Why does the third balance show a force equal to the resultant?',
      'If $F_1 = F_2 = F$ and $α = 120°$, what is the resultant equal to?',
    ],
  },
};

const W = 900, H = 480, RC: [number, number] = [480, 250], K = 24;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тақтадағы сақинаны үш динамометр ұстап тұр; күш векторлары мен параллелограмм', F1: 'Күш F₁', F2: 'Күш F₂', a: 'F₁ мен F₂ арасындағы бұрыш α', vec: 'Векторларды көрсету', yes: 'Иә', no: 'Жоқ', F3: 'Үшінші динамометр F₃', N: 'Н', need: 'F₃ көрсетуін енгізіңіз.', ok: (r: string) => `Дұрыс! R = ${r} Н.`, bad: (f: string) => `Қате. F₃ = ${f} Н.`, zoom: 'F₃ динамометрі', col: { n: '№', F1: 'F₁, Н', F2: 'F₂, Н', a: 'α, °', F3: 'F₃, Н', R: 'R, Н (есеп)', ch: 'Тексеру' }, chart: 'Өлшенген F₃ пен есептелген R', line: 'F₃ = R', pts: 'өлшеулер', start: 'F₁, F₂ және бұрышты орнатып, үшінші динамометрді оқыңыз.' },
      { scene: 'A ring on a board held by three spring balances; force vectors and the parallelogram', F1: 'Force F₁', F2: 'Force F₂', a: 'Angle between F₁ and F₂, α', vec: 'Show vectors', yes: 'Yes', no: 'No', F3: 'Third balance F₃', N: 'N', need: 'Enter the reading F₃.', ok: (r: string) => `Correct! R = ${r} N.`, bad: (f: string) => `Wrong. F₃ = ${f} N.`, zoom: 'Balance F₃', col: { n: 'No.', F1: 'F₁, N', F2: 'F₂, N', a: 'α, °', F3: 'F₃, N', R: 'R, N (calc.)', ch: 'Check' }, chart: 'Measured F₃ against calculated R', line: 'F₃ = R', pts: 'measurements', start: 'Set F₁, F₂ and the angle, then read the third balance.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let F1 = 2, F2 = 1.5, al = 60, show = false, sh = [2, 1.5, 60];
    const R = () => resultant(F1, F2, al);
    const f1S = c.slider({ label: S.F1, unit: S.N, min: 0.5, max: 3, step: 0.1, value: F1, digits: 1, onInput: (q) => { F1 = q; f3E.clear(); } });
    const f2S = c.slider({ label: S.F2, unit: S.N, min: 0.5, max: 3, step: 0.1, value: F2, digits: 1, onInput: (q) => { F2 = q; f3E.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 30, max: 120, step: 10, value: al, onInput: (q) => { al = q; f3E.clear(); } });
    const vS = c.select<string>({ label: S.vec, options: [{ value: '0', text: S.no }, { value: '1', text: S.yes }], value: '0', onChange: (q) => { show = q === '1'; } });
    const f3E = c.entry({ label: S.F3, unit: S.N });
    type Row = { F1: number; F2: number; a: number; F3: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const F3 = f3E.read();
      if (F3 === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(F3 - R()) <= 0.05 + 1e-9 + kit.slack(R());
      table.add({ F1, F2, a: al, F3, ok });
      pts.points.push([R(), F3]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(R(), 2)) : S.bad(c.n(R(), 2)));
      c.result({ F1, F2, angle: al, F3, R: R(), correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', f1S.el, f2S.el, aS.el, vS.el), c.group('', f3E.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.F1, cell: (r) => c.n(r.F1, 1) },
      { head: S.col.F2, cell: (r) => c.n(r.F2, 1) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.F3, cell: (r) => c.n(r.F3, 2) },
      { head: S.col.R, cell: (r) => c.n(resultant(r.F1, r.F2, r.a), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('R, Н', 'R, N'), yLabel: c.t('F₃, Н', 'F₃, N'), x: [0, 6], y: [0, 6], legend: true });
    chart.add({ name: S.line, color: '#adb5bd', points: [[0, 0], [6, 6]], dash: [5, 4] });
    const pts = chart.add({ name: S.pts, color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const small = { max: 4, minor: 0.1, major: 1, len: 96, fmt: (v: number) => c.n(v, 0), unit: S.N };
    const big = { max: 6, minor: 0.1, major: 1, len: 180, fmt: (v: number) => c.n(v, 0), unit: S.N };
    const d3 = (k = 1) => springBalance(ctx, RC[0] - 34, RC[1], Math.PI, resultant(sh[0], sh[1], sh[2]), { ...big, k });
    const thread = (p: [number, number], q: [number, number]) => kit.line(ctx, ...p, ...q, D.ink, 1.3);
    c.view3d(() => ({ F1, F2, al, R: R() }));
    c.loop((dt) => {
      const k = Math.min(1, dt * 5);
      sh = [sh[0] + (F1 - sh[0]) * k, sh[1] + (F2 - sh[1]) * k, sh[2] + (al - sh[2]) * k];
      const [g1, g2, ga] = sh, b1 = rad(angleToF1(g1, g2, ga)), t1 = -b1, t2 = rad(ga) - b1;
      st.begin();
      kit.box(ctx, 10, 10, W - 20, H - 20, '#f8f1e3', D.woodDark, 6);
      // three balances on threads tied to the ring; their rings are pinned to the board
      const pin = (p: [number, number]) => { kit.circle(ctx, p[0], p[1], 6, '#868e96', D.ink, 1); kit.circle(ctx, p[0], p[1], 2, D.ink, null); };
      const o1: [number, number] = [RC[0] + 40 * Math.cos(t1), RC[1] + 40 * Math.sin(t1)], o2: [number, number] = [RC[0] + 40 * Math.cos(t2), RC[1] + 40 * Math.sin(t2)];
      thread([RC[0] + 9 * Math.cos(t1), RC[1] + 9 * Math.sin(t1)], o1); thread([RC[0] + 9 * Math.cos(t2), RC[1] + 9 * Math.sin(t2)], o2);
      const a = springBalance(ctx, ...o1, t1, g1, small);
      const b = springBalance(ctx, ...o2, t2, g2, small);
      const d = d3();
      thread([RC[0] - 9, RC[1]], [RC[0] - 34, RC[1]]);
      pin(a.far); pin(b.far); pin(d.far);
      kit.circle(ctx, RC[0], RC[1], 9, 'rgba(0,0,0,0)', D.ink, 3);
      const lab = (p: [number, number], u: [number, number], s: string, col: string) => kit.txt(ctx, s, p[0] + 14, p[1] + (u[1] < -0.9 ? 10 : u[1] > 0.9 ? -10 : 0), { size: 13, weight: 700, color: col, align: 'left', bg: 'rgba(248,241,227,0.9)' });
      lab(a.far, [Math.cos(t1), Math.sin(t1)], `F₁ = ${c.n(F1, 1)} ${S.N}`, D.ac);
      lab(b.far, [Math.cos(t2), Math.sin(t2)], `F₂ = ${c.n(F2, 1)} ${S.N}`, D.green);
      kit.txt(ctx, 'F₃ = ?', d.far[0], d.far[1] - 22, { size: 13, weight: 700, color: D.red });
      // angle between the threads of F₁ and F₂
      angleArc(ctx, RC[0], RC[1], 26, t1, t2, `${Math.round(ga)}°`);
      magnifier(ctx, [d.pointer[0] - 34, RC[1] - 20, 68, 34], [26, 40, 300, 150], (kk) => d3(kk), S.zoom);
      if (show) {
        // vector diagram to scale: F₁, F₂, their parallelogram and the resultant R (opposite to F₃)
        kit.box(ctx, 26, 292, 300, 166, 'rgba(255,255,255,0.92)', D.rule, 6);
        kit.txt(ctx, c.t('Масштаб: 1 Н — 24 пиксель', 'Scale: 1 N = 24 px'), 36, 445, { size: 11, color: D.mute, align: 'left' });
        const O: [number, number] = [56, 368];
        const v1 = vec(g1 * K, deg(t1)), v2 = vec(g2 * K, deg(t2));
        const P1: [number, number] = [O[0] + v1[0], O[1] + v1[1]], P2: [number, number] = [O[0] + v2[0], O[1] + v2[1]], P: [number, number] = [P1[0] + v2[0], P1[1] + v2[1]];
        kit.line(ctx, ...P1, ...P, D.mute, 1, [4, 3]); kit.line(ctx, ...P2, ...P, D.mute, 1, [4, 3]);
        force(ctx, ...O, v1[0], v1[1], D.ac, 'F₁', { size: 12 });
        force(ctx, ...O, v2[0], v2[1], D.green, 'F₂', { size: 12 });
        force(ctx, ...O, P[0] - O[0], P[1] - O[1], D.red, 'R', { size: 12 });
        kit.txt(ctx, `R = ${c.n(resultant(g1, g2, ga), 2)} ${S.N}`, 316, 445, { size: 12, align: 'right', weight: 600, color: D.red });
      }
    });
    c.msg.say(S.start);
  },
});
