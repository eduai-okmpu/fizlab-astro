/** 8.7-4 A kaleidoscope: two mirrors at an angle θ give 360/θ − 1 images; drag the beads, trace rays to the eye, see the pattern. */
import * as kit from '../../kit';
import { ANGLES, RAD, imageCount, images, rayPath, type Img } from './physics';
import { ray, mirror } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір-біріне бұрыш жасай орналасқан екі жазық айнадағы кескіндер санының айналар арасындағы бұрышқа тәуелділігін зерттеу және калейдоскоптың жұмыс істеу принципін түсіну.',
    equipment: ['Ұзындығы бірдей үш тар жазық айна (немесе екі айна)', 'Картон түтік, мөлдір және күңгірт пластина', 'Түрлі түсті моншақтар, шыны сынықтары', 'Транспортир, скотч'],
    theory: [
      'Жазық айнадағы кескін айнаның арғы жағында, айнадан зат қандай қашықтықта болса, сондай қашықтықта жатады. Екі айна бір-біріне бұрыш жасай тұрса, бір айнадағы кескін екінші айнада да шағылады, сондықтан кескіндер көбейеді.',
      'Айналар арасындағы бұрыш $θ$ болса, $360°/θ$ жұп бүтін сан болғанда кескіндер саны: $$N = {360°}/θ - 1$$ Мысалы, $θ = 60°$ болғанда $N = 5$.',
      'Зат пен оның барлық кескіндері айналардың түйіскен сызығының айналасында шеңбер бойымен симметриялы орналасады. Калейдоскоптағы әдемі өрнек осылай пайда болады.',
    ],
    steps: [
      'Айналар арасындағы бұрышты $θ$ таңдаңыз. Сол жақта айналар үстінен қарағандағы көрініс, оң жақта калейдоскоп ішінен көрінетін өрнек.',
      'Моншақтарды тышқанмен айналар арасында жылжытыңыз. Кескіндердің қалай қозғалатынын бақылаңыз.',
      'Бір моншақтың кескіндерін санап, $N$ мәнін енгізіп, кестеге жазыңыз. Барлық бұрыштар үшін қайталаңыз.',
      'Кез келген кескінді басыңыз: зат шығарған сәуленің айналардан шағылып, көзге жететін жолы көрсетіледі.',
      'Нағыз калейдоскопты үш айнадан жасап көріңіз ($θ = 60°$).',
    ],
    questions: [
      'Кескіндер саны айналар арасындағы бұрышқа қалай тәуелді? $N$-нің ${360°}/θ$-ға тәуелділік графигі қандай?',
      'Кейбір кескіндер неге екі рет шағылу арқылы пайда болады? Олар қайда орналасқан?',
      'Калейдоскоптағы өрнек неге симметриялы болады?',
      'Айналар параллель болса ($θ = 0$), кескіндер саны қандай болар еді?',
    ],
  },
  en: {
    aim: 'To study how the number of images in two plane mirrors depends on the angle between them, and to understand how a kaleidoscope works.',
    equipment: ['Three narrow plane mirrors of equal length (or two mirrors)', 'A cardboard tube, a clear and a frosted disc', 'Coloured beads, bits of glass', 'A protractor, sticky tape'],
    theory: [
      'The image in a plane mirror is behind the mirror, as far behind it as the object is in front. When two mirrors are at an angle, the image in one mirror is reflected again in the other, so the images multiply.',
      'If the angle between the mirrors is $θ$ and $360°/θ$ is an even whole number, the number of images is $$N = {360°}/θ - 1$$ For example, for $θ = 60°$, $N = 5$.',
      'The object and all its images lie symmetrically on a circle around the line where the mirrors meet. This is how the beautiful pattern in a kaleidoscope appears.',
    ],
    steps: [
      'Choose the angle $θ$ between the mirrors. On the left is the view of the mirrors from above, on the right the pattern seen inside the kaleidoscope.',
      'Drag the beads between the mirrors with the mouse. Watch how the images move.',
      'Count the images of one bead, enter $N$ and record it. Repeat for every angle.',
      'Click any image: the path of a ray from the bead, reflected by the mirrors into the eye, is shown.',
      'Try making a real kaleidoscope from three mirrors ($θ = 60°$).',
    ],
    questions: [
      'How does the number of images depend on the angle between the mirrors? What does the graph of $N$ against ${360°}/θ$ look like?',
      'Why are some images formed by two reflections? Where are they?',
      'Why is the pattern in a kaleidoscope symmetric?',
      'How many images would there be if the mirrors were parallel ($θ = 0$)?',
    ],
  },
};

