/** 7.3-3 Finding the average speed of a cyclist on a route with three parts. */
import * as kit from '../../kit';
import { averageSpeed, meanOfSpeeds, legTime, totalDistance, totalTime, where, type Leg } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бірқалыпсыз қозғалыстағы дененің орташа жылдамдығын анықтау және оны жылдамдықтардың арифметикалық ортасымен салыстыру.',
    equipment: ['Үш бөліктен тұратын жол: өрге, түзу, еңіске', 'Велосипедші', 'Секундомер'],
    theory: [
      'Орташа жылдамдық — бүкіл жолдың бүкіл уақытқа қатынасы: $$v_"орт" = {s_1 + s_2 + s_3}/{t_1 + t_2 + t_3}$$',
      'Әр бөліктің уақыты: $t = s/v$. Жалпы жағдайда орташа жылдамдық жылдамдықтардың арифметикалық ортасына тең емес.',
    ],
    steps: [
      'Әр бөліктің ұзындығын және ондағы жылдамдықты таңдаңыз.',
      '«Бастау» батырмасын басыңыз. Әр бөліктің уақыты кестеге жазылады.',
      'Орташа жылдамдықты есептеп, жазыңыз да, тексеріңіз.',
      'Нәтижені жылдамдықтардың арифметикалық ортасымен салыстырыңыз. Бөліктердің ұзындықтарын тең етіп қайталаңыз.',
    ],
    questions: [
      'Орташа жылдамдық неге жылдамдықтардың арифметикалық ортасынан кіші шықты?',
      'Велосипедші қай бөлікте көп уақыт жұмсады?',
      'Қандай жағдайда орташа жылдамдық арифметикалық ортаға тең болады?',
    ],
  },
  en: {
    aim: 'To find the average speed of a body in non-uniform motion and compare it with the plain mean of the speeds.',
    equipment: ['A route of three parts: uphill, flat, downhill', 'A cyclist', 'A stopwatch'],
    theory: [
      'Average speed is the whole distance divided by the whole time: $$v_"av" = {s_1 + s_2 + s_3}/{t_1 + t_2 + t_3}$$',
      'The time for each part is $t = s/v$. In general the average speed is not the plain mean of the speeds.',
    ],
    steps: [
      'Choose the length of each part and the speed on it.',
      'Press "Start". The time for each part goes into the table.',
      'Work out the average speed, enter it and check it.',
      'Compare it with the plain mean of the three speeds. Repeat with equal lengths.',
    ],
    questions: [
      'Why was the average speed less than the mean of the speeds?',
      'On which part did the cyclist spend the most time?',
      'When is the average speed equal to the mean of the speeds?',
    ],
  },
};

