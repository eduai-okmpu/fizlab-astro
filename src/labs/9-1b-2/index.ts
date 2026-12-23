/** 9.1B-2 The celestial sphere: equator, ecliptic and horizon; read a star's right ascension and declination from a star map. */
import * as kit from '../../kit';
import { STARS, SUN_POINTS, altitude, azimuth, hourAngle, eclipticPoint, toHorizon, view, hm, within } from './physics';
import { mark } from '../_lib/D-mech';
import { magnifier } from '../_lib/QA-E';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Аспан сферасының негізгі нүктелері мен шеңберлерімен танысу, жұлдыз картасынан шырақтың экваторлық координаталарын (тура шығу $α$ және ауытқу $δ$) анықтау.',
    equipment: ['Аспан сферасының моделі', 'Экваторлық жұлдыз картасы (координаталық торы бар)', 'Ұлғайтқыш'],
    theory: [
      'Аспан сферасы — центрінде бақылаушы тұрған ойша алынған радиусы кез келген сфера. Тік сызық сфераны зенит $Z$ пен надирде, әлем осі әлем полюстерінде $P$ және $P\'$ қияды. Полюстің көкжиектен биіктігі ендікке тең: $h_P = φ$.',
      'Аспан экваторы әлем осіне перпендикуляр. Эклиптика — Күннің жылдық жолы, ол экваторға $ε = 23,44°$ бұрышпен көлбеген. Олар көктемгі ($γ$) және күзгі күн мен түннің теңелу нүктелерінде қиылысады.',
      'Экваторлық координаталар: ауытқу $δ$ — шырақтың экватордан бұрыштық қашықтығы ($-90°…+90°$), тура шығу $α$ — $γ$ нүктесінен шығысқа қарай экватор бойымен өлшенетін бұрыш ($0…24$ сағ). $1 "сағ" = 15°$.',
      'Жер айналғанда шырақтың $α$ мен $δ$ өзгермейді, ал көкжиектік координаталары — биіктік $h$ пен азимут $A$ — үздіксіз өзгереді. Сағаттық бұрыш: $t = S - α$, мұндағы $S$ — жұлдыздық уақыт.',
    ],
    steps: [
      'Ендік $φ$ пен жұлдыздық уақыт $S$ жүгірткілерін қозғап (немесе сфераны тінтуірмен бұрап), экватор, эклиптика, полюс пен зениттің орнын бақылаңыз.',
      'Шырақты таңдаңыз. Ол сферада және картада қызыл шеңбермен белгіленеді.',
      'Ұлғайтқыштағы тор бойынша шырақтың тура шығуын $α$ (сағатпен, бөлшегімен) және ауытқуын $δ$ (градуспен) оқып, енгізіңіз.',
      'Кестеге жазыңыз. Кемінде бес шырақ үшін (Күнді қоса) өлшеңіз. $S$-ті өзгертіп, $α, δ$ тұрақты, ал $h, A$ өзгеретінін тексеріңіз.',
    ],
    questions: [
      'Неліктен жұлдыз картасында жұлдыздардың орнын $h$ пен $A$ арқылы емес, $α$ мен $δ$ арқылы береді?',
      'Темірқазықтың биіктігі Астанада және Алматыда қандай? Неге?',
      'Жазғы күн тоқырауы кезінде Күннің ауытқуы қандай? Бұл түскі Күн биіктігіне қалай әсер етеді?',
      'Қай ендікте аспан экваторы зенит арқылы өтеді?',
    ],
  },
  en: {
    aim: 'To learn the main points and circles of the celestial sphere and to find the equatorial coordinates of a body (right ascension $α$ and declination $δ$) from a star map.',
    equipment: ['A model of the celestial sphere', 'An equatorial star map with a coordinate grid', 'A magnifier'],
    theory: [
      'The celestial sphere is an imaginary sphere of any radius with the observer at its centre. The vertical line meets it at the zenith $Z$ and the nadir, the celestial axis at the poles $P$ and $P\'$. The altitude of the pole equals the latitude: $h_P = φ$.',
      'The celestial equator is perpendicular to the axis. The ecliptic is the yearly path of the Sun; it is tilted to the equator by $ε = 23.44°$. They cross at the spring ($γ$) and autumn equinox points.',
      'Equatorial coordinates: the declination $δ$ is the angle of a body from the equator ($-90°…+90°$); the right ascension $α$ is measured along the equator eastward from the point $γ$ ($0…24$ h). $1 "h" = 15°$.',
      'As the Earth turns, $α$ and $δ$ of a star stay the same, while its horizon coordinates, the altitude $h$ and the azimuth $A$, change all the time. The hour angle is $t = S - α$, where $S$ is the sidereal time.',
    ],
    steps: [
      'Move the latitude $φ$ and the sidereal time $S$ sliders (or turn the sphere with the mouse) and watch the equator, the ecliptic, the pole and the zenith.',
      'Choose a body. It is circled in red on the sphere and on the map.',
      'Read the right ascension $α$ (in hours with a decimal part) and the declination $δ$ (in degrees) on the grid in the magnifier and enter them.',
      'Record them. Measure at least five bodies, the Sun included. Change $S$ and check that $α, δ$ stay the same while $h, A$ change.',
    ],
    questions: [
      'Why do star maps give the places of stars by $α$ and $δ$ and not by $h$ and $A$?',
      'What is the altitude of Polaris in Astana and in Almaty? Why?',
      'What is the declination of the Sun at the summer solstice? How does it affect the height of the Sun at noon?',
      'At which latitude does the celestial equator pass through the zenith?',
    ],
  },
};

