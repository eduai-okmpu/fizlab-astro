/** 8.7-5 The image in a plane mirror: a lit candle in front of a glass plate, an unlit one moved behind it onto the image; compare the distances. */
import * as kit from '../../kit';
import { imageOf, bouncePoint, angles } from './physics';
import { ray, flame } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жазық айнадағы кескіннің орны мен өлшемін зерттеу: заттан айнаға дейінгі және айнадан кескінге дейінгі қашықтықтарды салыстыру.',
    equipment: ['Тұғырдағы шыны пластина (мөлдір айна)', 'Бірдей екі шам', 'Сызғыш', 'Ақ қағаз парағы'],
    theory: [
      'Жазық айнада зат нүктесінен шыққан сәулелер шағылу заңы бойынша ($β = α$) шағылады. Шағылған сәулелердің айнаның арғы жағына созылған жалғасы бір нүктеде қиылысады. Көз затты сол нүктеде көреді: бұл жалған кескін.',
      'Жазық айнадағы кескін: жалған, тура, өлшемі заттың өлшеміне тең, айнаға қатысты затпен симметриялы. Кескіннен айнаға дейінгі қашықтық заттан айнаға дейінгі қашықтыққа тең: $$f = d$$',
      'Тәжірибеде айнаның орнына шыны пластина алынады: ол шамның кескінін береді және оның арғы жағындағы екінші шамды көруге мүмкіндік береді.',
    ],
    steps: [
      'Жанып тұрған шамды (A) шыны пластинаның алдына қойыңыз. Шамды тышқанмен жылжытуға болады.',
      'Жанбаған шамды (B) пластинаның артында жылжытып, оны A шамының кескінімен дәл беттестіріңіз: сонда B шамы «жанып тұрғандай» көрінеді.',
      'Сызғыш бойынша A шамынан пластинаға дейінгі қашықтықты $d$ және B шамынан пластинаға дейінгі қашықтықты $f$ оқып, енгізіңіз.',
      'A шамының орнын өзгертіп, өлшеуді $4$–$5$ рет қайталаңыз. Көзді жылжытып, шағылу бұрыштарын салыстырыңыз.',
    ],
    questions: [
      'Заттан айнаға дейінгі қашықтық пен кескіннен айнаға дейінгі қашықтық қалай байланысқан?',
      'Жазық айнадағы кескін нақты ма, әлде жалған ба? Неге оны экранда алуға болмайды?',
      'Көзді жылжытқанда кескіннің орны өзгере ме?',
      'Неге тәжірибеде кәдімгі айна емес, шыны пластина қолданылады?',
    ],
  },
  en: {
    aim: 'To study the position and size of the image in a plane mirror: to compare the distance from the object to the mirror with the distance from the mirror to the image.',
    equipment: ['A glass plate on a stand (a see-through mirror)', 'Two identical candles', 'A ruler', 'A sheet of white paper'],
    theory: [
      'In a plane mirror the rays from a point of an object are reflected by the law of reflection ($β = α$). The extensions of the reflected rays behind the mirror meet at one point. The eye sees the object at that point: this is a virtual image.',
      'The image in a plane mirror is virtual, upright, the same size as the object and symmetric to it about the mirror. The image is as far behind the mirror as the object is in front: $$f = d$$',
      'In the experiment a glass plate replaces the mirror: it gives an image of the candle and lets you see a second candle behind it.',
    ],
    steps: [
      'Put the lit candle (A) in front of the glass plate. You can drag the candle with the mouse.',
      'Move the unlit candle (B) behind the plate until it sits exactly on the image of candle A: then candle B seems to be burning.',
      'Read on the ruler the distance $d$ from candle A to the plate and the distance $f$ from candle B to the plate, and enter them.',
      'Move candle A and repeat $4$–$5$ times. Move the eye and compare the angles of incidence and reflection.',
    ],
    questions: [
      'How is the distance from the object to the mirror related to the distance from the image to the mirror?',
      'Is the image in a plane mirror real or virtual? Why can it not be caught on a screen?',
      'Does the image move when you move your eye?',
      'Why does the experiment use a glass plate rather than an ordinary mirror?',
    ],
  },
};

