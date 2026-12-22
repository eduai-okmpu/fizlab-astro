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
      'Зондтың Жерге қатысты жылдамдығы датчиктер арасындағы ұшу уақыты бойынша табылады: $u = L/t$. Датчиктер арасы $L = 6·10^8 "м"$, жарық оны $2 "с"$-та жүреді, сондықтан $$u/c = {2 "с"}/t$$',
    ],
    steps: [
      'Кеменің жылдамдығын $v$ және зондтың кемеге қатысты жылдамдығын $u′$ орнатыңыз. Зондтың Жерге қатысты жылдамдығын классикалық $u = u′ + v$ және релятивистік формулалармен алдын ала есептеңіз.',
      '«Зондты ату» батырмасын басыңыз. Зонд 1-датчиктен өткенде секундомер іске қосылады, 2-датчиктен өткенде тоқтайды. Секундомердің көрсетуін $t$ оқып, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Кестеде өлшенген жылдамдық $u = L/t$ есептеліп, екі формуламен салыстырылады.',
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
      'The speed of the probe relative to Earth is found from its time of flight between the gates: $u = L/t$. The gates are $L = 6·10^8 "m"$ apart, which light covers in $2 "s"$, so $$u/c = {2 "s"}/t$$',
    ],
    steps: [
      'Set the speed $v$ of the ship and the speed $u′$ of the probe relative to the ship. Work out in advance the speed of the probe relative to Earth with the classical $u = u′ + v$ and the relativistic formula.',
      'Press "Fire the probe". The stopwatch starts when the probe passes gate 1 and stops when it passes gate 2. Read the stopwatch $t$ and enter it.',
      'Press "Record in the table". The table works out the measured speed $u = L/t$ and compares it with both formulas.',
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

const W = 900, H = 450, PX = 250, G1 = 260, G2 = G1 + GATES * PX, FIRE = 160, Y = 125, GROUND = 222, BX = 40, BP = 290;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ғарыш кемесі зонд атады, Жердегі екі датчик зондтың ұшу уақытын өлшейді', v: 'Кеменің жылдамдығы v/c', up: 'Зондтың кемеге қатысты жылдамдығы u′/c', t: 'Секундомер көрсетуі t', fire: 'Зондты ату', first: 'Алдымен зондты атып, секундомердің тоқтауын күтіңіз.', need: 'Секундомердің көрсетуін енгізіңіз.', ok: (u: string) => `Дұрыс! Өлшенген жылдамдық u = ${u}c.`, bad: (t: string) => `Секундомерді қайта оқыңыз: t = ${t} с.`, probe: 'зонд', light: 'жарық импульсі', classic: 'классикалық заң бойынша', timer: 'Секундомер', timerNote: '1-датчикте іске қосылады, 2-датчикте тоқтайды', gate: (k: number) => `${k}-датчик`, earth: 'Жер', dist: 'L = 6·10⁵ км (жарық 2 с-та жүреді)', ship: (v: string) => `кеме, v = ${v}c`, bars: { up: 'u′ (кемеге қатысты)', v: 'v (кеме)', cl: 'u′ + v (классикалық)', m: 'u = L/t (өлшеу)' }, col: { n: '№', v: 'v/c', up: 'u′/c', t: 't, с', m: 'u = L/t, c', rel: 'u (рел. формула), c', cl: 'u′ + v, c', ch: 'Тексеру' }, chart: 'Зонд жылдамдығының кеме жылдамдығына тәуелділігі', ax: ['v/c', 'u/c'], rel: 'релятивистік', cls: 'классикалық', meas: 'өлшеу' },
      { scene: 'A spaceship fires a probe; two gates on Earth time its flight', v: 'Speed of the ship v/c', up: 'Speed of the probe relative to the ship u′/c', t: 'Stopwatch reading t', fire: 'Fire the probe', first: 'Fire the probe and wait for the stopwatch to stop first.', need: 'Enter the stopwatch reading.', ok: (u: string) => `Correct! Measured speed u = ${u}c.`, bad: (t: string) => `Read the stopwatch again: t = ${t} s.`, probe: 'probe', light: 'light pulse', classic: 'by the classical law', timer: 'Stopwatch', timerNote: 'starts at gate 1, stops at gate 2', gate: (k: number) => `gate ${k}`, earth: 'Earth', dist: 'L = 6·10⁵ km (light takes 2 s)', ship: (v: string) => `ship, v = ${v}c`, bars: { up: 'u′ (relative to the ship)', v: 'v (ship)', cl: 'u′ + v (classical)', m: 'u = L/t (measured)' }, col: { n: 'No.', v: 'v/c', up: 'u′/c', t: 't, s', m: 'u = L/t, c', rel: 'u (rel. formula), c', cl: 'u′ + v, c', ch: 'Check' }, chart: 'Speed of the probe against the speed of the ship', ax: ['v/c', 'u/c'], rel: 'relativistic', cls: 'classical', meas: 'measured' },
    );
    const sec = c.t('с', 's');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let v = 0.6, up = 0.6, T = 0, run = false, done = false, t1 = -1, t2 = -1, measured = -1;
    const u = () => addRel(up, v);
    const reading = () => Number(flightTime(GATES, u()).toFixed(3));
    const reset = () => { T = 0; run = false; done = false; t1 = t2 = -1; measured = -1; tE.clear(); };
    const vS = c.slider({ label: S.v, unit: 'c', min: 0, max: 0.95, step: 0.01, value: v, digits: 2, onInput: (x) => { v = x; reset(); curves(); } });
    const uS = c.slider({ label: S.up, unit: 'c', min: 0.1, max: 1, step: 0.01, value: up, digits: 2, onInput: (x) => { up = x; reset(); curves(); } });
    const fireB = c.button(S.fire, () => { reset(); run = true; });
    const tE = c.entry({ label: S.t, unit: sec });
    type Row = { v: number; up: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.first); return; }
      const x = tE.read();
      if (x === null || x <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(x - reading()) <= 0.0006 + kit.slack(reading());
      table.add({ v, up, t: x, ok });
      const um = speedFrom(GATES, x);
      if (ok) { measured = um; meas.points.push([v, um]); meas.points.sort((p, q) => p[0] - q[0]); chart.draw(); }
      c.msg.say(ok ? S.ok(c.n(um, 3)) : S.bad(c.n(reading(), 3)));
      c.result({ v, u_prime: up, t_s: x, u_measured: Number(um.toFixed(4)) });
    }, 'pri');
    c.panel(c.group('', vS.el, uS.el, c.acts(fireB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.up, cell: (r) => c.n(r.up, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 3) },
      { head: S.col.m, cell: (r) => c.n(speedFrom(GATES, r.t), 3) },
      { head: S.col.rel, cell: (r) => c.n(addRel(r.up, r.v), 3) },
      { head: S.col.cl, cell: (r) => c.n(addClassic(r.up, r.v), 2) },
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

    /** A light gate standing on the ground: emitter on top, receiver below, a beam across the track. */
    const gate = (x: number, k: number, lit: boolean) => {
      kit.box(ctx, x + 14, 44, 6, GROUND - 44, D.metal, D.metalDark, 2);
      kit.box(ctx, x - 9, 44, 26, 14, '#3d4048', null, 3);
      kit.box(ctx, x - 9, GROUND - 30, 26, 14, '#3d4048', null, 3);
      kit.line(ctx, x, 58, x, GROUND - 30, lit ? 'rgba(214,69,53,0.3)' : 'rgba(214,69,53,0.85)', 1.6, [5, 3]);
      kit.circle(ctx, x + 17, 30, 7, lit ? '#ffd43b' : '#ced4da', D.line, 1);
      kit.txt(ctx, S.gate(k), x + 30, 30, { size: 11, color: D.mute, align: 'left' });
    };
    const bar = (i: number, val: number | null, label: string, col: string) => {
      const y = BP + 14 + i * 34;
      kit.txt(ctx, label, BX, y - 9, { size: 11, align: 'left', color: D.mute });
      if (val === null) { kit.txt(ctx, '?', BX + 6, y + 4, { size: 13, align: 'left', weight: 600 }); return; }
      kit.box(ctx, BX, y - 2, Math.min(val, 2.05) * 180, 12, col, null, 2);
      kit.txt(ctx, `${c.n(val, i === 3 ? 3 : 2)}c`, BX + Math.min(val, 2.05) * 180 + 6, y + 4, { size: 12, align: 'left', weight: 600 });
    };

    c.view3d(() => ({ v, up, T, run, done, u: u(), t1, t2 }));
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
      // space above, Earth below
      ctx.fillStyle = D.sky; ctx.fillRect(10, 10, 880, GROUND - 10);
      ctx.fillStyle = D.grass; ctx.fillRect(10, GROUND, 880, 40);
      kit.line(ctx, 10, GROUND, 890, GROUND, D.line, 1.5);
      kit.txt(ctx, S.earth, 22, GROUND + 14, { size: 12, weight: 600, align: 'left' });
      kit.arrow(ctx, G1, GROUND + 26, G2, GROUND + 26, D.ink, 1.2, 7); kit.arrow(ctx, G2, GROUND + 26, G1, GROUND + 26, D.ink, 1.2, 7);
      kit.txt(ctx, S.dist, (G1 + G2) / 2, GROUND + 14, { size: 12, bg: D.grass });
      gate(G1, 1, xp >= G1 && (run || done)); gate(G2, 2, xp >= G2 && (run || done));
      ctx.save(); ctx.beginPath(); ctx.rect(10, 10, 880, GROUND - 10); ctx.clip();
      ship(ctx, xs - 45, Y, 90, 30);
      kit.txt(ctx, S.ship(c.n(v, 2)), xs - 45, Y + 30, { size: 11, color: D.mute });
      if (run || done) {
        kit.circle(ctx, xl, Y - 50, 5, '#ffd43b', '#c78a00', 1); kit.txt(ctx, S.light, xl, Y - 64, { size: 11, color: '#a06a00' });
        ctx.globalAlpha = 0.35; kit.box(ctx, xc - 10, Y + 48, 20, 10, '#7048e8', null, 4); ctx.globalAlpha = 1;
        kit.txt(ctx, S.classic, xc, Y + 68, { size: 11, color: '#7048e8' });
        kit.box(ctx, xp - 10, Y - 5, 20, 10, D.red, D.ink, 4); kit.txt(ctx, S.probe, xp, Y - 18, { size: 11, color: D.red, weight: 600 });
      }
      ctx.restore();
      // stopwatch
      const shown = t2 >= 0 ? t2 - t1 : t1 >= 0 ? Math.max(0, T - t1) : 0;
      kit.box(ctx, 540, 292, 320, 120, '#eef0f3', D.line, 8);
      kit.box(ctx, 560, 306, 280, 56, '#1f2a1f', D.line, 4);
      kit.txt(ctx, `${c.n(shown, 3)} ${sec}`, 826, 335, { size: 30, weight: 700, color: '#8ef58e', align: 'right' });
      kit.txt(ctx, S.timer, 700, 380, { size: 13, weight: 600 });
      kit.txt(ctx, S.timerNote, 700, 398, { size: 11, color: D.mute });
      // speeds as bars, with the speed of light marked
      bar(0, up, S.bars.up, '#74c0fc'); bar(1, v, S.bars.v, '#adb5bd'); bar(2, addClassic(up, v), S.bars.cl, 'rgba(112,72,232,0.45)');
      bar(3, measured > 0 ? measured : null, S.bars.m, D.red);
      const cx = BX + 180;
      kit.line(ctx, cx, BP - 2, cx, BP + 132, D.orange, 1.5, [4, 3]); kit.txt(ctx, 'c', cx, BP - 10, { size: 12, weight: 700, color: D.orange });
    });
    c.msg.say(c.t('Жылдамдықтарды орнатып, зондты атыңыз да, секундомерді оқыңыз.', 'Set the speeds, fire the probe and read the stopwatch.'));
  },
});
