/** 7.10-4 Geocentric and heliocentric models: watch an outer planet's loop seen from the Earth and time its backward motion. */
import * as kit from '../../kit';
import { PLANETS, OPPOSITION, period, positions, longitude, retrogradeDays } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әлемнің геоцентрлік және гелиоцентрлік жүйелерін салыстыру: планеталардың аспандағы ілмек тәрізді қозғалысын екі модельде бақылау және оның ұзақтығын өлшеу.',
    equipment: ['Күн жүйесінің компьютерлік моделі', 'Аспандағы жұлдыздар белдеуі', 'Күн есептегіш'],
    theory: [
      'Геоцентрлік жүйе (Птолемей): Жер — Әлемнің орталығы, Күн мен планеталар Жерді айналады. Планеталардың кейде кері қозғалып, ілмек жасауын түсіндіру үшін күрделі эпициклдер ойлап табылған.',
      'Гелиоцентрлік жүйе (Коперник): Күн — орталықта, Жер мен басқа планеталар Күнді айналады. Жер сыртқы планетаны басып озғанда, ол жұлдыздар аясында кері қозғалып бара жатқандай көрінеді.',
      'Екі модель аспанда бірдей көріністі береді, бірақ гелиоцентрлік жүйе оны қарапайым түсіндіреді.',
    ],
    steps: [
      'Планетаны таңдап, «Ойнату» батырмасын басыңыз. Гелиоцентрлік көріністе Жер мен планетаның қозғалысын бақылаңыз.',
      'Геоцентрлік көрініске ауысыңыз: планета Жерді айнала ілмек жасайды.',
      'Жұлдыздар белдеуін бақылап, планета кері қозғала бастаған және қайта тура қозғала бастаған күндерді жазып алыңыз. Кері қозғалыс ұзақтығын тәулікпен есептеңіз.',
      'Басқа планеталармен қайталаңыз.',
    ],
    questions: [
      'Неліктен сыртқы планеталар кейде аспанда кері қозғалады?',
      'Қай планетаның кері қозғалысы ұзағырақ? Неге?',
      'Неліктен гелиоцентрлік жүйе қарапайым әрі дәлірек?',
    ],
  },
  en: {
    aim: 'To compare the geocentric and heliocentric models: watch the looping motion of the planets in both models and measure how long it lasts.',
    equipment: ['A computer model of the Solar System', 'A strip of background stars', 'A day counter'],
    theory: [
      'Geocentric model (Ptolemy): the Earth is at the centre, and the Sun and planets go round it. Complicated epicycles were invented to explain why the planets sometimes move backward and make loops.',
      'Heliocentric model (Copernicus): the Sun is at the centre, and the Earth and the other planets go round it. When the Earth overtakes an outer planet, the planet seems to move backward against the stars.',
      'Both models give the same view of the sky, but the heliocentric model explains it simply.',
    ],
    steps: [
      'Choose a planet and press "Play". In the heliocentric view, watch how the Earth and the planet move.',
      'Switch to the geocentric view: the planet makes loops around the Earth.',
      'Watch the strip of stars and note the days when the planet starts moving backward and when it moves forward again. Work out how many days the backward motion lasts.',
      'Repeat for the other planets.',
    ],
    questions: [
      'Why do the outer planets sometimes move backward in the sky?',
      'Which planet moves backward for longer? Why?',
      'Why is the heliocentric model simpler and more accurate?',
    ],
  },
};

