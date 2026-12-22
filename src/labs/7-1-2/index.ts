/** 7.1-2 The scientific method: does a pendulum's period depend on mass, length or amplitude? */
import * as kit from '../../kit';
import { step, periodSmall } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ғылыми әдістің кезеңдерін (бақылау, болжам, тәжірибе, қорытынды) маятниктің тербеліс периодын зерттеу арқылы меңгеру.',
    equipment: ['Штатив', 'Жіпке ілінген жүк (маятник), массасы 50–500 г', 'Өлшеуіш сызғыш', 'Транспортир', 'Секундомер'],
    theory: [
      'Тербеліс периоды $T$ — бір толық тербеліс уақыты. Оны $N$ тербеліске кеткен $t$ уақыт арқылы табады: $T = t/N$.',
      'Ғылыми әдіс: алдымен болжам (гипотеза) айтылады, содан кейін бір ғана шаманы өзгертіп, қалғандарын тұрақты ұстап тәжірибе жасалады.',
      'Математикалық маятник үшін $T = 2π√{l/g}$, мұндағы $l$ — жіптің ұзындығы, $g = 9,8$ Н/кг.',
    ],
    steps: [
      'Болжамыңызды таңдаңыз: период неге тәуелді?',
      'Ұзындықты, массаны және ауытқу бұрышын орнатыңыз.',
      '«Бастау» батырмасын басыңыз. Секундомер 10 толық тербеліс уақытын өлшейді, нәтиже кестеге жазылады.',
      'Тек массаны өзгертіп, тағы 2–3 өлшеу жасаңыз. Содан кейін тек ұзындықты, кейін тек бұрышты өзгертіңіз.',
      'Кестені салыстырып, болжамыңыздың дұрыс-бұрысын анықтаңыз.',
    ],
    questions: [
      'Масса өзгергенде период өзгерді ме?',
      'Жіптің ұзындығын 4 есе арттырса, период неше есе өзгереді?',
      'Неге бір тәжірибеде тек бір шаманы ғана өзгерту керек?',
      'Болжамыңыз расталды ма? Қорытындыңызды жазыңыз.',
    ],
  },
  en: {
    aim: 'To practise the steps of the scientific method (observation, hypothesis, experiment, conclusion) by investigating the period of a pendulum.',
    equipment: ['Stand', 'Mass on a thread (pendulum), 50–500 g', 'Measuring rule', 'Protractor', 'Stopwatch'],
    theory: [
      'The period $T$ is the time of one full swing. It is found from the time $t$ of $N$ swings: $T = t/N$.',
      'The scientific method: first state a hypothesis, then change only one quantity while keeping the others fixed.',
      'For a simple pendulum $T = 2π√{l/g}$, where $l$ is the length of the thread and $g = 9.8$ N/kg.',
    ],
    steps: [
      'Choose your hypothesis: what does the period depend on?',
      'Set the length, the mass and the starting angle.',
      'Press "Start". The stopwatch measures 10 full swings and the result goes into the table.',
      'Change only the mass and make 2–3 more runs. Then change only the length, then only the angle.',
      'Compare the rows and decide whether your hypothesis was right.',
    ],
    questions: [
      'Did the period change when the mass changed?',
      'If the thread is made 4 times longer, how many times does the period change?',
      'Why should only one quantity change in each experiment?',
      'Was your hypothesis confirmed? Write your conclusion.',
    ],
  },
};

