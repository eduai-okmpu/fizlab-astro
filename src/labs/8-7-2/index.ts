/** 8.7-2 Focal length of a thin converging lens: a candle (or a distant window), a lens and a screen on an optical bench; d and f are read on the bench scale, F = df/(d + f). */
import * as kit from '../../kit';
import { imageDist, power, magnification, blur, sharpAt, randomF, focalAny } from './physics';
import { ray, lens } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { infoCard } from '../_lib/QA-G';
import { zoomAt, rail, holder, pointer, candlePic, blurred, frame, withinHalf, linFit } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жинағыш линзаның көмегімен экранда алыстағы терезенің және шамның кескінін алу, линзаның фокус аралығы мен оптикалық күшін анықтау.',
    equipment: ['Шкаласы бар оптикалық орындық', 'Фокус аралығы 10, 15, 20 см жинағыш линзалар және белгісіз линза', 'Шам, алыстағы терезе', 'Ақ экран'],
    theory: [
      'Жинағыш линза алыстағы заттан келген параллель сәулелерді фокуста жинайды, сондықтан алыстағы терезенің анық кескіні линзадан фокус аралығына тең қашықтықта шығады: $f = F$. Бұл фокус аралығын шамамен табудың ең қарапайым тәсілі.',
      'Жақын зат үшін жұқа линза формуласы орындалады: $$1/F = 1/d + 1/f$$ мұндағы $d$ — заттан линзаға дейінгі, $f$ — линзадан кескінге дейінгі қашықтық. Бұдан $F = {df}/{d + f}$.',
      'Линзаның оптикалық күші $$D = 1/F$$ Фокус аралығы метрмен алынса, $D$ диоптриямен (дптр) өрнектеледі. Кескіннің ұлғаюы $Γ = f/d$.',
      'Экран кескіннің орнында тұрмаса, заттың әр нүктесі экранда жарық дақ болып жайылады да, кескін бұлдыр көрінеді.',
    ],
    steps: [
      'Линзаны таңдап, «Алыстағы терезе» затын алыңыз. Экранды жылжытып, терезенің анық кескінін алыңыз. Ұлғайтқыштар бойынша линзаның және экранның орнын оқып, олардың айырымын $f$ енгізіңіз ($d$ жазылмайды) де, кестеге жазыңыз.',
      '«Шам» затына ауысыңыз. Шам $0$ белгісінде тұр. Линзаны шамнан $d > F$ қашықтыққа қойып, экранды жылжытып, жалынның анық кескінін алыңыз.',
      'Ұлғайтқыштардағы қызыл көрсеткіштер бойынша $d$ (линзаның орны) мен $f$ (экран мен линзаның арақашықтығы) мәндерін сантиметрмен енгізіп, кестеге жазыңыз. Кестеде $F$, $D$ және $Γ$ есептеледі.',
      'Әр линза үшін $d$-ны өзгертіп, кемінде төрт рет өлшеңіз. Белгісіз линзаның фокус аралығын екі тәсілмен де табыңыз.',
    ],
    questions: [
      'Алыстағы терезе бойынша және шам бойынша табылған $F$ мәндері сәйкес келді ме? Қай тәсіл дәлірек деп ойлайсыз?',
      'Шам линзаға жақындаған сайын кескіннің орны мен өлшемі ($Γ$) қалай өзгерді? Кестеден мысал келтіріңіз.',
      'Графиктегі $(1/d; 1/f)$ нүктелері бір түзудің бойында жатыр ма? Түзу осьтерді қай нүктелерде қияды және одан $D$-ны қалай табуға болады?',
      'Неліктен $d < F$ болғанда экранда кескін алу мүмкін емес? Белгісіз линзаның оптикалық күші неге тең болды?',
    ],
  },
  en: {
    aim: 'To get images of a distant window and of a candle on a screen with a converging lens, and to find the focal length and the optical power of the lens.',
    equipment: ['An optical bench with a scale', 'Converging lenses with focal lengths of 10, 15 and 20 cm and an unknown lens', 'A candle, a distant window', 'A white screen'],
    theory: [
      'A converging lens brings the parallel rays from a distant object together at its focus, so the sharp image of a distant window forms one focal length from the lens: $f = F$. This is the simplest way to find the focal length roughly.',
      'For a near object the thin lens equation holds: $$1/F = 1/d + 1/f$$ where $d$ is the distance from the object to the lens and $f$ the distance from the lens to the image. So $F = {df}/{d + f}$.',
      'The optical power of a lens is $$D = 1/F$$ With the focal length in metres, $D$ is in dioptres (D). The magnification of the image is $Γ = f/d$.',
      'If the screen is not where the image is, each point of the object spreads into a patch of light and the image looks blurred.',
    ],
    steps: [
      'Choose a lens and the "Distant window" object. Move the screen to get a sharp image of the window. Read the positions of the lens and the screen in the magnifiers, enter their difference $f$ (no $d$ is needed) and record it.',
      'Switch to the "Candle". The candle stands at the $0$ mark. Put the lens at $d > F$ from the candle and move the screen to get a sharp image of the flame.',
      'Using the red pointers in the magnifiers, enter $d$ (the position of the lens) and $f$ (the distance from the lens to the screen) in centimetres and record them. The table works out $F$, $D$ and $Γ$.',
      'For each lens change $d$ and measure at least four times. Find the focal length of the unknown lens by both methods.',
    ],
    questions: [
      'Did the values of $F$ from the distant window and from the candle agree? Which method do you think is more accurate?',
      'As the candle came closer to the lens, how did the position and the size ($Γ$) of the image change? Give an example from your table.',
      'Do the points $(1/d; 1/f)$ on the graph lie on one straight line? Where does the line cut the axes, and how can $D$ be found from it?',
      'Why can no image be caught on a screen when $d < F$? What was the optical power of the unknown lens?',
    ],
  },
};

