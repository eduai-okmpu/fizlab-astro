/** 8.7-2 Focal length of a thin lens: candle, lens and screen on an optical bench; find a sharp image, F = df/(d + f). */
import * as kit from '../../kit';
import { imageDist, focalFrom, power, magnification, blur } from './physics';
import { lens, candle, flame, bench, ray } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жинағыш линзаның көмегімен шамның нақты кескінін алу және жұқа линза формуласы бойынша линзаның фокус аралығы мен оптикалық күшін анықтау.',
    equipment: ['Оптикалық скамья (сызғышы бар бағыттауыш)', 'Тұғырдағы жинағыш линзалар', 'Шам (жарық көзі)', 'Экран'],
    theory: [
      'Жинағыш линза заттан фокус аралығынан алыс тұрса, экранда заттың нақты, төңкерілген кескінін береді. Кескін экранда тек бір орында ғана анық көрінеді.',
      'Заттан линзаға дейінгі қашықтық $d$, линзадан кескінге дейінгі қашықтық $f$ және фокус аралығы $F$ жұқа линза формуласымен байланысқан: $$1/F = 1/d + 1/f$$ Бұдан $$F = {d f}/{d + f}$$',
      'Линзаның оптикалық күші $D = 1/F$ диоптриямен ($дптр$) өлшенеді, мұнда $F$ метрмен алынады. Ұлғаю $Γ = f/d$.',
    ],
    steps: [
      'Линзаны таңдаңыз. Шам скамьяның $0$ белгісінде тұр. Линзаны шамнан $d$ қашықтыққа қойыңыз.',
      'Экранды тышқанмен немесе сырғытпамен жылжытып, оң жақтағы терезеде жалынның кескіні ең анық болатын орынды табыңыз.',
      'Скамья шкаласы бойынша линзадан экранға дейінгі қашықтықты $f$ анықтап, енгізіңіз және кестеге жазыңыз.',
      'Линзаның орнын өзгертіп, өлшеуді $4$–$5$ рет қайталаңыз. Әр жолы $F = {d f}/{d + f}$ есептеледі. Орташа мәнін табыңыз.',
      '«Белгісіз линза» үшін фокус аралығы мен оптикалық күшін анықтаңыз.',
    ],
    questions: [
      'Линзаны шамға жақындатқанда кескін қалай өзгереді (орны, өлшемі)?',
      'Шам линзаның фокусында немесе фокус пен линзаның арасында тұрғанда экранда неге кескін болмайды?',
      '$1/f$-тің $1/d$-ға тәуелділік графигі қандай? Ол осьтерді қай нүктелерде қияды?',
      'Белгісіз линзаның фокус аралығы мен оптикалық күші неге тең?',
    ],
  },
  en: {
    aim: 'To get a real image of a candle with a converging lens and to find the focal length and the optical power of the lens from the thin lens formula.',
    equipment: ['An optical bench (a rail with a scale)', 'Converging lenses on holders', 'A candle (light source)', 'A screen'],
    theory: [
      'When an object is farther from a converging lens than its focal length, the lens gives a real, upside-down image on a screen. The image is sharp at only one place.',
      'The object distance $d$, the image distance $f$ and the focal length $F$ are linked by the thin lens formula: $$1/F = 1/d + 1/f$$ so $$F = {d f}/{d + f}$$',
      'The optical power of a lens $D = 1/F$ is measured in dioptres ($"D"$), with $F$ in metres. The magnification is $Γ = f/d$.',
    ],
    steps: [
      'Choose a lens. The candle stands at the $0$ mark of the bench. Put the lens at a distance $d$ from the candle.',
      'Move the screen with the mouse or the slider until the image of the flame in the window on the right is as sharp as possible.',
      'Use the bench scale to find the distance $f$ from the lens to the screen, enter it and record it.',
      'Move the lens and repeat $4$–$5$ times. Each time $F = {d f}/{d + f}$ is worked out. Find the mean.',
      'Find the focal length and the optical power of the "Unknown lens".',
    ],
    questions: [
      'How does the image change (place, size) as the lens moves closer to the candle?',
      'Why is there no image on the screen when the candle is at the focus or between the focus and the lens?',
      'What does the graph of $1/f$ against $1/d$ look like? Where does it cross the axes?',
      'What are the focal length and the optical power of the unknown lens?',
    ],
  },
};