const W = 900, H = 460, CX = 230, CY = 195;
const RANGE = [[-60, 420], [-25, 70], [-15, 35]] as const;

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Жер мен сыртқы планета: гелиоцентрлік және геоцентрлік көрініс, жұлдыздар белдеуі', pl: 'Планета', names: { mars: 'Марс', jupiter: 'Юпитер', saturn: 'Сатурн' }, view: 'Модель', views: { helio: 'Гелиоцентрлік (Күн ортада)', geo: 'Геоцентрлік (Жер ортада)' }, sp: 'Жылдамдық', play: 'Ойнату', pause: 'Тоқтату', reset: 'Басынан', mark: 'Белгі қою', D: 'Кері қозғалыс ұзақтығы', need: 'Алдымен кері қозғалыстың ұзақтығын өлшеп жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Кері қозғалыс ≈ ${v} тәулік.`, fwd: 'тура қозғалыс', back: 'кері қозғалыс', days: 'тәулік', sun: 'Күн', earth: 'Жер', stars: 'Жұлдыздар аясы (Жерден көрініс)', col: { n: '№', p: 'Планета', a: 'a, а.б.', T: 'T, жыл', d: 'Кері қозғалыс, тәулік', ch: 'Тексеру' }, chart: 'Планетаның аспандағы бағыты' },
      { scene: 'The Earth and an outer planet: heliocentric and geocentric views and a strip of stars', pl: 'Planet', names: { mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn' }, view: 'Model', views: { helio: 'Heliocentric (Sun at the centre)', geo: 'Geocentric (Earth at the centre)' }, sp: 'Speed', play: 'Play', pause: 'Pause', reset: 'Restart', mark: 'Mark', D: 'Length of backward motion', need: 'First measure how long the backward motion lasts, then enter it.', ok: 'Correct!', bad: (v: string) => `Wrong. The backward motion lasts about ${v} days.`, fwd: 'moving forward', back: 'moving backward', days: 'days', sun: 'Sun', earth: 'Earth', stars: 'Background stars (seen from the Earth)', col: { n: 'No.', p: 'Planet', a: 'a, AU', T: 'T, yr', d: 'Backward motion, days', ch: 'Check' }, chart: 'Direction to the planet on the sky' },
    );
    type PK = keyof typeof T.names;
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, view: 'helio' | 'geo' = 'helio', speed = 60, t = 0, playing = false, marks: number[] = [];
    let trail: [number, number][] = [];
    const restart = () => { t = 0; playing = false; plB.textContent = T.play; marks = []; trail = []; line.points = []; chart.draw(); };
    const pSel = c.select<string>({ label: T.pl, options: PLANETS.map((p, i) => ({ value: String(i), text: T.names[p.key as PK] })), value: '0', onChange: (v) => { pi = Number(v); restart(); track = makeTrack(); dE.clear(); } });
    const vSel = c.select<'helio' | 'geo'>({ label: T.view, options: (['helio', 'geo'] as const).map((v) => ({ value: v, text: T.views[v] })), value: 'helio', onChange: (v) => { view = v; } });
    const sS = c.slider({ label: T.sp, unit: c.t('тәул./с', 'd/s'), min: 10, max: 120, step: 10, value: speed, onInput: (v) => { speed = v; } });
    const plB = c.button(T.play, () => { playing = !playing; plB.textContent = playing ? T.pause : T.play; });
    const rB = c.button(T.reset, () => restart());
    const mB = c.button(T.mark, () => { marks.push(t); });
    const dE = c.entry({ label: T.D, unit: c.t('тәул.', 'd') });
    type Row = { p: number; d: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = dE.read();
      if (a === null || t * 365.25 < 400) { c.msg.say(T.need); return; }
      const r = retrogradeDays(PLANETS[pi].a), ok = Math.abs(a - r) <= 5 + kit.slack(r);
      table.add({ p: pi, d: a, ok });
      c.msg.say(ok ? T.ok : T.bad(c.n(r, 0)));
      c.result({ planet: PLANETS[pi].key, days: a });
    }, 'pri');
    c.panel(c.group('', pSel.el, vSel.el, sS.el), c.group('', c.acts(plB, rB, mB)), c.group('', dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.p, cell: (r) => T.names[PLANETS[r.p].key as PK] },
      { head: T.col.a, cell: (r) => c.n(PLANETS[r.p].a, 2) },
      { head: T.col.T, cell: (r) => c.n(period(PLANETS[r.p].a), 2) },
      { head: T.col.d, cell: (r) => c.n(r.d, 0) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('тәулік', 'days'), yLabel: c.t('бағыт, °', 'direction, °'), x: [0, 730], y: [0, 10], autoY: true, legend: false });
    const line = chart.add({ name: '', color: '#c9502f', points: [] });
    const stars = Array.from({ length: 120 }, () => [Math.random() * 360, Math.random()] as [number, number]);
    let lastPlot = -1;
    /** Direction to the planet relative to the start, made continuous, for each day 0…730. */
    function makeTrack(): number[] {
      const a = PLANETS[pi].a, l0 = longitude(a, 0), out: number[] = [];
      let prev = 0;
      for (let d = 0; d <= 731; d++) { let l = longitude(a, d / 365.25) - l0; while (l - prev > 180) l -= 360; while (l - prev < -180) l += 360; out.push(l); prev = l; }
      return out;
    }
    let track = makeTrack();
    const unwrap = (day: number): number => { const i = Math.min(730, Math.floor(day)), f = day - i; return track[i] + (track[i + 1] - track[i]) * f; };

    c.view3d(() => ({ pi, view, t, marks, back: t * 365.25 < 730 && unwrap(t * 365.25 + .5) < unwrap(t * 365.25), dir: unwrap(Math.min(729, t * 365.25)), name: T.names[PLANETS[pi].key as keyof typeof T.names] }));
    c.loop((dt) => {
      const P = PLANETS[pi];
      if (playing) { t += (speed * dt) / 365.25; if (t >= 2) { t = 2; playing = false; plB.textContent = T.play; } }
      const day = t * 365.25;
      if (Math.floor(day / 4) !== lastPlot) { lastPlot = Math.floor(day / 4); line.points = []; for (let d = 0; d <= day; d += 4) line.points.push([d, unwrap(d)]); chart.draw(); }
      const { earth, planet } = positions(P.a, t);
      const back = day < 730 && unwrap(day + 0.5) < unwrap(day);
      st.begin();
      kit.box(ctx, 0, 0, 470, 380, '#0e1424', null, 0);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 470, 380); ctx.clip();
      const scale = view === 'helio' ? 165 / P.a : 165 / (P.a + 1);
      const toPx = (p: [number, number]): [number, number] => [CX + p[0] * scale, CY - p[1] * scale];
      // trail of the planet in the chosen frame
      ctx.strokeStyle = 'rgba(201,80,47,0.8)'; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let s = 0; s <= t; s += 0.004) {
        const q = positions(P.a, s), r: [number, number] = view === 'helio' ? q.planet : [q.planet[0] - q.earth[0], q.planet[1] - q.earth[1]];
        const [x, y] = toPx(r); s ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
      if (view === 'helio') {
        ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(CX, CY, scale, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(CX, CY, P.a * scale, 0, Math.PI * 2); ctx.stroke();
        kit.circle(ctx, CX, CY, 12, '#ffcc33', null);
        const [exx, eyy] = toPx(earth), [pxx, pyy] = toPx(planet);
        const dx = pxx - exx, dy = pyy - eyy, L = Math.hypot(dx, dy);
        kit.line(ctx, exx, eyy, exx + (dx / L) * 600, eyy + (dy / L) * 600, 'rgba(255,212,59,0.55)', 1, [4, 4]);
        kit.circle(ctx, exx, eyy, 6, '#2f6fdf', null); kit.txt(ctx, T.earth, exx + 10, eyy - 10, { size: 11, color: '#e9ecef', align: 'left' });
        kit.circle(ctx, pxx, pyy, 6, '#c9502f', null); kit.txt(ctx, T.names[P.key as PK], pxx + 10, pyy - 10, { size: 11, color: '#e9ecef', align: 'left' });
      } else {
        const sun: [number, number] = [-earth[0], -earth[1]];
        ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(CX, CY, scale, 0, Math.PI * 2); ctx.stroke();
        const [sx, sy] = toPx(sun); kit.circle(ctx, sx, sy, 9, '#ffcc33', null); kit.txt(ctx, T.sun, sx + 12, sy - 10, { size: 11, color: '#e9ecef', align: 'left' });
        kit.circle(ctx, CX, CY, 8, '#2f6fdf', null); kit.txt(ctx, T.earth, CX + 10, CY - 12, { size: 11, color: '#e9ecef', align: 'left' });
        const [pxx, pyy] = toPx([planet[0] - earth[0], planet[1] - earth[1]]);
        kit.line(ctx, CX, CY, pxx, pyy, 'rgba(255,212,59,0.55)', 1, [4, 4]);
        kit.circle(ctx, pxx, pyy, 6, '#c9502f', null); kit.txt(ctx, T.names[P.key as PK], pxx + 10, pyy - 10, { size: 11, color: '#e9ecef', align: 'left' });
      }
      ctx.restore();
      // star strip: the window follows the planet's average drift
      const sx0 = 20, sw = 860, sy0 = 410, sh = 40;
      const [lo, hi] = RANGE[pi], span = (hi - lo) / 2, centre = unwrap(day);
      kit.box(ctx, sx0, sy0, sw, sh, '#0e1424', null, 4);
      kit.txt(ctx, T.stars, sx0 + 6, sy0 - 8, { size: 11, color: D.mute, align: 'left' });
      const mid = (lo + hi) / 2;
      for (const [sl, sv] of stars) {
        for (let k = -2; k <= 2; k++) {
          const l = sl + k * 360, x = sx0 + sw / 2 + ((l - mid) / span) * (sw / 2);
          if (x > sx0 && x < sx0 + sw) kit.circle(ctx, x, sy0 + 6 + sv * (sh - 12), 1.1, '#cfd8ea', null);
        }
      }
      const xp = sx0 + sw / 2 + ((centre - mid) / span) * (sw / 2);
      kit.circle(ctx, xp, sy0 + sh / 2, 5, '#c9502f', null);
      // readouts
      kit.box(ctx, 490, 20, 390, 70, '#212529', null, 8);
      kit.txt(ctx, `${c.n(day, 0)} ${T.days}`, 600, 55, { size: 26, color: '#69db7c', weight: 700 });
      kit.txt(ctx, back ? T.back : T.fwd, 780, 55, { size: 15, color: back ? '#ff8787' : '#adb5bd', weight: 600 });
      kit.txt(ctx, c.t('Белгілер', 'Marks'), 500, 112, { size: 12, align: 'left', weight: 600 });
      marks.slice(-8).forEach((m, i) => kit.txt(ctx, `${i + 1}) ${c.n(m * 365.25, 0)} ${T.days}`, 500 + (i % 4) * 95, 136 + Math.floor(i / 4) * 22, { size: 12, align: 'left' }));
      kit.txt(ctx, `${c.t('Қарама-қарсы тұру', 'Opposition')}: ${c.n(OPPOSITION * 365.25, 0)} ${T.days}`, 500, 200, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Планетаны таңдап, «Ойнату» батырмасын басыңыз.', 'Choose a planet and press "Play".'));
  },
});
