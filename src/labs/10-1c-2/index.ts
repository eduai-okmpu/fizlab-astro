/** 10.1C-2 A ball rolls down an incline without slipping: from a = 2s/t² find k = I/(mr²) = g sin α/a − 1 and the moment of inertia I = kmr². */
import * as kit from '../../kit';
import { G, BODIES, rad, accel, accelFrom, timeTo, kFrom, inertia, rotShare } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { incline, tilted } from '../_lib/G-mech';
import { bar } from '../_lib/QA-G';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көлбеу жазықтықпен сырғанамай домалайтын шардың үдеуін өлшеп, оның инерция моментін анықтау және теориялық мәнмен салыстыру.',
    equipment: ['Бұрышы өзгертілетін көлбеу науа', 'Болат шар ($m = 224$ г, $r = 1,9$ см), қуыс шар, тұтас цилиндр және түтік', 'Фотоқақпа мен электрондық секундомер'],
    theory: [
      'Домалаған дене әрі ілгерілемелі, әрі айналмалы қозғалады. Оның кинетикалық энергиясы $$E_k = {mv^2}/2 + {Iω^2}/2, ω = v/r$$',
      'Инерция моментін $I = kmr^2$ түрінде жазайық. Энергияның сақталу заңынан домалау үдеуі шығады: $$a = {g "sin" α}/{1 + k}$$ Үдеу дененің массасы мен радиусына емес, тек $k$ коэффициентіне тәуелді.',
      'Үдеуді $a = {2s}/{t^2}$ бойынша өлшеп, $k$ мен инерция моментін табамыз: $$k = {g "sin" α}/a - 1, I = kmr^2$$',
      'Теория бойынша тұтас шар үшін $k = 2/5$, жұқа қабықты шар үшін $k = 2/3$, тұтас цилиндр үшін $k = 1/2$, жұқа түтік үшін $k = 1$.',
    ],
    steps: [
      'Болат шарды таңдап, науаның бұрышын $α$ және фотоқақпаның орнын $s$ орнатыңыз.',
      '«Жіберу» басыңыз. Шар фотоқақпадан өткенде секундомер тоқтайды. Уақытты $t$ енгізіп, кестеге жазыңыз.',
      'Кестеде $a$, $k$ және $I$ есептеледі. Бірнеше бұрышта қайталап, $k$-ның орташа мәнін табыңыз да, $2/5$-пен салыстырыңыз.',
      'Басқа денелерді жіберіп, олардың $k$ коэффициенттерін салыстырыңыз.',
    ],
    questions: [
      'Шардың инерция моменті теориялық мәнге ($I = {2mr^2}/5$) қаншалықты жақын шықты?',
      'Неліктен домалаған шардың үдеуі үйкеліссіз сырғанайтын дененің үдеуінен ($g "sin" α$) кіші?',
      'Массасы мен радиусы бірдей тұтас шар мен қуыс шарды қатар жіберсе, қайсысы бұрын жетеді? Неге?',
      'Тұтас шардың кинетикалық энергиясының қанша бөлігі айналмалы қозғалысқа тиесілі?',
    ],
  },
  en: {
    aim: 'To measure the acceleration of a ball rolling without slipping down an incline, to find its moment of inertia and to compare it with theory.',
    equipment: ['An inclined track with adjustable angle', 'A steel ball ($m = 224$ g, $r = 1.9$ cm), a hollow ball, a solid cylinder and a tube', 'A photogate with an electronic timer'],
    theory: [
      'A rolling body both moves forward and turns. Its kinetic energy is $$E_k = {mv^2}/2 + {Iω^2}/2, ω = v/r$$',
      'Write the moment of inertia as $I = kmr^2$. Conservation of energy gives the acceleration of rolling: $$a = {g "sin" α}/{1 + k}$$ It depends only on the factor $k$, not on the mass or the radius of the body.',
      'Measuring the acceleration as $a = {2s}/{t^2}$ we find $k$ and the moment of inertia: $$k = {g "sin" α}/a - 1, I = kmr^2$$',
      'Theory gives $k = 2/5$ for a solid ball, $k = 2/3$ for a thin hollow ball, $k = 1/2$ for a solid cylinder and $k = 1$ for a thin tube.',
    ],
    steps: [
      'Choose the steel ball, set the angle of the track $α$ and the photogate position $s$.',
      'Press “Release”. The timer stops when the ball passes the photogate. Enter the time $t$ and record it.',
      'The table works out $a$, $k$ and $I$. Repeat at several angles, find the mean value of $k$ and compare it with $2/5$.',
      'Release the other bodies and compare their factors $k$.',
    ],
    questions: [
      'How close is the measured moment of inertia of the ball to the theoretical value $I = {2mr^2}/5$?',
      'Why is the acceleration of a rolling ball smaller than that of a body sliding without friction ($g "sin" α$)?',
      'A solid ball and a hollow ball of the same mass and radius are released side by side. Which arrives first? Why?',
      'What part of the kinetic energy of a solid ball belongs to its rotation?',
    ],
  },
};