const W = 900, H = 460, X0 = 60, PX = 7.8, AY = 270, RAIL = 400, HO = 25;
const LENSES = [
  { id: 'L10', F: 10, kk: 'Линза F = 10 см', en: 'Lens F = 10 cm' },
  { id: 'L15', F: 15, kk: 'Линза F = 15 см', en: 'Lens F = 15 cm' },
  { id: 'L20', F: 20, kk: 'Линза F = 20 см', en: 'Lens F = 20 cm' },
  { id: 'x', F: 12.5, kk: 'Белгісіз линза', en: 'Unknown lens' },
];
const COLS = ['#2f6fdf', '#2b8a3e', '#d9822b', '#7a4fc2'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық скамьядағы шам, жинағыш линза және экран', lens: 'Линза', L: 'Линзаның орны (d)', s: 'Экранның орны', f: 'Кескінге дейінгі қашықтық f', cm: 'см', view: 'Экран (алдынан көрініс)', none: 'Кескін жоқ: шам фокуста немесе фокус ішінде.', far: 'Анық кескін скамьядан тыс: линзаны шамнан алыстатыңыз.', need: 'f мәнін енгізіңіз.', ok: 'Дұрыс! Кескін анық.', bad: (v: string) => `Қате. Анық кескін f ≈ ${v} см қашықтықта.`, col: { n: '№', l: 'Линза', d: 'd, см', f: 'f, см', F: 'F, см', D: 'D, дптр', G: 'Γ', ch: 'Тексеру' }, chart: '1/f-тің 1/d-ға тәуелділігі' },
      { scene: 'A candle, a converging lens and a screen on an optical bench', lens: 'Lens', L: 'Lens position (d)', s: 'Screen position', f: 'Image distance f', cm: 'cm', view: 'Screen (front view)', none: 'No image: the candle is at the focus or inside it.', far: 'The sharp image is beyond the bench: move the lens away from the candle.', need: 'Enter f.', ok: 'Correct! The image is sharp.', bad: (v: string) => `Wrong. The image is sharp at f ≈ ${v} cm.`, col: { n: 'No.', l: 'Lens', d: 'd, cm', f: 'f, cm', F: 'F, cm', D: 'D, dioptres', G: 'Γ', ch: 'Check' }, chart: '1/f against 1/d' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let li = 0, d = 30, s = 50;
    const F = () => LENSES[li].F;
    const fTrue = () => imageDist(d, F());
    const lS = c.select<string>({ label: S.lens, options: LENSES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { li = Number(v); fE.clear(); } });
    const dS = c.slider({ label: S.L, unit: S.cm, min: 8, max: 70, step: 1, value: d, onInput: (v) => { d = v; if (s < d + 4) { s = d + 4; sS.set(s, true); } fE.clear(); } });
    const sS = c.slider({ label: S.s, unit: S.cm, min: 12, max: 100, step: 0.5, value: s, onInput: (v) => { s = Math.max(v, d + 4); if (s !== v) sS.set(s, true); } });
    const fE = c.entry({ label: S.f, unit: S.cm });
    type Row = { l: number; d: number; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const f = fE.read(), ft = fTrue();
      if (ft === null) { c.msg.say(S.none); return; }
      if (f === null || f <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(f - ft) <= Math.max(1, 0.05 * ft);
      table.add({ l: li, d, f, ok });
      series[li].points.push([100 / d, 100 / f]); series[li].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(ft, 1)));
      c.result({ lens: LENSES[li].id, d_cm: d, f_cm: f, F_cm: Number(focalFrom(d, f).toFixed(2)) });
    }, 'pri');
    c.panel(c.group('', lS.el, dS.el, sS.el), c.group('', fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LENSES[r.l][c.lang] },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.F, cell: (r) => c.n(focalFrom(r.d, r.f), 1) },
      { head: S.col.D, cell: (r) => c.n(power(focalFrom(r.d, r.f)), 1) },
      { head: S.col.G, cell: (r) => c.n(magnification(r.d, r.f), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/d, м⁻¹', '1/d, m⁻¹'), yLabel: c.t('1/f, м⁻¹', '1/f, m⁻¹'), x: [0, 12], y: [0, 12], legend: true });
    const series = LENSES.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));

    const xl = () => X0 + d * PX, xs = () => X0 + s * PX;
    let grab: 'lens' | 'screen' | null = null;
    drag(st, (x, y) => {
      grab = Math.abs(x - xl()) < 18 && Math.abs(y - AY) < 80 ? 'lens' : Math.abs(x - xs()) < 18 && Math.abs(y - AY) < 90 ? 'screen' : null;
      return grab !== null;
    }, (x) => {
      const v = (x - X0) / PX;
      if (grab === 'lens') dS.set(v); else sS.set(v);
    });

    c.loop((_, t) => {
      st.begin();
      bench(ctx, X0, RAIL, 100, PX);
      const XL = xl(), XS = xs(), Fp = F() * PX;
      // holders
      for (const x of [X0, XL, XS]) kit.box(ctx, x - 3, AY + 40, 6, RAIL - AY - 40, D.metal, D.metalDark, 1);
      candle(ctx, X0, AY + 40, 48, t);
      // rays from the flame (height HO above the axis) through the lens, thin lens rule: slope' = slope − y/F
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, RAIL - 2); ctx.clip();
      for (const yh of [HO, 0, -45]) {
        const m = (yh - HO) / (XL - X0), m2 = m - yh / Fp;
        ray(ctx, X0, AY - HO, XL, AY - yh, { color: '#e8a10c', w: 1.6, mid: false });
        ray(ctx, XL, AY - yh, XS, AY - (yh + m2 * (XS - XL)), { color: '#e8a10c', w: 1.6, mid: false });
      }
      ctx.restore();
      kit.line(ctx, 20, AY, W - 20, AY, D.mute, 1, [8, 5]);
      lens(ctx, XL, AY, 72, 'conv');
      for (const k of [-1, 1]) { kit.circle(ctx, XL + k * Fp, AY, 3, D.ink, null); kit.txt(ctx, 'F', XL + k * Fp, AY + 14, { size: 12, weight: 600 }); }
      kit.box(ctx, XS - 4, AY - 80, 8, 160, '#f7f7f4', D.line, 2);
      kit.txt(ctx, LENSES[li][c.lang], XL, AY - 84, { size: 12, color: '#2c5d8f' });
      // the screen seen from the front
      const bx = 640, by = 10, bw = 240, bh = 160, ft = fTrue();
      kit.box(ctx, bx, by, bw, bh, '#fbfbf8', D.line, 4);
      kit.txt(ctx, S.view, bx + 8, by + 13, { size: 11, align: 'left', color: D.mute });
      const sd = (XS - XL) / PX;
      if (ft === null || ft < 0) {
        ctx.fillStyle = 'rgba(255,190,80,0.18)'; ctx.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
      } else {
        const G = Math.min(4.5, magnification(d, ft)), rb = Math.min(60, blur(sd, ft) * 12);
        ctx.save(); ctx.beginPath(); ctx.rect(bx + 2, by + 2, bw - 4, bh - 4); ctx.clip();
        const n = rb < 0.6 ? 1 : 14, cx = bx + bw / 2, cy = by + bh / 2 - 12 * G;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          flame(ctx, cx + (n > 1 ? Math.cos(a) * rb : 0), cy + (n > 1 ? Math.sin(a) * rb : 0), -1.1 * G, n > 1 ? Math.min(1, 2.2 / n) * Math.max(0.25, 1 - rb / 70) : 1);
        }
        ctx.restore();
      }
      if (ft !== null && ft > 100 - d) kit.txt(ctx, S.far, 470, H - 16, { size: 12, color: D.red });
      if (ft === null || ft < 0) kit.txt(ctx, S.none, 470, H - 16, { size: 12, color: D.red });
    });
    c.msg.say(c.t('Экранды жылжытып, жалынның анық кескінін табыңыз.', 'Move the screen to find a sharp image of the flame.'));
  },
});
