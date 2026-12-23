/** 8.7-5 The image in a plane mirror: a lit candle in front of a glass plate, an unlit one moved behind it until it sits on the image with no parallax; the distances are read on a ruler. */
import * as kit from '../../kit';
import { imageOf, bouncePoint, angles, parallax } from './physics';
import { ray, flame } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { zoomAt, frame, withinHalf, fitOrigin } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жазық айнадағы кескіннің орны мен өлшемін зерттеу: заттан айнаға дейінгі және айнадан кескінге дейінгі қашықтықтарды салыстыру.',
    equipment: ['Тұғырдағы шыны пластина (мөлдір айна)', 'Бірдей екі шам', 'Сызғыш', 'Ақ қағаз парағы'],
    theory: [
      'Жазық айнада зат нүктесінен шыққан сәулелер шағылу заңы бойынша ($β = α$) шағылады. Шағылған сәулелердің айнаның арғы жағына созылған жалғасы бір нүктеде қиылысады. Көз затты сол нүктеде көреді: бұл жалған кескін.',
      'Жазық айнадағы кескін: жалған, тура, өлшемі заттың өлшеміне тең, айнаға қатысты затпен симметриялы. Кескіннен айнаға дейінгі қашықтық заттан айнаға дейінгі қашықтыққа тең: $$f = d$$',
      'Тәжірибеде айнаның орнына шыны пластина алынады: ол шамның кескінін береді және оның арғы жағындағы екінші шамды көруге мүмкіндік береді. Екінші шам кескіннің дәл орнында тұрса, көзді қалай жылжытсақ та, ол кескіннен ажырамайды (параллакс жоқ).',
    ],
    steps: [
      'Жанып тұрған A шамын пластинаның алдына қойыңыз (тінтуірмен немесе «Жаңа орын» батырмасымен). Үстінен көріністе кескіннің өзі көрінбейді: тек шағылған сәуле мен оның пластина артындағы жалғасы (үзік сызық) көрінеді.',
      'Жанбаған B шамын пластинаның артында жылжытып, оны «Көздің көретіні» терезесінде A шамының кескінімен беттестіріңіз. Көзді жылжытып тексеріңіз: B кескіннен ажырамаса, ол кескіннің орнында тұр.',
      'Сызғыш бойынша (ұлғайтқыштарда) A шамынан пластинаға дейінгі қашықтықты $d$ және B шамынан пластинаға дейінгі қашықтықты $f$ $0{,}5$ см дәлдікпен оқып, енгізіңіз де, кестеге жазыңыз.',
      'A шамының орнын өзгертіп, өлшеуді $5$–$6$ рет қайталаңыз. Көзді жылжытып, шағылу бұрыштарын салыстырыңыз.',
    ],
    questions: [
      'Сіздің кестеңізде $d$ пен $f$ қалай байланысты болды? Графиктегі түзудің көлбеулігі неге тең?',
      'Жазық айнадағы кескін нақты ма, әлде жалған ба? Оны экранда неге алуға болмайды?',
      'B шам кескіннің орнында тұрмағанда көзді жылжытқанда «Көздің көретіні» терезесінде не болды? Бұл әдіс неге параллакс әдісі деп аталады?',
      'Кескіннің өлшемі заттың өлшемімен салыстырғанда қандай болды? Неге тәжірибеде кәдімгі айна емес, шыны пластина қолданылады?',
    ],
  },
  en: {
    aim: 'To study the position and size of the image in a plane mirror: to compare the distance from the object to the mirror with the distance from the mirror to the image.',
    equipment: ['A glass plate on a stand (a see-through mirror)', 'Two identical candles', 'A ruler', 'A sheet of white paper'],
    theory: [
      'In a plane mirror the rays from a point of an object are reflected by the law of reflection ($β = α$). The extensions of the reflected rays behind the mirror meet at one point. The eye sees the object at that point: this is a virtual image.',
      'The image in a plane mirror is virtual, upright, the same size as the object and symmetric to it about the mirror. The image is as far behind the mirror as the object is in front: $$f = d$$',
      'In the experiment a glass plate replaces the mirror: it gives an image of the candle and lets you see a second candle behind it. If the second candle stands exactly where the image is, it stays together with the image however you move your eye (there is no parallax).',
    ],
    steps: [
      'Put the lit candle A in front of the glass plate (with the mouse or the "New position" button). The view from above does not show the image itself: only the reflected ray and its extension behind the plate (dashed).',
      'Move the unlit candle B behind the plate until it sits on the image of candle A in the "What the eye sees" window. Move the eye to check: if B stays together with the image, it is where the image is.',
      'On the ruler (in the magnifiers) read the distance $d$ from candle A to the plate and the distance $f$ from candle B to the plate to $0.5$ cm, enter them and record them.',
      'Change the position of candle A and repeat $5$–$6$ times. Move the eye and compare the angles of incidence and reflection.',
    ],
    questions: [
      'How were $d$ and $f$ related in your table? What is the slope of the line on the graph?',
      'Is the image in a plane mirror real or virtual? Why can it not be caught on a screen?',
      'When candle B was not on the image, what happened in the "What the eye sees" window as you moved your eye? Why is this called the parallax method?',
      'How did the size of the image compare with the size of the object? Why does the experiment use a glass plate rather than an ordinary mirror?',
    ],
  },
};

