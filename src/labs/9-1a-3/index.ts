/** 9.1A-3 Randomised problems on uniformly accelerated motion, checked by an animation of the car on a marked road. */
import * as kit from '../../kit';
import { KINDS, makeProblem, motionAt, isRight, type Kind, type Problem } from './physics';
import { dial, lcd, mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Түзусызықты теңайнымалы қозғалыс формулаларын есептер шығаруда қолдануды үйрену және жауапты қозғалыс моделімен тексеру.',
    equipment: ['Есептер генераторы', 'Белгіленген жол, автомобиль моделі', 'Спидометр мен секундомер'],
    theory: [
      'Үдеу — жылдамдықтың өзгеру шапшаңдығы: $$a = {v - v_0}/t$$ Жылдамдық уақытқа сызықты тәуелді: $v = v_0 + at$.',
      'Орын ауыстыру: $$s = v_0 t + {at^2}/2$$ Уақытты білмесек: $$s = {v^2 - v_0^2}/{2a}$$',
      'Тежелгенде үдеу жылдамдыққа қарсы бағытталған ($a < 0$). Тоқтағанға дейінгі тежелу жолы: $$s = {v_0^2}/{2|a|}$$',
    ],
    steps: [
      'Есеп түрін таңдап, «Жаңа есеп» батырмасын басыңыз. Есептің шартын мұқият оқыңыз.',
      'Берілгенін жазып, қажетті формуланы таңдаңыз. Жауапты дәптерде есептеп, жауап жолына енгізіңіз.',
      '«Тексеру» батырмасын басыңыз: автомобиль есептегі қозғалысты қайталайды, сіздің жауабыңыз жолда немесе құралдарда белгіленеді.',
      'Әр түрден кемінде бір есеп шығарыңыз. Кестеде нәтижелер жиналады.',
    ],
    questions: [
      'Бастапқы жылдамдық 2 есе артса, тежелу жолы қанша есе өзгереді?',
      'Қандай жағдайда $s = {(v_0 + v)t}/2$ формуласын қолдану ыңғайлы?',
      'Үдеу теріс болғанда дененің жылдамдығы әрқашан кеми ме?',
    ],
  },
  en: {
    aim: 'To learn to use the formulas of straight-line uniformly accelerated motion in problems and to check the answer with a model of the motion.',
    equipment: ['A problem generator', 'A marked road and a model car', 'A speedometer and a stopwatch'],
    theory: [
      'Acceleration is how fast the velocity changes: $$a = {v - v_0}/t$$ The velocity grows linearly with time: $v = v_0 + at$.',
      'Displacement: $$s = v_0 t + {at^2}/2$$ Without the time: $$s = {v^2 - v_0^2}/{2a}$$',
      'When braking, the acceleration points against the velocity ($a < 0$). The braking distance to a stop is $$s = {v_0^2}/{2|a|}$$',
    ],
    steps: [
      'Choose the kind of problem and press "New problem". Read the problem carefully.',
      'Write down what is given and choose the formula. Work out the answer in your notebook and type it in.',
      'Press "Check": the car repeats the motion from the problem, and your answer is marked on the road or on the instruments.',
      'Solve at least one problem of each kind. The results collect in the table.',
    ],
    questions: [
      'If the starting speed doubles, how many times longer is the braking distance?',
      'When is the formula $s = {(v_0 + v)t}/2$ the handy one to use?',
      'When the acceleration is negative, does the speed always decrease?',
    ],
  },
};

