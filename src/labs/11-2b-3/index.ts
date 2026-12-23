/** 11.2B-3 The thin lens equation: a candle, a converging lens and a screen on an optical bench; d and f read on the bench scale. */
import * as kit from '../../kit';
import { LENSES, imageDist, focal, power, magnification, blur, sharp, randomF } from './physics';
import { ray, lens, flame, bench } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жинағыш линзаның көмегімен экранда шамның кескінін алу, жұқа линза формуласын тексеру және линзаның фокус аралығы мен оптикалық күшін анықтау.',
    equipment: ['Шкаласы бар оптикалық орындық', 'Фокус аралығы 10, 15, 20 см жинағыш линзалар және фокус аралығы белгісіз линза', 'Жанып тұрған шам', 'Ақ экран'],
    theory: [
      'Жұқа линза беретін кескіннің орнын жұқа линза формуласы анықтайды: $$1/F = 1/d + 1/f$$ мұндағы $d$ — заттан линзаға дейінгі қашықтық, $f$ — линзадан кескінге дейінгі қашықтық, $F$ — линзаның фокус аралығы.',
      'Линзаның оптикалық күші $$D = 1/F$$ Фокус аралығы метрмен алынса, $D$ диоптриямен (дптр) өрнектеледі.',
      'Кескіннің сызықтық үлкейтуі: $$Γ = H/h = f/d$$ мұндағы $h$ — заттың биіктігі, $H$ — кескіннің биіктігі.',
      'Жинағыш линза $d > F$ болғанда нақты, төңкерілген кескін береді, оны экранда алуға болады. $d < F$ болса, кескін жалған, ол экранда шықпайды. Экран кескіннің орнында тұрмаса, заттың әр нүктесі экранда жарық дақ болып жайылады да, кескін бұлдыр көрінеді.',
    ],
    steps: [
      'Линзаны таңдаңыз. Линзаны орындық бойымен жылжытып (тінтуірмен немесе жүгірткімен), шамнан линзаға дейінгі қашықтықты өзгертіңіз.',
      'Экранды жылжытып, «Экрандағы кескін» терезесінде жалынның ең анық кескінін алыңыз.',
      'Орындықтың шкаласы бойынша (ұлғайтқыштардағы қызыл көрсеткіштерге қарап) $d$ және $f$ қашықтықтарын сантиметрмен анықтап, енгізіңіз де, кестеге жазыңыз. Кестеде $F = {df}/{d + f}$, $D$ және $Γ$ есептеледі.',
      'Әр линза үшін $d$-ны өзгертіп, кемінде 4 рет өлшеңіз. Белгісіз линзаның фокус аралығын табыңыз.',
    ],
    questions: [
      'Шам линзаға жақындаған сайын кескіннің орны мен өлшемі қалай өзгереді?',
      'Қай жағдайда кескін заттың өзіндей болады ($Γ = 1$)? Сонда $d$ мен $f$ неге тең?',
      'Неліктен $d < F$ болғанда экранда кескін алу мүмкін емес?',
      'Графиктегі $(1/d; 1/f)$ нүктелері бір түзудің бойында жатыр. Бұл түзу осьтерді қай нүктелерде қияды және одан $F$-ті қалай табуға болады?',
    ],
  },
  en: {
    aim: 'To get an image of a candle on a screen with a converging lens, to test the thin lens equation and to find the focal length and the optical power of a lens.',
    equipment: ['An optical bench with a scale', 'Converging lenses with focal lengths of 10, 15 and 20 cm and a lens of unknown focal length', 'A lit candle', 'A white screen'],
    theory: [
      'The position of the image formed by a thin lens is given by the thin lens equation $$1/F = 1/d + 1/f$$ where $d$ is the distance from the object to the lens, $f$ the distance from the lens to the image and $F$ the focal length of the lens.',
      'The optical power of a lens is $$D = 1/F$$ With the focal length in metres, $D$ is in dioptres (D).',
      'The linear magnification of the image is $$Γ = H/h = f/d$$ where $h$ is the height of the object and $H$ the height of the image.',
      'For $d > F$ a converging lens gives a real, inverted image that can be caught on a screen. For $d < F$ the image is virtual and does not appear on a screen. If the screen is not where the image is, each point of the object spreads into a patch of light and the image looks blurred.',
    ],
    steps: [
      'Choose a lens. Move the lens along the bench (with the mouse or the slider) to change the distance from the candle to the lens.',
      'Move the screen until the "Image on the screen" window shows the sharpest image of the flame.',
      'Find the distances $d$ and $f$ in centimetres on the bench scale (look at the red pointers in the magnifiers), enter them and record them. The table works out $F = {df}/{d + f}$, $D$ and $Γ$.',
      'For each lens change $d$ and measure at least 4 times. Find the focal length of the unknown lens.',
    ],
    questions: [
      'How do the position and the size of the image change as the candle comes closer to the lens?',
      'When is the image the same size as the object ($Γ = 1$)? What are $d$ and $f$ then?',
      'Why can no image be caught on a screen when $d < F$?',
      'The points $(1/d; 1/f)$ on the graph lie on one straight line. Where does the line cut the axes, and how can $F$ be found from it?',
    ],
  },
};