const W = 900, H = 300;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Өрге, түзу және еңіс бөліктері бар жолдағы велосипедші', up: 'өрге', flat: 'түзу', down: 'еңіске', len: 'ұзындығы', sp: 'жылдамдығы', vav: 'Орташа жылдамдық', check: 'Тексеру', need: 'Алдымен жолды жүріп өтіңіз, сосын жауапты жазыңыз.', ok: (v: string, m: string) => `Дұрыс: v орт = ${v} м/с. Жылдамдықтардың арифметикалық ортасы ${m} м/с — бұл басқа сан.`, bad: (v: string) => `Қате. Бүкіл жолды бүкіл уақытқа бөліңіз: ${v} м/с.`, col: { n: 'Бөлік', s: 's, м', v: 'v, м/с', t: 't, с' }, total: 'Барлығы', fin: 'Мәре! Енді орташа жылдамдықты есептеңіз.' },
      { scene: 'A cyclist on a route with an uphill, a flat and a downhill part', up: 'uphill', flat: 'flat', down: 'downhill', len: 'length', sp: 'speed', vav: 'Average speed', check: 'Check', need: 'Ride the route first, then enter your answer.', ok: (v: string, m: string) => `Correct: v av = ${v} m/s. The plain mean of the speeds is ${m} m/s, a different number.`, bad: (v: string) => `Wrong. Divide the whole distance by the whole time: ${v} m/s.`, col: { n: 'Part', s: 's, m', v: 'v, m/s', t: 't, s' }, total: 'Total', fin: 'Finish! Now work out the average speed.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const legs: Leg[] = [{ s: 300, v: 3 }, { s: 300, v: 6 }, { s: 300, v: 10 }];
    const names = [S.up, S.flat, S.down];
    let t = 0, running = false, done = false;
    const sliders = legs.flatMap((l, i) => [
      c.slider({ label: `${names[i]}: ${S.len} s${i + 1}`, unit: c.t('м', 'm'), min: 100, max: 600, step: 50, value: l.s, onInput: (a) => { l.s = a; reset(); } }),
      c.slider({ label: `${names[i]}: ${S.sp} v${i + 1}`, unit: c.t('м/с', 'm/s'), min: 1, max: 12, step: 1, value: l.v, onInput: (a) => { l.v = a; reset(); } }),
    ]);
    function reset() { t = 0; done = false; }
    const goB = c.button(c.w.start, () => { reset(); running = true; table.rows.length = 0; sync(); }, 'pri');
    const vE = c.entry({ label: S.vav, unit: c.t('м/с', 'm/s') });
    const chB = c.button(S.check, () => {
      const a = vE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const r = averageSpeed(legs);
      c.msg.say(Math.abs(a - r) <= 0.05 + kit.slack(r) ? S.ok(c.n(r, 2), c.n(meanOfSpeeds(legs), 2)) : S.bad(c.n(r, 2)));
      c.result({ v_av: a });
    });
    c.panel(c.group('', ...sliders.slice(0, 3).map((x) => x.el)), c.group('', ...sliders.slice(3).map((x) => x.el), c.acts(goB)), c.group('', vE.el, c.acts(chB)));
    type Row = { name: string; s: number; v: number | null; t: number };
    const table = c.table<Row>([
      { head: S.col.n, cell: (r) => r.name },
      { head: S.col.s, cell: (r) => c.n(r.s, 0) },
      { head: S.col.v, cell: (r) => (r.v === null ? '—' : c.n(r.v, 0)) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
    ]);
    function sync() { for (const s of sliders) s.setDisabled(running); goB.disabled = running; }

    // route: polyline uphill → flat → downhill, drawn proportional to lengths
    const geom = () => {
      const L = totalDistance(legs), x0 = 50, wTot = W - 100, base = 250;
      const pts: [number, number][] = [[x0, base]];
      const rise = [-90, 0, 90];
      let X = x0, Yv = base;
      for (let i = 0; i < 3; i++) { X += (legs[i].s / L) * wTot; Yv += rise[i]; pts.push([X, Yv]); }
      return pts;
    };
    const speedFactor = 25; // animation runs 25× faster than real time
    let shown = 0;
    c.view3d(() => ({ legs, names, t: Math.min(t, totalTime(legs)), running, done }));
    c.loop((dt) => {
      if (running) {
        t += dt * speedFactor;
        const T = totalTime(legs);
        const w = where(legs, Math.min(t, T));
        while (shown < 3 && (w.i > shown || t >= T)) {
          table.add({ name: `${shown + 1}. ${names[shown]}`, s: legs[shown].s, v: legs[shown].v, t: legTime(legs[shown]) });
          shown++;
        }
        if (t >= T) { t = T; running = false; done = true; table.add({ name: S.total, s: totalDistance(legs), v: null, t: T }); sync(); c.msg.say(S.fin); }
      } else if (!done) shown = 0;
      st.begin();
      const pts = geom();
      ctx.fillStyle = '#eef3e8'; ctx.beginPath(); ctx.moveTo(pts[0][0], H - 10); for (const p of pts) ctx.lineTo(p[0], p[1]); ctx.lineTo(pts[3][0], H - 10); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 3; i++) {
        kit.line(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], '#495057', 4);
        const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
        kit.txt(ctx, `${names[i]}: ${legs[i].s} ${c.t('м', 'm')}, ${legs[i].v} ${c.t('м/с', 'm/s')}`, mx, my + 26, { size: 12, color: D.mute, bg: '#fff' });
      }
      // cyclist
      const w = where(legs, Math.min(t, totalTime(legs)));
      const seg = w.i, before = legs.slice(0, seg).reduce((a, l) => a + l.s, 0);
      const f = Math.min(1, (w.d - before) / legs[seg].s);
      const px = kit.lerp(pts[seg][0], pts[seg + 1][0], f), py = kit.lerp(pts[seg][1], pts[seg + 1][1], f);
      const ang = Math.atan2(pts[seg + 1][1] - pts[seg][1], pts[seg + 1][0] - pts[seg][0]);
      ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
      const wheelA = (w.d / 0.35) % (Math.PI * 2);
      for (const wx of [-12, 12]) { ctx.strokeStyle = '#212529'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(wx, -9, 9, 0, Math.PI * 2); ctx.stroke(); kit.line(ctx, wx, -9, wx + 8 * Math.cos(wheelA), -9 + 8 * Math.sin(wheelA), '#212529', 1); }
      kit.line(ctx, -12, -9, 0, -20, D.ac, 2.5); kit.line(ctx, 0, -20, 12, -9, D.ac, 2.5); kit.line(ctx, 0, -20, -2, -36, '#e8590c', 3);
      kit.circle(ctx, -1, -42, 5, '#ffd8a8', '#a4400a', 1);
      ctx.restore();
      kit.txt(ctx, `t = ${c.n(t, 0)} ${c.t('с', 's')}`, W - 20, 24, { align: 'right', size: 16, weight: 600 });
      kit.txt(ctx, `s = ${c.n(w.d, 0)} ${c.t('м', 'm')}`, W - 20, 46, { align: 'right', size: 13, color: D.mute });
    });
    c.msg.say(c.t('Бөліктерді баптап, «Бастау» батырмасын басыңыз.', 'Set up the parts and press "Start".'));
  },
});
