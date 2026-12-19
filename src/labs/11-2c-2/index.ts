/** 11.2C-2 Relativistic velocity addition: a ship fires a probe forward; two gates on Earth time it; the student's u from the formula is checked against u = L/t. */
import * as kit from '../../kit';
import { GATES, addRel, addClassic, flightTime, speedFrom } from './physics';
import { ship } from '../_lib/M-wave';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарық жылдамдығына жақын жылдамдықтарды қосудың релятивистік заңын тексеру және оны классикалық заңмен салыстыру.',
    equipment: ['Жерге қатысты $v$ жылдамдықпен ұшатын ғарыш кемесі', 'Кемеден алға $u′$ жылдамдықпен атылатын зонд', 'Жердегі екі датчик (арақашықтығы $L = 6·10^5$ км, жарық бұл жолды $2$ с-та жүреді) және электрондық секундомер'],
    theory: [
      'Классикалық механикада жылдамдықтар жай қосылады: кеме Жерге қатысты $v$ жылдамдықпен қозғалып, одан алға қарай кемеге қатысты $u′$ жылдамдықпен зонд атылса, зондтың Жерге қатысты жылдамдығы $u = u′ + v$. Бұл заң бойынша жылдамдық жарық жылдамдығынан асып кетер еді.',
      'Салыстырмалылық теориясында жылдамдықтарды қосудың релятивистік заңы орындалады: $$u = {u′ + v}/{1 + {u′ v}/{c^2}}$$',
      'Егер $u′$ пен $v$ жарық жылдамдығынан әлдеқайда аз болса, бөлгіш $1$-ге жуық, сондықтан релятивистік заң классикалық заңға айналады. Егер $u′ = c$ болса, $u = c$: жарық жылдамдығы барлық инерциялық санақ жүйелерінде бірдей. Ешбір дененің жылдамдығы $c$-дан аспайды.',
      'Зондтың Жерге қатысты жылдамдығы датчиктер арасындағы ұшу уақыты бойынша табылады: $u = L/t$.',
    ],
    steps: [
      'Кеменің жылдамдығын $v$ және зондтың кемеге қатысты жылдамдығын $u′$ орнатыңыз.',
      'Релятивистік формула бойынша зондтың Жерге қатысты жылдамдығын $u$ есептеп, $c$-ның үлесімен (мысалы, $0,85$) енгізіңіз.',
      '«Зондты ату» батырмасын басыңыз. Секундомер зондтың датчиктер арасындағы ұшу уақытын $t$ өлшейді. Нәтижені кестеге жазыңыз: кестеде $u = L/t$ есептеліп, сіздің есебіңізбен салыстырылады.',
      'Әртүрлі $v$ және $u′$ үшін кемінде 5 рет өлшеңіз, $u′ = c$ (жарық) жағдайын да тексеріңіз. Графикте өлшеулерді классикалық және релятивистік сызықтармен салыстырыңыз.',
    ],
    questions: [
      'Қандай жылдамдықтарда классикалық және релятивистік заңдар іс жүзінде бірдей нәтиже береді?',
      'Кеме $0,9c$ жылдамдықпен ұшып, алға $0,9c$ жылдамдықпен зонд атса, зондтың Жерге қатысты жылдамдығы қандай?',
      'Кемеден алға жіберілген жарық сигналының Жерге қатысты жылдамдығы неге тең? Неге?',
      'Неліктен $u$ жылдамдығы ешқашан $c$-дан аспайды?',
    ],
  },
  en: {
    aim: 'To test the relativistic law of velocity addition for speeds close to the speed of light and to compare it with the classical law.',
    equipment: ['A spaceship flying at speed $v$ relative to Earth', 'A probe fired forward from the ship at speed $u′$', 'Two gates on Earth ($L = 6·10^5$ km apart, which light covers in $2$ s) and an electronic stopwatch'],
    theory: [
      'In classical mechanics speeds simply add up: if a ship moves at $v$ relative to Earth and fires a probe forward at $u′$ relative to the ship, the speed of the probe relative to Earth is $u = u′ + v$. By this law a speed could be larger than the speed of light.',
      'In the theory of relativity the relativistic law of velocity addition holds: $$u = {u′ + v}/{1 + {u′ v}/{c^2}}$$',
      'If $u′$ and $v$ are much smaller than the speed of light, the denominator is close to $1$ and the relativistic law turns into the classical one. If $u′ = c$, then $u = c$: the speed of light is the same in all inertial frames. No body moves faster than $c$.',
      'The speed of the probe relative to Earth is found from its time of flight between the gates: $u = L/t$.',
    ],
    steps: [
      'Set the speed $v$ of the ship and the speed $u′$ of the probe relative to the ship.',
      'Work out the speed $u$ of the probe relative to Earth with the relativistic formula and enter it as a fraction of $c$ (for example $0.85$).',
      'Press "Fire the probe". The stopwatch measures the time $t$ the probe takes between the gates. Record the result: the table works out $u = L/t$ and compares it with your calculation.',
      'Measure at least 5 times for different $v$ and $u′$, and try $u′ = c$ (light) too. Compare the measurements with the classical and relativistic lines on the graph.',
    ],
    questions: [
      'At what speeds do the classical and relativistic laws give practically the same result?',
      'A ship flying at $0.9c$ fires a probe forward at $0.9c$. What is the speed of the probe relative to Earth?',
      'What is the speed relative to Earth of a light signal sent forward from the ship? Why?',
      'Why can $u$ never be larger than $c$?',
    ],
  },
};

