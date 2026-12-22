/** 7.9-2 Balance a lever with weights on both sides and compare F₁l₁ with F₂l₂. */
import * as kit from '../../kit';
import { G, UNIT, weightOf, moment, balanced, tilt } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Иінтіректің тепе-теңдік шартын тәжірибе арқылы анықтау.',
    equipment: ['Штативке бекітілген иінтірек (тесіктерінің арасы 5 см)', 'Әрқайсысы 50 г жүктер жиынтығы', 'Сызғыш'],
    theory: [
      'Иінтірек — тірек нүктесінің маңында айнала алатын қатты дене. Күш иіні $l$ — айналу осінен күштің әсер ету сызығына дейінгі қашықтық.',
      'Күш моменті: $M = Fl$. Бірлігі — $1 "Н·м"$.',
      'Иінтірек тепе-теңдікте болады, егер оны сағат тілімен бұратын момент қарсы бұратын моментке тең болса: $$F_1 l_1 = F_2 l_2$$ немесе $$F_1/F_2 = l_2/l_1$$',
    ],
    steps: [
      'Сол жақ иінге жүктер санын және ілу қашықтығын $l_1$ таңдаңыз.',
      'Оң жақ иінде жүктер санын және қашықтықты $l_2$ өзгертіп, иінтіректі теңестіріңіз.',
      'Тепе-теңдік кезінде $F_1$, $l_1$, $F_2$, $l_2$ мәндерін жазып, $M_2 = F_2 l_2$ моментін есептеңіз.',
      'Тәжірибені әр түрлі жүктермен кемінде үш рет қайталаңыз. $M_1$ мен $M_2$-ні салыстырыңыз.',
    ],
    questions: [
      'Тепе-теңдік кезінде $M_1$ мен $M_2$ қандай болды?',
      'Күшті екі есе азайту үшін иінді қалай өзгерту керек?',
      'Иінтіректің тепе-теңдік ережесі тұрмыста қай жерде қолданылады?',
    ],
  },
  en: {
    aim: 'To find the condition for a lever to balance.',
    equipment: ['A lever on a stand (holes 5 cm apart)', 'A set of 50 g weights', 'A ruler'],
    theory: [
      'A lever is a rigid body that can turn about a pivot. The arm $l$ of a force is the distance from the pivot to the line of the force.',
      'The moment of a force is $M = Fl$. Its unit is $1 "N·m"$.',
      'A lever balances when the moment turning it clockwise equals the moment turning it anticlockwise: $$F_1 l_1 = F_2 l_2$$ or $$F_1/F_2 = l_2/l_1$$',
    ],
    steps: [
      'On the left arm, choose the number of weights and the distance $l_1$.',
      'On the right arm, change the number of weights and the distance $l_2$ until the lever balances.',
      'When it balances, write down $F_1$, $l_1$, $F_2$, $l_2$ and work out the moment $M_2 = F_2 l_2$.',
      'Repeat at least three times with different weights. Compare $M_1$ and $M_2$.',
    ],
    questions: [
      'What did you find for $M_1$ and $M_2$ when the lever balanced?',
      'How must you change the arm to halve the force?',
      'Where is the lever rule used in everyday life?',
    ],
  },
};