const W = 900, H = 420, PIV = { x: 330, y: 34 }, PXM = 230;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген маятник және секундомер', hyp: 'Менің болжамым: период тәуелді', hm: 'массаға', hl: 'ұзындыққа', ha: 'ауытқу бұрышына', hn: 'ешнәрсеге', len: 'Жіптің ұзындығы l', mass: 'Жүктің массасы m', amp: 'Ауытқу бұрышы α', speed: 'Жылдамдық', swings: 'тербеліс', running: 'Маятник тербеліп жатыр, секундомер 10 тербелісті санайды.', done: (t: string, T: string) => `10 тербеліс: t = ${t} с, период T = ${T} с. Нәтиже кестеге жазылды.`, ready: 'Болжамды таңдап, «Бастау» батырмасын басыңыз.', col: { n: '№', l: 'l, м', m: 'm, г', a: 'α, °', t: 't (10 терб.), с', T: 'T, с' }, chart: 'Периодтың жіп ұзындығына тәуелділігі', cx: 'l, м', cy: 'T, с', meas: 'өлшеу', theo: 'теория' },
      { scene: 'A pendulum on a stand and a stopwatch', hyp: 'My hypothesis: the period depends on', hm: 'the mass', hl: 'the length', ha: 'the starting angle', hn: 'none of these', len: 'Thread length l', mass: 'Mass m', amp: 'Starting angle α', speed: 'Speed', swings: 'swings', running: 'The pendulum is swinging; the stopwatch counts 10 swings.', done: (t: string, T: string) => `10 swings: t = ${t} s, period T = ${T} s. Recorded in the table.`, ready: 'Choose a hypothesis and press "Start".', col: { n: 'No.', l: 'l, m', m: 'm, g', a: 'α, °', t: 't (10 swings), s', T: 'T, s' }, chart: 'Period against thread length', cx: 'l, m', cy: 'T, s', meas: 'measured', theo: 'theory' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    let l = 0.8, m = 200, ampDeg = 10, speed = 1;
    let th = (ampDeg * Math.PI) / 180, om = 0, t = 0, count = 0, running = false;

    const hS = c.select({ label: S.hyp, options: [{ value: 'm', text: S.hm }, { value: 'l', text: S.hl }, { value: 'a', text: S.ha }, { value: 'n', text: S.hn }], value: 'm', onChange: () => {} });
    const lS = c.slider({ label: S.len, unit: c.t('м', 'm'), min: 0.2, max: 1.5, step: 0.05, value: l, digits: 2, onInput: (v) => { l = v; reset(); } });
    const mS = c.slider({ label: S.mass, unit: c.t('г', 'g'), min: 50, max: 500, step: 50, value: m, onInput: (v) => { m = v; } });
    const aS = c.slider({ label: S.amp, unit: '°', min: 5, max: 30, step: 1, value: ampDeg, onInput: (v) => { ampDeg = v; reset(); } });
    const spS = c.select({ label: S.speed, options: [{ value: '1', text: '1×' }, { value: '2', text: '2×' }, { value: '5', text: '5×' }], value: '1', onChange: (v) => { speed = Number(v); } });
    const startB = c.button(c.w.start, () => { reset(); running = true; c.msg.say(S.running); sync(); }, 'pri');
    const stopB = c.button(c.w.stop, () => { running = false; reset(); sync(); });
    c.panel(c.group('', hS.el, spS.el, c.acts(startB, stopB)), c.group('', lS.el, mS.el, aS.el));

    type Row = { l: number; m: number; a: number; t: number };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) }, { head: S.col.m, cell: (r) => c.n(r.m, 0) }, { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) }, { head: S.col.T, cell: (r) => c.n(r.t / 10, 3) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.cx, yLabel: S.cy, x: [0, 1.6], y: [0, 2.6], legend: true });
    const theo = chart.add({ name: S.theo, color: '#9aa0aa', points: [], dash: [5, 4] });
    for (let x = 0.05; x <= 1.6; x += 0.05) theo.points.push([x, periodSmall(x)]);
    const pts = chart.add({ name: S.meas, color: '#1d2bd8', points: [], dots: true });
    chart.draw();

    function reset() { th = (ampDeg * Math.PI) / 180; om = 0; t = 0; count = 0; running = false; sync(); }
    function sync() { for (const s of [lS, mS, aS]) s.setDisabled(running); startB.disabled = running; stopB.disabled = !running; }

    function draw() {
      st.begin();
      kit.box(ctx, PIV.x - 120, PIV.y - 16, 240, 12, '#b9bec7');
      // protractor
      ctx.strokeStyle = kit.COL.rule; ctx.lineWidth = 1;
      for (let d = -30; d <= 30; d += 5) {
        const a = (d * Math.PI) / 180, r1 = 118, r2 = d % 10 ? 125 : 132;
        kit.line(ctx, PIV.x + r1 * Math.sin(a), PIV.y + r1 * Math.cos(a), PIV.x + r2 * Math.sin(a), PIV.y + r2 * Math.cos(a), kit.COL.mute, 1);
        if (!(d % 10)) kit.txt(ctx, `${Math.abs(d)}°`, PIV.x + 146 * Math.sin(a), PIV.y + 146 * Math.cos(a), { size: 11, color: kit.COL.mute });
      }
      kit.line(ctx, PIV.x, PIV.y, PIV.x, PIV.y + l * PXM + 30, kit.COL.rule, 1, [4, 4]);
      const bx = PIV.x + l * PXM * Math.sin(th), by = PIV.y + l * PXM * Math.cos(th);
      kit.line(ctx, PIV.x, PIV.y, bx, by, kit.COL.line, 1.5);
      const r = 7 + 5 * Math.cbrt(m / 100);
      kit.circle(ctx, bx, by, r, '#8a8f99');
      kit.txt(ctx, `${c.n(m, 0)} ${c.t('г', 'g')}`, bx + r + 8, by, { size: 11, align: 'left', color: kit.COL.mute });
      // length label
      kit.txt(ctx, `l = ${c.n(l, 2)} ${c.t('м', 'm')}`, PIV.x - 130, PIV.y + 20, { size: 13, align: 'left' });
      // stopwatch
      const sx = 720, sy = 150;
      kit.circle(ctx, sx, sy, 78, '#fff', kit.COL.line, 3);
      kit.box(ctx, sx - 10, sy - 96, 20, 14, '#b9bec7');
      for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2; const r1 = k % 5 ? 70 : 64; kit.line(ctx, sx + r1 * Math.sin(a), sy - r1 * Math.cos(a), sx + 76 * Math.sin(a), sy - 76 * Math.cos(a), kit.COL.mute, 1); }
      const a = ((t % 60) / 60) * Math.PI * 2;
      kit.line(ctx, sx, sy, sx + 62 * Math.sin(a), sy - 62 * Math.cos(a), kit.COL.red, 2);
      kit.circle(ctx, sx, sy, 4, kit.COL.red, null);
      kit.txt(ctx, `${c.n(t, 2)} ${c.t('с', 's')}`, sx, sy + 34, { size: 18, weight: 600 });
      kit.txt(ctx, `${count} / 10 ${S.swings}`, sx, sy + 110, { size: 15 });
    }

    c.view3d(() => ({ l, m, th, t, count, running, ampDeg }));
    c.loop((dt) => {
      if (running) {
        const sub = 40, h = (dt * speed) / sub;
        for (let i = 0; i < sub && running; i++) {
          const [t2, o2] = step(th, om, l, h);
          if (om > 0 && o2 <= 0) {
            count++;
            if (count === 10) {
              const tt = t + h * (om / (om - o2));
              t = tt; running = false; th = t2; om = o2;
              table.add({ l, m, a: ampDeg, t: tt });
              pts.points.push([l, tt / 10]); chart.draw();
              c.msg.say(S.done(c.n(tt, 2), c.n(tt / 10, 3)));
              c.result({ l_m: l, m_g: m, alpha_deg: ampDeg, t10_s: tt, T_s: tt / 10 });
              sync();
              break;
            }
          }
          th = t2; om = o2; t += h;
        }
      }
      draw();
    });
    c.msg.say(S.ready);
    sync();
  },
});
