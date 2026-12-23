/** 9.1A-3 Randomised problems on uniformly accelerated motion, checked by a model: the car on a marked road, its speedometer and its v(t) graph. */
import * as kit from '../../kit';
import { KINDS, makeProblem, motionAt, isRight, type Kind, type Problem } from './physics';
import { dial, lcd, mark } from '../_lib/D-mech';
import { axes, plot, wx, wy, niceStep, type Win } from '../_lib/QA-K';
import { panel } from '../_lib/QA-L';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Түзусызықты теңайнымалы қозғалыс формулаларын есептер шығаруда қолдануды үйрену және жауапты қозғалыс моделімен, жылдамдық графигімен тексеру.',
    equipment: ['Есептер генераторы', 'Белгіленген жол, автомобиль моделі', 'Спидометр мен секундомер', 'Жылдамдықтың уақытқа тәуелділік графигі'],
    theory: [
      'Үдеу — жылдамдықтың өзгеру шапшаңдығы: $$a = {v - v_0}/t$$ Жылдамдық уақытқа сызықты тәуелді: $v = v_0 + at$.',
      'Орын ауыстыру: $$s = v_0 t + {at^2}/2$$ Уақытты білмесек: $$s = {v^2 - v_0^2}/{2a}$$',
      'Тежелгенде үдеу жылдамдыққа қарсы бағытталған ($a < 0$). Тоқтағанға дейінгі тежелу жолы: $$s = {v_0^2}/{2|a|}$$',
      'Жылдамдық графигі $v(t)$ — түзу кесінді. Оның еңісі үдеуге, ал графиктің астындағы ауданы жүрілген жолға тең.',
    ],
    steps: [
      'Есеп түрін таңдап, «Жаңа есеп» батырмасын басыңыз. Есептің шартын мұқият оқыңыз.',
      'Дәптерге берілгенін жазып, қажетті формуланы таңдаңыз. Қиналсаңыз, «Кеңес» батырмасын басыңыз.',
      'Жауапты есептеп, жауап жолына енгізіңіз де, «Тексеру» батырмасын басыңыз.',
      'Модель есептегі қозғалысты қайталайды: автомобиль жолмен жүреді, спидометр мен $v(t)$ графигі сызылады. Сіздің жауабыңыз жолда, спидометрде немесе графикте қызылмен белгіленеді.',
      'Әр түрден кемінде бір есеп шығарыңыз. Нәтижелер кестеде жиналады.',
    ],
    questions: [
      '«Жолды табу» есебінде $v(t)$ графигінің астындағы трапецияның ауданын есептеңіз. Ол сіздің жауабыңызбен сәйкес келе ме?',
      'Тежелу жолы есебін $v_0$-ді 2 есе арттырып қайта шығарыңыз. Тежелу жолы қанша есе өзгереді?',
      'Қандай жағдайда $s = {(v_0 + v)t}/2$ формуласын қолдану ыңғайлы?',
      'Үдеу теріс болғанда дененің жылдамдығы әрқашан кеми ме?',
    ],
  },
  en: {
    aim: 'To learn to use the formulas of straight-line uniformly accelerated motion in problems and to check the answer with a model of the motion and its velocity graph.',
    equipment: ['A problem generator', 'A marked road and a model car', 'A speedometer and a stopwatch', 'A velocity–time graph'],
    theory: [
      'Acceleration is how fast the velocity changes: $$a = {v - v_0}/t$$ The velocity grows linearly with time: $v = v_0 + at$.',
      'Displacement: $$s = v_0 t + {at^2}/2$$ Without the time: $$s = {v^2 - v_0^2}/{2a}$$',
      'When braking, the acceleration points against the velocity ($a < 0$). The braking distance to a stop is $$s = {v_0^2}/{2|a|}$$',
      'The velocity graph $v(t)$ is a straight segment. Its slope is the acceleration and the area under it is the distance covered.',
    ],
    steps: [
      'Choose the kind of problem and press "New problem". Read the problem carefully.',
      'Write down what is given in your notebook and choose the formula. If you are stuck, press "Hint".',
      'Work out the answer, type it in and press "Check".',
      'The model repeats the motion from the problem: the car drives along the road and the speedometer and the $v(t)$ graph are drawn. Your answer is marked in red on the road, the speedometer or the graph.',
      'Solve at least one problem of each kind. The results collect in the table.',
    ],
    questions: [
      'In a "Find the distance" problem, work out the area of the trapezium under the $v(t)$ graph. Does it match your answer?',
      'Solve a braking-distance problem again with $v_0$ doubled. By how many times does the braking distance change?',
      'When is the formula $s = {(v_0 + v)t}/2$ the handy one to use?',
      'When the acceleration is negative, does the speed always decrease?',
    ],
  },
};