const W = 900, H = 480, OX = 250, OY = 250, LEN = 180, KX = 690, KY = 245, KR = 190;
const BEADS = ['#d64535', '#2f6fdf', '#e8a10c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Бұрыш жасай қойылған екі айна, моншақтар, олардың кескіндері және калейдоскоп өрнегі', th: 'Айналар арасындағы бұрыш θ', N: 'Қызыл моншақтың кескіндер саны N', shake: 'Шайқау', top: 'Үстінен көрініс', view: 'Калейдоскоп ішіндегі өрнек', eye: 'Көз', need: 'Кескіндер санын енгізіңіз.', ok: 'Дұрыс!', bad: (v: number) => `Қате. Кескіндер саны ${v}.`, pick: 'Сәуле жолын көру үшін кескінді басыңыз.', path: (k: number) => `Сәуле көзге жеткенше ${k} рет шағылады.`, hidden: 'Бұл кескін осы көз орнынан көрінбейді.', col: { n: '№', th: 'θ, °', q: '360°/θ', N: 'N (санағаныңыз)', Nt: 'N = 360°/θ − 1', ch: 'Тексеру' }, chart: 'Кескіндер санының 360°/θ-ға тәуелділігі' },
      { scene: 'Two mirrors at an angle, beads, their images and the kaleidoscope pattern', th: 'Angle between the mirrors θ', N: 'Number of images of the red bead N', shake: 'Shake', top: 'View from above', view: 'Pattern inside the kaleidoscope', eye: 'Eye', need: 'Enter the number of images.', ok: 'Correct!', bad: (v: number) => `Wrong. There are ${v} images.`, pick: 'Click an image to see the path of the ray.', path: (k: number) => `The ray is reflected ${k} time(s) before it reaches the eye.`, hidden: 'This image cannot be seen from this eye position.', col: { n: 'No.', th: 'θ, °', q: '360°/θ', N: 'N (counted)', Nt: 'N = 360°/θ − 1', ch: 'Check' }, chart: 'Number of images against 360°/θ' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let th: number = 60, sel: Img | null = null;
    const beads: [number, number][] = [[0, 0], [0, 0], [0, 0]];
    const place = (i: number, r: number, f: number) => { const a = th * f * RAD; beads[i] = [r * Math.cos(a), r * Math.sin(a)]; };
    const spread = () => { place(0, 120, 0.3); place(1, 80, 0.6); place(2, 150, 0.75); sel = null; };
    spread();
    const tS = c.select<string>({ label: S.th, options: ANGLES.map((a) => ({ value: String(a), text: `${a}°` })), value: '60', onChange: (v) => { th = Number(v); spread(); nE.clear(); } });
    const shakeB = c.button(S.shake, () => {
      const from = beads.map((b) => [...b]), to = [0, 1, 2].map(() => { const a = (0.12 + Math.random() * 0.76) * th * RAD, r = 50 + Math.random() * 120; return [r * Math.cos(a), r * Math.sin(a)]; });
      sel = null;
      kit.tween(600, (p) => { for (let i = 0; i < 3; i++) beads[i] = [kit.lerp(from[i][0], to[i][0], p), kit.lerp(from[i][1], to[i][1], p)]; });
    });
    const nE = c.entry({ label: S.N, unit: '' });
    type Row = { th: number; N: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const N = nE.read();
      if (N === null) { c.msg.say(S.need); return; }
      const ok = N === imageCount(th);
      table.add({ th, N, ok });
      pts.points.push([360 / th, N]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(imageCount(th)));
      c.result({ theta: th, N });
    }, 'pri');
    c.panel(c.group('', tS.el, c.acts(shakeB)), c.group('', nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.th, cell: (r) => c.n(r.th, 0) },
      { head: S.col.q, cell: (r) => c.n(360 / r.th, 0) },
      { head: S.col.N, cell: (r) => c.n(r.N, 0) },
      { head: S.col.Nt, cell: (r) => c.n(imageCount(r.th), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: '360°/θ', yLabel: 'N', x: [0, 14], y: [0, 14] });
    chart.add({ name: '', color: '#adb5bd', points: [[1, 0], [14, 13]], dash: [5, 4] });
    const pts = chart.add({ name: '', color: D.ac, points: [], dots: true });

    const toC = (p: [number, number]): [number, number] => [OX + p[0], OY - p[1]];
    const eye = (): [number, number] => [(LEN + 30) * Math.cos((th / 2) * RAD), (LEN + 30) * Math.sin((th / 2) * RAD)];
    let held = -1;
    drag(st, (x, y) => {
      held = beads.findIndex((b) => { const [bx, by] = toC(b); return Math.hypot(x - bx, y - by) < 14; });
      if (held >= 0) { sel = null; return true; }
      const hit = images(beads[0][0], beads[0][1], th).find((im) => { const [ix, iy] = toC([im.x, im.y]); return Math.hypot(x - ix, y - iy) < 12; });
      if (hit) { sel = hit; const path = rayPath(beads[0], eye(), hit, th, LEN); c.msg.say(path ? S.path(hit.seq.length) : S.hidden); }
      return false;
    }, (x, y) => {
      const mx = x - OX, my = OY - y, r = kit.clamp(Math.hypot(mx, my), 25, LEN - 12);
      const a = kit.clamp(Math.atan2(my, mx), 4 * RAD, (th - 4) * RAD);
      beads[held] = [r * Math.cos(a), r * Math.sin(a)];
    });

    c.loop(() => {
      st.begin();
      kit.txt(ctx, S.top, 20, 18, { size: 12, align: 'left', color: D.mute });
      // virtual sectors, images
      for (let k = 0; k < 360 / th; k++) { const a = k * th * RAD; kit.line(ctx, OX, OY, OX + Math.cos(a) * (LEN + 20), OY - Math.sin(a) * (LEN + 20), D.rule, 1, [4, 4]); }
      ctx.fillStyle = 'rgba(126,186,236,0.12)'; ctx.beginPath(); ctx.moveTo(OX, OY); ctx.arc(OX, OY, LEN, 0, -th * RAD, true); ctx.closePath(); ctx.fill();
      beads.forEach((b, i) => {
        const ims = images(b[0], b[1], th);
        for (const im of ims) {
          const [ix, iy] = toC([im.x, im.y]);
          ctx.save(); ctx.globalAlpha = 0.45; kit.circle(ctx, ix, iy, 8, BEADS[i], null); ctx.restore();
          if (i === 0) kit.txt(ctx, String(im.seq.length), ix + 12, iy - 10, { size: 10, color: D.mute });
        }
      });
      if (sel) { const [ix, iy] = toC([sel.x, sel.y]); kit.circle(ctx, ix, iy, 12, 'rgba(0,0,0,0)', D.ac, 2); }
      const E = eye(), [ex, ey] = toC(E);
      mirror(ctx, OX, OY, OX + LEN, OY, -1);
      mirror(ctx, OX, OY, OX + Math.cos(th * RAD) * LEN, OY - Math.sin(th * RAD) * LEN, 1);
      kit.txt(ctx, `θ = ${th}°`, OX + 34 * Math.cos((th / 2) * RAD) + 18, OY - 34 * Math.sin((th / 2) * RAD), { size: 12, weight: 600 });
      // the ray path to the eye for the chosen image
      if (sel) {
        const path = rayPath(beads[0], E, sel, th, LEN);
        if (path) {
          for (let i = 1; i < path.length; i++) { const [a, b] = [toC(path[i - 1]), toC(path[i])]; ray(ctx, a[0], a[1], b[0], b[1], { w: 1.8 }); }
          const last = toC(path[path.length - 2]), [ix, iy] = toC([sel.x, sel.y]);
          kit.line(ctx, last[0], last[1], ix, iy, D.red, 1.2, [5, 4]);
        }
      }
      beads.forEach((b, i) => { const [bx, by] = toC(b); kit.circle(ctx, bx, by, 9, BEADS[i], D.ink, 1.5); });
      ctx.fillStyle = '#fff'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(ex, ey, 12, 7, -(th / 2) * RAD, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.circle(ctx, ex, ey, 4, '#3b2a1a', null);
      kit.txt(ctx, S.eye, ex + 26, ey - 6, { size: 11, color: D.mute });
      // the pattern seen inside the kaleidoscope
      kit.txt(ctx, S.view, KX, 30, { size: 12, color: D.mute });
      kit.circle(ctx, KX, KY, KR + 6, '#2a2d34', null);
      kit.circle(ctx, KX, KY, KR, '#f4f1ea', null);
      ctx.save(); ctx.beginPath(); ctx.arc(KX, KY, KR, 0, Math.PI * 2); ctx.clip();
      const k = KR / (LEN - 5);
      for (let j = 0; j < 360 / th; j++) { const a = j * th * RAD; kit.line(ctx, KX, KY, KX + Math.cos(a) * KR, KY - Math.sin(a) * KR, 'rgba(90,110,140,0.25)', 1); }
      beads.forEach((b, i) => {
        for (const p of [{ x: b[0], y: b[1] }, ...images(b[0], b[1], th)]) kit.circle(ctx, KX + p.x * k, KY - p.y * k, 12, BEADS[i], 'rgba(0,0,0,0.35)', 1);
      });
      ctx.restore();
      kit.txt(ctx, sel ? '' : S.pick, 20, H - 16, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Моншақтарды айналар арасында жылжытып, кескіндерді санаңыз.', 'Drag the beads between the mirrors and count the images.'));
  },
});