const W = 900, H = 460, XB = 850, FLOOR = 430, L = 620, PX = 520, S0 = 50, RB = 15;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Көлбеу науамен домалайтын шар, фотоқақпа және секундомер', body: 'Дене', ang: 'Науаның бұрышы α', s: 'Фотоқақпаға дейін s', m: 'м', go: 'Жіберу', back: 'Орнына қою', t: 'Секундомер көрсетуі t', sec: 'с', need: 'Денені жіберіп, уақытты енгізіңіз.', ok: (k: string) => `Дұрыс! k = ${k}.`, bad: (t: string) => `Қате. t = ${t} с.`, gate: 'фотоқақпа', col: { n: '№', b: 'Дене', a: 'α, °', s: 's, м', t: 't, с', acc: 'a = 2s/t², м/с²', k: 'k = g sin α/a − 1', I: 'I = kmr², ×10⁻⁵ кг·м²', ch: 'Тексеру' }, chart: 'Домалау үдеуінің sin α шамасына тәуелділігі', slide: 'g sin α (сырғанау)', start: 'Денені, бұрышты таңдап, денені жіберіңіз.' },
      { scene: 'A ball rolling down an inclined track, a photogate and a timer', body: 'Body', ang: 'Angle of the track α', s: 'Distance to photogate s', m: 'm', go: 'Release', back: 'Put back', t: 'Timer reading t', sec: 's', need: 'Release the body, then enter the time.', ok: (k: string) => `Correct! k = ${k}.`, bad: (t: string) => `Wrong. t = ${t} s.`, gate: 'photogate', col: { n: 'No.', b: 'Body', a: 'α, °', s: 's, m', t: 't, s', acc: 'a = 2s/t², m/s²', k: 'k = g sin α/a − 1', I: 'I = kmr², ×10⁻⁵ kg·m²', ch: 'Check' }, chart: 'Rolling acceleration against sin α', slide: 'g sin α (sliding)', start: 'Choose a body and the angle, then release the body.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 0, ang = 10, s = 0.8, x = 0, v = 0, tg = 0, tm = 0, state: 'ready' | 'run' | 'done' = 'ready';
    const b = () => BODIES[bi];
    const back = () => { state = 'ready'; x = 0; v = 0; tg = 0; tm = 0; tE.clear(); goB.textContent = S.go; };
    const bS = c.select<string>({ label: S.body, options: BODIES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => { bi = Number(q); back(); } });
    const aS = c.slider({ label: S.ang, unit: '°', min: 4, max: 20, step: 1, value: ang, onInput: (q) => { ang = q; back(); } });
    const sS = c.slider({ label: S.s, unit: S.m, min: 0.4, max: 1.0, step: 0.1, value: s, digits: 1, onInput: (q) => { s = q; back(); } });
    const goB = c.button(S.go, () => { if (state === 'ready') { state = 'run'; goB.textContent = S.back; } else back(); }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.sec });
    type Row = { b: number; ang: number; s: number; t: number; ok: boolean };
    const series = BODIES.map(() => null as kit.Series | null);
    const recB = c.button(c.w.record, () => {
      const t = tE.read();
      if (!tg || t === null || t <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(t - tg) <= 0.0015 + kit.slack(tg), a = accelFrom(s, t), k = kFrom(ang, a);
      table.add({ b: bi, ang, s, t, ok });
      const sr = series[bi] ??= chart.add({ name: b()[c.lang], color: ['#495057', '#e8590c', '#3b5bdb', '#c92a2a'][bi], points: [], dots: true });
      sr.points.push([Math.sin(rad(ang)), a]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(k, 2)) : S.bad(c.n(tg, 3)));
      c.result({ body: b().id, angle: ang, s, t, a, k, I: inertia(k, b().m, b().r), correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', bS.el, aS.el, sS.el, c.acts(goB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BODIES[r.b][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.ang, 0) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 3) },
      { head: S.col.acc, cell: (r) => c.n(accelFrom(r.s, r.t), 3) },
      { head: S.col.k, cell: (r) => c.n(kFrom(r.ang, accelFrom(r.s, r.t)), 2) },
      { head: S.col.I, cell: (r) => c.n(inertia(kFrom(r.ang, accelFrom(r.s, r.t)), BODIES[r.b].m, BODIES[r.b].r) * 1e5, 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'sin α', yLabel: c.t('a, м/с²', 'a, m/s²'), x: [0, 0.35], y: [0, 3.5], legend: true });
    chart.add({ name: S.slide, color: '#adb5bd', points: [[0, 0], [0.35, 0.35 * G]], dash: [5, 4] });
    chart.draw();

    // the body's cross-section, showing where its mass is
    const section = (x: number, y: number, R: number) => {
      const id = b().id;
      if (id === 'ring') { kit.circle(ctx, x, y, R, 'rgba(0,0,0,0)', D.ink, 7); kit.circle(ctx, x, y, R, 'rgba(0,0,0,0)', b().color, 5); }
      else if (id === 'shell') { kit.circle(ctx, x, y, R, '#fffdf3', D.ink, 1.5); kit.circle(ctx, x, y, R - 2, 'rgba(0,0,0,0)', '#e0b000', 3); }
      else {
        const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.35, 2, x, y, R);
        g.addColorStop(0, '#ffffff'); g.addColorStop(1, b().color);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; ctx.stroke();
      }
      kit.circle(ctx, x, y, 2.5, D.ink, null);
    };
    c.view3d(() => ({ b: b(), ang, s, x, v, tg, tm, state }));
    c.loop((dt) => {
      const a = accel(ang, b().k), end = (L - 14 - S0 - 2 * RB) / PX;
      if (state === 'run') {
        tm += dt; v += a * dt; x += v * dt;
        if (!tg && x >= s) tg = timeTo(s, a);
        if (x >= end) { x = end; state = 'done'; }
      }
      st.begin();
      kit.box(ctx, 20, FLOOR, W - 40, 10, D.table, null, 0);
      const al = rad(ang), inc = incline(ctx, XB, FLOOR, L, al, { marks: 0.1 * PX, color: '#dee2e6' });
      for (let k = 0; k <= 10; k += 2) { const p = inc.at(S0 + 2 * RB + k * 0.1 * PX, -24); kit.txt(ctx, c.n(k / 10, 1), p[0], p[1], { size: 10, color: D.mute }); }
      tilted(ctx, ...inc.at(L - 14), al, () => kit.box(ctx, 0, -18, 8, 18, '#495057', null, 1));
      tilted(ctx, ...inc.at(S0 + 2 * RB + s * PX), al, () => {
        kit.box(ctx, -16, -66, 32, 10, '#343a40', null, 3);
        kit.box(ctx, -16, -58, 6, 58, '#343a40', null, 1); kit.box(ctx, 10, -58, 6, 58, '#343a40', null, 1);
        kit.line(ctx, -10, -RB, 10, -RB, 'rgba(214,69,53,0.8)', 1.5);
      });
      const gp = inc.at(S0 + 2 * RB + s * PX, 80);
      kit.txt(ctx, S.gate, gp[0], gp[1], { size: 11, color: D.mute });
      // the rolling body: it turns by x/r (the front of the body starts at the 0 mark)
      const [bx, by] = inc.at(S0 + RB + x * PX, RB), turn = (x * PX) / RB;
      section(bx, by, RB);
      kit.line(ctx, bx, by, bx + (RB - 3) * Math.cos(turn), by + (RB - 3) * Math.sin(turn), D.red, 2);
      const shown = tg || (state === 'run' ? tm : 0);
      stopwatch(ctx, 110, 82, c.n(shown, 3), c.t('секундомер, с', 'timer, s'), state === 'run' && !tg);
      kit.txt(ctx, `${b()[c.lang]}: m = ${c.n(b().m * 1000, 0)} ${c.t('г', 'g')}, r = ${c.n(b().r * 100, 1)} ${c.t('см', 'cm')}`, 196, 40, { size: 13, align: 'left', weight: 600 });
      kit.txt(ctx, `α = ${ang}°,  sin α = ${c.n(Math.sin(al), 3)},  s = ${c.n(s, 1)} ${S.m}`, 196, 64, { size: 13, align: 'left' });
      kit.txt(ctx, `g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 196, 88, { size: 13, align: 'left', color: D.mute });
      // card: the body's section and how its kinetic energy is shared (needs no measurement: it follows from k)
      const cx = 530, cy = 128, cw = 358;
      kit.box(ctx, cx, cy, cw, 132, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, c.t('Кинетикалық энергияның бөлінуі', 'How the kinetic energy is shared'), cx + 10, cy + 14, { size: 11, color: D.mute, align: 'left' });
      section(cx + 44, cy + 74, 28);
      const E = 0.5 * b().m * v * v * (1 + b().k), Et = 0.5 * b().m * v * v, Er = E - Et;
      bar(ctx, cx + 86, cy + 40, cw - 92, c.t('ілгерілемелі', 'translation'), state === 'ready' ? 0 : 1 - rotShare(b().k), 1, state === 'ready' ? '—' : `${c.n(Et * 1000, 0)} ${c.t('мДж', 'mJ')}`, '#74c0fc', 96);
      bar(ctx, cx + 86, cy + 68, cw - 92, c.t('айналмалы', 'rotation'), state === 'ready' ? 0 : rotShare(b().k), 1, state === 'ready' ? '—' : `${c.n(Er * 1000, 0)} ${c.t('мДж', 'mJ')}`, '#ffa94d', 96);
      kit.txt(ctx, c.t('Айналуға кететін үлес k/(1 + k)', 'Share that goes into rotation k/(1 + k)'), cx + 86, cy + 106, { size: 11, color: D.mute, align: 'left' });
    });
    c.msg.say(S.start);
  },
});