const W = 900, H = 430, PX = 7.4; // px per cm
const CX = 450, CY = 150;

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Штативтегі иінтірек, екі жағына жүктер ілінген', n1: 'Сол жақтағы жүктер', l1: 'Сол иін l₁', n2: 'Оң жақтағы жүктер', l2: 'Оң иін l₂', M: 'Момент M₂ = F₂l₂', need: 'Алдымен иінтіректі теңестіріп, M₂ моментін жазыңыз.', notBal: 'Иінтірек тепе-теңдікте емес. Оң жақтағы жүкті немесе иінді өзгертіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. M₂ = ${v} Н·м.`, pcs: 'дана', bal: 'Тепе-теңдік', notb: 'Тепе-теңдік жоқ', col: { n: '№', F1: 'F₁, Н', l1: 'l₁, м', M1: 'M₁, Н·м', F2: 'F₂, Н', l2: 'l₂, м', M2: 'M₂, Н·м', ch: 'Тексеру' }, chart: 'Тепе-теңдік кезіндегі F₂ мен l₂' },
      { scene: 'A lever on a stand with weights hung on both sides', n1: 'Weights on the left', l1: 'Left arm l₁', n2: 'Weights on the right', l2: 'Right arm l₂', M: 'Moment M₂ = F₂l₂', need: 'First balance the lever, then enter the moment M₂.', notBal: 'The lever is not balanced. Change the weights or the arm on the right.', ok: 'Correct!', bad: (v: string) => `Wrong. M₂ = ${v} N·m.`, pcs: 'pcs', bal: 'Balanced', notb: 'Not balanced', col: { n: 'No.', F1: 'F₁, N', l1: 'l₁, m', M1: 'M₁, N·m', F2: 'F₂, N', l2: 'l₂, m', M2: 'M₂, N·m', ch: 'Check' }, chart: 'F₂ and l₂ when balanced' },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let n1 = 2, l1 = 30, n2 = 1, l2 = 20, ang = 0, angV = 0;
    const opts = [1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), text: `${n} ${T.pcs} (${n * 50} ${c.t('г', 'g')})` }));
    const n1S = c.select<string>({ label: T.n1, options: opts, value: '2', onChange: (v) => { n1 = Number(v); } });
    const l1S = c.slider({ label: T.l1, unit: c.t('см', 'cm'), min: 5, max: 50, step: 5, value: l1, onInput: (v) => { l1 = v; } });
    const n2S = c.select<string>({ label: T.n2, options: opts, value: '1', onChange: (v) => { n2 = Number(v); } });
    const l2S = c.slider({ label: T.l2, unit: c.t('см', 'cm'), min: 5, max: 50, step: 5, value: l2, onInput: (v) => { l2 = v; } });
    const mE = c.entry({ label: T.M, unit: c.t('Н·м', 'N·m') });
    type Row = { n1: number; l1: number; n2: number; l2: number; M: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = mE.read();
      if (a === null) { c.msg.say(T.need); return; }
      if (!balanced(n1, l1, n2, l2)) { c.msg.say(T.notBal); return; }
      const M2 = moment(weightOf(n2), l2), ok = Math.abs(a - M2) <= Math.max(0.02 * M2, 0.002) + kit.slack(M2);
      table.add({ n1, l1, n2, l2, M: a, ok });
      pts.points.push([weightOf(n2), l2 / 100]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? T.ok : T.bad(c.n(M2, 3)));
      c.result({ F1: weightOf(n1), l1: l1 / 100, F2: weightOf(n2), l2: l2 / 100, M2: a });
    }, 'pri');
    c.panel(c.group(c.t('Сол жақ', 'Left'), n1S.el, l1S.el), c.group(c.t('Оң жақ', 'Right'), n2S.el, l2S.el), c.group('', mE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.F1, cell: (r) => c.n(weightOf(r.n1), 2) },
      { head: T.col.l1, cell: (r) => c.n(r.l1 / 100, 2) },
      { head: T.col.M1, cell: (r) => c.n(moment(weightOf(r.n1), r.l1), 3) },
      { head: T.col.F2, cell: (r) => c.n(weightOf(r.n2), 2) },
      { head: T.col.l2, cell: (r) => c.n(r.l2 / 100, 2) },
      { head: T.col.M2, cell: (r) => c.n(r.M, 3) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('F₂, Н', 'F₂, N'), yLabel: c.t('l₂, м', 'l₂, m'), x: [0, 3], y: [0, 0.5], legend: true });
    const pts = chart.add({ name: c.t('Өлшеулер', 'Measurements'), color: '#2f6fdf', points: [], dots: true });
    const theory = chart.add({ name: c.t('l₂ = M₁/F₂', 'l₂ = M₁/F₂'), color: '#adb5bd', points: [], dash: [6, 4] });
    let lastM = -1;

    c.view3d(() => ({ n1, l1, n2, l2, ang }));
    c.loop((dt) => {
      const M1 = moment(weightOf(n1), l1), M2 = moment(weightOf(n2), l2);
      if (M1 !== lastM) { lastM = M1; theory.points = []; for (let F = 0.3; F <= 3.001; F += 0.05) { const l = M1 / F; if (l <= 0.5) theory.points.push([F, l]); } chart.draw(); }
      const target = -tilt(M1, M2, 0.16);
      angV += (-30 * (ang - target) - 5 * angV) * dt; ang += angV * dt;
      st.begin();
      // stand
      kit.box(ctx, CX - 8, CY, 16, 250, D.metal, D.metalDark, 2);
      kit.box(ctx, CX - 90, 400, 180, 14, D.metal, D.metalDark, 2);
      // beam
      ctx.save(); ctx.translate(CX, CY); ctx.rotate(ang);
      kit.box(ctx, -55 * PX, -7, 110 * PX, 14, '#d0d4db', D.metalDark, 3);
      for (let k = -10; k <= 10; k++) if (k) kit.circle(ctx, k * 5 * PX, 0, 2.4, '#fff', D.metalDark, 1);
      kit.scale(ctx, { x: -50 * PX, y: -8, from: -50, to: 50, px: PX, minor: 5, major: 10, side: 1, tick: 6, size: 10, fmt: (v: number) => String(Math.abs(v)) });
      ctx.restore();
      kit.circle(ctx, CX, CY, 6, D.metalDark, null);
      // weights hang straight down from the holes
      const hang = (l: number, n: number, side: number) => {
        const hx = CX + side * l * PX * Math.cos(ang), hy = CY + side * l * PX * Math.sin(ang);
        let y = hy + 2;
        kit.line(ctx, hx, y, hx, y + 14, D.line, 1.4); y += 14;
        for (let i = 0; i < n; i++) { kit.box(ctx, hx - 15, y, 30, 18, '#9aa1ad', D.metalDark, 3); kit.txt(ctx, '50', hx, y + 9, { size: 9, color: '#fff', weight: 600 }); y += 20; }
        kit.arrow(ctx, hx + 22, y - 10, hx + 22, y + 20, D.red, 2, 7);
        kit.txt(ctx, `${side < 0 ? 'F₁' : 'F₂'} = ${c.n(weightOf(n), 2)} ${c.t('Н', 'N')}`, hx, y + 32, { size: 12, color: D.red });
      };
      hang(l1, n1, -1); hang(l2, n2, 1);
      const bal = balanced(n1, l1, n2, l2);
      kit.txt(ctx, bal ? T.bal : T.notb, CX, 40, { size: 15, weight: 600, color: bal ? D.green : D.mute });
      kit.txt(ctx, `g = ${c.n(G, 1)} ${c.t('Н/кг', 'N/kg')},  m₀ = ${UNIT * 1000} ${c.t('г', 'g')}`, 20, 24, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Оң жақтағы жүк пен иінді өзгертіп, иінтіректі теңестіріңіз.', 'Change the right-hand weights and arm until the lever balances.'));
  },
});
