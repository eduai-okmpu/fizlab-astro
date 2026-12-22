/** 7.2-7 Converting units to SI: a ladder of units and practice tasks. */
import * as kit from '../../kit';
import { UNITS, convert, ratio, same, niceRatio, type Q, type Unit } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Физикалық шамалардың бірліктерін Халықаралық бірліктер жүйесіне (ХБЖ, SI) айналдыруды үйрену.',
    equipment: ['Бірліктер сатысы (экранда)', 'Тапсырмалар жинағы'],
    theory: [
      'ХБЖ негізгі бірліктері: ұзындық — метр (м), масса — килограмм (кг), уақыт — секунд (с). Көлем — м³, жылдамдық — м/с.',
      'Үлкен бірліктен кішіге өткенде сан көбейеді, кішіден үлкенге өткенде азаяды: $$1 "км" = 1000 "м", 1 "мм" = 1/1000 "м"$$',
      'Көлемде ұзындық бірлігі кубқа шығады: $1 "см³" = (1/100 "м")^3 = 1/1000000 "м³"$. Жылдамдық: $$1 "км/сағ" = 1000 "м"/3600 "с" = 1/{3,6} "м/с"$$',
    ],
    steps: [
      'Шаманы таңдаңыз. Сатыда бірліктер үлкенінен кішісіне қарай орналасқан, әр баспалдақта көбейткіш жазылған.',
      'Тапсырманы оқыңыз. Сатыдан қай бағытпен және неше баспалдақ жүретініңізді анықтаңыз.',
      'Жауапты жазып, «Тексеру» батырмасын басыңыз. Шар сатымен жүріп, көбейткіштерді көрсетеді.',
      'Әр шама бойынша кемінде екі тапсырма орындаңыз.',
    ],
    questions: [
      'Неге көлем бірліктерін айналдырғанда көбейткіш $1000$ емес, $1000000$ болуы мүмкін?',
      '$72$ км/сағ неше м/с болады? Қалай есептедіңіз?',
      'Неге физикада есеп шығармас бұрын бірліктерді ХБЖ-ға айналдырады?',
    ],
  },
  en: {
    aim: 'To learn to convert units of physical quantities into the International System of Units (SI).',
    equipment: ['A ladder of units (on screen)', 'A set of practice tasks'],
    theory: [
      'SI base units: length — the metre (m), mass — the kilogram (kg), time — the second (s). Volume is in m³, speed in m/s.',
      'Going from a bigger unit to a smaller one the number grows; going to a bigger unit it shrinks: $$1 "km" = 1000 "m", 1 "mm" = 1/1000 "m"$$',
      'For volume the length unit is cubed: $1 "cm³" = (1/100 "m")^3 = 1/1000000 "m³"$. Speed: $$1 "km/h" = 1000 "m"/3600 "s" = 1/{3.6} "m/s"$$',
    ],
    steps: [
      'Choose a quantity. The ladder shows its units from biggest to smallest, with the factor on each step.',
      'Read the task. Work out which way you move on the ladder and how many steps.',
      'Enter your answer and press "Check". A ball walks along the ladder and shows the factors.',
      'Do at least two tasks for each quantity.',
    ],
    questions: [
      'Why can the factor for volume units be $1000000$ rather than $1000$?',
      'How many m/s is $72$ km/h? How did you work it out?',
      'Why do physicists convert units to SI before solving a problem?',
    ],
  },
};

