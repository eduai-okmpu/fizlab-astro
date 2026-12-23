/** 8.7-6 Ray paths in a concave mirror: find its focus with a distant (parallel) beam and with a candle and a screen on a bench; F = df/(d + f), R = 2F. */
import * as kit from '../../kit';
import { imageDist, magnification, focalFrom, spot, sharpAt, randomR } from './physics';
import { ray } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { infoCard } from '../_lib/QA-G';
import { zoomAt, rail, holder, pointer, candlePic, blurred, frame, withinHalf, linFit } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ойыс сфералық айнадағы сәулелер жолын зерттеу: параллель шоқтың фокуста жиналуын бақылау, шамның кескінін экранда алу және айнаның фокус аралығы мен қисықтық радиусын анықтау.',
    equipment: ['Шкаласы бар оптикалық орындық', 'Қисықтық радиустары 30, 40, 50 см ойыс айналар және белгісіз айна', 'Алыстағы жарық көзі (параллель шоқ) және шам', 'Кішкене ақ экран'],
    theory: [
      'Ойыс айнаның басты оптикалық осіне параллель сәулелер шағылғаннан кейін бір нүктеде — бас фокуста $F$ жиналады. Фокус айнаның полюсі мен қисықтық центрінің ортасында жатады: $$F = R/2$$ мұндағы $R$ — айнаның қисықтық радиусы.',
      'Кескін салу үшін үш сәуле қолданылады: оське параллель сәуле шағылғаннан кейін фокус арқылы өтеді; фокус арқылы өткен сәуле оське параллель шағылады; полюске түскен сәуле оське симметриялы шағылады.',
      'Заттан айнаға дейінгі $d$ және айнадан кескінге дейінгі $f$ қашықтықтар айна формуласымен байланысқан: $$1/F = 1/d + 1/f$$ Бұдан $F = {df}/{d + f}$. Ұлғаю $Γ = f/d$. Зат фокустың арғы жағында тұрса ($d > F$), кескін нақты және төңкерілген, оны экранда алуға болады.',
      'Өте алыстағы заттан ($d → ∞$) келген сәулелер параллель, сондықтан олардың кескіні фокуста шығады: $f = F$.',
    ],
    steps: [
      'Айнаны таңдап, «Параллель шоқ» әдісін алыңыз. Экранды жылжытып, ондағы жарық дақтың ең кіші болатын орнын табыңыз. Ұлғайтқыштағы көрсеткіш бойынша $f$-ті сантиметрмен оқып, енгізіңіз ($d$ жазылмайды) және кестеге жазыңыз.',
      '«Шам және экран» әдісіне ауысыңыз. Шамды айнадан $d > F$ қашықтыққа қойыңыз да, экранды жылжытып, «Экран» терезесінде жалынның анық кескінін алыңыз.',
      'Ұлғайтқыштар бойынша $d$ мен $f$-ті оқып, енгізіңіз және кестеге жазыңыз. Кестеде $F = {df}/{d + f}$, $R = 2F$ және $Γ = f/d$ есептеледі.',
      'Шамның орнын өзгертіп, әр айна үшін кемінде төрт рет өлшеңіз. Белгісіз айнаның фокус аралығы мен қисықтық радиусын табыңыз.',
    ],
    questions: [
      'Екі әдіспен табылған фокус аралықтары бір-біріне сәйкес келді ме? Белгілі айналар үшін $F = R/2$ орындалды ма?',
      'Шам айнаға жақындаған сайын кескіннің орны және өлшемі ($Γ$) қалай өзгерді? Кестеден мысал келтіріңіз.',
      'Графиктегі $(1/d; 1/f)$ нүктелері қандай сызық бойында жатыр? Ол осьтерді қай нүктелерде қияды және одан $F$-ті қалай табуға болады?',
      'Шамды $d < F$ қашықтыққа қойғанда экранда кескін неге шықпады? Ойыс айнаны прожекторда және фарада қалай пайдаланады?',
    ],
  },
  en: {
    aim: 'To study ray paths in a concave spherical mirror: to watch a parallel beam come together at the focus, to get an image of a candle on a screen and to find the focal length and the radius of curvature of the mirror.',
    equipment: ['An optical bench with a scale', 'Concave mirrors with radii of curvature of 30, 40 and 50 cm and an unknown mirror', 'A distant light source (a parallel beam) and a candle', 'A small white screen'],
    theory: [
      'Rays parallel to the principal axis of a concave mirror meet after reflection at one point, the principal focus $F$. The focus is halfway between the pole of the mirror and its centre of curvature: $$F = R/2$$ where $R$ is the radius of curvature of the mirror.',
      'Three rays are used to build an image: a ray parallel to the axis passes through the focus after reflection; a ray through the focus is reflected parallel to the axis; a ray hitting the pole is reflected symmetrically about the axis.',
      'The object distance $d$ and the image distance $f$ are linked by the mirror equation $$1/F = 1/d + 1/f$$ so $F = {df}/{d + f}$. The magnification is $Γ = f/d$. If the object is beyond the focus ($d > F$), the image is real and upside down and can be caught on a screen.',
      'Rays from a very distant object ($d → ∞$) are parallel, so its image forms at the focus: $f = F$.',
    ],
    steps: [
      'Choose a mirror and the "Parallel beam" method. Move the screen to where the light spot on it is smallest. Read $f$ in centimetres at the pointer in the magnifier, enter it (no $d$ is needed) and record it.',
      'Switch to "Candle and screen". Put the candle at $d > F$ from the mirror and move the screen until the "Screen" window shows a sharp image of the flame.',
      'Read $d$ and $f$ in the magnifiers, enter them and record them. The table works out $F = {df}/{d + f}$, $R = 2F$ and $Γ = f/d$.',
      'Change the position of the candle and measure at least four times for each mirror. Find the focal length and the radius of curvature of the unknown mirror.',
    ],
    questions: [
      'Did the two methods give the same focal length? Did $F = R/2$ hold for the known mirrors?',
      'As the candle came closer to the mirror, how did the position and the size ($Γ$) of the image change? Give an example from your table.',
      'What kind of line do the points $(1/d; 1/f)$ on the graph lie on? Where does it cut the axes, and how can $F$ be found from it?',
      'Why did no image appear on the screen when the candle was at $d < F$? How is a concave mirror used in a searchlight or a car headlamp?',
    ],
  },
};

