/** 7.10-1 Model of the Solar System: time how long each planet takes to go round the Sun and compare with its distance. */
import * as kit from '../../kit';
import { PLANETS, period, keplerRatio, angleAt, orbitalSpeed } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Күн жүйесінің моделінде планеталардың Күнді айналу периодын өлшеу және оның Күнге дейінгі қашықтыққа тәуелділігін анықтау.',
    equipment: ['Күн жүйесінің компьютерлік моделі', 'Секундомер (модельдегі жыл есептегіші)'],
    theory: [
      'Күн жүйесінде Күнді сегіз планета айналады. Жерден Күнге дейінгі орташа қашықтық — 1 астрономиялық бірлік: $1 "а.б." ≈ 150 "млн км"$.',
      'Планета Күннен неғұрлым алыс болса, оның айналу периоды $T$ соғұрлым ұзақ. Кеплердің үшінші заңы бойынша $T$ (жылмен) және $a$ (а.б.-мен) үшін: $${T^2}/{a^3} = 1$$',
      'Модельде орбиталар шеңбер ретінде алынған, планеталардың өлшемдері масштабқа сай емес.',
    ],
    steps: [
      'Планетаны таңдап, «Өлшеу» батырмасын басыңыз. Секундомер іске қосылады.',
      'Планета бір толық айналым жасағанда секундомер тоқтайды. Периодты $T$ жылмен оқыңыз.',
      'Кестедегі қашықтықты $a$ пайдаланып, $T^2/a^3$ қатынасын есептеп жазыңыз.',
      'Барлық планета үшін қайталаңыз. Алыс планеталар үшін «Сыртқы планеталар» көрінісін таңдап, жылдамдықты арттырыңыз.',
    ],
    questions: [
      'Планетаның айналу периоды Күнге дейінгі қашықтыққа қалай тәуелді?',
      'Барлық планета үшін $T^2/a^3$ қатынасы қандай болды?',
      'Неге Меркурий бір орбитада Жерден жылдамырақ қозғалады?',
    ],
  },
  en: {
    aim: 'To measure how long the planets take to go round the Sun in a model of the Solar System, and how this depends on their distance from the Sun.',
    equipment: ['A computer model of the Solar System', 'A stopwatch (the model’s year counter)'],
    theory: [
      'Eight planets go round the Sun. The mean distance from the Earth to the Sun is one astronomical unit: $1 "AU" ≈ 150 "million km"$.',
      'The further a planet is from the Sun, the longer its period $T$. Kepler’s third law says that for $T$ in years and $a$ in AU: $${T^2}/{a^3} = 1$$',
      'In the model the orbits are circles, and the sizes of the planets are not to scale.',
    ],
    steps: [
      'Choose a planet and press "Measure". The stopwatch starts.',
      'When the planet has gone round once, the stopwatch stops. Read the period $T$ in years.',
      'Using the distance $a$ from the table, work out $T^2/a^3$ and enter it.',
      'Repeat for every planet. For the far planets choose the "Outer planets" view and speed the model up.',
    ],
    questions: [
      'How does the period of a planet depend on its distance from the Sun?',
      'What did you find for $T^2/a^3$ for all the planets?',
      'Why does Mercury move along its orbit faster than the Earth?',
    ],
  },
};