const W = 900, H = 330;
const QN: Record<Q, { kk: string; en: string }> = {
  length: { kk: 'Ұзындық', en: 'Length' }, mass: { kk: 'Масса', en: 'Mass' }, time: { kk: 'Уақыт', en: 'Time' },
  volume: { kk: 'Көлем', en: 'Volume' }, speed: { kk: 'Жылдамдық', en: 'Speed' },
};
const NICE = [1.5, 2, 2.5, 3, 4, 5, 7.2, 8, 12, 15, 25, 36, 45, 72, 120, 250, 500, 0.5, 0.2, 0.75];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Бірліктер сатысы: үлкен бірліктен кішіге дейін, баспалдақтарда көбейткіштер', q: 'Шама', newB: 'Жаңа тапсырма', ans: 'Жауап', check: 'Тексеру', need: 'Жауапты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрысы: ${v}.`, task: 'Айналдырыңыз', si: 'ХБЖ', col: { n: '№', t: 'Тапсырма', a: 'Сіздің жауабыңыз', r: 'Дұрыс жауап', ch: 'Тексеру' } },
      { scene: 'A ladder of units from the biggest to the smallest with the factor on each step', q: 'Quantity', newB: 'New task', ans: 'Answer', check: 'Check', need: 'Enter your answer.', ok: 'Correct!', bad: (v: string) => `Wrong. It is ${v}.`, task: 'Convert', si: 'SI', col: { n: 'No.', t: 'Task', a: 'Your answer', r: 'Right answer', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let q: Q = 'length', from = 0, to = 1, val = 1, pos = -1, goal = -1, show = false;
    const name = (u: Unit) => u[c.lang];
    const fmt = (v: number) => {
      const a = Math.abs(v);
      if (a !== 0 && (a < 1e-4 || a >= 1e9)) { const e = Math.floor(Math.log10(a)); return `${c.n(v / 10 ** e, 3).replace(/[,.]?0+$/, '')}·10^${e}`; }
      return c.n(Number(v.toPrecision(6)), 6).replace(/([,.]\d*?)0+$/, '$1').replace(/[,.]$/, '');
    };
    const newTask = () => {
      const us = UNITS[q];
      const si = us.findIndex((u) => u.si);
      for (let tries = 0; tries < 50; tries++) {
        const a = Math.floor(Math.random() * us.length);
        let b = Math.random() < 0.65 ? si : Math.floor(Math.random() * us.length);
        if (b === a) b = a === si ? (a + 1) % us.length : si;
        const v = NICE[Math.floor(Math.random() * NICE.length)];
        const r = convert(v, us[a], us[b]);
        if (Math.abs(r) >= 1e-4 && Math.abs(r) < 1e8) { from = a; to = b; val = v; break; }
      }
      pos = from; goal = from; show = false; aB.clear();
      taskN.set(`${S.task}: ${fmt(val)} ${name(UNITS[q][from])} = ? ${name(UNITS[q][to])}`);
    };
    const qS = c.select<Q>({ label: S.q, options: (Object.keys(UNITS) as Q[]).map((k) => ({ value: k, text: QN[k][c.lang] })), value: q, onChange: (v) => { q = v; newTask(); } });
    const taskN = c.note();
    const aB = c.entry({ label: S.ans, unit: '' });
    type Row = { t: string; a: number; r: number; ok: boolean };
    const chB = c.button(S.check, () => {
      const a = aB.read();
      if (a === null) { c.msg.say(S.need); return; }
      const r = convert(val, UNITS[q][from], UNITS[q][to]);
      const ok = same(a, r);
      table.add({ t: `${fmt(val)} ${name(UNITS[q][from])} → ${name(UNITS[q][to])}`, a, r, ok });
      c.msg.say(ok ? S.ok : S.bad(`${fmt(r)} ${name(UNITS[q][to])}`));
      goal = to; show = true;
      c.result({ quantity: q, answer: a, correct: ok ? 1 : 0 });
    }, 'pri');
    const newB = c.button(S.newB, newTask);
    c.panel(c.group('', qS.el, c.acts(newB)), c.group('', taskN.el, aB.el, c.acts(chB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => r.t },
      { head: S.col.a, cell: (r) => fmt(r.a) },
      { head: S.col.r, cell: (r) => fmt(r.r) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    newTask();

    c.view3d(() => ({ us: UNITS[q].map((u) => ({ n: name(u), f: u.f, si: !!u.si })), q, qn: QN[q][c.lang], from, to, pos, show, val: fmt(val), now: fmt(convert(val, UNITS[q][from], UNITS[q][Math.round(pos)])) }));
    c.loop((dt) => {
      const us = UNITS[q], n = us.length;
      if (pos < goal) pos = Math.min(goal, pos + dt * 1.2); else if (pos > goal) pos = Math.max(goal, pos - dt * 1.2);
      st.begin();
      const x0 = 70, stepW = (W - 140) / n, top = 60, dy = (H - 150) / Math.max(1, n - 1);
      const X = (i: number) => x0 + i * stepW, Y = (i: number) => top + i * dy;
      for (let i = 0; i < n; i++) {
        const u = us[i], isFrom = i === from, isTo = i === to;
        kit.box(ctx, X(i), Y(i) + 26, stepW - 6, H - Y(i) - 60, u.si ? '#eef0ff' : D.soft ?? '#f5f6f8', isTo || isFrom ? D.ac : D.rule ?? '#e3e4e9', 4);
        kit.txt(ctx, name(u), X(i) + stepW / 2 - 3, Y(i) + 48, { size: 16, weight: 600, color: isTo || isFrom ? D.ac : D.ink });
        if (u.si) kit.txt(ctx, S.si, X(i) + stepW / 2 - 3, Y(i) + 68, { size: 11, color: D.ac });
        if (i < n - 1) {
          const r = niceRatio(ratio(u, us[i + 1]));
          kit.txt(ctx, `×${c.n(r, r < 10 ? 1 : 0)}`, X(i) + stepW - 3, Y(i) + 14, { size: 12, color: D.mute, bg: '#fff' });
          kit.arrow(ctx, X(i) + stepW * 0.62, Y(i) + 20, X(i + 1) + stepW * 0.3, Y(i + 1) + 20, D.mute, 1.2, 6);
        }
      }
      kit.txt(ctx, c.t('↘ кіші бірлікке: көбейтеміз', '↘ to a smaller unit: multiply'), x0, H - 18, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, c.t('↖ үлкен бірлікке: бөлеміз', '↖ to a bigger unit: divide'), W - 70, H - 18, { size: 12, align: 'right', color: D.mute });
      // the ball and the running value
      const i0 = Math.floor(pos), f = pos - i0, i1 = Math.min(n - 1, i0 + 1);
      const bx = kit.lerp(X(i0), X(i1), f) + stepW / 2 - 3, by = kit.lerp(Y(i0), Y(i1), f) + 4;
      kit.circle(ctx, bx, by, 9, D.red, null);
      if (show) {
        const here = Math.round(pos);
        const v = convert(val, us[from], us[here]);
        kit.txt(ctx, `${fmt(v)} ${name(us[here])}`, bx, by - 22, { size: 14, weight: 600, bg: 'rgba(255,255,255,0.9)' });
      }
      kit.txt(ctx, QN[q][c.lang], 16, 18, { align: 'left', size: 14, weight: 600 });
    });
    c.msg.say(c.t('Тапсырманы оқып, сатыдан жолды табыңыз.', 'Read the task and find the way on the ladder.'));
  },
});
