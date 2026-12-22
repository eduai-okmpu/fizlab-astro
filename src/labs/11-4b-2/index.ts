/** 11.4B-2 Distances to the stars: record the light curve of a Cepheid, read its period and mean magnitude, and find the distance from the period–luminosity relation; compare with the parallax. */
import * as kit from '../../kit';
import { mark } from '../_lib/D-mech';
import { sci } from '../_lib/E-waves';
import { CEPHEIDS, LY_PER_PC, plMag, fromModulus, fromParallax, meanMag, magAt, timeAxis, modulus } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жұлдыздарға дейінгі қашықтықты анықтау әдістерімен танысу: жылдық параллакс және «стандартты шам» — цефеидалар. Цефеиданың жарқырау қисығынан периоды мен орташа жұлдыздық шамасын анықтап, оған дейінгі қашықтықты есептеу.',
    equipment: ['Фотометрі бар телескоп моделі', 'Жұлдыздық шаманың уақытқа тәуелділігін жазатын құрылғы (жарқырау қисығы)', 'Цефеидалар каталогы (параллакстары белгілі)'],
    theory: [
      'Жақын жұлдыздардың қашықтығы жылдық параллакс бойынша табылады: $d = 1/p$ ($d$ — парсекпен, $p$ — доғалық секундпен). $1 "пк" ≈ 3,26$ жарық жылы. Параллакс өте кіші болғандықтан, бұл әдіс шамамен бірнеше мың парсекке дейін ғана жарайды.',
      'Жұлдыздың көрінерлік жарықтығы жұлдыздық шамамен $m$ өлшенеді: шама $5$-ке артса, жарықтық $100$ есе кемиді. Абсолют жұлдыздық шама $M$ — жұлдыздың $10$ пк қашықтықтан көрінетін шамасы. Қашықтық модулі: $$m - M = 5 "lg" d - 5, d = 10^{{m - M + 5}/5}$$',
      'Цефеидалар — жарықтығы тұрақты периодпен өзгеретін пульсацияланатын гигант жұлдыздар. Г. Ливитт (1912) периоды ұзын цефеиданың жарығырақ болатынын ашты. Период–жарқырау тәуелділігі: $$M = -2,43("lg" P - 1) - 4,05$$ ($P$ — тәулікпен). Периодты өлшеп, $M$-ді табамыз, ал $m$ мен $M$ бойынша — қашықтықты. Жақын цефеидалардың параллаксы бұл тәуелділікті тексеруге (калибрлеуге) мүмкіндік береді.',
    ],
    steps: [
      'Цефеиданы таңдаңыз. Телескоптағы жұлдыздың жарықтығы өзгереді, ал оң жақта оның жарқырау қисығы $m(t)$ жазылады (жоғарыда — жарық, төменде — күңгірт).',
      'Қисықтан екі көрші максимумның (ең жарық нүктелердің) арасындағы уақытты — $P$ периодын оқып, енгізіңіз.',
      'Ең жарық және ең күңгірт шамаларды оқып, олардың орташасын $⟨m⟩$ енгізіңіз. Кестеге жазыңыз: $M$ және $d$ есептеледі.',
      'Параллаксы белгілі цефеидалар үшін екі әдіспен табылған қашықтықты салыстырыңыз. $M("lg" P)$ графигінде параллакс бойынша табылған $M$ нүктелері түзу бойында жата ма? Содан кейін басқа галактикалардағы цефеидаларға дейінгі қашықтықты табыңыз.',
    ],
    questions: [
      'Цефеида Дельтасының қашықтығы екі әдіспен бірдей шықты ма? Неге цефеидаларды «стандартты шам» деп атайды?',
      'Неге Андромеда галактикасындағы цефеиданың қашықтығын параллакспен өлшеу мүмкін емес?',
      'Екі цефеиданың периоды бірдей, ал біреуі екіншісінен $5$ жұлдыздық шамаға күңгірт. Қашықтықтары неше есе ерекшеленеді?',
      'Жұлдызаралық шаң жарықты жұтады. Ол ескерілмесе, табылған қашықтық үлкейе ме, кішірейе ме?',
    ],
  },
  en: {
    aim: 'To get to know the methods of finding distances to stars: the annual parallax and Cepheids as “standard candles”. To read the period and mean magnitude of a Cepheid from its light curve and work out its distance.',
    equipment: ['A model telescope with a photometer', 'A recorder of magnitude against time (light curve)', 'A catalogue of Cepheids (some with known parallaxes)'],
    theory: [
      'The distance of nearby stars is found from the annual parallax: $d = 1/p$ ($d$ in parsecs, $p$ in arcseconds). $1 "pc" ≈ 3.26$ light years. Parallaxes are tiny, so the method works only out to a few thousand parsecs.',
      'The apparent brightness of a star is measured by its magnitude $m$: $5$ magnitudes more means $100$ times fainter. The absolute magnitude $M$ is the magnitude the star would have at $10$ pc. The distance modulus is $$m - M = 5 "lg" d - 5, d = 10^{{m - M + 5}/5}$$',
      'Cepheids are pulsating giant stars whose brightness changes with a steady period. H. Leavitt (1912) found that Cepheids with longer periods are brighter. The period–luminosity relation is $$M = -2.43("lg" P - 1) - 4.05$$ ($P$ in days). Measuring the period gives $M$, and $m$ and $M$ give the distance. The parallaxes of nearby Cepheids let us check (calibrate) this relation.',
    ],
    steps: [
      'Choose a Cepheid. Its brightness in the telescope changes, and its light curve $m(t)$ is drawn on the right (bright at the top, faint at the bottom).',
      'Read the time between two neighbouring maxima (brightest points) — the period $P$ — and enter it.',
      'Read the brightest and the faintest magnitudes and enter their mean $⟨m⟩$. Record: $M$ and $d$ are worked out.',
      'For Cepheids with known parallaxes compare the distances found by the two methods. On the graph of $M("lg" P)$, do the points of $M$ found from the parallax lie on the line? Then find the distances of Cepheids in other galaxies.',
    ],
    questions: [
      'Did the two methods give the same distance for Delta Cephei? Why are Cepheids called “standard candles”?',
      'Why can the distance of a Cepheid in the Andromeda Galaxy not be measured by parallax?',
      'Two Cepheids have the same period, but one is $5$ magnitudes fainter. How many times farther away is it?',
      'Interstellar dust absorbs light. If it is ignored, is the distance found too large or too small?',
    ],
  },
};