const W = 900, H = 440, CX = 300, CY = 220;

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Күн жүйесінің моделі: Күн және оны айналатын планеталар', view: 'Көрініс', views: { inner: 'Ішкі планеталар', outer: 'Сыртқы планеталар' }, pl: 'Планета', sp: 'Жылдамдық', meas: 'Өлшеу', pause: 'Тоқтату', go: 'Жалғастыру', k: 'T²/a³', need: 'Алдымен планетаның бір айналымын өлшеп, T²/a³ мәнін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. T²/a³ = ${v}.`, names: { mercury: 'Меркурий', venus: 'Шолпан', earth: 'Жер', mars: 'Марс', jupiter: 'Юпитер', saturn: 'Сатурн' }, yr: 'жыл', au: 'а.б.', watch: 'Секундомер', lap: 'Бір айналым', col: { n: '№', p: 'Планета', a: 'a, а.б.', T: 'T, жыл', k: 'T²/a³', v: 'v, км/с', ch: 'Тексеру' }, chart: 'Айналу периодының қашықтыққа тәуелділігі', data: 'Күнге дейінгі қашықтық' },
      { scene: 'A model of the Solar System: the Sun and the planets going round it', view: 'View', views: { inner: 'Inner planets', outer: 'Outer planets' }, pl: 'Planet', sp: 'Speed', meas: 'Measure', pause: 'Pause', go: 'Continue', k: 'T²/a³', need: 'First time one orbit of the planet, then enter T²/a³.', ok: 'Correct!', bad: (v: string) => `Wrong. T²/a³ = ${v}.`, names: { mercury: 'Mercury', venus: 'Venus', earth: 'Earth', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn' }, yr: 'yr', au: 'AU', watch: 'Stopwatch', lap: 'One orbit', col: { n: 'No.', p: 'Planet', a: 'a, AU', T: 'T, yr', k: 'T²/a³', v: 'v, km/s', ch: 'Check' }, chart: 'Period against distance', data: 'Distance from the Sun' },
    );
    type Key = keyof typeof T.names;
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    const start = PLANETS.map(() => Math.random() * Math.PI * 2);
    let view: 'inner' | 'outer' = 'inner', pi = 3, speed = 0.5, t = 0, paused = false;
    let t0 = -1, lapT = 0, measured = false;
    const vSel = c.select<'inner' | 'outer'>({ label: T.view, options: (['inner', 'outer'] as const).map((v) => ({ value: v, text: T.views[v] })), value: 'inner', onChange: (v) => { view = v; } });
    const pSel = c.select<string>({ label: T.pl, options: PLANETS.map((p, i) => ({ value: String(i), text: T.names[p.key as Key] })), value: '3', onChange: (v) => { pi = Number(v); t0 = -1; measured = false; kE.clear(); if (pi >= 4 && view === 'inner') { view = 'outer'; vSel.el.querySelector('select')!.value = 'outer'; } } });
    const sS = c.slider({ label: T.sp, unit: c.t('жыл/с', 'yr/s'), min: 0.1, max: 4, step: 0.1, value: speed, onInput: (v) => { speed = v; } });
    const mB = c.button(T.meas, () => { t0 = t; measured = false; lapT = 0; kE.clear(); paused = false; pB.textContent = T.pause; });
    const pB = c.button(T.pause, () => { paused = !paused; pB.textContent = paused ? T.go : T.pause; });
    const kE = c.entry({ label: T.k });
    type Row = { p: number; T: number; k: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = kE.read();
      if (a === null || !measured) { c.msg.say(T.need); return; }
      const P = PLANETS[pi], k = keplerRatio(lapT, P.a), ok = Math.abs(a - k) <= 0.03 + kit.slack(k);
      table.add({ p: pi, T: lapT, k: a, ok });
      pts.points.push([P.a, lapT]); pts.points.sort((x, y) => x[0] - y[0]); chart.draw();
      c.msg.say(ok ? T.ok : T.bad(c.n(k, 2)));
      c.result({ planet: P.key, a: P.a, T: lapT, ratio: a });
    }, 'pri');
    c.panel(c.group('', vSel.el, pSel.el, sS.el), c.group('', c.acts(mB, pB)), c.group('', kE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.p, cell: (r) => T.names[PLANETS[r.p].key as Key] },
      { head: T.col.a, cell: (r) => c.n(PLANETS[r.p].a, 3) },
      { head: T.col.T, cell: (r) => c.n(r.T, 2) },
      { head: T.col.k, cell: (r) => c.n(r.k, 2) },
      { head: T.col.v, cell: (r) => c.n(orbitalSpeed(PLANETS[r.p].a), 1) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('a, а.б.', 'a, AU'), yLabel: c.t('T, жыл', 'T, yr'), x: [0, 10], y: [0, 30], legend: true });
    const pts = chart.add({ name: c.t('Өлшеулер', 'Measurements'), color: '#2f6fdf', points: [], dots: true });
    const curve: [number, number][] = []; for (let a = 0; a <= 9.66; a += 0.1) curve.push([a, period(a)]);
    chart.add({ name: 'T² = a³', color: '#adb5bd', points: curve, dash: [5, 4] });
    chart.draw();
    const stars = Array.from({ length: 70 }, () => [Math.random() * 600, Math.random() * H, Math.random() * 1.2 + 0.3]);

    c.view3d(() => ({ view, pi, t, start, name: T.names[PLANETS[pi].key as keyof typeof T.names], watch: t0 < 0 ? 0 : measured ? lapT : t - t0, on: t0 >= 0, measured, t0 }));
    c.loop((dt) => {
      if (!paused) t += speed * dt;
      const P = PLANETS[pi], Tp = period(P.a);
      if (t0 >= 0 && !measured && t - t0 >= Tp) { measured = true; lapT = Tp; }
      const watch = t0 < 0 ? 0 : measured ? lapT : t - t0;
      const scale = view === 'inner' ? 120 : 19.5;
      st.begin();
      kit.box(ctx, 0, 0, 600, H, '#0e1424', null, 0);
      for (const [x, y, r] of stars) kit.circle(ctx, x, y, r, '#cfd8ea', null);
      PLANETS.forEach((p, i) => {
        const R = p.a * scale;
        if (R > 260) return;
        ctx.strokeStyle = i === pi ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.stroke();
        const a = angleAt(p.a, t, start[i]), x = CX + R * Math.cos(a), y = CY - R * Math.sin(a);
        kit.circle(ctx, x, y, view === 'outer' && i < 4 ? 2 : p.r, p.color, null);
        if (!(view === 'outer' && i < 4)) kit.txt(ctx, T.names[p.key as Key], x + p.r + 4, y - p.r - 4, { size: 11, color: '#e9ecef', align: 'left' });
      });
      if (t0 >= 0) {
        const a0 = angleAt(P.a, t0, start[pi]), R = P.a * scale;
        kit.line(ctx, CX, CY, CX + (R + 16) * Math.cos(a0), CY - (R + 16) * Math.sin(a0), '#ffd43b', 1.2, [4, 3]);
      }
      kit.circle(ctx, CX, CY, view === 'inner' ? 14 : 8, '#ffcc33', null);
      // stopwatch and data
      kit.box(ctx, 630, 20, 250, 92, '#212529', null, 10);
      kit.txt(ctx, `${T.watch}: ${T.names[P.key as Key]}`, 755, 40, { size: 12, color: '#adb5bd' });
      kit.txt(ctx, `${c.n(watch, 2)} ${T.yr}`, 755, 78, { size: 28, color: measured ? '#ffd43b' : '#69db7c', weight: 700 });
      if (measured) kit.txt(ctx, T.lap, 755, 102, { size: 11, color: '#ffd43b' });
      kit.txt(ctx, `${c.t('Модель уақыты', 'Model time')}: ${c.n(t, 1)} ${T.yr}`, 755, 132, { size: 12, color: D.mute });
      kit.txt(ctx, T.data, 755, 168, { size: 12, weight: 600 });
      PLANETS.forEach((p, i) => {
        const y = 192 + i * 22;
        kit.circle(ctx, 650, y, 5, p.color, null);
        kit.txt(ctx, T.names[p.key as Key], 664, y, { size: 12, align: 'left', weight: i === pi ? 700 : 400 });
        kit.txt(ctx, `a = ${c.n(p.a, 3)} ${T.au}`, 870, y, { size: 12, align: 'right', weight: i === pi ? 700 : 400 });
      });
    });
    c.msg.say(c.t('Планетаны таңдап, «Өлшеу» батырмасын басыңыз.', 'Choose a planet and press "Measure".'));
  },
});