const W = 900, H = 520, MX = 450, PX = 13, Y0 = 34, RY = 336, VX = 440, VY = 396, VW = 440, VH = 116;
const toX = (x: number) => MX - x * PX, toY = (y: number) => Y0 + y * PX;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстінен көрініс: шыны пластина, жанып тұрған шам A, жанбаған шам B, сызғыш және көз; көздің көретіні', plate: 'Шыны пластина', A: 'A шамы', B: 'B шамы', eye: 'Көз', dA: 'A шамынан пластинаға дейін d', dB: 'B шамынан пластинаға дейін f', cm: 'см', newP: 'Жаңа орын', match: 'B шамы кескінмен беттесті', need: 'Екі қашықтықты да енгізіңіз.', ok: 'Дұрыс оқылды.', far: 'B шамы кескіннің орнында емес: көзді жылжытсаңыз, олар ажырайды.', bad: (a: string, b: string) => `Дәл емес. Сызғыш бойынша d = ${a} см, f = ${b} см.`, front: 'Пластинаның алды', back: 'Пластинаның арты', view: 'Көздің көретіні (пластина арқылы)', img: 'A кескіні', zA: 'Ұлғайтқыш: A', zB: 'Ұлғайтқыш: B', col: { n: '№', d: 'd, см', f: 'f, см', diff: 'f − d, см', ch: 'Тексеру' }, chart: 'Кескінге дейінгі қашықтықтың заттан айнаға дейінгі қашықтыққа тәуелділігі' },
      { scene: 'View from above: a glass plate, a lit candle A, an unlit candle B, a ruler and an eye; what the eye sees', plate: 'Glass plate', A: 'Candle A', B: 'Candle B', eye: 'Eye', dA: 'Candle A to the plate d', dB: 'Candle B to the plate f', cm: 'cm', newP: 'New position', match: 'Candle B sits on the image', need: 'Enter both distances.', ok: 'Read correctly.', far: 'Candle B is not where the image is: move the eye and they come apart.', bad: (a: string, b: string) => `Too far off. On the ruler d = ${a} cm, f = ${b} cm.`, front: 'In front of the plate', back: 'Behind the plate', view: 'What the eye sees (through the plate)', img: 'image of A', zA: 'Magnifier: A', zB: 'Magnifier: B', col: { n: 'No.', d: 'd, cm', f: 'f, cm', diff: 'f − d, cm', ch: 'Check' }, chart: 'Image distance against object distance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const A: [number, number] = [12, 8], B: [number, number] = [18, 16], E: [number, number] = [21, 19];
    const aE = c.entry({ label: S.dA, unit: S.cm }), bE = c.entry({ label: S.dB, unit: S.cm });
    const matched = () => { const [ix, iy] = imageOf(A[0], A[1]); return Math.hypot(-B[0] - ix, B[1] - iy) < 0.3; };
    const newB = c.button(S.newP, () => {
      A[0] = 4 + Math.round(Math.random() * 34) / 2; A[1] = 3 + Math.round(Math.random() * 20) / 2;
      B[0] = kit.clamp(A[0] + (Math.random() < 0.5 ? -3 : 3), 2, 22); B[1] = kit.clamp(A[1] + 4, 1, 20);
      aE.clear(); bE.clear();
    });
    type Row = { d: number; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const d = aE.read(), f = bE.read();
      if (d === null || f === null) { c.msg.say(S.need); return; }
      if (!matched()) { c.msg.say(S.far); return; }
      const ok = withinHalf(d, A[0], 0.5) && withinHalf(f, B[0], 0.5);
      table.add({ d, f, ok });
      pts.points.push([d, f]); pts.points.sort((p, q) => p[0] - q[0]);
      const k = fitOrigin(pts.points); fit.points = k ? [[0, 0], [25, 25 * k]] : []; chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(A[0], 1), c.n(B[0], 1)));
      c.result({ d_cm: d, f_cm: f });
    }, 'pri');
    c.panel(c.group('', c.acts(newB)), c.group('', aE.el, bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.diff, cell: (r) => c.n(r.f - r.d, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('d, см', 'd, cm'), yLabel: c.t('f, см', 'f, cm'), x: [0, 25], y: [0, 25] });
    const fit = chart.add({ name: '', color: '#adb5bd', points: [], dash: [5, 4] });
    const pts = chart.add({ name: '', color: D.ac, points: [], dots: true });

    let held: [number, number] | null = null, side = 1;
    const snap = (v: number) => Math.round(v * 2) / 2;
    drag(st, (x, y) => {
      if (y > RY - 4) return false;
      for (const [p, sd] of [[A, 1], [B, -1], [E, 1]] as const) {
        if (Math.hypot(x - (MX - sd * p[0] * PX), y - toY(p[1])) < 16) { held = p; side = sd; return true; }
      }
      return false;
    }, (x, y) => {
      if (!held) return;
      held[0] = kit.clamp(snap((side * (MX - x)) / PX), held === E ? 6 : 2, 24);
      held[1] = kit.clamp(snap((y - Y0) / PX), 1, 21);
      if (held !== E) { aE.clear(); bE.clear(); }
    });

    const candleTop = (X: number, Y: number, lit: boolean, t: number) => {
      kit.circle(ctx, X, Y, 9, '#f3ead2', '#b9a77a', 2);
      if (lit) { kit.circle(ctx, X, Y, 16 + Math.sin(t * 8), 'rgba(255,190,60,0.25)', null); flame(ctx, X, Y + 6, 0.5); }
    };
    const ruler = (k = 1) => {
      kit.box(ctx, MX - 25 * PX - 8, RY, 50 * PX + 16, 32, '#f3e3b9', D.woodDark, 2);
      for (let v = -25; v <= 25 + 1e-9; v += 0.5) {
        const X = MX + v * PX, r = Math.round(v * 2), L = r % 10 === 0 ? 13 : r % 2 === 0 ? 8 : 5;
        kit.line(ctx, X, RY, X, RY + L, D.ink, (r % 10 === 0 ? 1.1 : 0.7) / Math.max(1, k * 0.6));
        if (r % 10 === 0) kit.txt(ctx, String(Math.abs(Math.round(v))), X, RY + 23, { size: k > 1 ? 5 : 10 });
      }
      kit.line(ctx, toX(A[0]), RY - 30, toX(A[0]), RY + 15, D.red, 1.6 / k);
      kit.line(ctx, MX + B[0] * PX, RY - 30, MX + B[0] * PX, RY + 15, D.red, 1.6 / k);
    };
    /** A candle seen from the side in the eye's view: base at (x, y0), size s; lit or not. */
    const sideCandle = (x: number, y0: number, s: number, lit: boolean, t: number, alpha = 1) => {
      ctx.save(); ctx.globalAlpha = alpha;
      kit.box(ctx, x - 6 * s, y0 - 40 * s, 12 * s, 40 * s, '#f3ead2', '#b9a77a', 2);
      kit.line(ctx, x, y0 - 40 * s, x, y0 - 44 * s, '#333', 1.4);
      if (lit) flame(ctx, x, y0 - 43 * s, 1.1 * s * (1 + 0.05 * Math.sin(t * 9)));
      ctx.restore();
    };

    c.view3d(() => ({ A, B, E, ok: matched(), img: imageOf(A[0], A[1]) }));
    c.loop((_, t) => {
      st.begin();
      ctx.fillStyle = '#fbfbf8'; ctx.fillRect(20, 18, W - 40, RY - 24);
      kit.txt(ctx, S.front, MX - 16, 28, { size: 11, align: 'right', color: D.mute });
      kit.txt(ctx, S.back, MX + 16, 28, { size: 11, align: 'left', color: D.mute });
      kit.line(ctx, toX(A[0]), toY(A[1]) + 10, toX(A[0]), RY - 30, D.ac, 1, [3, 3]);
      kit.line(ctx, MX + B[0] * PX, toY(B[1]) + 10, MX + B[0] * PX, RY - 30, D.ac, 1, [3, 3]);
      ruler();
      // the ray from A to the eye and the dashed extension behind the plate (the image lies somewhere on it)
      const [, by] = bouncePoint(A[0], A[1], E[0], E[1]), [al, be] = angles(A[0], A[1], E[0], E[1]), [ix, iy] = imageOf(A[0], A[1]);
      ray(ctx, toX(A[0]), toY(A[1]), MX, toY(by), { w: 1.8 });
      ray(ctx, MX, toY(by), toX(E[0]), toY(E[1]), { w: 1.8 });
      const dx = MX - ix * PX - MX, dy = toY(iy) - toY(by), tEnd = Math.min((W - 30 - MX) / dx, dy > 0 ? (RY - 10 - toY(by)) / dy : dy < 0 ? (24 - toY(by)) / dy : 1e9);
      kit.line(ctx, MX, toY(by), MX + dx * tEnd, toY(by) + dy * tEnd, D.red, 1.2, [5, 4]);
      kit.line(ctx, MX - 60, toY(by), MX, toY(by), D.mute, 1, [3, 3]);
      kit.txt(ctx, `α = ${c.n(al, 0)}°`, MX - 64, toY(by) - 12, { size: 12, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, `β = ${c.n(be, 0)}°`, MX - 64, toY(by) + 14, { size: 12, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      kit.line(ctx, MX, 20, MX, RY - 6, '#5d7896', 5);
      kit.line(ctx, MX, 20, MX, RY - 6, 'rgba(214,230,245,0.9)', 2);
      kit.txt(ctx, S.plate, MX + 8, RY - 16, { size: 11, align: 'left', color: '#2c5d8f' });
      candleTop(MX + B[0] * PX, toY(B[1]), false, t);
      candleTop(toX(A[0]), toY(A[1]), true, t);
      kit.txt(ctx, S.A, toX(A[0]), toY(A[1]) - 24, { size: 12, weight: 600, bg: 'rgba(251,251,248,0.9)' });
      kit.txt(ctx, S.B, MX + B[0] * PX, toY(B[1]) + 22, { size: 12, weight: 600, bg: 'rgba(251,251,248,0.9)' });
      const ex = toX(E[0]), ey = toY(E[1]), ea = Math.atan2(toY(by) - ey, MX - ex);
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(ea);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, 0, 12, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.circle(ctx, 4, 0, 4, '#3b2a1a', null); ctx.restore();
      kit.txt(ctx, S.eye, ex, ey + 18, { size: 11, color: D.mute });
      // what the eye sees: the image of A (lit) and candle B behind the glass, by their directions from the eye
      frame(ctx, VX, VY, VW, VH, '', '#eef4fa');
      ctx.save(); ctx.beginPath(); ctx.rect(VX + 2, VY + 2, VW - 4, VH - 4); ctx.clip();
      ctx.fillStyle = '#e2e6ea'; ctx.fillRect(VX, VY + VH - 26, VW, 26);
      const im: [number, number] = [ix, iy], bb: [number, number] = [-B[0], B[1]];
      const pos = (p: [number, number]) => VX + VW / 2 - parallax(E[0], E[1], im, p) * 9;
      const size = (p: [number, number]) => kit.clamp(40 / Math.hypot(p[0] - E[0], p[1] - E[1]), 0.6, 1.7);
      const m = matched(), dImg = Math.hypot(ix - E[0], iy - E[1]), dB = Math.hypot(bb[0] - E[0], bb[1] - E[1]);
      const draw = [[bb, false, dB], [im, true, dImg]] as const;
      for (const [p, lit] of [...draw].sort((u, w) => w[2] - u[2])) sideCandle(pos(p as [number, number]), VY + VH - 14, size(p as [number, number]), lit, t, lit ? 0.8 : 1);
      ctx.restore();
      kit.txt(ctx, S.view, VX + 2, VY - 9, { size: 11, align: 'left', color: D.mute });
      kit.txt(ctx, m ? S.match : `${S.img}  ·  ${S.B}`, VX + VW - 8, VY + 14, { size: 12, align: 'right', weight: 600, color: m ? D.green : D.mute });
      zoomAt(ctx, toX(A[0]), RY + 12, 3, [20, 404, 196, 92], ruler, S.zA);
      zoomAt(ctx, MX + B[0] * PX, RY + 12, 3, [228, 404, 196, 92], ruler, S.zB);
    });
    c.msg.say(c.t('B шамын A шамының кескінімен беттестіріңіз, көзді жылжытып тексеріңіз.', 'Put candle B onto the image of candle A, then move the eye to check.'));
  },
});