const W = 900, H = 450, PX = 250, G1 = 260, G2 = G1 + GATES * PX, FIRE = 160, Y = 150, BX = 40, BP = 280;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ғарыш кемесі зонд атады, Жердегі екі датчик зондтың ұшу уақытын өлшейді', v: 'Кеменің жылдамдығы v/c', up: 'Зондтың кемеге қатысты жылдамдығы u′/c', u: 'Сіздің есебіңіз: u/c', fire: 'Зондты ату', first: 'Алдымен зондты атып, секундомердің тоқтауын күтіңіз.', need: 'Формула бойынша есептелген u-ды c үлесімен жазыңыз (мысалы, 0,85).', ok: (u: string) => `Дұрыс! Өлшенген u = ${u}c.`, bad: (u: string) => `Есепте қате бар. Өлшенген u = ${u}c.`, probe: 'зонд', light: 'жарық', classic: 'классикалық заң бойынша', timer: 'Секундомер', gate: 'датчик', bars: { up: 'u′ (кемеге қатысты)', v: 'v (кеме)', cl: 'u′ + v', rel: 'u (релятивистік)' }, col: { n: '№', v: 'v/c', up: 'u′/c', cl: 'u′ + v', calc: 'u (есеп)', t: 't, с', m: 'u = L/t', ch: 'Тексеру' }, chart: 'Зонд жылдамдығының кеме жылдамдығына тәуелділігі', ax: ['v/c', 'u/c'], rel: 'релятивистік', cls: 'классикалық', meas: 'өлшеу' },
      { scene: 'A spaceship fires a probe; two gates on Earth time its flight', v: 'Speed of the ship v/c', up: 'Speed of the probe relative to the ship u′/c', u: 'Your calculation: u/c', fire: 'Fire the probe', first: 'Fire the probe and wait for the stopwatch to stop first.', need: 'Enter u from the formula as a fraction of c (for example 0.85).', ok: (u: string) => `Correct! Measured u = ${u}c.`, bad: (u: string) => `Your calculation is off. Measured u = ${u}c.`, probe: 'probe', light: 'light', classic: 'by the classical law', timer: 'Stopwatch', gate: 'gate', bars: { up: 'u′ (relative to the ship)', v: 'v (ship)', cl: 'u′ + v', rel: 'u (relativistic)' }, col: { n: 'No.', v: 'v/c', up: 'u′/c', cl: 'u′ + v', calc: 'u (calc.)', t: 't, s', m: 'u = L/t', ch: 'Check' }, chart: 'Speed of the probe against the speed of the ship', ax: ['v/c', 'u/c'], rel: 'relativistic', cls: 'classical', meas: 'measured' },
    );
    const sec = c.t('с', 's');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let v = 0.6, up = 0.6, T = 0, run = false, done = false, t1 = -1, t2 = -1;
    const u = () => addRel(up, v);
    const reset = () => { T = 0; run = false; done = false; t1 = t2 = -1; };
    const vS = c.slider({ label: S.v, unit: 'c', min: 0, max: 0.95, step: 0.01, value: v, digits: 2, onInput: (x) => { v = x; reset(); curves(); } });
    const uS = c.slider({ label: S.up, unit: 'c', min: 0.1, max: 1, step: 0.01, value: up, digits: 2, onInput: (x) => { up = x; reset(); curves(); } });
    const fireB = c.button(S.fire, () => { reset(); run = true; });
    const uE = c.entry({ label: S.u, unit: 'c' });
    type Row = { v: number; up: number; calc: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.first); return; }
      const x = uE.read();
      if (x === null || x <= 0 || x > 2) { c.msg.say(S.need); return; }
      const t = flightTime(GATES, u()), um = speedFrom(GATES, Number(t.toFixed(3)));
      const ok = Math.abs(x - um) <= 0.005 + 1e-9;
      table.add({ v, up, calc: x, t, ok });
      meas.points.push([v, um]); meas.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(um, 3)) : S.bad(c.n(um, 3)));
      c.result({ v, u_prime: up, u_calc: x, t_s: Number(t.toFixed(3)), u_measured: Number(um.toFixed(4)) });
    }, 'pri');
    c.panel(c.group('', vS.el, uS.el, c.acts(fireB)), c.group('', uE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.up, cell: (r) => c.n(r.up, 2) },
      { head: S.col.cl, cell: (r) => c.n(addClassic(r.up, r.v), 2) },
      { head: S.col.calc, cell: (r) => c.n(r.calc, 3) },
      { head: S.col.t, cell: (r) => c.n(r.t, 3) },
      { head: S.col.m, cell: (r) => c.n(speedFrom(GATES, Number(r.t.toFixed(3))), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 1], y: [0, 2], legend: true });
    const cls = chart.add({ name: S.cls, color: '#adb5bd', points: [], dash: [6, 4] });
    const rel = chart.add({ name: S.rel, color: D.ac, points: [] });
    const meas = chart.add({ name: S.meas, color: D.red, points: [], dots: true });
    chart.add({ name: 'c', color: D.orange, points: [[0, 1], [1, 1]], dash: [2, 3] });
    function curves() {
      cls.points = [[0, up], [1, up + 1]];
      rel.points = Array.from({ length: 41 }, (_, i) => [i / 40, addRel(up, i / 40)] as [number, number]);
      chart.draw();
    }
    curves();

    const gate = (x: number, lit: boolean) => {
      kit.box(ctx, x - 4, 60, 8, 180, D.metal, D.metalDark, 2);
      kit.circle(ctx, x, 50, 7, lit ? '#ffd43b' : '#ced4da', D.line, 1);
      kit.txt(ctx, S.gate, x, 252, { size: 11, color: D.mute });
    };
    const bar = (i: number, val: number | null, label: string, col: string) => {
      const y = BP + 18 + i * 34;
      kit.txt(ctx, label, BX, y - 9, { size: 11, align: 'left', color: D.mute });
      if (val === null) { kit.txt(ctx, '?', BX + 6, y + 4, { size: 13, align: 'left', weight: 600 }); return; }
      kit.box(ctx, BX, y - 2, Math.min(val, 2.05) * 180, 12, col, null, 2);
      kit.txt(ctx, `${c.n(val, 2)}c`, BX + Math.min(val, 2.05) * 180 + 6, y + 4, { size: 12, align: 'left', weight: 600 });
    };

    c.loop((dt) => {
      st.begin();
      const ur = u(), tf = flightTime(GATES, ur), k = Math.max(1, (G2 - FIRE + 80) / PX / ur / 3);
      if (run) {
        T += dt * k;
        const xp = FIRE + ur * PX * T;
        if (t1 < 0 && xp >= G1) t1 = (G1 - FIRE) / (ur * PX);
        if (xp >= G2 + 60) { run = false; done = true; }
      }
      const xp = FIRE + ur * PX * T, xs = FIRE + v * PX * T, xl = FIRE + PX * T, xc = FIRE + addClassic(up, v) * PX * T;
      if (t1 >= 0 && t2 < 0 && xp >= G2) t2 = t1 + tf;
      ctx.fillStyle = D.sky; ctx.fillRect(10, 10, 880, 255);
      gate(G1, xp >= G1); gate(G2, xp >= G2);
      ctx.save(); ctx.beginPath(); ctx.rect(10, 10, 880, 255); ctx.clip();
      ship(ctx, xs - 45, Y, 90, 30);
      if (run || done) {
        kit.circle(ctx, xl, Y - 45, 5, '#ffd43b', '#c78a00', 1); kit.txt(ctx, S.light, xl, Y - 60, { size: 11, color: '#a06a00' });
        ctx.globalAlpha = 0.35; kit.box(ctx, xc - 10, Y + 38, 20, 10, '#7048e8', null, 4); ctx.globalAlpha = 1;
        kit.txt(ctx, S.classic, xc, Y + 60, { size: 11, color: '#7048e8' });
        kit.box(ctx, xp - 10, Y - 5, 20, 10, D.red, D.ink, 4); kit.txt(ctx, S.probe, xp, Y - 18, { size: 11, color: D.red });
      }
      ctx.restore();
      // stopwatch at the gates
      const shown = t2 >= 0 ? t2 - t1 : t1 >= 0 ? Math.max(0, T - t1) : 0;
      kit.box(ctx, 640, 290, 230, 50, '#1f2a1f', D.line, 4);
      kit.txt(ctx, `${c.n(shown, 3)} ${sec}`, 858, 316, { size: 24, weight: 700, color: '#8ef58e', align: 'right' });
      kit.txt(ctx, `${S.timer} (L = 6·10⁵ ${c.t('км', 'km')})`, 755, 356, { size: 12, color: D.mute });
      bar(0, up, S.bars.up, '#74c0fc'); bar(1, v, S.bars.v, '#adb5bd'); bar(2, addClassic(up, v), S.bars.cl, 'rgba(112,72,232,0.45)');
      bar(3, done ? ur : null, S.bars.rel, D.red);
      const cx = BX + 180;
      kit.line(ctx, cx, BP, cx, BP + 140, D.orange, 1.5, [4, 3]); kit.txt(ctx, 'c', cx, BP - 6, { size: 12, weight: 700, color: D.orange });
    });
    c.msg.say(c.t('Жылдамдықтарды орнатып, u-ды формуламен есептеңіз де, зондты атыңыз.', 'Set the speeds, work out u with the formula and fire the probe.'));
  },
});