const W = 900, H = 470, MX = 450, PX = 14, Y0 = 40, RY = 372;
const toX = (x: number) => MX - x * PX, toY = (y: number) => Y0 + y * PX;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстінен көрініс: шыны пластина, жанып тұрған шам A, жанбаған шам B, сызғыш және көз', plate: 'Шыны пластина', A: 'Шам A', B: 'Шам B', img: 'кескін', eye: 'Көз', dA: 'A шамынан пластинаға дейін d', dB: 'B шамынан пластинаға дейін f', cm: 'см', match: 'B шамы кескінмен беттесті!', need: 'Екі қашықтықты да енгізіңіз.', ok: 'Дұрыс оқылды.', far: 'Алдымен B шамын кескінмен беттестіріңіз.', bad: (a: string, b: string) => `Қате. d = ${a} см, f = ${b} см.`, front: 'Пластинаның алды', back: 'Пластинаның арты', col: { n: '№', d: 'd, см', f: 'f, см', diff: 'f − d, см', ch: 'Тексеру' }, chart: 'Кескінге дейінгі қашықтықтың заттан айнаға дейінгі қашықтыққа тәуелділігі' },
      { scene: 'View from above: a glass plate, a lit candle A, an unlit candle B, a ruler and an eye', plate: 'Glass plate', A: 'Candle A', B: 'Candle B', img: 'image', eye: 'Eye', dA: 'From candle A to the plate d', dB: 'From candle B to the plate f', cm: 'cm', match: 'Candle B sits on the image!', need: 'Enter both distances.', ok: 'Read correctly.', far: 'First put candle B on the image.', bad: (a: string, b: string) => `Wrong. d = ${a} cm, f = ${b} cm.`, front: 'In front of the plate', back: 'Behind the plate', col: { n: 'No.', d: 'd, cm', f: 'f, cm', diff: 'f − d, cm', ch: 'Check' }, chart: 'Image distance against object distance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const A: [number, number] = [12, 8], B: [number, number] = [18, 18], E: [number, number] = [20, 20];
    const aE = c.entry({ label: S.dA, unit: S.cm }), bE = c.entry({ label: S.dB, unit: S.cm });
    const matched = () => { const [ix, iy] = imageOf(A[0], A[1]); return Math.hypot(-B[0] - ix, B[1] - iy) < 0.35; };
    type Row = { d: number; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const d = aE.read(), f = bE.read();
      if (d === null || f === null) { c.msg.say(S.need); return; }
      if (!matched()) { c.msg.say(S.far); return; }
      const ok = Math.abs(d - A[0]) <= 0.25 + 1e-9 && Math.abs(f - B[0]) <= 0.25 + 1e-9;
      table.add({ d, f, ok });
      pts.points.push([d, f]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(A[0], 1), c.n(B[0], 1)));
      c.result({ d_cm: d, f_cm: f });
    }, 'pri');
    c.panel(c.group('', aE.el, bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.diff, cell: (r) => c.n(r.f - r.d, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('d, см', 'd, cm'), yLabel: c.t('f, см', 'f, cm'), x: [0, 25], y: [0, 25] });
    chart.add({ name: '', color: '#adb5bd', points: [[0, 0], [25, 25]], dash: [5, 4] });
    const pts = chart.add({ name: '', color: D.ac, points: [], dots: true });

    let held: [number, number] | null = null, side = 1;
    const snap = (v: number) => Math.round(v * 2) / 2;
    drag(st, (x, y) => {
      for (const [p, sd] of [[A, 1], [B, -1], [E, 1]] as const) {
        if (Math.hypot(x - (MX - sd * p[0] * PX), y - toY(p[1])) < 16) { held = p; side = sd; return true; }
      }
      return false;
    }, (x, y) => {
      if (!held) return;
      held[0] = kit.clamp(snap((side * (MX - x)) / PX), 2, 24);
      held[1] = kit.clamp(snap((y - Y0) / PX), 1, 21);
      aE.clear(); bE.clear();
    });

    const candleTop = (X: number, Y: number, lit: boolean, t: number, alpha = 1) => {
      ctx.save(); ctx.globalAlpha = alpha;
      kit.circle(ctx, X, Y, 9, '#f3ead2', '#b9a77a', 2);
      if (lit) { kit.circle(ctx, X, Y, 16 + Math.sin(t * 8), 'rgba(255,190,60,0.25)', null); flame(ctx, X, Y + 6, 0.5); }
      ctx.restore();
    };

    c.loop((_, t) => {
      st.begin();
      ctx.fillStyle = '#fbfbf8'; ctx.fillRect(20, 20, W - 40, RY - 30);
      kit.txt(ctx, S.front, MX - 20, 30, { size: 11, align: 'right', color: D.mute });
      kit.txt(ctx, S.back, MX + 20, 30, { size: 11, align: 'left', color: D.mute });
      // ruler perpendicular to the plate, zero at the plate
      kit.box(ctx, MX - 25 * PX - 8, RY, 50 * PX + 16, 32, '#f3e3b9', D.woodDark, 2);
      for (let v = -25; v <= 25 + 1e-9; v += 0.5) {
        const X = MX + v * PX, r = Math.round(v * 2), L = r % 10 === 0 ? 13 : r % 2 === 0 ? 8 : 5;
        kit.line(ctx, X, RY, X, RY + L, D.ink, 1);
        if (r % 10 === 0) kit.txt(ctx, String(Math.abs(Math.round(v))), X, RY + 23, { size: 10 });
      }
      const [ix, iy] = imageOf(A[0], A[1]), m = matched();
      // projections onto the ruler
      kit.line(ctx, toX(A[0]), toY(A[1]) + 10, toX(A[0]), RY, D.ac, 1, [3, 3]);
      kit.line(ctx, MX + B[0] * PX, toY(B[1]) + 10, MX + B[0] * PX, RY, D.ac, 1, [3, 3]);
      // rays: candle A → plate → eye, and the extension to the image
      const [, by] = bouncePoint(A[0], A[1], E[0], E[1]), [al, be] = angles(A[0], A[1], E[0], E[1]);
      ray(ctx, toX(A[0]), toY(A[1]), MX, toY(by), { w: 1.8 });
      ray(ctx, MX, toY(by), toX(E[0]), toY(E[1]), { w: 1.8 });
      kit.line(ctx, MX, toY(by), MX - ix * PX, toY(iy), D.red, 1.2, [5, 4]);
      kit.line(ctx, MX - 60, toY(by), MX, toY(by), D.mute, 1, [3, 3]);
      kit.txt(ctx, `α = ${c.n(al, 0)}°`, MX - 62, toY(by) - 12, { size: 12, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, `β = ${c.n(be, 0)}°`, MX - 62, toY(by) + 14, { size: 12, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      // the plate
      kit.line(ctx, MX, 22, MX, RY - 10, '#5d7896', 5);
      kit.line(ctx, MX, 22, MX, RY - 10, 'rgba(214,230,245,0.9)', 2);
      kit.txt(ctx, S.plate, MX + 8, RY - 20, { size: 11, align: 'left', color: '#2c5d8f' });
      // candles and the image
      candleTop(MX + B[0] * PX, toY(B[1]), false, t);
      candleTop(MX - ix * PX, toY(iy), true, t, m ? 0.9 : 0.45);
      kit.txt(ctx, `${S.A}`, toX(A[0]), toY(A[1]) - 24, { size: 12, weight: 600 });
      kit.txt(ctx, `${S.B}`, MX + B[0] * PX, toY(B[1]) + 24, { size: 12, weight: 600 });
      if (!m) kit.txt(ctx, S.img, MX - ix * PX, toY(iy) - 24, { size: 11, color: D.mute });
      candleTop(toX(A[0]), toY(A[1]), true, t);
      // the eye
      const ex = toX(E[0]), ey = toY(E[1]);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(ex, ey, 12, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.circle(ctx, ex + 4, ey, 4, '#3b2a1a', null);
      kit.txt(ctx, S.eye, ex, ey + 18, { size: 11, color: D.mute });
      if (m) kit.txt(ctx, S.match, MX + 200, 60, { size: 14, color: D.green, weight: 600 });
      kit.txt(ctx, c.t('Шамдарды және көзді тышқанмен жылжытыңыз', 'Drag the candles and the eye'), W / 2, H - 22, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('B шамын A шамының кескінімен беттестіріңіз.', 'Put candle B onto the image of candle A.'));
  },
});
