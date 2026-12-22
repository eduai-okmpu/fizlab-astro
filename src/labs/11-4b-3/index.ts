/** 11.4B-3 Planets of the Solar System: real orbits; time a planet's year, check Kepler's third law, find the mass of the Sun and the planets' densities. */
import * as kit from '../../kit';
import { mark, readout } from '../_lib/D-mech';
import { sci } from '../_lib/E-waves';
import { PLANETS, positionAt, sunMass, keplerRatio, density, gravity } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Күн жүйесі планеталарының нақты деректерімен жұмыс істеу: планеталардың айналу периодын өлшеп, Кеплердің үшінші заңын тексеру, Күннің массасын анықтау және планеталардың орташа тығыздығы бойынша оларды жер типтес және алып планеталарға бөлу.',
    equipment: ['Күн жүйесінің моделі (планеталардың нақты орбиталары)', 'Бақылау уақытын санайтын таймер (тәулікпен)', 'Планеталардың анықтамалық карточкалары (масса, радиус)'],
    theory: [
      'Күн жүйесінде 8 планета бар: жер типтес планеталар (Меркурий, Шолпан, Жер, Марс) — кішкене, тығыз, тасты; алып планеталар (Юпитер, Сатурн, Уран, Нептун) — үлкен, тығыздығы аз, газ бен мұздан тұрады. Олардың арасында астероидтар белдеуі орналасқан.',
      'Ньютонның бүкіләлемдік тартылыс заңынан Кеплердің үшінші заңы шығады: $$T^2 = {4π^2 a^3}/{GM_☉}$$ мұндағы $a$ — орбитаның үлкен жарты осі, $T$ — айналу периоды. Сондықтан планетаның $a$ және $T$ мәндері бойынша Күннің массасын табуға болады: $$M_☉ = {4π^2 a^3}/{GT^2}$$',
      '$G = 6,674·10^{-11}$ Н·м²/кг², $1 "а.б." = 1,496·10^{11}$ м, $1 "тәулік" = 86 400$ с. $T$ жылмен, $a$ а.б.-пен өлшенсе, барлық планеталар үшін $T^2/a^3 ≈ 1$.',
      'Планетаның орташа тығыздығы $$ρ = M/V = M/{{4}/{3}πR^3}$$',
    ],
    steps: [
      'Планетаны таңдаңыз. Таймер бақылаудың басынан өткен уақытты көрсетеді; үзік сызық — планетаның бастапқы бағыты.',
      'Планета үзік сызыққа қайта жеткенде (толық бір айналым), таймер $T$ периодын тіркейді. Оны оқып, тәулікпен енгізіңіз.',
      'Карточкадағы $M$ мен $R$ бойынша планетаның орташа тығыздығын $ρ$ есептеп енгізіңіз. Кестеге жазыңыз: $T^2/a^3$ және $M_☉$ есептеледі.',
      'Барлық сегіз планета үшін қайталаңыз. Графикте $"lg" T$-ның $"lg" a$-ға тәуелділігі түзу сызық болатынын, оның көлбеулігін тексеріңіз.',
    ],
    questions: [
      'Барлық планеталар үшін табылған Күн массасы бірдей ме? Бұл неге куә болады?',
      '$"lg" T$-ның $"lg" a$-ға тәуелділік графигінің көлбеулігі неге тең? Бұл Кеплердің үшінші заңымен қалай байланысты?',
      'Тығыздығы бойынша планеталар қандай екі топқа бөлінеді? Сатурнның тығыздығы судың тығыздығынан неге аз?',
      'Үлкен жарты осі $2,77$ а.б. болатын Церера астероидының айналу периоды қанша жыл?',
    ],
  },
  en: {
    aim: 'To work with real data of the planets of the Solar System: to measure their periods, check Kepler’s third law, find the mass of the Sun, and sort the planets into terrestrial planets and giants by their mean density.',
    equipment: ['A model of the Solar System (real orbits of the planets)', 'A timer counting the observing time (in days)', 'Reference cards of the planets (mass, radius)'],
    theory: [
      'The Solar System has 8 planets: the terrestrial planets (Mercury, Venus, Earth, Mars) are small, dense and rocky; the giant planets (Jupiter, Saturn, Uranus, Neptune) are big, of low density, made of gas and ice. The asteroid belt lies between them.',
      'Newton’s law of gravitation leads to Kepler’s third law: $$T^2 = {4π^2 a^3}/{GM_☉}$$ where $a$ is the semi-major axis of the orbit and $T$ the period. So the mass of the Sun can be found from a planet’s $a$ and $T$: $$M_☉ = {4π^2 a^3}/{GT^2}$$',
      '$G = 6.674·10^{-11}$ N·m²/kg², $1 "AU" = 1.496·10^{11}$ m, $1 "day" = 86 400$ s. With $T$ in years and $a$ in AU, $T^2/a^3 ≈ 1$ for every planet.',
      'The mean density of a planet is $$ρ = M/V = M/{{4}/{3}πR^3}$$',
    ],
    steps: [
      'Choose a planet. The timer shows the time since the start of the observation; the dashed line is the planet’s starting direction.',
      'When the planet comes back to the dashed line (one full turn) the timer records the period $T$. Read it and enter it in days.',
      'From $M$ and $R$ on the card work out the planet’s mean density $ρ$ and enter it. Record: $T^2/a^3$ and $M_☉$ are worked out.',
      'Repeat for all eight planets. Check on the graph that $"lg" T$ against $"lg" a$ is a straight line, and find its slope.',
    ],
    questions: [
      'Is the mass of the Sun the same from every planet? What does this show?',
      'What is the slope of the graph of $"lg" T$ against $"lg" a$? How is it linked with Kepler’s third law?',
      'Into which two groups do the planets fall by density? Why is Saturn less dense than water?',
      'What is the period in years of the asteroid Ceres, whose semi-major axis is $2.77$ AU?',
    ],
  },
};