const W = 900, H = 450, RX = 84, RW = 760, ROAD = 368;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Есептің шарты, жол, автомобиль, спидометр, секундомер және жылдамдық графигі', kind: 'Есеп түрі', kinds: { a: 'Үдеуді табу', s: 'Жолды табу', brake: 'Тежелу жолы', v: 'Соңғы жылдамдық', t: 'Уақытты табу' }, nw: 'Жаңа есеп', hint: 'Кеңес', chk: 'Тексеру', ans: 'Жауап', need: 'Жауапты енгізіңіз.', ok: 'Дұрыс! Модель жауапты растады.', bad: (v: string) => `Қате. Дұрыс жауап: ${v}.`, col: { n: '№', k: 'Есеп', y: 'Сіздің жауабыңыз', r: 'Дұрыс жауап', ch: 'Тексеру' }, yours: 'сіздің жауабыңыз', speed: 'м/с', time: 'уақыт t, с', dist: 'жол s, м', start: 'Есеп түрін таңдап, есепті шығарыңыз.', graph: 'Жылдамдық графигі v(t)', area: 'ауданы = жол', hints: { a: 'Кеңес: $a = {v - v_0}/t$', s: 'Кеңес: $s = v_0 t + {at^2}/2$', brake: 'Кеңес: $s = {v_0^2}/{2|a|}$', v: 'Кеңес: $v = √{v_0^2 + 2as}$', t: 'Кеңес: $t = {v - v_0}/a$' }, problem: 'Есеп', m: 'м' },
      { scene: 'The problem, a road, a car, a speedometer, a stopwatch and the velocity graph', kind: 'Kind of problem', kinds: { a: 'Find the acceleration', s: 'Find the distance', brake: 'Braking distance', v: 'Final speed', t: 'Find the time' }, nw: 'New problem', hint: 'Hint', chk: 'Check', ans: 'Answer', need: 'Enter your answer.', ok: 'Correct! The model confirms your answer.', bad: (v: string) => `Wrong. The answer is ${v}.`, col: { n: 'No.', k: 'Problem', y: 'Your answer', r: 'Right answer', ch: 'Check' }, yours: 'your answer', speed: 'm/s', time: 'time t, s', dist: 'distance s, m', start: 'Choose a kind of problem and solve it.', graph: 'Velocity graph v(t)', area: 'area = distance', hints: { a: 'Hint: $a = {v - v_0}/t$', s: 'Hint: $s = v_0 t + {at^2}/2$', brake: 'Hint: $s = {v_0^2}/{2|a|}$', v: 'Hint: $v = √{v_0^2 + 2as}$', t: 'Hint: $t = {v - v_0}/a$' }, problem: 'Problem', m: 'm' },
    );
    const U = c.t({ a: 'м/с²', s: 'м', brake: 'м', v: 'м/с', t: 'с' }, { a: 'm/s²', s: 'm', brake: 'm', v: 'm/s', t: 's' });
    // up to 2 decimals with trailing zeros dropped: 22,5 and 3, never 22,50
    const n = (v: number) => kit.num(v, 2, c.lang).replace(/([.,]\d*?)0+$/, '$1').replace(/[.,]$/, '');
    // a number and its unit never split across lines
    const text = (p: Problem): string => raw(p).replace(/(\d) (?=[мсms])/g, '$1\u00a0');
    const raw = (p: Problem): string => {
      const ms = U.v, from = p.v0 === 0;
      if (c.lang === 'kk') {
        switch (p.kind) {
          case 'a': return `Автомобиль ${p.t} с ішінде жылдамдығын ${from ? 'тыныштық күйден' : `${n(p.v0)} ${ms}-тан`} ${n(p.v)} ${ms}-қа дейін арттырды. Автомобильдің үдеуін табыңыз.`;
          case 's': return `Велосипедші ${from ? 'тыныштық күйден бастап' : `${n(p.v0)} ${ms} жылдамдықпен келе жатып,`} ${n(p.a)} ${U.a} үдеумен ${p.t} с бойы қозғалды. Ол осы уақытта қандай жол жүрді?`;
          case 'brake': return `${n(p.v0)} ${ms} жылдамдықпен келе жатқан автомобиль тежеліп, ${n(-p.a)} ${U.a} үдеумен тоқтады. Тежелу жолын табыңыз.`;
          case 'v': return `Арба ${from ? 'тыныштық күйден бастап' : `${n(p.v0)} ${ms} бастапқы жылдамдықпен`} ${n(p.a)} ${U.a} үдеумен ${n(p.s)} м жол жүрді. Оның соңғы жылдамдығын табыңыз.`;
          default: return `Пойыз ${n(p.a)} ${U.a} үдеумен қозғалып, жылдамдығын ${from ? 'тыныштық күйден' : `${n(p.v0)} ${ms}-тан`} ${n(p.v)} ${ms}-қа дейін арттырды. Бұған қанша уақыт кетті?`;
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
    const G: Win = { x: 600, y: 40, w: 270, h: 200, x0: 0, x1: 10, y0: 0, y1: 10 };
    let kind: Kind = 'a', p = makeProblem(kind), tau = 0, playing = false, checked = false, mine = NaN;
    const fresh = () => { p = makeProblem(kind); tau = 0; playing = false; checked = false; mine = NaN; aE.clear(); hintN.set(''); };
    const kS = c.select<Kind>({ label: S.kind, options: KINDS.map((k) => ({ value: k, text: S.kinds[k] })), value: kind, onChange: (v) => { kind = v; fresh(); } });
    const nB = c.button(S.nw, fresh);
    const hB = c.button(S.hint, () => hintN.set(kit.rich(S.hints[p.kind])));
    const hintN = c.note('');
    const aE = c.entry({ label: S.ans, unit: '' });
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
    c.panel(c.group('', kS.el, c.acts(nB, hB), hintN.el), c.group('', aE.el, c.acts(chB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => S.kinds[r.p.kind] },
      { head: S.col.y, cell: (r) => `${n(r.y)} ${U[r.p.kind]}` },
      { head: S.col.r, cell: (r) => `${n(r.p.answer)} ${U[r.p.kind]}` },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    fresh();

    const car = (x: number) => {
      kit.box(ctx, x - 62, ROAD - 30, 62, 20, '#2f6fdf', D.line, 6);
      kit.box(ctx, x - 48, ROAD - 44, 32, 16, '#cfe3ff', D.line, 5);
      kit.circle(ctx, x - 48, ROAD - 9, 8, '#343a40', null); kit.circle(ctx, x - 14, ROAD - 9, 8, '#343a40', null);
      kit.circle(ctx, x - 48, ROAD - 9, 3, '#adb5bd', null); kit.circle(ctx, x - 14, ROAD - 9, 3, '#adb5bd', null);
    };

    c.view3d(() => ({ kind, p, tau, playing, checked, xv: motionAt(p, tau) }));
    c.loop((dt) => {
      unitEl.textContent = U[kind];
      const dur = p.t, k = Math.max(1, dur / 6);
      if (playing) { tau = Math.min(dur, tau + dt * k); if (tau >= dur) playing = false; }
      const [x, v] = motionAt(p, tau);
      const tMine = checked && p.kind === 't' && Number.isFinite(mine) ? kit.clamp(mine, 0, 3 * p.t) : NaN;
      const sAtT = Number.isFinite(tMine) ? p.v0 * tMine + (p.a * tMine * tMine) / 2 : 0;
      const wrongS = checked && (p.kind === 's' || p.kind === 'brake') ? mine : sAtT;
      const span = Math.max(p.s, Number.isFinite(wrongS) ? wrongS : 0, 10) * 1.08;
      const px = RW / span;
      st.begin();
      // the problem and the hint
      panel(ctx, 20, 14, 556, 104, S.problem);
      kit.txtWrap(ctx, text(p), 34, 46, 528, { size: 14, align: 'left', lineH: 19 });
      // speedometer, stopwatch and distance
      dial(ctx, 110, 236, 60, v, 40, 1, 10, S.speed, (q) => String(q));
      if (checked && p.kind === 'v' && Number.isFinite(mine)) {
        const a = Math.PI * 0.75 + (kit.clamp(mine, 0, 40) / 40) * Math.PI * 1.5;
        kit.line(ctx, 110 + 50 * Math.cos(a), 236 + 50 * Math.sin(a), 110 + 70 * Math.cos(a), 236 + 70 * Math.sin(a), D.red, 3);
        kit.txt(ctx, S.yours, 110, 316, { size: 11, color: D.red });
      }
      lcd(ctx, 300, 200, 120, `${c.n(tau, 2)} ${U.t}`, 16);
      kit.txt(ctx, S.time, 300, 228, { size: 11, color: D.mute });
      lcd(ctx, 300, 266, 120, `${c.n(x, 1)} ${S.m}`, 16, '#ffd43b');
      kit.txt(ctx, S.dist, 300, 294, { size: 11, color: D.mute });
      kit.txt(ctx, `v = ${c.n(v, 1)} ${U.v}`, 420, 236, { size: 15, align: 'left', weight: 600 });
      // the velocity graph: drawn up to the model time, the area under it shaded
      const vmax = Math.max(p.v0, p.v, kind === 'v' && Number.isFinite(mine) ? Math.min(mine, 60) : 0, 1);
      G.x1 = Math.max(p.t, Number.isFinite(tMine) ? tMine : 0) * 1.15; G.y1 = vmax * 1.2;
      axes(ctx, G, { xl: 't, ' + U.t, yl: 'v, ' + U.v, lang: c.lang, dx: niceStep(G.x1, 5), dy: niceStep(G.y1, 4) });
      kit.txt(ctx, S.graph, G.x + G.w, G.y - 9, { size: 11, align: 'right', color: D.mute });
      const vt = (t: number) => p.v0 + p.a * Math.min(t, p.t);
      if (tau > 0) {
        ctx.fillStyle = 'rgba(47,111,223,0.16)'; ctx.beginPath(); ctx.moveTo(wx(G, 0), wy(G, 0));
        for (let i = 0; i <= 40; i++) { const t = (tau * i) / 40; ctx.lineTo(wx(G, t), wy(G, vt(t))); }
        ctx.lineTo(wx(G, tau), wy(G, 0)); ctx.closePath(); ctx.fill();
        plot(ctx, G, vt, 0, tau, '#2f6fdf', 60, 2.4);
        if ((p.kind === 's' || p.kind === 'brake') && !playing) kit.txt(ctx, S.area, wx(G, p.t / 2), wy(G, vt(p.t / 2) / 2), { size: 11, color: '#1c4fa8', weight: 600 });
      }
      if (checked && Number.isFinite(mine)) {
        if (p.kind === 'a') plot(ctx, G, (t) => p.v0 + mine * t, 0, G.x1, D.red, 40, 1.6);
        if (p.kind === 'v') plot(ctx, G, () => mine, 0, G.x1, D.red, 2, 1.6);
        if (p.kind === 't' && mine >= 0 && mine <= G.x1) kit.line(ctx, wx(G, mine), G.y, wx(G, mine), G.y + G.h, D.red, 1.6, [5, 3]);
        if (p.kind === 'a' || p.kind === 'v' || p.kind === 't') { kit.line(ctx, G.x, G.y + G.h + 30, G.x + 18, G.y + G.h + 30, D.red, 2); kit.txt(ctx, S.yours, G.x + 24, G.y + G.h + 30, { size: 11, align: 'left', color: D.red }); }
      }
      // road with distance marks
      ctx.fillStyle = '#868e96'; ctx.fillRect(0, ROAD, W, 36);
      for (let xx = 0; xx < W; xx += 40) kit.line(ctx, xx, ROAD + 18, xx + 20, ROAD + 18, '#fff', 2);
      const step = [5, 10, 20, 25, 50, 100, 200].find((s) => s * px >= 45) ?? 200;
      for (let d = 0; d <= span + 1e-9; d += step) {
        kit.line(ctx, RX + d * px, ROAD + 36, RX + d * px, ROAD + 46, D.ink, 1);
        kit.txt(ctx, `${d}`, RX + d * px, ROAD + 56, { size: 10, color: D.mute });
      }
      kit.txt(ctx, S.m, RX + RW + 34, ROAD + 56, { size: 10, color: D.mute });
      // the answer on the road
      if (checked && Number.isFinite(mine)) {
        let fx = NaN, label = S.yours;
        if (p.kind === 's' || p.kind === 'brake') fx = RX + kit.clamp(mine, 0, span) * px;
        if (p.kind === 't') { fx = RX + kit.clamp(sAtT, 0, span) * px; label = `t = ${n(mine)} ${U.t}`; }
        if (Number.isFinite(fx)) {
          kit.line(ctx, fx, ROAD - 56, fx, ROAD, D.red, 2); ctx.fillStyle = D.red; ctx.fillRect(fx, ROAD - 56, 20, 13);
          kit.txt(ctx, label, fx, ROAD - 66, { size: 11, color: D.red });
        }
      }
      car(RX + x * px);
    });
    c.msg.say(S.start);
  },
});