const W = 900, H = 452, AX = 232, BY = 418, X0 = 50, PX = 8, CAND = 10, HALF = 86, AP = 2.5, HOBJ = 64;
const COLS = ['#1c7ed6', '#7048e8', '#0b7285', '#e8590c'];
const RAYC = ['#e8590c', '#2f8a4a', '#7a4fc2'];
const xOf = (cm: number) => X0 + cm * PX;
export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық орындықтағы шам, жинағыш линза және экран, экрандағы кескін', lens: 'Линза', lp: 'Линзаның орны', sp: 'Экранның орны', d: 'Қашықтық d', f: 'Қашықтық f', need: 'd және f қашықтықтарын сантиметрмен жазыңыз.', ok: (F: string) => `Дұрыс! F = ${F} см.`, blurry: 'Экрандағы кескін бұлдыр. Экранды жылжытып, анық кескін алыңыз.', bad: (d: string, f: string) => `Дәл емес. Шкала бойынша d = ${d} см, f = ${f} см.`, view: 'Экрандағы кескін', virt: 'd < F: кескін жалған, экранда шықпайды', inf: 'd = F: сәулелер параллель', lensW: 'линза', screen: 'экран', zl: 'Линза', zs: 'Экран', col: { n: '№', l: 'Линза', d: 'd, см', f: 'f, см', F: 'F, см', D: 'D, дптр', G: 'Γ = f/d', ch: 'Тексеру' }, chart: '1/f-тің 1/d-ға тәуелділігі', ax: ['1/d, м⁻¹', '1/f, м⁻¹'] },
      { scene: 'A candle, a converging lens and a screen on an optical bench, and the image on the screen', lens: 'Lens', lp: 'Lens position', sp: 'Screen position', d: 'Distance d', f: 'Distance f', need: 'Enter the distances d and f in centimetres.', ok: (F: string) => `Correct! F = ${F} cm.`, blurry: 'The image on the screen is blurred. Move the screen to get a sharp image.', bad: (d: string, f: string) => `Too far off. On the scale d = ${d} cm, f = ${f} cm.`, view: 'Image on the screen', virt: 'd < F: the image is virtual, not on the screen', inf: 'd = F: the rays leave parallel', lensW: 'lens', screen: 'screen', zl: 'Lens', zs: 'Screen', col: { n: 'No.', l: 'Lens', d: 'd, cm', f: 'f, cm', F: 'F, cm', D: 'D, dpt', G: 'Γ = f/d', ch: 'Check' }, chart: '1/f against 1/d', ax: ['1/d, m⁻¹', '1/f, m⁻¹'] },
    );
    const cm = c.t('см', 'cm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const hiddenF = randomF();
    let li = 1, L = 45, Sx = 80;
    const F = () => LENSES[li].F || hiddenF;
    const clear = () => { dE.clear(); fE.clear(); };
    const lS = c.select<string>({ label: S.lens, options: LENSES.map((q, i) => ({ value: String(i), text: q.F ? q[c.lang] : `${q[c.lang]} (F = ?)` })), value: '1', onChange: (v) => { li = Number(v); clear(); } });
    const pS = c.slider({ label: S.lp, unit: cm, min: 15, max: 70, step: 0.5, value: L, digits: 1, onInput: (v) => { L = v; if (Sx < L + 3) sS.set(L + 3); clear(); } });
    const sS = c.slider({ label: S.sp, unit: cm, min: 20, max: 100, step: 0.5, value: Sx, digits: 1, onInput: (v) => { Sx = Math.max(v, L + 3); if (Sx !== v) sS.set(Sx, true); clear(); } });
    const dE = c.entry({ label: S.d, unit: cm });
    const fE = c.entry({ label: S.f, unit: cm });
    type Row = { li: number; d: number; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const d = dE.read(), f = fE.read(), dt = L - CAND, ft = Sx - L;
      if (d === null || f === null || d <= 0 || f <= 0) { c.msg.say(S.need); return; }
      const read = Math.abs(d - dt) <= 0.5 + 1e-9 + kit.slack(dt) && Math.abs(f - ft) <= 0.5 + 1e-9 + kit.slack(ft), sh = sharp(imageDist(dt, F()), ft);
      table.add({ li, d, f, ok: read && sh });
      series[li].points.push([100 / d, 100 / f]); chart.draw();
      c.msg.say(!sh ? S.blurry : read ? S.ok(c.n(focal(d, f), 1)) : S.bad(c.n(dt, 1), c.n(ft, 1)));
      c.result({ lens: LENSES[li].id, d_cm: d, f_cm: f, F_cm: Number(focal(d, f).toFixed(2)) });
    }, 'pri');
    c.panel(c.group('', lS.el, pS.el, sS.el), c.group('', dE.el, fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LENSES[r.li][c.lang] },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.F, cell: (r) => c.n(focal(r.d, r.f), 1) },
      { head: S.col.D, cell: (r) => c.n(power(focal(r.d, r.f)), 1) },
      { head: S.col.G, cell: (r) => c.n(magnification(r.d, r.f), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 20], y: [0, 20], legend: true });
    const series = LENSES.map((q, i) => chart.add({ name: q[c.lang], color: COLS[i], points: [], dots: true }));

    let grabbed: 'lens' | 'screen' = 'lens';
    drag(st, (x, y) => {
      if (y < AX - 80 || y > BY + 26) return false;
      const dl = Math.abs(x - xOf(L)), ds = Math.abs(x - xOf(Sx));
      grabbed = dl <= ds ? 'lens' : 'screen';
      return Math.min(dl, ds) < 22;
    }, (x) => {
      const v = Math.round(((x - X0) / PX) * 2) / 2;
      if (grabbed === 'lens') pS.set(kit.clamp(v, 15, 70)); else sS.set(kit.clamp(v, 20, 100));
    });

    const pointer = (x: number) => { ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(x, BY + 1); ctx.lineTo(x - 5, BY - 7); ctx.lineTo(x + 5, BY - 7); ctx.closePath(); ctx.fill(); };
    const rod = (x: number, y: number) => { kit.box(ctx, x - 3, y, 6, BY - 8 - y, D.metal, D.metalDark, 1); kit.box(ctx, x - 14, BY - 10, 28, 8, D.metalDark, null, 2); pointer(x); };
    // a candle whose base is at (x, y0) and whose flame tip is HOBJ·k above it; k < 0 draws it upside down
    const candlePic = (x: number, y0: number, k: number, t: number, alpha = 1) => {
      const s = Math.abs(k), dir = Math.sign(k) || 1;
      ctx.save(); ctx.globalAlpha = alpha;
      const bodyH = 38 * s, top = y0 - dir * bodyH;
      ctx.fillStyle = '#f3ead2'; ctx.strokeStyle = '#b9a77a'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.rect(x - 7 * s, Math.min(y0, top), 14 * s, bodyH); ctx.fill(); ctx.stroke();
      kit.line(ctx, x, top, x, top - dir * 3 * s, '#333', 1.5 * s);
      ctx.restore();
      flame(ctx, x, top - dir * 2 * s, k * (1 + 0.04 * Math.sin(t * 9)), alpha);
    };
    const RAYS = c.t(['1 — оске параллель сәуле', '2 — оптикалық центр арқылы', '3 — алдыңғы фокус арқылы'], ['1 — parallel to the axis', '2 — through the optical centre', '3 — through the front focus']);
    const zoomPick = (x: number) => () => { bench(ctx, X0, BY, 100, PX); pointer(x); };

    c.view3d(() => ({ F: F(), L: L - CAND, Sx: Sx - CAND }));
    c.loop((_, t) => {
      st.begin();
      const xc = xOf(CAND), xl = xOf(L), xs = xOf(Sx), Fp = F() * PX, d = L - CAND, f = imageDist(d, F()), s = Sx - L;
      bench(ctx, X0, BY, 100, PX);
      kit.line(ctx, 20, AX, 880, AX, D.mute, 1, [8, 5]);
      // the candle stands on the axis; its flame tip (the object point) is HOBJ above the axis
      rod(xc, AX); candlePic(xc, AX, 1, t);
      const yt = AX - HOBJ + 4;
      // three characteristic rays from the flame tip
      ctx.save(); ctx.beginPath(); ctx.rect(10, 140, 880, BY - 142); ctx.clip();
      [0, (AX - yt) / (xl - xc), (AX - yt) / (xl - Fp - xc)].forEach((m, i) => {
        if (!Number.isFinite(m)) return;
        const yh = yt + m * (xl - xc);
        if (Math.abs(yh - AX) > HALF - 2) return;
        const mo = m - (yh - AX) / Fp, col = RAYC[i];
        ray(ctx, xc, yt, xl, yh, { w: 1.6, color: col });
        ray(ctx, xl, yh, xs, yh + mo * (xs - xl), { w: 1.6, color: col });
        if (f < 0) kit.line(ctx, xl, yh, Math.max(20, xl + f * PX), yh + mo * (Math.max(20, xl + f * PX) - xl), col, 1, [4, 4]);
      });
      // a virtual image (d < F) is drawn dashed where the extended rays meet
      if (f < 0 && xl + f * PX > 30) {
        const k = magnification(d, -f);
        if (k * HOBJ < AX - 150) { ctx.save(); ctx.setLineDash([4, 3]); candlePic(xl + f * PX, AX, k, t, 0.35); ctx.restore(); }
      }
      ctx.restore();
      // lens with its foci, and the screen
      rod(xl, AX + HALF + 2); lens(ctx, xl, AX, HALF, 'conv');
      if (LENSES[li].F) for (const sgn of [-1, 1]) { kit.circle(ctx, xl + sgn * Fp, AX, 3.5, D.ink, null); kit.txt(ctx, 'F', xl + sgn * Fp + 2, AX + 14, { size: 12, weight: 600 }); }
      rod(xs, AX + 150); kit.box(ctx, xs - 4, AX - 70, 8, 220, '#fbfbf8', D.line, 2);
      kit.txt(ctx, S.lensW, xl, AX - HALF - 12, { size: 11, color: D.mute });
      kit.txt(ctx, S.screen, xs, AX - 82, { size: 11, color: D.mute });
      // the view of the screen: an inverted candle, sharp or blurred
      const vx = 610, vy = 8, vw = 278, vh = 126, cx = vx + vw / 2;
      ctx.save(); kit.box(ctx, vx, vy, vw, vh, '#fbfbf8', D.line, 4); ctx.beginPath(); ctx.rect(vx, vy, vw, vh); ctx.clip();
      if (f > 0 && Number.isFinite(f)) {
        const k = Math.min(1.6, 1.2 * (s / d)), rb = Math.min(60, blur(AP, f, s) * 8);
        const n = rb < 0.6 ? 1 : 16, al = n === 1 ? 1 : Math.max(0.04, 0.45 / (1 + rb / 6));
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2, r = n === 1 ? 0 : rb * (i % 2 ? 0.55 : 1);
          candlePic(cx + r * Math.cos(a), vy + 18 + r * Math.sin(a), -k, t, al);
        }
      } else {
        const g = ctx.createRadialGradient(cx, vy + vh / 2, 4, cx, vy + vh / 2, 110);
        g.addColorStop(0, 'rgba(255,190,80,0.25)'); g.addColorStop(1, 'rgba(255,190,80,0)');
        ctx.fillStyle = g; ctx.fillRect(vx, vy, vw, vh);
      }
      ctx.restore();
      kit.txt(ctx, S.view, vx + 8, vy + 13, { size: 12, align: 'left', color: D.mute, bg: 'rgba(251,251,248,0.85)' });
      const info = f < 0 ? S.virt : Number.isFinite(f) ? '' : S.inf;
      if (info) kit.txt(ctx, info, cx, vy + vh / 2, { size: 12, color: D.orange, weight: 600 });
      // magnifiers on the bench scale under the lens and the screen pointers
      kit.inset(ctx, [xl - 44, BY - 8, 88, 34], [20, 8, 160, 62], zoomPick(xl), S.zl);
      kit.inset(ctx, [xs - 44, BY - 8, 88, 34], [190, 8, 160, 62], zoomPick(xs), S.zs);
      kit.txt(ctx, LENSES[li].F ? `F = ${c.n(F(), 0)} ${cm}` : 'F = ?', 370, 22, { size: 14, align: 'left', weight: 600 });
      RAYS.forEach((r, i) => kit.txt(ctx, r, 370, 48 + i * 18, { size: 12, align: 'left', color: RAYC[i] }));
      kit.txt(ctx, c.t('шам: 10 см белгісінде', 'candle at the 10 cm mark'), 20, 92, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Экранды жылжытып, жалынның анық кескінін алыңыз, содан кейін d мен f-ті жазыңыз.', 'Move the screen to get a sharp image of the flame, then enter d and f.'));
  },
});
