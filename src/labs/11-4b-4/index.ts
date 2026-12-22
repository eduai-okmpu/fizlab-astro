/** 11.4B-4 Hubble's law: read the redshifted Ca II K line in galaxy spectra, find v = cz, plot v against d, fit H₀ and find the Hubble time. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { mark } from '../_lib/D-mech';
import { GALAXIES, LAMBDA_K, LAMBDA_H, observed, redshift, velocity, hubbleFit, hubbleTime } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Галактикалар спектріндегі сызықтардың қызыл ығысуын өлшеп, олардың алыстау жылдамдығын табу, Хаббл заңын тексеру, Хаббл тұрақтысын $H_0$ және Әлемнің жасын бағалау.',
    equipment: ['Телескоп пен спектрограф моделі', 'Салыстыру үшін зертханалық спектр', 'Толқын ұзындығы шкаласы (нм) және ұлғайтқыш', 'Галактикаларға дейінгі қашықтықтар кестесі'],
    theory: [
      'Жарық көзі бізден алыстаса, оның спектріндегі сызықтар ұзын толқындар жаққа ығысады (Доплер эффектісі). Қызыл ығысу: $$z = {λ - λ_0}/{λ_0}$$ Жылдамдық жарық жылдамдығынан әлдеқайда кіші болса ($z ≪ 1$): $v = cz$, $c = 3·10^5$ км/с.',
      'Галактикалар спектрінде кальцийдің жұтылу сызықтары айқын көрінеді: K ($λ_0 = 393,37$ нм) және H ($λ_0 = 396,85$ нм).',
      'Э. Хаббл (1929) галактикалардың алыстау жылдамдығы оларға дейінгі қашықтыққа пропорционал екенін ашты: $$v = H_0 d$$ мұндағы $H_0 ≈ 70$ км/(с·Мпк) — Хаббл тұрақтысы. Бұл Әлемнің ұлғаюының дәлелі.',
      'Егер ұлғаю жылдамдығы тұрақты болса, барлық галактикалар бір нүктеден $t = d/v = 1/H_0$ уақыт бұрын шыққан. Хаббл уақыты $1/H_0$ Әлемнің жасын бағалайды (шамамен $14$ млрд жыл).',
    ],
    steps: [
      'Галактиканы таңдаңыз. Оның спектрін зертханалық спектрмен салыстырыңыз: сызықтар қай жаққа ығысқан?',
      'Ұлғайтқыштан галактика спектріндегі K сызығының толқын ұзындығын $λ$ $0,1$ нм дәлдікпен оқып, енгізіңіз.',
      'Кестеге жазыңыз: $z$, $v = cz$ және $v/d$ есептеледі. Барлық галактикалар үшін қайталаңыз.',
      'Графиктегі нүктелер арқылы координаттар басынан өтетін түзу жүргізіледі. Оның көлбеулігі — $H_0$. Хаббл уақытын $1/H_0$ есептеңіз.',
    ],
    questions: [
      'Неліктен барлық галактикалардың спектрі қызыл жаққа ығысқан? Бұл Әлемнің ұлғаюы туралы не айтады?',
      'Сіз тапқан $H_0$ мәні қандай? Оның бірлігі км/(с·Мпк) нені білдіреді?',
      '$1/H_0$ бойынша Әлемнің жасын бағалаңыз. Неліктен бұл тек бағалау ғана?',
      'Спектріндегі K сызығы $410,0$ нм болатын галактикаға дейінгі қашықтық қандай?',
    ],
  },
  en: {
    aim: 'To measure the redshift of lines in the spectra of galaxies, find their speeds of recession, check Hubble’s law and estimate the Hubble constant $H_0$ and the age of the Universe.',
    equipment: ['A model telescope and spectrograph', 'A laboratory spectrum for comparison', 'A wavelength scale (nm) and a magnifier', 'A table of distances to the galaxies'],
    theory: [
      'When a light source moves away from us, the lines in its spectrum shift towards longer waves (the Doppler effect). The redshift is $$z = {λ - λ_0}/{λ_0}$$ For speeds much less than the speed of light ($z ≪ 1$): $v = cz$, $c = 3·10^5$ km/s.',
      'The absorption lines of calcium stand out in the spectra of galaxies: K ($λ_0 = 393.37$ nm) and H ($λ_0 = 396.85$ nm).',
      'E. Hubble (1929) found that the speed at which galaxies recede is proportional to their distance: $$v = H_0 d$$ where $H_0 ≈ 70$ km/(s·Mpc) is the Hubble constant. This is the evidence that the Universe expands.',
      'If the expansion went at a steady rate, all galaxies left one point a time $t = d/v = 1/H_0$ ago. The Hubble time $1/H_0$ estimates the age of the Universe (about $14$ billion years).',
    ],
    steps: [
      'Choose a galaxy. Compare its spectrum with the laboratory spectrum: which way have the lines moved?',
      'Read in the magnifier the wavelength $λ$ of the K line in the galaxy’s spectrum to $0.1$ nm and enter it.',
      'Record: $z$, $v = cz$ and $v/d$ are worked out. Repeat for all the galaxies.',
      'A straight line through the origin is drawn through the points of the graph. Its slope is $H_0$. Work out the Hubble time $1/H_0$.',
    ],
    questions: [
      'Why are the spectra of all the galaxies shifted to the red? What does this say about the Universe?',
      'What value of $H_0$ did you find? What does its unit km/(s·Mpc) mean?',
      'Estimate the age of the Universe from $1/H_0$. Why is this only an estimate?',
      'How far away is a galaxy whose K line is at $410.0$ nm?',
    ],
  },
};

const W = 900, H = 500, L0 = 385, L1 = 435, SX0 = 74, SX1 = 874, LAB_Y = 150, GAL_Y = 196, SH = 30;
const X = (l: number) => SX0 + ((l - L0) / (L1 - L0)) * (SX1 - SX0);

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Галактика бейнесі, зертханалық және галактика спектрлері, толқын ұзындығының шкаласы', gal: 'Галактика', lam: 'K сызығы λ', nm: 'нм', dist: (d: string) => `Қашықтығы d = ${d} Мпк (цефеидалар мен Ia типті асқын жаңа жұлдыздар бойынша)`, lines: 'Кальций сызықтары: K — 393,37 нм, H — 396,85 нм', lab: 'Зертханалық спектр', spec: 'Галактика спектрі', zoom: 'Ұлғайтқыш (бөлік 0,1 нм)', need: 'K сызығының толқын ұзындығын енгізіңіз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате. λ = ${v} нм.`, exp: 'Әлем ұлғаюда: әр галактика басқаларынан қашықтығына пропорционал жылдамдықпен алыстайды', us: 'біз', fit: (h: string, t: string) => `H₀ ≈ ${h} км/(с·Мпк);  1/H₀ ≈ ${t} млрд жыл`, fitNone: 'H₀ мен Хаббл уақыты кемінде екі өлшеуден кейін есептеледі.', col: { n: '№', g: 'Галактика', d: 'd, Мпк', l: 'λ, нм', z: 'z', v: 'v, км/с', h: 'v/d, км/(с·Мпк)', ch: 'Тексеру' }, chart: 'Галактикалардың алыстау жылдамдығының қашықтыққа тәуелділігі', start: 'Галактиканы таңдап, оның спектріндегі K сызығының орнын ұлғайтқыштан оқыңыз.' },
      { scene: 'A picture of a galaxy, the laboratory and galaxy spectra and a wavelength scale', gal: 'Galaxy', lam: 'K line λ', nm: 'nm', dist: (d: string) => `Distance d = ${d} Mpc (from Cepheids and type Ia supernovae)`, lines: 'Calcium lines: K — 393.37 nm, H — 396.85 nm', lab: 'Laboratory spectrum', spec: 'Galaxy spectrum', zoom: 'Magnifier (division 0.1 nm)', need: 'Enter the wavelength of the K line.', ok: 'Read correctly!', bad: (v: string) => `Wrong. λ = ${v} nm.`, exp: 'The Universe expands: every galaxy moves away from the others at a speed proportional to the distance', us: 'us', fit: (h: string, t: string) => `H₀ ≈ ${h} km/(s·Mpc);  1/H₀ ≈ ${t} billion years`, fitNone: 'H₀ and the Hubble time are worked out after at least two readings.', col: { n: 'No.', g: 'Galaxy', d: 'd, Mpc', l: 'λ, nm', z: 'z', v: 'v, km/s', h: 'v/d, km/(s·Mpc)', ch: 'Check' }, chart: 'Speed of recession of galaxies against distance', start: 'Choose a galaxy and read the position of the K line in its spectrum in the magnifier.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let gi = 0;
    const gal = () => GALAXIES[gi];
    const gS = c.select<string>({ label: S.gal, options: GALAXIES.map((g, i) => ({ value: String(i), text: g[L] })), value: '0', onChange: (v) => { gi = Number(v); lE.clear(); } });
    const lE = c.entry({ label: S.lam, unit: S.nm });
    const fitNote = c.note(S.fitNone);
    type Row = { g: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const l = lE.read(), g = gal(), tl = observed(LAMBDA_K, g.v);
      if (l === null || l <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(l - tl) <= 0.05 + 1e-6 + kit.slack(tl), v = velocity(redshift(l, LAMBDA_K));
      table.add({ g: gi, l, ok });
      dots.points.push([g.d, v]);
      if (dots.points.length >= 2) {
        const Hf = hubbleFit(dots.points as [number, number][]);
        fitLine.points.splice(0, 2, [0, 0], [320, 320 * Hf]); fitLine.name = `H₀ ≈ ${c.n(Hf, 0)}`;
        fitNote.set(S.fit(c.n(Hf, 0), c.n(hubbleTime(Hf), 1)));
      }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tl, 2)));
      c.result({ galaxy: g.id, d: g.d, lambda: l, z: redshift(l, LAMBDA_K), v, correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', gS.el), c.group('', lE.el, c.acts(recB), fitNote.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GALAXIES[r.g][L] },
      { head: S.col.d, cell: (r) => c.n(GALAXIES[r.g].d, Number.isInteger(GALAXIES[r.g].d) ? 0 : 1) },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.z, cell: (r) => c.n(redshift(r.l, LAMBDA_K), 4) },
      { head: S.col.v, cell: (r) => c.n(velocity(redshift(r.l, LAMBDA_K)), 0) },
      { head: S.col.h, cell: (r) => c.n(velocity(redshift(r.l, LAMBDA_K)) / GALAXIES[r.g].d, 0) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('d, Мпк', 'd, Mpc'), yLabel: c.t('v, км/с', 'v, km/s'), x: [0, 320], y: [0, 24000], legend: true });
    const fitLine = chart.add({ name: '', color: '#adb5bd', points: [], dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const strip = (y: number, lines: number[]) => {
      for (let x = SX0; x < SX1; x += 2) { ctx.fillStyle = F.wavelengthColor(L0 + ((x - SX0) / (SX1 - SX0)) * (L1 - L0), 0.55); ctx.fillRect(x, y, 2, SH); }
      for (const l of lines) { const x = X(l); ctx.fillStyle = 'rgba(20,17,15,0.85)'; ctx.fillRect(x - 1.2, y, 2.4, SH); }
      ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.strokeRect(SX0, y, SX1 - SX0, SH);
    };
    const scaleNm = (fine: boolean) => {
      const y = GAL_Y + SH, step = fine ? 0.1 : 0.5;
      for (let i = 0; i <= (L1 - L0) / step + 1e-6; i++) {
        const l = L0 + i * step, x = X(l), r = Math.round(l * 10), maj = r % 50 === 0, one = r % 10 === 0;
        const len = maj ? 12 : one ? 9 : r % 5 === 0 ? 6 : 3.5;
        kit.line(ctx, x, y, x, y + len, D.ink, fine ? 0.4 : 0.8);
        if (maj || (fine && one)) kit.txt(ctx, String(Math.round(l)), x, y + 20, { size: fine ? 3.4 : 11, color: D.mute });
      }
    };

    c.view3d(() => ({ gi, gal: gal() }));
    c.loop((_, time) => {
      const g = gal(), lk = observed(LAMBDA_K, g.v), lh = observed(LAMBDA_H, g.v);
      st.begin();
      // ── the galaxy in the telescope
      kit.box(ctx, 14, 14, 230, 112, '#eef2f8', D.line, 6);
      ctx.save(); ctx.beginPath(); ctx.rect(14, 14, 230, 112); ctx.clip();
      for (let i = 0; i < 26; i++) kit.circle(ctx, 20 + ((i * 97) % 220), 20 + ((i * 53) % 100), i % 7 === 0 ? 1.4 : 0.8, 'rgba(98,101,111,0.7)', null);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(200,180,140,0.45)'; ctx.beginPath(); ctx.ellipse(30 + ((i * 71) % 200), 24 + ((i * 37) % 90), 3 + (i % 3), 1.6 + (i % 2), i, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
      const rx = Math.max(10, Math.min(95, 1400 / g.d)), gr = ctx.createRadialGradient(129, 70, 0, 129, 70, rx);
      gr.addColorStop(0, 'rgba(255,244,214,1)'); gr.addColorStop(0.3, 'rgba(232,206,160,0.85)'); gr.addColorStop(1, 'rgba(200,190,170,0)');
      ctx.save(); ctx.translate(129, 70); ctx.scale(1, g.shape); ctx.translate(-129, -70);
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(129, 70, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      kit.txt(ctx, g[L], 260, 30, { size: 16, weight: 700, align: 'left' });
      kit.txt(ctx, S.dist(c.n(g.d, Number.isInteger(g.d) ? 0 : 1)), 260, 58, { size: 12, align: 'left' });
      kit.txt(ctx, S.lines, 260, 84, { size: 12, align: 'left', color: D.mute });
      // ── the spectra
      kit.txt(ctx, S.lab, SX1, LAB_Y - 10, { size: 12, align: 'right', weight: 600 });
      kit.txt(ctx, S.spec, SX1, GAL_Y - 8, { size: 12, align: 'right', weight: 600 });
      strip(LAB_Y, [LAMBDA_K, LAMBDA_H]);
      strip(GAL_Y, [lk, lh]);
      kit.txt(ctx, 'K', X(LAMBDA_K), LAB_Y - 10, { size: 12, weight: 700 });
      kit.txt(ctx, 'H', X(LAMBDA_H), LAB_Y - 10, { size: 12, weight: 700 });
      kit.line(ctx, X(LAMBDA_K), LAB_Y + SH, X(LAMBDA_K), GAL_Y + SH, 'rgba(20,17,15,0.45)', 1, [3, 3]);
      if (lk - LAMBDA_K > 0.6) kit.arrow(ctx, X(LAMBDA_K), GAL_Y - 6, X(lk), GAL_Y - 6, D.red, 1.5, 6);
      scaleNm(false);
      kit.txt(ctx, `λ, ${S.nm}`, SX1, GAL_Y + SH + 36, { size: 11, color: D.mute, align: 'right' });
      kit.inset(ctx, [X(lk) - 38, GAL_Y + 6, 76, 50], [14, 286, 300, 198], () => { strip(GAL_Y, [lk, lh]); scaleNm(true); }, S.zoom);
      // ── the expanding Universe
      kit.box(ctx, 330, 286, W - 344, 198, D.soft, D.rule, 8);
      kit.txtWrap(ctx, S.exp, 344, 304, W - 380, { size: 12, align: 'left', color: D.mute });
      const k = 1 + 0.35 * ((time / 6) % 1), cx = 610, cy = 404;
      for (let i = -3; i <= 3; i++) for (let j = -1; j <= 1; j++) {
        const x = cx + i * 52 * k, y = cy + j * 36 * k;
        if (Math.abs(x - cx) > 260 || Math.abs(y - cy) > 74) continue;
        if (i || j) kit.arrow(ctx, x, y, x + i * 10 * k, y + j * 7 * k, 'rgba(214,69,53,0.6)', 1.4, 6);
        kit.circle(ctx, x, y, i || j ? 4 : 6, i || j ? '#c9a66b' : D.ac, null);
      }
      kit.txt(ctx, S.us, cx, cy + 16, { size: 11, color: D.ac, weight: 600 });
    });
    c.msg.say(S.start);
  },
});