const W = 900, H = 440, RX = 50, RW = 780, ROAD = 330;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Есептің шарты, жол, автомобиль, спидометр және секундомер', kind: 'Есеп түрі', kinds: { a: 'Үдеуді табу', s: 'Жолды табу', brake: 'Тежелу жолы', v: 'Соңғы жылдамдық', t: 'Уақытты табу' }, nw: 'Жаңа есеп', chk: 'Тексеру', ans: 'Жауап', need: 'Жауапты енгізіңіз.', ok: 'Дұрыс! Модель жауапты растады.', bad: (v: string) => `Қате. Дұрыс жауап: ${v}.`, col: { n: '№', k: 'Есеп', y: 'Сіздің жауабыңыз', r: 'Дұрыс жауап', ch: 'Тексеру' }, yours: 'сіздің жауабыңыз', speed: 'м/с', time: 'уақыт, с', start: 'Есеп түрін таңдап, есепті шығарыңыз.' },
      { scene: 'The problem, a road, a car, a speedometer and a stopwatch', kind: 'Kind of problem', kinds: { a: 'Find the acceleration', s: 'Find the distance', brake: 'Braking distance', v: 'Final speed', t: 'Find the time' }, nw: 'New problem', chk: 'Check', ans: 'Answer', need: 'Enter your answer.', ok: 'Correct! The model confirms your answer.', bad: (v: string) => `Wrong. The answer is ${v}.`, col: { n: 'No.', k: 'Problem', y: 'Your answer', r: 'Right answer', ch: 'Check' }, yours: 'your answer', speed: 'm/s', time: 'time, s', start: 'Choose a kind of problem and solve it.' },
    );
    const U = c.t({ a: 'м/с²', s: 'м', brake: 'м', v: 'м/с', t: 'с' }, { a: 'm/s²', s: 'm', brake: 'm', v: 'm/s', t: 's' });
    const n = (v: number) => kit.numShort(v, 2, c.lang);
    const text = (p: Problem): string => {
      const ms = U.v, from = p.v0 === 0;
      if (c.lang === 'kk') {
        switch (p.kind) {
          case 'a': return `Автомобиль ${p.t} с ішінде жылдамдығын ${from ? 'тыныштық күйден' : `${n(p.v0)} ${ms}-тан`} ${n(p.v)} ${ms}-қа дейін арттырды. Автомобильдің үдеуін табыңыз.`;
          case 's': return `Велосипедші ${from ? 'тыныштық күйден бастап' : `${n(p.v0)} ${ms} жылдамдықпен келе жатып,`} ${n(p.a)} ${U.a} үдеумен ${p.t} с бойы қозғалды. Ол осы уақытта қандай жол жүрді?`;
          case 'brake': return `${n(p.v0)} ${ms} жылдамдықпен келе жатқан автомобиль тежеліп, ${n(-p.a)} ${U.a} үдеумен тоқтады. Тежелу жолын табыңыз.`;
          case 'v': return `Арба ${from ? 'тыныштық күйден бастап' : `${n(p.v0)} ${ms} бастапқы жылдамдықпен`} ${n(p.a)} ${U.a} үдеумен ${n(p.s)} м жол жүрді. Оның соңғы жылдамдығын табыңыз.`;
          default: return `Поезд ${n(p.a)} ${U.a} үдеумен қозғалып, жылдамдығын ${from ? 'тыныштық күйден' : `${n(p.v0)} ${ms}-тан`} ${n(p.v)} ${ms}-қа дейін арттырды. Бұған қанша уақыт кетті?`;
        }
      }
      switch (p.kind) {
        case 'a': return `A car speeds up ${from ? 'from rest' : `from ${n(p.v0)} m/s`} to ${n(p.v)} m/s in ${p.t} s. Find its acceleration.`;
        case 's': return `A cyclist ${from ? 'starts from rest and' : `moving at ${n(p.v0)} m/s`} accelerates at ${n(p.a)} m/s² for ${p.t} s. How far does the cyclist go in this time?`;
        case 'brake': return `A car moving at ${n(p.v0)} m/s brakes with a deceleration of ${n(-p.a)} m/s² until it stops. Find the braking distance.`;
        case 'v': return `A trolley ${from ? 'starts from rest and' : `with a starting speed of ${n(p.v0)} m/s`} accelerates at ${n(p.a)} m/s² over ${n(p.s)} m. Find its final speed.`;
        default: return `A train accelerates at ${n(p.a)} m/s² and speeds up ${from ? 'from rest' : `from ${n(p.v0)} m/s`} to ${n(p.v)} m/s. How long does this take?`;
      }
    };
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let kind: Kind = 'a', p = makeProblem(kind), tau = 0, playing = false, checked = false, mine = NaN;
    const fresh = () => { p = makeProblem(kind); tau = 0; playing = false; checked = false; mine = NaN; aE.clear(); note.set(text(p)); };
    const kS = c.select<Kind>({ label: S.kind, options: KINDS.map((k) => ({ value: k, text: S.kinds[k] })), value: kind, onChange: (v) => { kind = v; fresh(); } });
    const nB = c.button(S.nw, fresh);
    const aE = c.entry({ label: S.ans, unit: '' });
    const note = c.note('');
    type Row = { p: Problem; y: number; ok: boolean };
    const chB = c.button(S.chk, () => {
      const v = aE.read();
      if (v === null) { c.msg.say(S.need); return; }
      mine = v; tau = 0; playing = true; checked = true;
      const ok = isRight(v, p.answer);
      table.add({ p, y: v, ok });
      c.msg.say(ok ? S.ok : S.bad(`${n(p.answer)} ${U[p.kind]}`));
      c.result({ kind: p.kind, answer: v, right: p.answer });
    }, 'pri');
    const unitEl = aE.el.querySelector('.kit-unit') as HTMLElement;
    c.panel(c.group('', kS.el, c.acts(nB), note.el), c.group('', aE.el, c.acts(chB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => S.kinds[r.p.kind] },
      { head: S.col.y, cell: (r) => `${n(r.y)} ${U[r.p.kind]}` },
      { head: S.col.r, cell: (r) => `${n(r.p.answer)} ${U[r.p.kind]}` },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    fresh();

    c.loop((dt) => {
      unitEl.textContent = U[kind];
      const dur = p.t, k = Math.max(1, dur / 6);
      if (playing) { tau = Math.min(dur, tau + dt * k); if (tau >= dur) playing = false; }
      const [x, v] = motionAt(p, tau);
      const wrongS = checked && (p.kind === 's' || p.kind === 'brake') ? mine : 0;
      const span = Math.max(p.s, wrongS, 10) * 1.12;
      const px = RW / span;
      st.begin();
      kit.box(ctx, 20, 14, 600, 96, D.soft, D.rule, 8);
      kit.txtWrap(ctx, text(p), 34, 34, 572, { size: 13, align: 'left' });
      // road with marks
      ctx.fillStyle = '#868e96'; ctx.fillRect(0, ROAD, W, 40);
      for (let xx = 0; xx < W; xx += 40) kit.line(ctx, xx, ROAD + 20, xx + 20, ROAD + 20, '#fff', 2);
      const step = [5, 10, 20, 25, 50, 100].find((s) => s * px >= 45) ?? 100;
      for (let d = 0; d <= span + 1e-9; d += step) {
        kit.line(ctx, RX + d * px, ROAD + 40, RX + d * px, ROAD + 50, D.ink, 1);
        kit.txt(ctx, `${d}`, RX + d * px, ROAD + 60, { size: 10, color: D.mute });
      }
      kit.txt(ctx, c.t('м', 'm'), RX + RW + 26, ROAD + 60, { size: 10, color: D.mute });
      // the answer on the road
      if (checked && (p.kind === 's' || p.kind === 'brake') && Number.isFinite(mine)) {
        const fx = RX + kit.clamp(mine, 0, span) * px;
        kit.line(ctx, fx, ROAD - 50, fx, ROAD, D.red, 2); ctx.fillStyle = D.red; ctx.fillRect(fx, ROAD - 50, 22, 14);
        kit.txt(ctx, S.yours, fx, ROAD - 60, { size: 11, color: D.red });
      }
      if (checked && p.kind === 'a' && Number.isFinite(mine)) {
        const gx = RX + kit.clamp(p.v0 * tau + (mine * tau * tau) / 2, -10, span) * px;
        ctx.globalAlpha = 0.35; kit.box(ctx, gx - 60, ROAD - 34, 60, 22, D.red, null, 6); ctx.globalAlpha = 1;
        kit.txt(ctx, S.yours, gx - 30, ROAD - 44, { size: 11, color: D.red });
      }
      if (checked && p.kind === 't' && Number.isFinite(mine)) {
        const tx = RX + motionAt(p, Math.max(0, mine))[0] * px;
        kit.line(ctx, tx, ROAD - 50, tx, ROAD, D.red, 2); kit.txt(ctx, `t = ${n(mine)} ${U.t}`, tx, ROAD - 60, { size: 11, color: D.red });
      }
      // the car
      const cx = RX + x * px;
      kit.box(ctx, cx - 60, ROAD - 34, 60, 22, '#2f6fdf', D.line, 6);
      kit.box(ctx, cx - 46, ROAD - 48, 32, 16, '#9ec5fe', D.line, 5);
      kit.circle(ctx, cx - 46, ROAD - 10, 8, '#343a40', null); kit.circle(ctx, cx - 14, ROAD - 10, 8, '#343a40', null);
      // instruments
      dial(ctx, 740, 200, 62, v, 40, 1, 10, S.speed, (q) => String(q));
      if (checked && p.kind === 'v' && Number.isFinite(mine)) {
        const a = Math.PI * 0.75 + (kit.clamp(mine, 0, 40) / 40) * Math.PI * 1.5;
        kit.circle(ctx, 740 + 72 * Math.cos(a), 200 + 72 * Math.sin(a), 5, D.red, null);
        kit.txt(ctx, S.yours, 740, 288, { size: 11, color: D.red });
      }
      lcd(ctx, 820, 60, 110, `${c.n(tau, 2)} ${U.t}`, 15);
      kit.txt(ctx, S.time, 820, 92, { size: 11, color: D.mute });
      kit.txt(ctx, `v = ${c.n(v, 1)} ${U.v}`, 34, 140, { size: 13, align: 'left' });
    });
    c.msg.say(S.start);
  },
});