const W = 900, H = 500, TX = 146, TY = 148, TR = 118, PX = 356, PY = 34, PW = 520, PH = 392;
const FIELD = Array.from({ length: 40 }, (_, i) => [Math.sin(i * 12.9898) * 43758.5 % 1, Math.sin(i * 78.233) * 12345.7 % 1, (i * 37) % 5]);

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Телескоптағы цефеида және оның жарқырау қисығы m(t)', cep: 'Цефеида', P: 'Период P', mm: 'Орташа шама ⟨m⟩', day: 'тәул.', restart: 'Бақылауды қайта бастау', tel: 'Телескоп', t: 'Уақыт t, тәул.', m: 'Жұлдыздық шама m', plx: (p: string, d: string) => `Параллакс p = ${p} мсек  →  d = ${d}`, noPlx: 'Параллаксы өлшенбейді: тым алыс', time: (v: string) => `Бақылау: t = ${v} тәул.`, need: 'P мен ⟨m⟩ мәндерін енгізіңіз.', wait: 'Қисық толық жазылғанша күтіңіз.', ok: 'Дұрыс оқылды!', bad: (p: string, m: string) => `Қате. P = ${p} тәул., ⟨m⟩ = ${m}.`, pc: 'пк', kpc: 'кпк', Mpc: 'Мпк', bright: 'жарығырақ', faint: 'күңгірттеу', plc: 'Период–жарқырау тәуелділігі: M мен lg P', plLine: 'M = −2,43(lg P − 1) − 4,05', plCal: 'M параллакс бойынша', plFar: 'алыс цефеидалар', col: { n: '№', s: 'Цефеида', P: 'P, тәул.', m: '⟨m⟩', M: 'M', mod: 'm − M', d: 'd', ly: 'd, жарық жылы', dp: 'd параллакс бойынша', ch: 'Тексеру' }, start: 'Цефеиданы таңдап, жарқырау қисығы жазылғанша бақылаңыз.' },
      { scene: 'A Cepheid in the telescope and its light curve m(t)', cep: 'Cepheid', P: 'Period P', mm: 'Mean magnitude ⟨m⟩', day: 'd', restart: 'Restart the record', tel: 'Telescope', t: 'Time t, days', m: 'Magnitude m', plx: (p: string, d: string) => `Parallax p = ${p} mas  →  d = ${d}`, noPlx: 'No measurable parallax: too far', time: (v: string) => `Observing: t = ${v} days`, need: 'Enter P and ⟨m⟩.', wait: 'Wait until the whole curve is recorded.', ok: 'Read correctly!', bad: (p: string, m: string) => `Wrong. P = ${p} d, ⟨m⟩ = ${m}.`, pc: 'pc', kpc: 'kpc', Mpc: 'Mpc', bright: 'brighter', faint: 'fainter', plc: 'Period–luminosity relation: M against lg P', plLine: 'M = −2.43(lg P − 1) − 4.05', plCal: 'M from the parallax', plFar: 'distant Cepheids', col: { n: 'No.', s: 'Cepheid', P: 'P, d', m: '⟨m⟩', M: 'M', mod: 'm − M', d: 'd', ly: 'd, light years', dp: 'd from parallax', ch: 'Check' }, start: 'Choose a Cepheid and watch until its light curve is recorded.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, tc = 0;
    const cep = () => CEPHEIDS[ci];
    const fmtD = (d: number) => (d < 1e4 ? `${c.n(d, 0)} ${S.pc}` : d < 1e6 ? `${c.n(d / 1e3, 1)} ${S.kpc}` : `${c.n(d / 1e6, 1)} ${S.Mpc}`);
    const yAxis = () => { const m0 = meanMag(cep()), a = cep().A + 0.15; return { top: Math.floor((m0 - a) * 10) / 10, bot: Math.ceil((m0 + a) * 10) / 10 }; };

    const cS = c.select<string>({ label: S.cep, options: CEPHEIDS.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { ci = Number(v); tc = 0; pE.clear(); mE.clear(); } });
    const rB = c.button(S.restart, () => { tc = 0; });
    const pE = c.entry({ label: S.P, unit: S.day }), mE = c.entry({ label: S.mm, unit: '' });
    type Row = { s: string; P: number; m: number; plx?: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const P = pE.read(), m = mE.read(), x = cep(), ax = timeAxis(x.P);
      if (P === null || m === null || P <= 0) { c.msg.say(S.need); return; }
      if (tc < ax.span) { c.msg.say(S.wait); return; }
      const ok = Math.abs(P - x.P) <= ax.minor + 1e-9 + kit.slack(x.P) && Math.abs(m - meanMag(x)) <= 0.05 + 1e-9 + kit.slack(meanMag(x));
      table.add({ s: x[L], P, m, plx: x.plx, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(x.P, 2), c.n(meanMag(x), 2)));
      const M = plMag(P);
      if (x.plx) { calib.points.push([Math.log10(P), m - modulus(fromParallax(x.plx / 1000))]); calib.points.sort((a, b) => a[0] - b[0]); }
      else far.points.push([Math.log10(P), M]);
      chart.draw();
      c.result({ cepheid: x.id, P, m, M, d: fromModulus(m, M), correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', cS.el, c.acts(rB)), c.group('', pE.el, mE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => r.s },
      { head: S.col.P, cell: (r) => c.n(r.P, 2) },
      { head: S.col.m, cell: (r) => c.n(r.m, 2) },
      { head: S.col.M, cell: (r) => c.n(plMag(r.P), 2) },
      { head: S.col.mod, cell: (r) => c.n(r.m - plMag(r.P), 2) },
      { head: S.col.d, cell: (r) => fmtD(fromModulus(r.m, plMag(r.P))) },
      { head: S.col.ly, cell: (r) => sci(fromModulus(r.m, plMag(r.P)) * LY_PER_PC, 2, L) },
      { head: S.col.dp, cell: (r) => (r.plx ? fmtD(fromParallax(r.plx / 1000)) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);

    const chart = c.chart({ title: S.plc, xLabel: 'lg P', yLabel: 'M', x: [0.4, 1.8], y: [-7.5, -2], legend: true });
    chart.add({ name: S.plLine, color: '#9aa1ad', points: [[0.4, plMag(10 ** 0.4)], [1.8, plMag(10 ** 1.8)]], dash: [5, 4] });
    const calib = chart.add({ name: S.plCal, color: D.red, points: [], dots: true });
    const far = chart.add({ name: S.plFar, color: D.ac, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ cep: cep(), tc }));
    c.loop((dt) => {
      const x = cep(), ax = timeAxis(x.P), { top, bot } = yAxis();
      tc = Math.min(ax.span, tc + (dt * ax.span) / 9);
      const m = magAt(x, tc), k = 10 ** (-0.4 * (m - meanMag(x)));
      st.begin();
      // ── the telescope view
      kit.txt(ctx, S.tel, TX, 16, { size: 12, weight: 600, color: D.mute });
      kit.circle(ctx, TX, TY, TR, '#eef2f8', D.line, 2);
      ctx.save(); ctx.beginPath(); ctx.arc(TX, TY, TR - 1, 0, Math.PI * 2); ctx.clip();
      if (x.d > 1e4) {
        const g = ctx.createRadialGradient(TX + 10, TY - 5, 5, TX + 10, TY - 5, 110);
        g.addColorStop(0, 'rgba(173,181,200,0.75)'); g.addColorStop(1, 'rgba(173,181,200,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(TX + 10, TY - 5, 120, 60, -0.5, 0, Math.PI * 2); ctx.fill();
      }
      for (const [u, v, s] of FIELD) kit.circle(ctx, TX + u * TR, TY + v * TR, 1 + s * 0.4, '#6c7380', null);
      ctx.restore();
      const g = ctx.createRadialGradient(TX, TY, 0, TX, TY, 18 * k);
      g.addColorStop(0, '#fff7d6'); g.addColorStop(0.35, 'rgba(255,200,90,0.95)'); g.addColorStop(1, 'rgba(255,200,90,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(TX, TY, 18 * k, 0, Math.PI * 2); ctx.fill();
      kit.circle(ctx, TX, TY, 3.5 * Math.sqrt(k), '#e8590c', null);
      kit.line(ctx, TX - 30, TY, TX - 16, TY, D.red, 1); kit.line(ctx, TX + 16, TY, TX + 30, TY, D.red, 1);
      kit.line(ctx, TX, TY - 30, TX, TY - 16, D.red, 1); kit.line(ctx, TX, TY + 16, TX, TY + 30, D.red, 1);
      // ── the card
      kit.box(ctx, 14, 290, 300, 196, D.soft, D.rule, 8);
      kit.txtWrap(ctx, x[L], 28, 310, 276, { size: 14, weight: 700, align: 'left' });
      kit.txt(ctx, L === 'kk' ? x.whereKk : x.whereEn, 28, 352, { size: 12, align: 'left', color: D.mute });
      kit.txtWrap(ctx, x.plx ? S.plx(c.n(x.plx, 2), fmtD(fromParallax(x.plx / 1000))) : S.noPlx, 28, 380, 276, { size: 12, align: 'left' });
      kit.txt(ctx, S.time(c.n(tc, 1)), 28, 420, { size: 13, weight: 600, align: 'left' });
      kit.txt(ctx, `m = ${c.n(m, 2)}`, 28, 448, { size: 13, weight: 600, align: 'left', color: '#e8590c' });
      // ── the light curve
      const Xp = (t: number) => PX + (t / ax.span) * PW, Yp = (v: number) => PY + ((v - top) / (bot - top)) * PH;
      kit.box(ctx, PX, PY, PW, PH, '#fff', D.line, 0);
      const nT = Math.round(ax.span / ax.minor);
      for (let i = 0; i <= nT; i++) {
        const t = i * ax.minor, maj = Math.abs(t / ax.major - Math.round(t / ax.major)) < 1e-6;
        kit.line(ctx, Xp(t), PY, Xp(t), PY + PH, maj ? '#ced4da' : '#eef0f3', 1);
        if (maj) kit.txt(ctx, c.n(t, ax.major < 1 ? 1 : 0), Xp(t), PY + PH + 12, { size: 11, color: D.mute });
      }
      const nM = Math.round((bot - top) / 0.05), lab = bot - top > 1.25 ? 0.2 : 0.1;
      for (let i = 0; i <= nM; i++) {
        const v = top + i * 0.05, maj = Math.abs(v / 0.1 - Math.round(v / 0.1)) < 1e-6;
        kit.line(ctx, PX, Yp(v), PX + PW, Yp(v), maj ? '#ced4da' : '#eef0f3', 1);
        if (Math.abs(v / lab - Math.round(v / lab)) < 1e-6) kit.txt(ctx, c.n(v, 1), PX - 6, Yp(v), { size: 11, color: D.mute, align: 'right' });
      }
      kit.txt(ctx, S.t, PX + PW, PY + PH + 32, { size: 12, align: 'right' });
      kit.txt(ctx, S.m, PX - 40, PY - 18, { size: 12, align: 'left' });
      kit.txt(ctx, `↑ ${S.bright}`, PX + PW - 4, PY + 10, { size: 10, color: D.mute, align: 'right' });
      kit.txt(ctx, `↓ ${S.faint}`, PX + PW - 4, PY + PH - 10, { size: 10, color: D.mute, align: 'right' });
      ctx.strokeStyle = '#e8590c'; ctx.lineWidth = 1.8; ctx.beginPath();
      const n = 400;
      for (let i = 0; i <= n * (tc / ax.span); i++) { const t = (i / n) * ax.span; i ? ctx.lineTo(Xp(t), Yp(magAt(x, t))) : ctx.moveTo(Xp(t), Yp(magAt(x, t))); }
      ctx.stroke();
      for (let i = 0; i <= 60 * (tc / ax.span); i++) { const t = (i / 60) * ax.span; kit.circle(ctx, Xp(t), Yp(magAt(x, t)), 2.2, '#e8590c', null); }
      if (tc < ax.span) kit.line(ctx, Xp(tc), PY, Xp(tc), PY + PH, 'rgba(29,43,216,0.5)', 1, [4, 3]);
    });
    c.msg.say(S.start);
  },
});