const W = 900, H = 500, OX = 250, OY = 250, OR = 222, RX = 500;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Күн жүйесі планеталарының орбиталары (жоғарыдан көрініс) және планета карточкасы', pl: 'Планета', restart: 'Бақылауды қайта бастау', T: 'Период T', rho: 'Тығыздық ρ', day: 'тәул.', kgm3: 'кг/м³', au: 'а.б.', sun: 'Күн', belt: 'астероидтар белдеуі', inner: 'ішкі планеталар', t: 'Уақыт t', lap: 'Период T', none: '—', a: 'Үлкен жарты ось', e: 'Эксцентриситет', M: 'Массасы', R: 'Радиусы', km: 'км', kg: 'кг', moons: 'Серіктері', earth: 'Жер', scale: 'Масштаб бойынша', need: 'T мен ρ мәндерін енгізіңіз.', wait: 'Планета толық айналым жасағанша күтіңіз.', ok: 'Дұрыс!', bad: (t: string, r: string) => `Қате. T = ${t} тәул., ρ = ${r} кг/м³.`, rocky: 'жер типтес', giant: 'алып планета', col: { n: '№', p: 'Планета', a: 'a, а.б.', T: 'T, тәул.', Ty: 'T, жыл', k: 'T²/a³', Ms: 'M☉, кг', rho: 'ρ, кг/м³', g: 'g, м/с²', ch: 'Тексеру' }, chart: 'Айналу периодының үлкен жарты оське тәуелділігі (логарифмдік)', start: 'Планетаны таңдап, оның толық бір айналымын күтіңіз.' },
      { scene: 'Orbits of the planets of the Solar System (seen from above) and a planet card', pl: 'Planet', restart: 'Restart the observation', T: 'Period T', rho: 'Density ρ', day: 'days', kgm3: 'kg/m³', au: 'AU', sun: 'Sun', belt: 'asteroid belt', inner: 'inner planets', t: 'Time t', lap: 'Period T', none: '—', a: 'Semi-major axis', e: 'Eccentricity', M: 'Mass', R: 'Radius', km: 'km', kg: 'kg', moons: 'Moons', earth: 'Earth', scale: 'To scale', need: 'Enter T and ρ.', wait: 'Wait until the planet makes a full turn.', ok: 'Correct!', bad: (t: string, r: string) => `Wrong. T = ${t} days, ρ = ${r} kg/m³.`, rocky: 'terrestrial', giant: 'giant planet', col: { n: 'No.', p: 'Planet', a: 'a, AU', T: 'T, days', Ty: 'T, years', k: 'T²/a³', Ms: 'M☉, kg', rho: 'ρ, kg/m³', g: 'g, m/s²', ch: 'Check' }, chart: 'Period against semi-major axis (logarithmic)', start: 'Choose a planet and wait for one full turn.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 3, t = 3000, el = 0, swept = 0, lap = 0, start = 0;
    const pl = () => PLANETS[pi];
    const ang = (i: number) => { const [x, y] = positionAt(PLANETS[i], t); return Math.atan2(y, x); };
    const reset = () => { el = 0; swept = 0; lap = 0; start = ang(pi); };
    reset();

    const pS = c.select<string>({ label: S.pl, options: PLANETS.map((p, i) => ({ value: String(i), text: p[L] })), value: String(pi), onChange: (v) => { pi = Number(v); reset(); tE.clear(); rE.clear(); } });
    const rB = c.button(S.restart, reset);
    const tE = c.entry({ label: S.T, unit: S.day }), rE = c.entry({ label: S.rho, unit: S.kgm3 });
    type Row = { i: number; T: number; rho: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const T = tE.read(), rho = rE.read(), p = pl();
      if (T === null || rho === null || T <= 0) { c.msg.say(S.need); return; }
      if (!lap) { c.msg.say(S.wait); return; }
      const ok = Math.abs(T - p.T) <= 0.01 * p.T + kit.slack(p.T) && Math.abs(rho - density(p.M, p.R)) <= 0.02 * density(p.M, p.R) + kit.slack(density(p.M, p.R));
      table.add({ i: pi, T, rho, ok });
      dots.points.push([Math.log10(p.a), Math.log10(T / 365.256)]); chart.draw();
      c.msg.say(ok ? `${S.ok} ${density(p.M, p.R) > 3000 ? S.rocky : S.giant}.` : S.bad(c.n(p.T, 1), c.n(density(p.M, p.R), 0)));
      c.result({ planet: p.id, a: p.a, T, ratio: keplerRatio(p.a, T), Msun: sunMass(p.a, T), rho, correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', pS.el, c.acts(rB)), c.group('', tE.el, rE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLANETS[r.i][L] },
      { head: S.col.a, cell: (r) => c.n(PLANETS[r.i].a, 3) },
      { head: S.col.T, cell: (r) => c.n(r.T, 1) },
      { head: S.col.Ty, cell: (r) => c.n(r.T / 365.256, 3) },
      { head: S.col.k, cell: (r) => c.n(keplerRatio(PLANETS[r.i].a, r.T), 3) },
      { head: S.col.Ms, cell: (r) => sci(sunMass(PLANETS[r.i].a, r.T), 3, L) },
      { head: S.col.rho, cell: (r) => c.n(r.rho, 0) },
      { head: S.col.g, cell: (r) => c.n(gravity(PLANETS[r.i].M, PLANETS[r.i].R), 1) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'lg a (a, ' + S.au + ')', yLabel: c.t('lg T (T, жыл)', 'lg T (T, years)'), x: [-0.6, 1.6], y: [-0.8, 2.4] });
    chart.add({ name: '', color: '#adb5bd', points: [[-0.8 / 1.5, -0.8], [1.6, 2.4]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ pi, t, pl: pl() }));
    c.loop((dt) => {
      const p = pl(), outer = p.a > 2, ext = outer ? 31.5 : 1.75, k = OR / ext;
      const step = (dt * p.T) / 8, a0 = ang(pi);
      t += step;
      if (!lap) {
        el += step;
        let d = ang(pi) - a0; if (d < -Math.PI) d += 2 * Math.PI; if (d > Math.PI) d -= 2 * Math.PI;
        swept += d;
        if (swept >= 2 * Math.PI) lap = el;
      }
      const P = (x: number, y: number): [number, number] => [OX + x * k, OY - y * k];
      st.begin();
      kit.box(ctx, OX - 236, OY - 236, 472, 472, '#f7f8fb', D.rule, 8);
      if (outer) {
        kit.circle(ctx, OX, OY, 1.6 * k + 2, 'rgba(61,64,72,0.06)', null);
        for (let i = 0; i < 90; i++) { const r = (2.2 + ((i * 37) % 11) / 10) * k, a = i * 2.4; kit.circle(ctx, OX + r * Math.cos(a), OY + r * Math.sin(a), 0.9, '#adb5bd', null); }
        kit.txt(ctx, S.inner, OX, OY + 1.6 * k + 14, { size: 10, color: D.mute });
      }
      PLANETS.forEach((q, i) => {
        if ((q.a > 2) !== outer) return;
        ctx.strokeStyle = i === pi ? 'rgba(29,43,216,0.55)' : 'rgba(98,101,111,0.35)'; ctx.lineWidth = i === pi ? 1.6 : 1; ctx.beginPath();
        for (let s = 0; s <= 120; s++) { const [x, y] = P(...positionAt(q, (s / 120) * q.T)); s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.closePath(); ctx.stroke();
      });
      kit.circle(ctx, OX, OY, outer ? 6 : 10, '#ffd43b', D.orange, 1.5);
      kit.txt(ctx, S.sun, OX + 14, OY + 14, { size: 11, color: D.orange, align: 'left' });
      const [sx, sy] = [OX + Math.cos(start) * 228, OY - Math.sin(start) * 228];
      kit.line(ctx, OX, OY, sx, sy, 'rgba(214,69,53,0.6)', 1.2, [6, 4]);
      PLANETS.forEach((q, i) => {
        if ((q.a > 2) !== outer) return;
        const [x, y] = P(...positionAt(q, t));
        if (i === pi) kit.line(ctx, OX, OY, x, y, 'rgba(29,43,216,0.5)', 1);
        kit.circle(ctx, x, y, i === pi ? 7 : 5, q.color, i === pi ? D.ac : D.line, i === pi ? 2 : 1);
        const lft = x > OX + 140;
        kit.txt(ctx, q[L], x + (lft ? -10 : 10), y - 10, { size: 11, weight: i === pi ? 700 : 400, align: lft ? 'right' : 'left', color: i === pi ? D.ink : D.mute, bg: 'rgba(247,248,251,0.8)' });
      });
      const bar = outer ? 10 : 0.5;
      kit.line(ctx, OX - 220, OY + 222, OX - 220 + bar * k, OY + 222, D.ink, 2);
      kit.txt(ctx, `${c.n(bar, outer ? 0 : 1)} ${S.au}`, OX - 220 + (bar * k) / 2, OY + 210, { size: 11 });
      // ── the card
      kit.box(ctx, RX, 14, W - RX - 14, 472, D.soft, D.rule, 8);
      kit.txt(ctx, p[L], RX + 16, 40, { size: 20, weight: 700, align: 'left' });
      const rows: [string, string][] = [
        [S.a, `${c.n(p.a, 3)} ${S.au}`], [S.e, c.n(p.e, 4)], [S.M, `${sci(p.M, 3, L)} ${S.kg}`], [S.R, `${c.n(p.R, 1)} ${S.km}`], [S.moons, String(p.moons)],
      ];
      rows.forEach(([a, b], j) => { kit.txt(ctx, a, RX + 16, 74 + j * 26, { size: 13, align: 'left', color: D.mute }); kit.txt(ctx, b, RX + 210, 74 + j * 26, { size: 13, weight: 600, align: 'left' }); });
      // planet and the Earth to scale
      kit.txt(ctx, S.scale, RX + 16, 222, { size: 11, color: D.mute, align: 'left' });
      const big = Math.max(p.R, 6371), rp = Math.max(1.5, (60 * p.R) / big), re = (60 * 6371) / big, cy = 300;
      if (p.id === 'saturn') { ctx.strokeStyle = '#b89f5d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(RX + 120, cy, rp * 1.75, rp * 0.5, -0.25, 0, Math.PI * 2); ctx.stroke(); }
      kit.circle(ctx, RX + 120, cy, rp, p.color, D.line, 1);
      kit.txt(ctx, p[L], RX + 120, cy + 76, { size: 11, color: D.mute });
      kit.circle(ctx, RX + 290, cy, re, PLANETS[2].color, D.line, 1);
      kit.txt(ctx, S.earth, RX + 290, cy + 76, { size: 11, color: D.mute });
      readout(ctx, RX + 16, 400, 170, S.t, `${c.n(lap || el, 1)} ${S.day}`);
      readout(ctx, RX + 200, 400, 172, S.lap, lap ? `${c.n(lap, 1)} ${S.day}` : S.none);
    });
    c.msg.say(S.start);
  },
});
