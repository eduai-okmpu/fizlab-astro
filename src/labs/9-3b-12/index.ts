/** 9.3B-12 Dispersion of white light in a glass prism: the angle of least deviation for each colour and the refractive index n(λ) of real glasses. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { GLASSES, LINES, index, deviation, minDeviation, indexFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ақ жарықтың шыны призмада спектрге жіктелуін (дисперсиясын) бақылау; әр түс үшін ең аз ауытқу бұрышын өлшеп, шынының сыну көрсеткішінің толқын ұзындығына тәуелділігін анықтау.',
    equipment: ['Ақ жарық көзі және саңылау', 'Сындырушы бұрышы $A$ белгілі шыны призмалар (крон, флинт, ауыр флинт)', 'Бұрыш өлшегіш шкала (гониометр)', 'Ұлғайтқыш'],
    theory: [
      'Жарық дисперсиясы — заттың сыну көрсеткішінің жарықтың толқын ұзындығына (түсіне) тәуелділігі. Шыныда күлгін сәуленің сыну көрсеткіші қызыл сәуленікінен үлкен, сондықтан призма ақ жарықты спектрге жіктейді: күлгін сәуле ең көп, қызыл сәуле ең аз ауытқиды.',
      'Призмадан өткен сәуленің ауытқу бұрышы $δ$ түсу бұрышына $i$ тәуелді. Сәуле призма ішінде табанына параллель өткенде ауытқу ең аз болады, $δ_{min}$.',
      'Ең аз ауытқу бұрышы бойынша сыну көрсеткіші табылады: $$n = {"sin"{{A + δ_{min}}/2}}/{"sin"{A/2}}$$',
      'Түрлі түсті сәулелердің толқын ұзындықтары: қызыл $≈ 656$ нм, сары $≈ 589$ нм, жасыл $≈ 546$ нм, көк $≈ 436$ нм, күлгін $≈ 405$ нм.',
    ],
    steps: [
      'Шыныны, призманың сындырушы бұрышын $A$ және өлшейтін түсті таңдаңыз.',
      'Түсу бұрышын $i$ баяу өзгертіп, таңдалған түсті сәулені шкаладан бақылаңыз. Сәуле бір бағытта жылжып, тоқтап, кері қозғала бастаған сәтте ауытқу ең аз болады.',
      'Ұлғайтқыштан ең аз ауытқу бұрышын $δ_{min}$ оқып жазыңыз да, «Кестеге жазу» батырмасын басыңыз. Кестеде $n$ есептеледі.',
      'Барлық түстер үшін, сосын басқа шыны үшін қайталаңыз. $n(λ)$ графигін салыстырыңыз.',
    ],
    questions: [
      'Қай түсті сәуле ең көп ауытқиды? Оның сыну көрсеткіші қандай?',
      'Толқын ұзындығы кемігенде шынының сыну көрсеткіші қалай өзгереді?',
      'Қай шыны жарықты күштірек жіктейді: крон ба, флинт пе? Мұны графиктен қалай көруге болады?',
      'Кемпірқосақ қалай пайда болады? Онда призманың рөлін не атқарады?',
    ],
  },
  en: {
    aim: 'To observe white light being split into a spectrum (dispersion) by a glass prism; to measure the angle of least deviation for each colour and find how the refractive index of glass depends on the wavelength.',
    equipment: ['A white light source with a slit', 'Glass prisms of known apex angle $A$ (crown, flint, dense flint)', 'An angle scale (goniometer)', 'A magnifier'],
    theory: [
      'Dispersion of light is the dependence of the refractive index of a substance on the wavelength (colour) of light. In glass the refractive index for violet light is larger than for red, so a prism splits white light into a spectrum: violet is deviated most and red least.',
      'The angle of deviation $δ$ of a ray through a prism depends on the angle of incidence $i$. The deviation is least, $δ_{min}$, when the ray inside the prism runs parallel to its base.',
      'The refractive index is found from the angle of least deviation: $$n = {"sin"{{A + δ_{min}}/2}}/{"sin"{A/2}}$$',
      'Wavelengths of the colours: red $≈ 656$ nm, yellow $≈ 589$ nm, green $≈ 546$ nm, blue $≈ 436$ nm, violet $≈ 405$ nm.',
    ],
    steps: [
      'Choose the glass, the apex angle of the prism $A$ and the colour to measure.',
      'Slowly change the angle of incidence $i$ and watch the chosen coloured ray on the scale. When the ray moves one way, stops and starts to come back, the deviation is least.',
      'Read the least deviation $δ_{min}$ in the magnifier, enter it and press "Record in the table". The table works out $n$.',
      'Repeat for all colours, then for another glass. Compare the graphs of $n$ against $λ$.',
    ],
    questions: [
      'Which colour is deviated most? What is its refractive index?',
      'How does the refractive index of glass change as the wavelength gets shorter?',
      'Which glass splits light more strongly, crown or flint? How can you see it on the graph?',
      'How is a rainbow formed? What plays the part of the prism there?',
    ],
  },
};

const W = 900, H = 520, PX = 300, PY = 100, L = 230, R = 210, MIN = 20, MAX = 90;
const RAD = Math.PI / 180, COLORS = ['#2f6fdf', '#d9480f', '#7048e8'];
const dir = (a: number): [number, number] => [Math.cos(a * RAD), Math.sin(a * RAD)];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ақ жарық көзі, шыны призма, түрлі түсті сәулелер, бұрыш шкаласы және ұлғайтқыш', g: 'Шыны', A: 'Сындырушы бұрыш A', line: 'Өлшенетін түс', i: 'Түсу бұрышы i', d: 'Ең аз ауытқу δ(min)', need: 'Ұлғайтқыштан ең аз ауытқу бұрышын градуспен жазыңыз.', ok: (n: string) => `Дұрыс! n = ${n}.`, bad: (v: string) => `Дәл емес: δ(min) ≈ ${v}°. Түсу бұрышын баяу өзгертіп, сәуле кері бұрылатын сәтті табыңыз.`, tir: 'толық ішкі шағылу', lens: 'Ұлғайтқыш', lamp: 'ақ жарық', screen: 'Алыстағы экрандағы спектр (ауытқу δ, °)', scl: 'ауытқу бұрышы δ, °', col: { n: '№', g: 'Шыны', A: 'A, °', c: 'Түс', l: 'λ, нм', d: 'δ(min), °', nm: 'n (өлшеу)', nt: 'n (анықтама)', ch: 'Тексеру' }, chart: 'Сыну көрсеткішінің толқын ұзындығына тәуелділігі' },
      { scene: 'A white light source, a glass prism, coloured rays, an angle scale and a magnifier', g: 'Glass', A: 'Apex angle A', line: 'Colour to measure', i: 'Angle of incidence i', d: 'Least deviation δ(min)', need: 'Enter the least deviation from the magnifier in degrees.', ok: (n: string) => `Correct! n = ${n}.`, bad: (v: string) => `Too far off: δ(min) ≈ ${v}°. Change the angle of incidence slowly and find where the ray turns back.`, tir: 'total internal reflection', lens: 'Magnifier', lamp: 'white light', screen: 'Spectrum on a distant screen (deviation δ, °)', scl: 'deviation δ, °', col: { n: 'No.', g: 'Glass', A: 'A, °', c: 'Colour', l: 'λ, nm', d: 'δ(min), °', nm: 'n (measured)', nt: 'n (reference)', ch: 'Check' }, chart: 'Refractive index against wavelength' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let gi = 0, A = 60, li = 0, inc = 50;
    const glass = () => GLASSES[gi];
    const gSel = c.select<string>({ label: S.g, options: GLASSES.map((q, k) => ({ value: String(k), text: q[c.lang] })), value: '0', onChange: (v) => { gi = Number(v); } });
    const aSel = c.select<string>({ label: S.A, options: [60, 45].map((q) => ({ value: String(q), text: `${q}°` })), value: '60', onChange: (v) => { A = Number(v); } });
    const lSel = c.select<string>({ label: S.line, options: LINES.map((q, k) => ({ value: String(k), text: `${q[c.lang]} (${q.nm} ${c.t('нм', 'nm')})` })), value: '0', onChange: (v) => { li = Number(v); } });
    const iS = c.slider({ label: S.i, unit: '°', min: MIN, max: MAX, step: 0.5, value: inc, onInput: (v) => { inc = v; } });
    const dE = c.entry({ label: S.d, unit: '°' });
    type Row = { gi: number; A: number; li: number; d: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const d = dE.read();
      if (d === null || d <= 0) { c.msg.say(S.need); return; }
      const nt = index(glass(), LINES[li].nm), dt = minDeviation(nt, A), ok = Math.abs(d - dt) <= 0.3 + kit.slack(dt);
      table.add({ gi, A, li, d, ok });
      pts[gi].points.push([LINES[li].nm, indexFrom(A, d)]); pts[gi].points.sort((a, b) => a[0] - b[0]);
      if (!curves[gi].points.length) for (let nm = 400; nm <= 700; nm += 5) curves[gi].points.push([nm, index(glass(), nm)]);
      chart.draw();
      c.msg.say(ok ? S.ok(c.n(indexFrom(A, d), 3)) : S.bad(c.n(dt, 1)));
      c.result({ glass: glass().id, A_deg: A, colour: LINES[li].id, nm: LINES[li].nm, dmin_deg: d, n: indexFrom(A, d) });
    }, 'pri');
    c.panel(c.group('', gSel.el, aSel.el, lSel.el), c.group('', iS.el, dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, k) => String(k + 1) },
      { head: S.col.g, cell: (r) => GLASSES[r.gi][c.lang] },
      { head: S.col.A, cell: (r) => String(r.A) },
      { head: S.col.c, cell: (r) => LINES[r.li][c.lang] },
      { head: S.col.l, cell: (r) => String(LINES[r.li].nm) },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.nm, cell: (r) => c.n(indexFrom(r.A, r.d), 3) },
      { head: S.col.nt, cell: (r) => c.n(index(GLASSES[r.gi], LINES[r.li].nm), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('λ, нм', 'λ, nm'), yLabel: 'n', x: [400, 700], y: [1.5, 1.82], legend: true });
    const curves = GLASSES.map((_, k) => chart.add({ name: '', color: COLORS[k], points: [], dash: [5, 4] }));
    const pts = GLASSES.map((q, k) => chart.add({ name: q[c.lang], color: COLORS[k], points: [], dots: true }));

    /** Paths of all colours through the prism: entry, exit point and the deviation (null if reflected inside). */
    const trace = () => {
      const h = A / 2, apex: [number, number] = [PX, PY];
      const [lx, ly] = dir(90 + h), [rx, ry] = dir(90 - h);
      const M1: [number, number] = [apex[0] + 0.55 * L * lx, apex[1] + 0.55 * L * ly];
      return LINES.map((ln) => {
        const n = index(glass(), ln.nm), r1 = Math.asin(Math.sin(inc * RAD) / n) / RAD;
        const [ux, uy] = dir(h - r1);
        // where the inner ray meets the right face: M1 + t·u = apex + s·(rx, ry)
        const det = ux * -ry - uy * -rx, ax = apex[0] - M1[0], ay = apex[1] - M1[1];
        const t = (ax * -ry - ay * -rx) / det, s = (ux * ay - uy * ax) / det;
        const end: [number, number] = s >= 0 && s <= L ? [M1[0] + t * ux, M1[1] + t * uy] : [M1[0] + ux * 60, M1[1] + uy * 60];
        const d = s >= 0 && s <= L ? deviation(n, A, inc) : null;
        return { ln, M1, end, d };
      });
    };
    const theta0 = () => A / 2 - inc; // direction of the incident beam
    const scaleArc = (cx: number, cy: number, k = 1) => {
      const t0 = theta0();
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.2 / k; ctx.beginPath(); ctx.arc(cx, cy, R, (t0 + MIN) * RAD, (t0 + MAX) * RAD); ctx.stroke();
      for (let d = MIN; d <= MAX + 1e-9; d += 0.5) {
        const maj = Math.abs(d % 5) < 1e-6, mid = !maj && Math.abs(d % 1) < 1e-6, [ex, ey] = dir(t0 + d), L2 = maj ? 12 : mid ? 8 : 5;
        kit.line(ctx, cx + R * ex, cy + R * ey, cx + (R + L2) * ex, cy + (R + L2) * ey, D.ink, (maj ? 1.4 : 0.8) / Math.max(1, k * 0.6));
        if (maj) kit.txt(ctx, String(d), cx + (R + 22) * ex, cy + (R + 22) * ey, { size: k > 1 ? 14 / k : 10 });
      }
    };
    const rays = (paths: ReturnType<typeof trace>, cx: number, cy: number, k = 1) => {
      for (const p of paths) if (p.d !== null) { const [ex, ey] = dir(theta0() + p.d); kit.line(ctx, p.end[0], p.end[1], cx + (R + 14) * ex, cy + (R + 14) * ey, p.ln.color, (p === paths[li] ? 2.2 : 1.3) / Math.max(1, k * 0.6)); }
    };
    /** A screen far away: where each colour lands (its deviation), on an axis in degrees. */
    const spectrum = (paths: ReturnType<typeof trace>, x: number, y: number, w: number, h: number) => {
      const ds = paths.map((p) => p.d).filter((d): d is number => d !== null);
      kit.box(ctx, x, y, w, h, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, S.screen, x + 10, y + 14, { size: 11, color: D.mute, align: 'left' });
      if (!ds.length) return;
      const lo = Math.floor(Math.min(...ds)) - 1, hi = Math.ceil(Math.max(...ds)) + 1, X = (d: number) => x + 14 + ((d - lo) / (hi - lo)) * (w - 28);
      ctx.fillStyle = '#20232a'; ctx.fillRect(x + 14, y + 26, w - 28, h - 58);
      for (const p of paths) if (p.d !== null) kit.line(ctx, X(p.d), y + 28, X(p.d), y + h - 34, p.ln.color, p === paths[li] ? 3 : 2);
      const step = hi - lo > 8 ? 2 : 1;
      for (let d = lo; d <= hi; d += step) { kit.line(ctx, X(d), y + h - 32, X(d), y + h - 26, D.ink, 1); kit.txt(ctx, String(d), X(d), y + h - 16, { size: 10, color: D.mute }); }
    };

    c.view3d(() => ({ g: glass(), A, li, inc }));
    c.loop(() => {
      const paths = trace(), t0 = theta0(), h = A / 2;
      const [cx, cy] = paths[li].end, sel = paths[li];
      st.begin();
      // incident beam from the lamp, with the normal to the first face
      const [bx, by] = dir(t0), M1 = paths[0].M1;
      kit.line(ctx, M1[0] - 150 * bx, M1[1] - 150 * by, M1[0], M1[1], '#adb5bd', 4);
      ctx.save(); ctx.translate(M1[0] - 160 * bx, M1[1] - 160 * by); ctx.rotate(t0 * RAD);
      kit.box(ctx, -46, -14, 40, 28, '#495057', null, 3); kit.box(ctx, -6, -4, 6, 8, '#ffe066', null, 1); ctx.restore();
      kit.txt(ctx, S.lamp, M1[0] - 160 * bx, M1[1] - 160 * by + 34, { size: 11, color: D.mute });
      const [nx, ny] = dir(180 + h);
      kit.line(ctx, M1[0] - 60 * nx, M1[1] - 60 * ny, M1[0] + 50 * nx, M1[1] + 50 * ny, D.mute, 1, [4, 4]);
      kit.line(ctx, M1[0], M1[1], M1[0] + 120 * bx, M1[1] + 120 * by, D.rule, 1, [3, 4]);
      // the prism
      const [lx, ly] = dir(90 + h), [rx, ry] = dir(90 - h);
      ctx.fillStyle = 'rgba(190,220,245,0.45)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(PX, PY); ctx.lineTo(PX + L * lx, PY + L * ly); ctx.lineTo(PX + L * rx, PY + L * ry); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.txt(ctx, `A = ${A}°`, PX, PY + 40, { size: 12, weight: 600 });
      kit.txt(ctx, glass()[c.lang], PX, PY + L * ly - 22, { size: 11, color: D.mute });
      for (const p of paths) kit.line(ctx, p.M1[0], p.M1[1], p.end[0], p.end[1], p.ln.color, 1);
      // scale around the exit point of the chosen colour, zero along the incident beam
      scaleArc(cx, cy);
      rays(paths, cx, cy);
      if (sel.d === null) kit.txt(ctx, `${sel.ln[c.lang]}: ${S.tir}`, cx + 10, cy + 60, { size: 12, color: D.red, align: 'left', bg: 'rgba(255,255,255,0.9)' });
      // magnifier on the chosen ray where it crosses the scale
      if (sel.d !== null) {
        const [ex, ey] = dir(t0 + sel.d), qx = cx + R * ex, qy = cy + R * ey;
        const k = Math.min(230 / 60, 162 / 42);
        kit.inset(ctx, [qx - 30, qy - 21, 60, 42], [650, 30, 230, 162], () => { scaleArc(cx, cy, k); rays(paths, cx, cy, k); }, S.lens);
      }
      E.lcd(ctx, 765, 240, 160, `i = ${c.n(inc, 1)}°`, { size: 17, label: S.i });
      kit.txt(ctx, `${S.line}: ${LINES[li][c.lang]}, ${LINES[li].nm} ${c.t('нм', 'nm')}`, 765, 286, { size: 12 });
      LINES.forEach((ln, k) => { kit.box(ctx, 662 + k * 30, 304, 24, 14, ln.color, k === li ? D.ink : null, 2); });
      kit.txt(ctx, `${c.t('Шкала', 'Scale')}: ${S.scl}`, 765, 342, { size: 12, color: D.mute });
      spectrum(paths, 640, 376, 250, 110);
    });
    c.msg.say(c.t('Түсу бұрышын баяу өзгертіп, таңдалған түсті сәуленің ең аз ауытқуын табыңыз.', 'Change the angle of incidence slowly and find the least deviation of the chosen colour.'));
  },
});