const W = 900, H = 460, X0 = 70, PX = 7.8, AY = 236, RAIL = 410, AP = 86, HOBJ = 50, KV = 5;
const COLS = ['#2f6fdf', '#2b8a3e', '#d9822b', '#7a4fc2'];
const RAYC = ['#e8590c', '#2f8a4a', '#7a4fc2'];
const xOf = (cm: number) => X0 + cm * PX;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық орындықтағы ойыс айна, шам немесе параллель шоқ, кішкене экран және экрандағы кескін', mir: 'Айна', mirs: ['Айна, R = 30 см', 'Айна, R = 40 см', 'Айна, R = 50 см', 'Белгісіз айна'], meth: 'Әдіс', meths: { beam: 'Параллель шоқ (алыстағы жарық көзі)', cand: 'Шам және экран' }, cp: 'Шамның орны', sp: 'Экранның орны', d: 'Шамнан айнаға дейін d', f: 'Экраннан айнаға дейін f', need: 'Қашықтықтарды сантиметрмен жазыңыз.', needF: 'f қашықтығын сантиметрмен жазыңыз.', blurry: 'Экрандағы дақ (кескін) анық емес. Экранды жылжытыңыз.', virt: 'd < F: кескін жалған, экранда шықпайды', inf: 'd = F: шағылған сәулелер параллель', ok: (F: string) => `Дұрыс! F = ${F} см.`, bad: (v: string) => `Дәл емес. Шкала бойынша: ${v}.`, view: 'Экран (алдынан)', zc: 'Шам', zs: 'Экран', card: 'Айна', beamTip: 'Ең кіші дақты табыңыз', candTip: 'Анық кескін алыңыз', col: { n: '№', m: 'Айна', d: 'd, см', f: 'f, см', F: 'F, см', R: 'R = 2F, см', G: 'Γ = f/d', ch: 'Тексеру' }, chart: '1/f-тің 1/d-ға тәуелділігі', ax: ['1/d, м⁻¹', '1/f, м⁻¹'] },
      { scene: 'A concave mirror on an optical bench, a candle or a parallel beam, a small screen and the image on it', mir: 'Mirror', mirs: ['Mirror, R = 30 cm', 'Mirror, R = 40 cm', 'Mirror, R = 50 cm', 'Unknown mirror'], meth: 'Method', meths: { beam: 'Parallel beam (a distant light source)', cand: 'Candle and screen' }, cp: 'Candle position', sp: 'Screen position', d: 'Candle to mirror d', f: 'Screen to mirror f', need: 'Enter the distances in centimetres.', needF: 'Enter the distance f in centimetres.', blurry: 'The spot (image) on the screen is not sharp. Move the screen.', virt: 'd < F: the image is virtual, not on the screen', inf: 'd = F: the reflected rays are parallel', ok: (F: string) => `Correct! F = ${F} cm.`, bad: (v: string) => `Too far off. On the scale: ${v}.`, view: 'Screen (front view)', zc: 'Candle', zs: 'Screen', card: 'Mirror', beamTip: 'Find the smallest spot', candTip: 'Get a sharp image', col: { n: 'No.', m: 'Mirror', d: 'd, cm', f: 'f, cm', F: 'F, cm', R: 'R = 2F, cm', G: 'Γ = f/d', ch: 'Check' }, chart: '1/f against 1/d', ax: ['1/d, m⁻¹', '1/f, m⁻¹'] },
    );
    const cm = c.t('см', 'cm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const RS = [30, 40, 50, randomR()];
    let mi = 1, meth: 'beam' | 'cand' = 'beam', dC = 60, sC = 26;
    const R = () => RS[mi], F = () => R() / 2;
    const clear = () => { dE.clear(); fE.clear(); };
    const mS = c.select<string>({ label: S.mir, options: S.mirs.map((t, i) => ({ value: String(i), text: t })), value: '1', onChange: (v) => { mi = Number(v); clear(); } });
    const tS = c.select<'beam' | 'cand'>({ label: S.meth, options: (['beam', 'cand'] as const).map((m) => ({ value: m, text: S.meths[m] })), value: 'beam', onChange: (v) => { meth = v; clear(); } });
    const cS = c.slider({ label: S.cp, unit: cm, min: 18, max: 95, step: 0.5, value: dC, digits: 1, onInput: (v) => { dC = v; clear(); } });
    const sS = c.slider({ label: S.sp, unit: cm, min: 8, max: 95, step: 0.5, value: sC, digits: 1, onInput: (v) => { sC = v; clear(); } });
    const dE = c.entry({ label: S.d, unit: cm }), fE = c.entry({ label: S.f, unit: cm });
    const fImg = () => (meth === 'beam' ? F() : imageDist(dC, F()));
    type Row = { m: number; d: number; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const f = fE.read(), d = meth === 'beam' ? Infinity : dE.read();
      if (f === null || f <= 0) { c.msg.say(meth === 'beam' ? S.needF : S.need); return; }
      if (d === null || d <= 0) { c.msg.say(S.need); return; }
      const fi = fImg();
      if (meth === 'cand' && (fi === null || fi < 0)) { c.msg.say(fi === null ? S.inf : S.virt); return; }
      const read = withinHalf(f, sC, 1) && (meth === 'beam' || withinHalf(d, dC, 1)), sh = sharpAt(fi, sC);
      table.add({ m: mi, d, f, ok: read && sh });
      const k = mi; dots[k].points.push([Number.isFinite(d) ? 100 / d : 0, 100 / f]); dots[k].points.sort((p, q) => p[0] - q[0]);
      const fit = linFit(dots[k].points);
      lines[k].points = fit && dots[k].points.length > 2 ? [[0, fit[0]], [Math.max(0, fit[0] / -fit[1]), 0]] : [];
      chart.draw();
      c.msg.say(!sh ? S.blurry : read ? S.ok(c.n(focalFrom(d, f), 1)) : S.bad(meth === 'beam' ? `f = ${c.n(sC, 1)} ${cm}` : `d = ${c.n(dC, 1)} ${cm}, f = ${c.n(sC, 1)} ${cm}`));
      c.result({ mirror: mi, d_cm: Number.isFinite(d) ? d : 'inf', f_cm: f, F_cm: Number(focalFrom(d, f).toFixed(2)) });
    }, 'pri');
    c.panel(c.group('', mS.el, tS.el, cS.el, sS.el), c.group('', dE.el, fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.mirs[r.m] },
      { head: S.col.d, cell: (r) => (Number.isFinite(r.d) ? c.n(r.d, 1) : '∞') },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.F, cell: (r) => c.n(focalFrom(r.d, r.f), 1) },
      { head: S.col.R, cell: (r) => c.n(2 * focalFrom(r.d, r.f), 1) },
      { head: S.col.G, cell: (r) => (Number.isFinite(r.d) ? c.n(magnification(r.d, r.f), 2) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 7], y: [0, 8], legend: true });
    const dots = S.mirs.map((t, i) => chart.add({ name: t, color: COLS[i], points: [], dots: true }));
    const lines = S.mirs.map((_, i) => chart.add({ name: '', color: COLS[i], points: [], dash: [6, 4] }));

    let grab: 'cand' | 'scr' = 'scr';
    drag(st, (x, y) => {
      if (y < AY - 90 || y > RAIL + 26) return false;
      const dc = meth === 'cand' ? Math.abs(x - xOf(dC)) : 1e9, ds = Math.abs(x - xOf(sC));
      grab = dc < ds ? 'cand' : 'scr';
      return Math.min(dc, ds) < 22;
    }, (x) => {
      const v = Math.round(((x - X0) / PX) * 2) / 2;
      if (grab === 'cand') cS.set(kit.clamp(v, 18, 95)); else sS.set(kit.clamp(v, 8, 95));
    });

    const Rpx = () => R() * PX;
    const hitX = (y: number) => X0 + ((y - AY) ** 2) / (2 * Rpx());
    /** A reflected ray from the mirror point (hx, hy) towards (tx, ty), stopped by the screen card (top..bottom at xs) or the canvas edge. */
    const outRay = (hx: number, hy: number, tx: number, ty: number, col: string, top: number, bot: number) => {
      const dx = tx - hx, dy = ty - hy;
      if (dx <= 0) return;
      const xs = xOf(sC), ys = hy + (dy * (xs - hx)) / dx;
      let xe = W - 10;
      if (xs > hx && ys > top && ys < bot) xe = xs;
      ray(ctx, hx, hy, xe, hy + (dy * (xe - hx)) / dx, { color: col, w: 1.5, mid: false });
    };
    const scrPos = () => (meth === 'beam' ? [AY - 44, AY + 44] : [AY + 8, AY + 122]);
    const zoomRail = (x: number) => () => { rail(ctx, X0, RAIL, 100, PX, 5); pointer(ctx, x, RAIL); };

    c.view3d(() => ({ R: R(), F: F(), meth, dC, sC, f: fImg(), unk: mi === 3 }));
    c.loop((_, t) => {
      st.begin();
      rail(ctx, X0, RAIL, 100, PX, 5);
      kit.line(ctx, X0 - 20, AY, W - 10, AY, D.mute, 1, [8, 5]);
      const Fx = xOf(F()), [top, bot] = scrPos(), xs = xOf(sC);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 120, W, RAIL - 122); ctx.clip();
      if (meth === 'beam') {
        for (const h of [-80, -65, -50, 50, 65, 80]) {
          const y = AY + h, hx = hitX(y);
          let xin = W - 10;
          if (xs > hx && y > top && y < bot) xin = xs;
          ray(ctx, xin, y, hx, y, { color: '#e8a10c', w: 1.5 });
          outRay(hx, y, Fx, AY, '#e8a10c', top, bot);
        }
      } else {
        const xo = xOf(dC), yt = AY - HOBJ, f = imageDist(dC, F());
        const I: [number, number] | null = f === null ? null : [xOf(f), AY + magnification(dC, f) * HOBJ * (f > 0 ? 1 : -1)];
        const y3 = Math.abs(dC - F()) > 0.3 ? yt + ((AY - yt) * (X0 - xo)) / (Fx - xo) : NaN;
        const hits: [number, number][] = [[hitX(yt), yt], [X0, AY]];
        if (Number.isFinite(y3) && Math.abs(y3 - AY) < AP) hits.push([hitX(y3), y3]);
        hits.forEach(([hx, hy], i) => {
          ray(ctx, xo, yt, hx, hy, { color: RAYC[i], w: 1.6 });
          if (!I) { outRay(hx, hy, hx + (xo - X0), hy + (AY - yt), RAYC[i], top, bot); return; }
          if (f! > 0) outRay(hx, hy, I[0], I[1], RAYC[i], top, bot);
          else { outRay(hx, hy, 2 * hx - I[0], 2 * hy - I[1], RAYC[i], top, bot); kit.line(ctx, hx, hy, Math.max(4, I[0]), hy + ((I[1] - hy) * (Math.max(4, I[0]) - hx)) / (I[0] - hx), RAYC[i], 1, [4, 4]); }
        });
      }
      ctx.restore();
      // the mirror: an arc of radius R, silvered on its back, on a holder at the zero mark
      const th = Math.asin(AP / Rpx()), cx = X0 + Rpx();
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1;
      for (let a = -th; a <= th; a += 0.03) { const x = cx - Math.cos(a) * Rpx(), y = AY + Math.sin(a) * Rpx(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 5); ctx.stroke(); }
      ctx.strokeStyle = '#5d7896'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, AY, Rpx(), Math.PI - th, Math.PI + th); ctx.stroke();
      holder(ctx, X0, AY + AP, RAIL);
      // candle (above the axis) and the small screen card
      if (meth === 'cand') { const xo = xOf(dC); holder(ctx, xo, AY - 2, RAIL); kit.box(ctx, xo - 12, AY - 6, 24, 5, D.metalDark, null, 1); candlePic(ctx, xo, AY - 6, 30, t); }
      holder(ctx, xs, bot, RAIL);
      kit.box(ctx, xs - 4, top, 8, bot - top, '#fbfbf8', D.line, 2);
      // the screen seen from the front
      const vx = 626, vy = 8, vw = 262, vh = 138, cxv = vx + vw / 2;
      frame(ctx, vx, vy, vw, vh, '');
      ctx.save(); ctx.beginPath(); ctx.rect(vx + 2, vy + 2, vw - 4, vh - 4); ctx.clip();
      const fi = fImg();
      if (meth === 'beam') {
        const r = Math.max(1.6, spot(80 / PX, F(), sC) * KV), g = ctx.createRadialGradient(cxv, vy + vh / 2, 0, cxv, vy + vh / 2, r);
        const al = Math.min(1, 0.95 * (6 / (r + 4)) + 0.15);
        g.addColorStop(0, `rgba(255,196,60,${al})`); g.addColorStop(1, 'rgba(255,196,60,0.05)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cxv, vy + vh / 2, r, 0, Math.PI * 2); ctx.fill();
      } else if (fi !== null && fi > 0) {
        const k = kit.clamp(1.6 * magnification(dC, fi), 0.5, 2), rb = Math.min(50, spot(AP / PX, fi, sC) * KV * 0.8);
        blurred(rb, (dx, dy, al) => candlePic(ctx, cxv + dx, vy + vh / 2 - 28 * k + dy, 30, t, -k, al));
      }
      ctx.restore();
      kit.txt(ctx, S.view, vx + 8, vy + 13, { size: 11, align: 'left', color: D.mute, bg: 'rgba(251,251,248,0.85)' });
      if (meth === 'cand' && (fi === null || fi < 0)) kit.txt(ctx, fi === null ? S.inf : S.virt, cxv, vy + vh / 2, { size: 12, color: D.orange, weight: 600 });
      // magnifiers on the bench scale and the mirror card
      if (meth === 'cand') zoomAt(ctx, xOf(dC), RAIL + 8, 2.6, [20, 24, 170, 84], zoomRail(xOf(dC)), S.zc);
      zoomAt(ctx, xs, RAIL + 8, 2.6, [meth === 'cand' ? 204 : 20, 24, 170, 84], zoomRail(xs), S.zs);
      infoCard(ctx, 392, 14, 222, [[S.mirs[mi], D.ink, true], [meth === 'beam' ? S.beamTip : S.candTip, D.mute]], { title: S.card, size: 13, gap: 22 });
    });
    c.msg.say(c.t('Экранды жылжытып, шағылған сәулелер жиналатын нүктені табыңыз.', 'Move the screen to find the point where the reflected rays meet.'));
  },
});
