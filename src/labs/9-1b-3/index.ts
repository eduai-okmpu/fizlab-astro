/** 9.1B-3 Kepler's laws: a planet on an ellipse, equal areas in equal times; read the perihelion and aphelion on a ruler and check T² = a³. */
import * as kit from '../../kit';
import { PLANETS, period, ratio, semiMinor, perihelion, aphelion, fromRadii, position, radius, speed, ellipseArea, division } from './physics';
import { mark, readout } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Планеталардың қозғалысының Кеплер заңдарына бағынатынын тексеру: орбитаның эллипс екенін, аудандар заңын және $T^2/a^3$ қатынасының барлық планеталар үшін бірдей екенін көрсету.',
    equipment: ['Күн жүйесінің компьютерлік моделі', 'Астрономиялық бірлікпен (а.б.) бөлінген сызғыш', 'Орбиталық период таймері'],
    theory: [
      'Кеплердің бірінші заңы: әр планета эллипс бойымен қозғалады, Күн эллипстің бір фокусында тұрады. Күнге ең жақын нүкте — перигелий, ең алыс нүкте — афелий: $$r_п = a(1 - e), r_а = a(1 + e)$$ мұндағы $a$ — үлкен жарты ось, $e$ — эксцентриситет. Демек $$a = {r_п + r_а}/2, e = {r_а - r_п}/{r_а + r_п}$$',
      'Кеплердің екінші заңы (аудандар заңы): Күн мен планетаны қосатын радиус-вектор бірдей уақыт аралықтарында бірдей аудандар сызады. Сондықтан перигелийде планета жылдам, афелийде баяу қозғалады: $${v_п}/{v_а} = {r_а}/{r_п}$$',
      'Кеплердің үшінші заңы: планеталардың айналу периодтарының квадраттары орбиталарының үлкен жарты осьтерінің кубтары сияқты қатынаста болады. $a$ а.б.-пен, $T$ жылмен өлшенсе: $$T^2/a^3 = 1$$ $1 "а.б." ≈ 1,496·10^8$ км — Жерден Күнге дейінгі орташа қашықтық.',
    ],
    steps: [
      'Планетаны таңдаңыз. Түрлі түсті секторларға назар аударыңыз: олардың әрқайсысын планета бірдей уақытта, жылдың $1/12$ бөлігінде сызады.',
      'Перигелий мен афелийден сызғышқа түсірілген үзік сызықтар бойынша $r_п$ және $r_а$ қашықтықтарын ұлғайтқыштардан оқып, енгізіңіз.',
      'Планета толық бір айналым жасағанша күтіңіз: таймер $T$ периодын көрсетеді. Кестеге жазыңыз — $a$, $e$ және $T^2/a^3$ есептеледі.',
      'Барлық планеталар үшін қайталаңыз. «Өз орбитам» режимінде эксцентриситетті үлкейтіп, аудандар заңын бақылаңыз.',
    ],
    questions: [
      'Жер орбитасы шеңберге жақын ба? Өлшеулеріңізден $e$-ні келтіріңіз.',
      'Неліктен Жер қаңтарда Күнге жақын болса да, бізде қыс?',
      'Марс перигелийде афелийдегіден неше есе жылдам қозғалады?',
      'Үлкен жарты осі $4$ а.б. болатын астероидтың айналу периоды қандай?',
    ],
  },
  en: {
    aim: 'To check that planets obey Kepler’s laws: that the orbit is an ellipse, the law of equal areas, and that $T^2/a^3$ is the same for every planet.',
    equipment: ['A computer model of the Solar System', 'A ruler marked in astronomical units (AU)', 'An orbital period timer'],
    theory: [
      'Kepler’s first law: each planet moves on an ellipse with the Sun at one focus. The nearest point to the Sun is the perihelion, the farthest is the aphelion: $$r_p = a(1 - e), r_a = a(1 + e)$$ where $a$ is the semi-major axis and $e$ the eccentricity. So $$a = {r_p + r_a}/2, e = {r_a - r_p}/{r_a + r_p}$$',
      'Kepler’s second law (law of areas): the line from the Sun to the planet sweeps equal areas in equal times. So a planet moves fast at the perihelion and slowly at the aphelion: $${v_p}/{v_a} = {r_a}/{r_p}$$',
      'Kepler’s third law: the squares of the periods are in the same ratio as the cubes of the semi-major axes. With $a$ in AU and $T$ in years: $$T^2/a^3 = 1$$ $1 "AU" ≈ 1.496·10^8$ km is the mean distance from the Earth to the Sun.',
    ],
    steps: [
      'Choose a planet. Look at the coloured sectors: the planet sweeps each of them in the same time, $1/12$ of its year.',
      'Follow the dashed lines from the perihelion and the aphelion down to the ruler, read the distances $r_p$ and $r_a$ in the magnifiers and enter them.',
      'Wait until the planet makes one full turn: the timer shows the period $T$. Record: $a$, $e$ and $T^2/a^3$ are worked out.',
      'Repeat for all the planets. In “My orbit” make the eccentricity large and watch the law of areas.',
    ],
    questions: [
      'Is the Earth’s orbit close to a circle? Give $e$ from your measurements.',
      'Why is it winter in Kazakhstan in January although the Earth is then nearest to the Sun?',
      'How many times faster does Mars move at the perihelion than at the aphelion?',
      'What is the period of an asteroid with a semi-major axis of $4$ AU?',
    ],
  },
};