const W = 900, H = 460, X0 = 54, PX = 8, AY = 236, RAIL = 410, HOBJ = 50, HALF = 64, KV = 5;
const COLS = ['#2f6fdf', '#2b8a3e', '#d9822b', '#7a4fc2'];
const RAYC = ['#e8590c', '#2f8a4a', '#7a4fc2'];
const xOf = (cm: number) => X0 + cm * PX;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық орындықтағы шам немесе алыстағы терезе, жинағыш линза, экран және экрандағы кескін', lens: 'Линза', lensN: ['Линза, F = 10 см', 'Линза, F = 15 см', 'Линза, F = 20 см', 'Белгісіз линза'], obj: 'Зат', objs: { win: 'Алыстағы терезе', cand: 'Шам (0 белгісінде)' }, lp: 'Линзаның орны', sp: 'Экранның орны', d: 'Шамнан линзаға дейін d', f: 'Линзадан экранға дейін f', need: 'Қашықтықтарды сантиметрмен жазыңыз.', needF: 'f қашықтығын сантиметрмен жазыңыз.', blurry: 'Экрандағы кескін бұлдыр. Экранды жылжытыңыз.', virt: 'd ≤ F: кескін экранда шықпайды', ok: (F: string) => `Дұрыс! F = ${F} см.`, bad: (v: string) => `Дәл емес. Шкала бойынша: ${v}.`, view: 'Экрандағы кескін', zl: 'Линза', zs: 'Экран', card: 'Линза', win: 'алыстағы терезеден', col: { n: '№', l: 'Линза', d: 'd, см', f: 'f, см', F: 'F, см', D: 'D, дптр', G: 'Γ = f/d', ch: 'Тексеру' }, chart: '1/f-тің 1/d-ға тәуелділігі', ax: ['1/d, м⁻¹', '1/f, м⁻¹'] },
      { scene: 'A candle or a distant window, a converging lens and a screen on an optical bench, and the image on the screen', lens: 'Lens', lensN: ['Lens, F = 10 cm', 'Lens, F = 15 cm', 'Lens, F = 20 cm', 'Unknown lens'], obj: 'Object', objs: { win: 'Distant window', cand: 'Candle (at the 0 mark)' }, lp: 'Lens position', sp: 'Screen position', d: 'Candle to lens d', f: 'Lens to screen f', need: 'Enter the distances in centimetres.', needF: 'Enter the distance f in centimetres.', blurry: 'The image on the screen is blurred. Move the screen.', virt: 'd ≤ F: no image on the screen', ok: (F: string) => `Correct! F = ${F} cm.`, bad: (v: string) => `Too far off. On the scale: ${v}.`, view: 'Image on the screen', zl: 'Lens', zs: 'Screen', card: 'Lens', win: 'from a distant window', col: { n: 'No.', l: 'Lens', d: 'd, cm', f: 'f, cm', F: 'F, cm', D: 'D, dpt', G: 'Γ = f/d', ch: 'Check' }, chart: '1/f against 1/d', ax: ['1/d, m⁻¹', '1/f, m⁻¹'] },
    );
    const cm = c.t('см', 'cm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const FS = [10, 15, 20, randomF()];
    let li = 1, obj: 'win' | 'cand' = 'win', L = 40, Sx = 58;
    const F = () => FS[li];
    const clear = () => { dE.clear(); fE.clear(); };
    const lS = c.select<string>({ label: S.lens, options: S.lensN.map((t, i) => ({ value: String(i), text: t })), value: '1', onChange: (v) => { li = Number(v); clear(); } });
    const oS = c.select<'win' | 'cand'>({ label: S.obj, options: (['win', 'cand'] as const).map((m) => ({ value: m, text: S.objs[m] })), value: 'win', onChange: (v) => { obj = v; clear(); } });
    const pS = c.slider({ label: S.lp, unit: cm, min: 8, max: 70, step: 0.5, value: L, digits: 1, onInput: (v) => { L = v; if (Sx < L + 3) sS.set(Math.min(100, L + 3)); clear(); } });
    const sS = c.slider({ label: S.sp, unit: cm, min: 12, max: 100, step: 0.5, value: Sx, digits: 1, onInput: (v) => { Sx = Math.max(v, L + 3); if (Sx !== v) sS.set(Sx, true); clear(); } });
    const dE = c.entry({ label: S.d, unit: cm }), fE = c.entry({ label: S.f, unit: cm });
    const fImg = () => (obj === 'win' ? F() : imageDist(L, F()));
    type Row = { l: number; d: number; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const f = fE.read(), d = obj === 'win' ? Infinity : dE.read();
      if (f === null || f <= 0) { c.msg.say(obj === 'win' ? S.needF : S.need); return; }
      if (d === null || d <= 0) { c.msg.say(S.need); return; }
      const fi = fImg();
      if (fi === null) { c.msg.say(S.virt); return; }
      const sh = sharpAt(fi, Sx - L), read = withinHalf(f, Sx - L, 1) && (obj === 'win' || withinHalf(d, L, 1));
      table.add({ l: li, d, f, ok: sh && read });
      dots[li].points.push([Number.isFinite(d) ? 100 / d : 0, 100 / f]); dots[li].points.sort((p, q) => p[0] - q[0]);
      const fit = dots[li].points.length > 2 ? linFit(dots[li].points) : null;
      lines[li].points = fit && fit[1] < 0 ? [[0, fit[0]], [fit[0] / -fit[1], 0]] : [];
      chart.draw();
      c.msg.say(!sh ? S.blurry : read ? S.ok(c.n(focalAny(d, f), 1)) : S.bad(obj === 'win' ? `f = ${c.n(Sx - L, 1)} ${cm}` : `d = ${c.n(L, 1)} ${cm}, f = ${c.n(Sx - L, 1)} ${cm}`));
      c.result({ lens: li, d_cm: Number.isFinite(d) ? d : 'inf', f_cm: f, F_cm: Number(focalAny(d, f).toFixed(2)) });
    }, 'pri');
    c.panel(c.group('', lS.el, oS.el, pS.el, sS.el), c.group('', dE.el, fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => S.lensN[r.l] },
      { head: S.col.d, cell: (r) => (Number.isFinite(r.d) ? c.n(r.d, 1) : '∞') },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.F, cell: (r) => c.n(focalAny(r.d, r.f), 1) },
      { head: S.col.D, cell: (r) => c.n(power(focalAny(r.d, r.f)), 1) },
      { head: S.col.G, cell: (r) => (Number.isFinite(r.d) ? c.n(magnification(r.d, r.f), 2) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 12], y: [0, 12], legend: true });
    const dots = S.lensN.map((t, i) => chart.add({ name: t, color: COLS[i], points: [], dots: true }));
    const lines = S.lensN.map((_, i) => chart.add({ name: '', color: COLS[i], points: [], dash: [6, 4] }));

    let grab: 'lens' | 'scr' = 'lens';
    drag(st, (x, y) => {
      if (y < AY - 90 || y > RAIL + 26) return false;
      const dl = Math.abs(x - xOf(L)), ds = Math.abs(x - xOf(Sx));
      grab = dl <= ds ? 'lens' : 'scr';
      return Math.min(dl, ds) < 22;
    }, (x) => {
      const v = Math.round(((x - X0) / PX) * 2) / 2;
      if (grab === 'lens') pS.set(kit.clamp(v, 8, 70)); else sS.set(kit.clamp(v, 12, 100));
    });

    const zoomRail = (x: number) => () => { rail(ctx, X0, RAIL, 100, PX, 5); pointer(ctx, x, RAIL); };
    /** A window with four panes and sky; k < 0 draws it upside down (an image). */
    const windowPic = (x: number, y: number, k: number, alpha = 1) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(Math.abs(k), k);
      ctx.fillStyle = '#cfe3f7'; ctx.fillRect(-26, -34, 52, 68);
      ctx.fillStyle = '#7fb069'; ctx.fillRect(-26, 8, 52, 26);
      ctx.fillStyle = '#ffd43b'; ctx.beginPath(); ctx.arc(12, -20, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8a6b4a'; ctx.lineWidth = 5; ctx.strokeRect(-26, -34, 52, 68);
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 34); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.stroke();
      ctx.restore();
    };

    c.view3d(() => ({ li, F: F(), obj, L, Sx, f: fImg() }));
    c.loop((_, t) => {
      st.begin();
      rail(ctx, X0, RAIL, 100, PX, 5);
      kit.line(ctx, 16, AY, W - 10, AY, D.mute, 1, [8, 5]);
      const xl = xOf(L), xs = xOf(Sx), fi = fImg();
      ctx.save(); ctx.beginPath(); ctx.rect(0, 120, W, RAIL - 122); ctx.clip();
      if (obj === 'win') {
        // parallel rays from the top of a distant window, slightly tilted; they meet in the focal plane below the axis
        const tg = 0.07, yi = AY + F() * PX * tg;
        for (const h of [-44, -22, 0, 22, 44]) {
          const yl = AY + h;
          ray(ctx, 16, yl - (xl - 16) * tg, xl, yl, { color: '#4b7fb8', w: 1.4, mid: h === 0 });
          const m = (yi - yl) / (F() * PX);
          ray(ctx, xl, yl, xs, yl + m * (xs - xl), { color: '#4b7fb8', w: 1.4, mid: false });
        }
      } else if (fi !== null) {
        const xc = xOf(0), yt = AY - HOBJ, I: [number, number] = [xl + fi * PX, AY + magnification(L, fi) * HOBJ];
        const Fp = F() * PX, slopes = [0, (AY - yt) / (xl - xc), (AY - yt) / (xl - Fp - xc)];
        slopes.forEach((m, i) => {
          if (!Number.isFinite(m)) return;
          const yh = yt + m * (xl - xc);
          if (Math.abs(yh - AY) > HALF - 2) return;
          ray(ctx, xc, yt, xl, yh, { color: RAYC[i], w: 1.5 });
          const mo = (I[1] - yh) / (I[0] - xl);
          ray(ctx, xl, yh, xs, yh + mo * (xs - xl), { color: RAYC[i], w: 1.5, mid: false });
        });
      } else {
        const xc = xOf(0), yt = AY - HOBJ;
        ray(ctx, xc, yt, xl, yt, { color: RAYC[0], w: 1.5 });
        ray(ctx, xl, yt, xs, yt + ((AY - yt) / (F() * PX)) * (xs - xl), { color: RAYC[0], w: 1.5, mid: false });
      }
      ctx.restore();
      if (obj === 'cand') { holder(ctx, xOf(0), AY - 2, RAIL); kit.box(ctx, xOf(0) - 12, AY - 6, 24, 5, D.metalDark, null, 1); candlePic(ctx, xOf(0), AY - 6, 30, t); }
      else { windowPic(30, 168, 0.5); kit.txt(ctx, S.win, 16, 136, { size: 11, align: 'left', color: D.mute }); }
      holder(ctx, xl, AY + HALF + 2, RAIL); lens(ctx, xl, AY, HALF, 'conv');
      holder(ctx, xs, AY + 120, RAIL); kit.box(ctx, xs - 4, AY - 80, 8, 200, '#fbfbf8', D.line, 2);
      // the screen seen from the front
      const vx = 626, vy = 8, vw = 262, vh = 138, cxv = vx + vw / 2, s = Sx - L;
      frame(ctx, vx, vy, vw, vh, '');
      ctx.save(); ctx.beginPath(); ctx.rect(vx + 2, vy + 2, vw - 4, vh - 4); ctx.clip();
      if (fi !== null) {
        const rb = Math.min(50, blur(s, fi) * KV * 3);
        if (obj === 'win') blurred(rb, (dx, dy, al) => windowPic(cxv + dx, vy + vh / 2 + dy, -1.3, al));
        else { const k = kit.clamp(1.6 * magnification(L, fi), 0.5, 2); blurred(rb, (dx, dy, al) => candlePic(ctx, cxv + dx, vy + vh / 2 - 28 * k + dy, 30, t, -k, al)); }
      } else { ctx.fillStyle = 'rgba(255,190,80,0.16)'; ctx.fillRect(vx, vy, vw, vh); }
      ctx.restore();
      kit.txt(ctx, S.view, vx + 8, vy + 13, { size: 11, align: 'left', color: D.mute, bg: 'rgba(251,251,248,0.85)' });
      if (fi === null) kit.txt(ctx, S.virt, cxv, vy + vh / 2, { size: 12, color: D.orange, weight: 600 });
      // magnifiers on the bench scale under the lens and the screen
      zoomAt(ctx, xl, RAIL + 8, 2.6, [20, 24, 170, 84], zoomRail(xl), S.zl);
      zoomAt(ctx, xs, RAIL + 8, 2.6, [204, 24, 170, 84], zoomRail(xs), S.zs);
      infoCard(ctx, 392, 14, 222, [[S.lensN[li], D.ink, true], [S.objs[obj], D.mute]], { title: S.card, size: 13, gap: 22 });
    });
    c.msg.say(c.t('Экранды жылжытып, алыстағы терезенің анық кескінін алыңыз.', 'Move the screen to get a sharp image of the distant window.'));
  },
});