const W = 900, H = 500, CX = 215, CY = 238, R = 175, MX = 452, MY = 40, PXH = 18, PXD = 1.3;
type P3 = [number, number, number];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Аспан сферасы: көкжиек, аспан экваторы, эклиптика, әлем осі; оң жақта экваторлық жұлдыз картасы', lat: 'Ендік φ', sid: 'Жұлдыздық уақыт S', h: 'сағ', obj: 'Шырақ', ra: 'Тура шығу α', dec: 'Ауытқу δ', need: 'α мен δ мәндерін енгізіңіз.', ok: 'Дұрыс!', bad: (a: string, d: string) => `Қате. α = ${a} сағ, δ = ${d}°.`, zoom: 'Ұлғайтқыш', hor: 'көкжиек', eq: 'аспан экваторы', ecl: 'эклиптика', col: { n: '№', o: 'Шырақ', a: 'α, сағ', d: 'δ, °', ta: 'α (дұрыс)', td: 'δ (дұрыс)', hz: 'h, A', ch: 'Тексеру' }, pts: { N: 'С', S: 'О', E: 'Ш', W: 'Б' }, start: 'Шырақты таңдап, оның α және δ координаталарын картадан оқыңыз. Сфераны тінтуірмен бұруға болады.', min: 'мин', aArc: 'α доғасы', dArc: 'δ доғасы', hc: 'сағаттық шеңбер' },
      { scene: 'The celestial sphere: horizon, celestial equator, ecliptic, celestial axis; on the right an equatorial star map', lat: 'Latitude φ', sid: 'Sidereal time S', h: 'h', obj: 'Body', ra: 'Right ascension α', dec: 'Declination δ', need: 'Enter α and δ.', ok: 'Correct!', bad: (a: string, d: string) => `Wrong. α = ${a} h, δ = ${d}°.`, zoom: 'Magnifier', hor: 'horizon', eq: 'celestial equator', ecl: 'ecliptic', col: { n: 'No.', o: 'Body', a: 'α, h', d: 'δ, °', ta: 'α (true)', td: 'δ (true)', hz: 'h, A', ch: 'Check' }, pts: { N: 'N', S: 'S', E: 'E', W: 'W' }, start: 'Choose a body and read its α and δ on the map. You can turn the sphere with the mouse.', min: 'min', aArc: 'α arc', dArc: 'δ arc', hc: 'hour circle' },
    );
    const objs = [...STARS.filter((s) => s.kk).map((s) => ({ id: s.id, kk: s.kk!, en: s.en!, ra: s.ra, dec: s.dec })), ...SUN_POINTS];
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let lat = 51.2, Sd = 6, oi = objs.findIndex((o) => o.id === 'vega');
    const obj = () => objs[oi];
    const latS = c.slider({ label: S.lat, unit: '°', min: 0, max: 90, step: 0.1, value: lat, onInput: (v) => { lat = v; } });
    const sS = c.slider({ label: S.sid, unit: S.h, min: 0, max: 24, step: 0.25, value: Sd, digits: 2, onInput: (v) => { Sd = v; } });
    const oS = c.select<string>({ label: S.obj, options: objs.map((o, i) => ({ value: String(i), text: o[c.lang] })), value: String(oi), onChange: (v) => { oi = Number(v); aE.clear(); dE.clear(); } });
    const aE = c.entry({ label: S.ra, unit: S.h });
    const dE = c.entry({ label: S.dec, unit: '°' });
    type Row = { o: number; a: number; d: number; h: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read(), d = dE.read();
      if (a === null || d === null) { c.msg.say(S.need); return; }
      const o = obj(), Hh = hourAngle(Sd, o.ra), ok = within(a, o.ra, 0.5) && within(d, o.dec, 5);
      table.add({ o: oi, a, d, h: altitude(lat, o.dec, Hh), A: azimuth(lat, o.dec, Hh), ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(o.ra, 2), c.n(o.dec, 1)));
      c.result({ body: o.id, ra: a, dec: d, correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', latS.el, sS.el, oS.el), c.group('', aE.el, dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.o, cell: (r) => objs[r.o][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.a, 2) },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.ta, cell: (r) => c.n(objs[r.o].ra, 2) },
      { head: S.col.td, cell: (r) => c.n(objs[r.o].dec, 1) },
      { head: S.col.hz, cell: (r) => `${c.n(r.h, 0)}°, ${c.n(r.A, 0)}°` },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);

    // pointer: drag the sphere to turn the sky
    let drag: number | null = null;
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (Math.hypot(x - CX, y - CY) < R) { drag = x; st.canvas.setPointerCapture?.(e.pointerId); } });
    st.canvas.addEventListener('pointermove', (e) => { if (drag === null) return; const [x] = st.point(e); Sd = (((Sd - (x - drag) / 25) % 24) + 24) % 24; drag = x; sS.set(Sd, true); });
    st.canvas.addEventListener('pointerup', () => { drag = null; });

    const scr = (v: P3) => { const [x, y, z] = view(v); return [CX + R * x, CY - R * y, z] as P3; };
    const eqv = (t: number, d: number) => scr(toHorizon(lat, t, d));
    const path = (pts: P3[], col: string, w = 1.4) => {
      for (let i = 1; i < pts.length; i++) {
        const [x1, y1, z1] = pts[i - 1], [x2, y2, z2] = pts[i], front = z1 + z2 >= 0;
        kit.line(ctx, x1, y1, x2, y2, col, front ? w : w * 0.7, front ? undefined : [4, 4]);
      }
    };
    const label = (p: P3, s: string, col: string = D.ink, dx = 0, dy = -12) => kit.txt(ctx, s, p[0] + dx, p[1] + dy, { size: 12, weight: 700, color: col, bg: 'rgba(255,255,255,0.75)' });
    const mapXY = (ra: number, d: number): [number, number] => [MX + (24 - ra) * PXH, MY + (90 - d) * PXD];
    const map = (fine: boolean) => {
      ctx.fillStyle = '#fbfcfe'; ctx.fillRect(MX, MY, 24 * PXH, 150 * PXD);
      const stepA = fine ? 0.5 : 1, stepD = fine ? 5 : 10;
      for (let a = 0; a <= 24 + 1e-9; a += stepA) { const [x] = mapXY(a, 0), big = fine ? a % 1 === 0 : a % 2 === 0; kit.line(ctx, x, MY, x, MY + 150 * PXD, big ? '#a9b5cb' : '#d5dce8', fine ? (big ? 0.35 : 0.22) : 0.8); }
      for (let d = -60; d <= 90; d += stepD) { const [, y] = mapXY(0, d), big = fine ? d % 10 === 0 : d % 30 === 0; kit.line(ctx, MX, y, MX + 24 * PXH, y, d === 0 ? '#7d8bab' : big ? '#a9b5cb' : '#d5dce8', fine ? (big ? 0.35 : 0.22) : d === 0 ? 1.2 : 0.8); }
      const ecl: P3[] = [];
      for (let l = 0; l <= 360; l += 3) { const [a, d] = eclipticPoint(l); ecl.push([...mapXY(a, d), 1]); }
      for (let i = 1; i < ecl.length; i++) if (Math.abs(ecl[i][0] - ecl[i - 1][0]) < 100) kit.line(ctx, ecl[i - 1][0], ecl[i - 1][1], ecl[i][0], ecl[i][1], 'rgba(217,130,43,0.8)', fine ? 0.5 : 1.2, [4, 3]);
      for (const s of STARS) { const [x, y] = mapXY(s.ra, s.dec); kit.circle(ctx, x, y, Math.max(1.2, 3.8 - s.mag * 0.8) * (fine ? 0.4 : 1), '#1b2a4a', null); }
      const o = obj(), [x, y] = mapXY(o.ra, o.dec);
      if (o.id.startsWith('sun')) kit.circle(ctx, x, y, fine ? 1.6 : 5, '#ffd43b', D.orange, fine ? 0.4 : 1.2);
      ctx.strokeStyle = D.red; ctx.lineWidth = fine ? 0.5 : 1.8; ctx.beginPath(); ctx.arc(x, y, fine ? 2.4 : 8, 0, 7); ctx.stroke();
    };
    c.view3d(() => ({ lat, Sd, obj: obj() }));
    c.loop(() => {
      const o = obj();
      st.begin();
      // the sphere
      kit.circle(ctx, CX, CY, R, '#f7f9fd', '#9aa7bf', 1.5);
      const hor: P3[] = []; for (let A = 0; A <= 360; A += 4) hor.push(scr([Math.cos(A * Math.PI / 180), Math.sin(A * Math.PI / 180), 0]));
      ctx.fillStyle = 'rgba(47,138,74,0.10)'; ctx.beginPath(); hor.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.fill();
      path(hor, D.green, 1.6);
      const eq: P3[] = []; for (let t = 0; t <= 24; t += 0.25) eq.push(eqv(t, 0));
      path(eq, '#2f6fdf', 1.6);
      const ec: P3[] = []; for (let l = 0; l <= 360; l += 4) { const [a, d] = eclipticPoint(l); ec.push(eqv(Sd - a, d)); }
      path(ec, D.orange, 1.6);
      const mer: P3[] = []; for (let a = 0; a <= 360; a += 4) mer.push(scr([Math.cos(a * Math.PI / 180), 0, Math.sin(a * Math.PI / 180)]));
      path(mer, '#b6bdca', 0.8);
      const P = eqv(0, 90), P2 = eqv(0, -90), Z = scr([0, 0, 1]);
      path([P2, [CX, CY, 0], P], D.ink, 1.2);
      kit.line(ctx, CX, CY, Z[0], Z[1], D.mute, 1, [3, 3]);
      for (const s of STARS) { const p = eqv(hourAngle(Sd, s.ra), s.dec); kit.circle(ctx, p[0], p[1], p[2] >= 0 ? 1.8 : 1.2, p[2] >= 0 ? '#1b2a4a' : '#aab3c5', null); }
      // coordinates of the body: the hour circle, δ and α arcs
      const t0 = hourAngle(Sd, o.ra);
      const hc: P3[] = []; for (let d = 90; d >= Math.min(0, o.dec); d -= 2) hc.push(eqv(t0, d));
      path(hc, D.violet, 1.2);
      const da: P3[] = []; for (let k = 0; k <= 20; k++) da.push(eqv(t0, (o.dec * k) / 20));
      path(da, D.red, 2.6);
      const aa: P3[] = []; for (let k = 0; k <= 40; k++) aa.push(eqv(Sd - (o.ra * k) / 40, 0));
      path(aa, '#1098ad', 2.6);
      const g = eqv(Sd, 0), sp = eqv(t0, o.dec);
      kit.circle(ctx, g[0], g[1], 3.5, D.orange, null); label(g, 'γ', D.orange, 10, -8);
      if (o.id.startsWith('sun')) kit.circle(ctx, sp[0], sp[1], 7, '#ffd43b', D.orange, 1.5);
      ctx.strokeStyle = D.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sp[0], sp[1], 9, 0, 7); ctx.stroke();
      kit.circle(ctx, CX, CY, 3, D.ink, null);
      label(P, 'P', D.ink, 12, -6); label(P2, "P'", D.mute, 12, 8); label(Z, 'Z', D.ink, 10, -8);
      const pts: [keyof typeof S.pts, P3][] = [['N', [1, 0, 0]], ['S', [-1, 0, 0]], ['E', [0, 1, 0]], ['W', [0, -1, 0]]];
      for (const [k, v] of pts) { const p = scr(v); label(p, S.pts[k], D.green, p[0] < CX ? -12 : 12, 10); }
      // star map
      map(false);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.2; ctx.strokeRect(MX, MY, 24 * PXH, 150 * PXD);
      for (let a = 0; a <= 24; a += 2) { const [x] = mapXY(a, 0); kit.txt(ctx, `${a}ʰ`, x, MY + 150 * PXD + 10, { size: 10, color: D.mute }); }
      for (let d = -60; d <= 90; d += 30) { const [, y] = mapXY(0, d); kit.txt(ctx, `${d}°`, MX - 4, y, { size: 10, color: D.mute, align: 'right' }); }
      kit.txt(ctx, `α ←`, MX + 24 * PXH, MY - 10, { size: 11, align: 'right', weight: 600 });
      kit.txt(ctx, 'δ', MX - 4, MY - 10, { size: 11, align: 'right', weight: 600 });
      const [mx, my] = mapXY(o.ra, o.dec);
      magnifier(ctx, [mx - 27, my - 16, 54, 32], [MX, 300, 270, 160], () => {
        map(true);
        for (let a = Math.ceil(o.ra - 2); a <= Math.min(24, o.ra + 2); a += 1) { const [x] = mapXY(a, 0); for (let d = Math.ceil((o.dec - 20) / 10) * 10; d <= Math.min(90, o.dec + 20); d += 10) kit.txt(ctx, `${a}ʰ ${d}°`, x + 1, mapXY(0, d)[1] - 1.2, { size: 2.2, color: '#6b7a99', align: 'left' }); }
      }, S.zoom);
      // readouts
      const Hh = hourAngle(Sd, o.ra), [sh, sm] = hm(Sd);
      kit.box(ctx, 740, 300, 142, 160, D.soft, D.rule, 8);
      kit.txt(ctx, o[c.lang], 811, 318, { size: 12, weight: 700 });
      kit.txt(ctx, `φ = ${c.n(lat, 1)}°`, 752, 344, { size: 12, align: 'left' });
      kit.txt(ctx, `S = ${sh} ${S.h} ${sm} ${S.min}`, 752, 366, { size: 12, align: 'left' });
      kit.txt(ctx, `t = ${c.n(Hh, 2)} ${S.h}`, 752, 388, { size: 12, align: 'left' });
      kit.txt(ctx, `h = ${c.n(altitude(lat, o.dec, Hh), 1)}°`, 752, 414, { size: 13, align: 'left', weight: 600, color: D.green });
      kit.txt(ctx, `A = ${c.n(azimuth(lat, o.dec, Hh), 1)}°`, 752, 438, { size: 13, align: 'left', weight: 600, color: D.green });
      const leg: [string, string, number, number][] = [['#2f6fdf', S.eq, 20, 470], [D.orange, S.ecl, 170, 470], [D.green, S.hor, 290, 470], ['#1098ad', S.aArc, 20, 490], [D.red, S.dArc, 170, 490], [D.violet, S.hc, 290, 490]];
      for (const [col, s, x, y] of leg) { kit.line(ctx, x, y, x + 22, y, col, col === '#1098ad' || col === D.red ? 2.6 : 1.6); kit.txt(ctx, s, x + 28, y, { size: 11, align: 'left', color: D.mute }); }
    });
    c.msg.say(S.start);
  },
});