const W = 900, H = 500, OX = 300, OY = 205, AREA_W = 265, AREA_H = 175, N = 12;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Күнді айнала эллипс бойымен қозғалатын планета, тең уақытта сызылатын секторлар және а.б. сызғышы', pl: 'Планета', own: 'Өз орбитам', a: 'Үлкен жарты ось a', e: 'Эксцентриситет e', rp: 'Перигелий rп', ra: 'Афелий rа', au: 'а.б.', yr: 'жыл', need: 'rп мен rа енгізіңіз.', wait: 'Планета толық айналым жасағанша күтіңіз: T әлі өлшенген жоқ.', ok: 'Дұрыс!', bad: (p: string, a: string) => `Қате. rп = ${p} а.б., rа = ${a} а.б.`, zoomP: 'Перигелий', zoomA: 'Афелий', time: 'Уақыт t, жыл', lap: 'Период T, жыл', r: 'r, а.б.', v: 'v, км/с', sun: 'Күн', sect: (s: string) => `Әр сектордың ауданы ${s} а.б.²`, col: { n: '№', p: 'Планета', rp: 'rп, а.б.', ra: 'rа, а.б.', a: 'a, а.б.', e: 'e', T: 'T, жыл', k: 'T²/a³', ch: 'Тексеру' }, chart: 'Айналу периодының үлкен жарты оське тәуелділігі', start: 'Планетаны таңдап, rп мен rа қашықтықтарын сызғыштан оқыңыз.', none: '—' },
      { scene: 'A planet on an ellipse around the Sun, sectors swept in equal times and a ruler in AU', pl: 'Planet', own: 'My orbit', a: 'Semi-major axis a', e: 'Eccentricity e', rp: 'Perihelion r_p', ra: 'Aphelion ra', au: 'AU', yr: 'yr', need: 'Enter r_p and r_a.', wait: 'Wait until the planet makes a full turn: T is not measured yet.', ok: 'Correct!', bad: (p: string, a: string) => `Wrong. r_p = ${p} AU, r_a = ${a} AU.`, zoomP: 'Perihelion', zoomA: 'Aphelion', time: 'Time t, yr', lap: 'Period T, yr', r: 'r, AU', v: 'v, km/s', sun: 'Sun', sect: (s: string) => `Each sector has area ${s} AU²`, col: { n: 'No.', p: 'Planet', rp: 'r_p, AU', ra: 'r_a, AU', a: 'a, AU', e: 'e', T: 'T, yr', k: 'T²/a³', ch: 'Check' }, chart: 'Period against semi-major axis', start: 'Choose a planet and read the distances r_p and r_a on the ruler.', none: '—' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 2, ca = 3, ce = 0.6, M = 0, t = 0, lastPeri = -1, lap = 0;
    const own = () => pi === PLANETS.length;
    const orb = () => (own() ? { a: ca, e: ce, T: period(ca), name: S.own } : { ...PLANETS[pi], name: PLANETS[pi][c.lang] });
    const reset = () => { M = 0; t = 0; lastPeri = 0; lap = 0; pE.clear(); aE.clear(); };
    const pS = c.select<string>({ label: S.pl, options: [...PLANETS.map((p, i) => ({ value: String(i), text: p[c.lang] })), { value: String(PLANETS.length), text: S.own }], value: '2', onChange: (v) => { pi = Number(v); aS.setDisabled(!own()); eS.setDisabled(!own()); reset(); } });
    const aS = c.slider({ label: S.a, unit: S.au, min: 0.5, max: 10, step: 0.1, value: ca, onInput: (v) => { ca = v; reset(); } });
    const eS = c.slider({ label: S.e, unit: '', min: 0, max: 0.9, step: 0.01, value: ce, digits: 2, onInput: (v) => { ce = v; reset(); } });
    aS.setDisabled(true); eS.setDisabled(true);
    const pE = c.entry({ label: S.rp, unit: S.au });
    const aE = c.entry({ label: S.ra, unit: S.au });
    type Row = { name: string; rp: number; ra: number; T: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const rp = pE.read(), ra = aE.read(), o = orb(), dv = division(o.a);
      if (rp === null || ra === null) { c.msg.say(S.need); return; }
      if (!lap) { c.msg.say(S.wait); return; }
      const ok = Math.abs(rp - perihelion(o.a, o.e)) <= dv / 2 + 1e-6 + kit.slack(perihelion(o.a, o.e)) && Math.abs(ra - aphelion(o.a, o.e)) <= dv / 2 + 1e-6 + kit.slack(aphelion(o.a, o.e));
      table.add({ name: o.name, rp, ra, T: lap, ok });
      const { a } = fromRadii(rp, ra);
      dots.points.push([a, lap]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(perihelion(o.a, o.e), 3), c.n(aphelion(o.a, o.e), 3)));
      c.result({ planet: own() ? 'own' : PLANETS[pi].id, rp, ra, a, T: lap, T2a3: ratio(lap, a) });
    }, 'pri');
    c.panel(c.group('', pS.el, aS.el, eS.el), c.group('', pE.el, aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => r.name },
      { head: S.col.rp, cell: (r) => c.n(r.rp, 3) },
      { head: S.col.ra, cell: (r) => c.n(r.ra, 3) },
      { head: S.col.a, cell: (r) => c.n(fromRadii(r.rp, r.ra).a, 3) },
      { head: S.col.e, cell: (r) => c.n(fromRadii(r.rp, r.ra).e, 3) },
      { head: S.col.T, cell: (r) => c.n(r.T, 3) },
      { head: S.col.k, cell: (r) => c.n(ratio(r.T, fromRadii(r.rp, r.ra).a), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('a, а.б.', 'a, AU'), yLabel: c.t('T, жыл', 'T, yr'), x: [0, 10], y: [0, 32] });
    const curve: [number, number][] = []; for (let a = 0; a <= 10.001; a += 0.1) curve.push([a, period(a)]);
    chart.add({ name: '', color: '#adb5bd', points: curve, dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const geom = () => {
      const o = orb(), b = semiMinor(o.a, o.e), k = Math.min(AREA_W / o.a, AREA_H / b);
      return { o, b, k, sx: OX + o.a * o.e * k };
    };
    // the ruler with its zero under the Sun: to the left as far as the aphelion, to the right as far as the perihelion, with a few divisions to spare
    const rulerEnds = (g: ReturnType<typeof geom>): [number, number] => {
      const dv = division(g.o.a);
      return [Math.ceil(aphelion(g.o.a, g.o.e) / dv) + 4, Math.ceil(perihelion(g.o.a, g.o.e) / dv) + 6];
    };
    const ruler = (g: ReturnType<typeof geom>, y: number) => {
      const dv = division(g.o.a), [nL, nR] = rulerEnds(g);
      kit.box(ctx, g.sx - nL * dv * g.k - 8, y, (nL + nR) * dv * g.k + 16, 26, '#f3e3b9', D.woodDark, 2);
      for (let i = -nL; i <= nR; i++) {
        const L = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4, x = g.sx + i * dv * g.k;
        kit.line(ctx, x, y, x, y + L, D.ink, 0.6);
        if (i % 10 === 0) kit.txt(ctx, c.n(Math.abs(i) * dv, dv < 0.1 ? 1 : 0), x, y + 19, { size: 8 });
      }
    };
    c.view3d(() => ({ orb: orb(), own: own(), M, t, lap }));
    c.loop((dt) => {
      const g = geom(), { o, b, k, sx } = g;
      const T = o.T;
      M += (dt * 2 * Math.PI) / 8; t += (dt * T) / 8;
      if (M >= 2 * Math.PI) { M -= 2 * Math.PI; lap = t - lastPeri; lastPeri = t; }
      st.begin();
      const P = (Mk: number): [number, number] => { const [x, y] = position(o.a, o.e, Mk); return [sx + x * k, OY - y * k]; };
      // equal-time sectors
      for (let i = 0; i < N; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(47,111,223,0.10)' : 'rgba(217,130,43,0.16)';
        ctx.beginPath(); ctx.moveTo(sx, OY);
        for (let j = 0; j <= 24; j++) ctx.lineTo(...P(((i + j / 24) * 2 * Math.PI) / N));
        ctx.closePath(); ctx.fill();
        const [x, y] = P((i * 2 * Math.PI) / N); kit.line(ctx, sx, OY, x, y, 'rgba(61,64,72,0.25)', 0.8);
      }
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(OX, OY, o.a * k, b * k, 0, 0, Math.PI * 2); ctx.stroke();
      kit.line(ctx, OX - o.a * k, OY, OX + o.a * k, OY, D.mute, 0.8, [4, 4]);
      kit.circle(ctx, 2 * OX - sx, OY, 2, D.mute, null);
      // Sun, planet, velocity
      kit.circle(ctx, sx, OY, 9, '#ffd43b', D.orange, 1.5);
      kit.txt(ctx, S.sun, sx, OY - 18, { size: 11, color: D.orange, weight: 600, bg: 'rgba(255,255,255,0.8)' });
      const [px, py] = P(M), r = radius(o.a, o.e, M), v = speed(r, o.a);
      const [qx, qy] = P(M + 0.01), dl = Math.hypot(qx - px, qy - py) || 1;
      kit.line(ctx, sx, OY, px, py, D.red, 1.2);
      kit.arrow(ctx, px, py, px + ((qx - px) / dl) * v * 1.6, py + ((qy - py) / dl) * v * 1.6, D.ac, 2, 8);
      kit.circle(ctx, px, py, 7, '#4f7cc9', D.line, 1.2);
      // dashed lines down to the ruler
      const RY = OY + b * k + 26, xp = sx + perihelion(o.a, o.e) * k, xa = sx - aphelion(o.a, o.e) * k;
      for (const x of [xp, sx, xa]) kit.line(ctx, x, OY, x, RY, x === sx ? D.orange : D.mute, 1, [3, 3]);
      kit.txt(ctx, c.t('П', 'P'), xp + 8, OY - 8, { size: 11, weight: 700, color: D.red });
      kit.txt(ctx, c.t('А', 'A'), xa - 8, OY - 8, { size: 11, weight: 700, color: D.red });
      ruler(g, RY);
      kit.txt(ctx, S.au, Math.min(W - 30, sx + rulerEnds(g)[1] * division(o.a) * k + 14), RY + 13, { size: 10, color: D.mute, align: 'left' });
      // magnifiers and readouts
      const sw = (34 * 280) / 74;
      kit.inset(ctx, [xp - sw / 2, RY - 6, sw, 34], [600, 236, 280, 74], () => ruler(g, RY), S.zoomP);
      kit.inset(ctx, [xa - sw / 2, RY - 6, sw, 34], [600, 322, 280, 74], () => ruler(g, RY), S.zoomA);
      ctx.strokeStyle = D.red; ctx.lineWidth = 1.5;
      for (const [x0, yy] of [[xp, 236], [xa, 322]] as const) { const q = 600 + 140; kit.line(ctx, q, yy + 4, q, yy + 70, 'rgba(214,69,53,0.5)', 1, [3, 3]); void x0; }
      readout(ctx, 600, 20, 136, S.time, c.n(t, 2));
      readout(ctx, 744, 20, 136, S.lap, lap ? c.n(lap, 3) : S.none);
      readout(ctx, 600, 80, 136, S.r, c.n(r, 3));
      readout(ctx, 744, 80, 136, S.v, c.n(v, 1));
      kit.txt(ctx, own() ? `${o.name}: a = ${c.n(o.a, 1)} ${S.au}, e = ${c.n(o.e, 2)}` : o.name, 600, 156, { size: 13, align: 'left', weight: 600 });
      kit.txtWrap(ctx, S.sect(c.n(ellipseArea(o.a, o.e) / N, 3)), 600, 180, 280, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
