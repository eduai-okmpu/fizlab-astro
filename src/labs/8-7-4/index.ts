/** 8.7-4 A kaleidoscope: two mirrors at an angle θ give 360/θ − 1 images; θ is read on a protractor, the images are counted, rays are traced to the eye. */
import * as kit from '../../kit';
import { ANGLES, RAD, imageCount, images, rayPath, type Img } from './physics';
import { ray, mirror } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { zoomAt, withinHalf } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір-біріне бұрыш жасай орналасқан екі жазық айнадағы кескіндер санының айналар арасындағы бұрышқа тәуелділігін зерттеу және калейдоскоптың жұмыс істеу принципін түсіну.',
    equipment: ['Ұзындығы бірдей үш тар жазық айна (немесе екі айна)', 'Картон түтік, мөлдір және күңгірт пластина', 'Түрлі түсті моншақтар, шыны сынықтары', 'Транспортир, скотч'],
    theory: [
      'Жазық айнадағы кескін айнаның арғы жағында, айнадан зат қандай қашықтықта болса, сондай қашықтықта жатады. Екі айна бір-біріне бұрыш жасай тұрса, бір айнадағы кескін екінші айнада да шағылады, сондықтан кескіндер көбейеді.',
      'Айналар арасындағы бұрыш $θ$ болса, $360°/θ$ жұп бүтін сан болғанда кескіндер саны: $$N = {360°}/θ - 1$$ Мысалы, $θ = 60°$ болғанда $N = 5$. Керісінше, кескіндерді санап, бұрышты табуға болады: $θ = {360°}/{N + 1}$.',
      'Зат пен оның барлық кескіндері айналардың түйіскен сызығының айналасында шеңбер бойымен симметриялы орналасады. Кейбір кескіндер бір рет, кейбірі екі не одан да көп рет шағылу арқылы пайда болады. Калейдоскоптағы әдемі өрнек осылай пайда болады.',
    ],
    steps: [
      'Екінші айнаны тінтуірмен бұрыңыз (немесе айна қалпын таңдаңыз). Айналар арасындағы бұрышты $θ$ транспортирден ұлғайтқыш арқылы оқыңыз.',
      'Қызыл моншақтың айналардағы кескіндерін санаңыз (сол жақта үстінен көрініс, оң жақта калейдоскоп ішіндегі өрнек: онда моншақ $N + 1$ рет көрінеді).',
      '$θ$ мен $N$-ді енгізіп, кестеге жазыңыз. Айнаның барлық қалпы үшін қайталаңыз. Моншақтарды жылжытып немесе «Шайқау» батырмасын басып, кескіндер саны моншақтың орнына тәуелді ме, тексеріңіз.',
      'Кез келген кескінді басыңыз: моншақтан шыққан сәуленің айналардан шағылып, көзге жететін жолы көрсетіледі. Кескіннің жанындағы сан — шағылу саны.',
    ],
    questions: [
      'Сіздің кестеңізде айналар арасындағы бұрыш кішірейгенде кескіндер саны қалай өзгерді? $N$-нің $360°/θ$-ға тәуелділік графигі қандай болды?',
      'Санаған $N$ бойынша $θ = {360°}/{N + 1}$ бұрышын есептеңіз. Ол транспортирден оқыған бұрышпен сәйкес келе ме?',
      'Ең көп шағылу арқылы пайда болған кескін қайда орналасқан? Неге ол айналардың «қарсы жағында» жатыр?',
      'Калейдоскоптағы өрнек неге симметриялы? Айналар параллель болса ($θ = 0$), кескіндер саны қандай болар еді?',
    ],
  },
  en: {
    aim: 'To study how the number of images in two plane mirrors depends on the angle between them, and to understand how a kaleidoscope works.',
    equipment: ['Three narrow plane mirrors of equal length (or two mirrors)', 'A cardboard tube, a clear and a frosted disc', 'Coloured beads, bits of glass', 'A protractor, sticky tape'],
    theory: [
      'The image in a plane mirror is behind the mirror, as far behind it as the object is in front. When two mirrors are at an angle, the image in one mirror is reflected again in the other, so the images multiply.',
      'If the angle between the mirrors is $θ$ and $360°/θ$ is an even whole number, the number of images is $$N = {360°}/θ - 1$$ For example, for $θ = 60°$, $N = 5$. The other way round, counting the images gives the angle: $θ = {360°}/{N + 1}$.',
      'The object and all its images lie symmetrically on a circle around the line where the mirrors meet. Some images are formed by one reflection, some by two or more. This is how the beautiful pattern in a kaleidoscope appears.',
    ],
    steps: [
      'Turn the second mirror with the mouse (or choose a mirror position). Read the angle $θ$ between the mirrors on the protractor through the magnifier.',
      'Count the images of the red bead in the mirrors (on the left is the view from above, on the right the pattern inside the kaleidoscope, where the bead is seen $N + 1$ times).',
      'Enter $θ$ and $N$ and record them. Repeat for every mirror position. Move the beads or press "Shake" to check whether the number of images depends on where the bead is.',
      'Click any image: the path of a ray from the bead, reflected by the mirrors into the eye, is shown. The number next to an image is the number of reflections.',
    ],
    questions: [
      'In your table, how did the number of images change as the angle between the mirrors got smaller? What did the graph of $N$ against $360°/θ$ look like?',
      'From your counted $N$ work out $θ = {360°}/{N + 1}$. Does it agree with the angle you read on the protractor?',
      'Where is the image formed by the most reflections? Why does it lie "opposite" the mirrors?',
      'Why is the pattern in a kaleidoscope symmetric? How many images would there be if the mirrors were parallel ($θ = 0$)?',
    ],
  },
};

const W = 900, H = 480, OX = 240, OY = 250, LEN = 180, PRR = 64, KX = 704, KY = 200, KR = 166;
const BEADS = ['#d64535', '#2f6fdf', '#e8a10c'];
const POS = 'ABCDE';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Бұрыш жасай қойылған екі айна, транспортир, моншақтар, олардың кескіндері және калейдоскоп өрнегі', pos: 'Екінші айнаның қалпы', posT: (p: string) => `${p} қалпы`, th: 'Айналар арасындағы бұрыш θ', N: 'Қызыл моншақтың кескіндер саны N', shake: 'Шайқау', top: 'Үстінен көрініс', view: 'Калейдоскоп ішіндегі өрнек', zoom: 'Ұлғайтқыш: екінші айна және транспортир', eye: 'Көз', need: 'θ бұрышын және кескіндер санын енгізіңіз.', ok: 'Дұрыс!', badT: (v: string) => `θ қате оқылды: транспортир бойынша θ = ${v}°.`, badN: (v: number) => `Кескіндер саны қате: ${v} кескін бар.`, pick: 'Сәуле жолын көру үшін кескінді басыңыз. Айнаның ұшын тінтуірмен бұрауға болады.', path: (k: number) => `Сәуле көзге жеткенше ${k} рет шағылады.`, hidden: 'Бұл кескін осы көз орнынан көрінбейді.', col: { n: '№', th: 'θ, °', N: 'N', q: '360°/θ', N1: 'N + 1', thN: 'θ = 360°/(N + 1), °', ch: 'Тексеру' }, chart: 'Кескіндер санының 360°/θ-ға тәуелділігі' },
      { scene: 'Two mirrors at an angle, a protractor, beads, their images and the kaleidoscope pattern', pos: 'Position of the second mirror', posT: (p: string) => `Position ${p}`, th: 'Angle between the mirrors θ', N: 'Number of images of the red bead N', shake: 'Shake', top: 'View from above', view: 'Pattern inside the kaleidoscope', zoom: 'Magnifier: the second mirror and the protractor', eye: 'Eye', need: 'Enter the angle θ and the number of images.', ok: 'Correct!', badT: (v: string) => `θ misread: on the protractor θ = ${v}°.`, badN: (v: number) => `Wrong number of images: there are ${v}.`, pick: 'Click an image to see the path of the ray. You can turn the end of the mirror with the mouse.', path: (k: number) => `The ray is reflected ${k} time(s) before it reaches the eye.`, hidden: 'This image cannot be seen from this eye position.', col: { n: 'No.', th: 'θ, °', N: 'N', q: '360°/θ', N1: 'N + 1', thN: 'θ = 360°/(N + 1), °', ch: 'Check' }, chart: 'Number of images against 360°/θ' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let th: number = 60, sel: Img | null = null;
    const beads: [number, number][] = [[0, 0], [0, 0], [0, 0]];
    const place = (i: number, r: number, f: number) => { const a = th * f * RAD; beads[i] = [r * Math.cos(a), r * Math.sin(a)]; };
    const spread = () => { place(0, 125, 0.3); place(1, 92, 0.62); place(2, 152, 0.75); sel = null; };
    spread();
    const setTh = (a: number) => { if (a === th) return; th = a; spread(); tE.clear(); nE.clear(); const sv = String(ANGLES.indexOf(a as typeof ANGLES[number])); pS.value = sv; const el = pS.el.querySelector('select'); if (el) el.value = sv; };
    const pS = c.select<string>({ label: S.pos, options: ANGLES.map((_, i) => ({ value: String(i), text: S.posT(POS[i]) })), value: '1', onChange: (v) => setTh(ANGLES[Number(v)]) });
    const shakeB = c.button(S.shake, () => {
      const from = beads.map((b) => [...b]), to = [0, 1, 2].map(() => { const a = (0.12 + Math.random() * 0.76) * th * RAD, r = 82 + Math.random() * 82; return [r * Math.cos(a), r * Math.sin(a)]; });
      sel = null;
      kit.tween(700, (p) => { for (let i = 0; i < 3; i++) beads[i] = [kit.lerp(from[i][0], to[i][0], p), kit.lerp(from[i][1], to[i][1], p) + Math.sin(p * Math.PI) * 18 * (i - 1)]; });
    });
    const tE = c.entry({ label: S.th, unit: '°' }), nE = c.entry({ label: S.N, unit: '' });
    type Row = { th: number; N: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const t = tE.read(), N = nE.read();
      if (t === null || N === null || t <= 0 || N < 0) { c.msg.say(S.need); return; }
      const okT = withinHalf(t, th, 1), okN = N === imageCount(th);
      table.add({ th: t, N, ok: okT && okN });
      pts.points.push([360 / t, N]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(okT && okN ? S.ok : !okT ? S.badT(c.n(th, 0)) : S.badN(imageCount(th)));
      c.result({ theta: t, N });
    }, 'pri');
    c.panel(c.group('', pS.el, c.acts(shakeB)), c.group('', tE.el, nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.th, cell: (r) => c.n(r.th, 0) },
      { head: S.col.N, cell: (r) => c.n(r.N, 0) },
      { head: S.col.q, cell: (r) => c.n(360 / r.th, 1) },
      { head: S.col.N1, cell: (r) => c.n(r.N + 1, 0) },
      { head: S.col.thN, cell: (r) => c.n(360 / (r.N + 1), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: '360°/θ', yLabel: 'N', x: [0, 14], y: [0, 14] });
    const pts = chart.add({ name: '', color: D.ac, points: [], dots: true });

    const toC = (p: [number, number]): [number, number] => [OX + p[0], OY - p[1]];
    const eye = (): [number, number] => [(LEN + 30) * Math.cos((th / 2) * RAD), (LEN + 30) * Math.sin((th / 2) * RAD)];
    let held = -1;
    drag(st, (x, y) => {
      held = beads.findIndex((b) => { const [bx, by] = toC(b); return Math.hypot(x - bx, y - by) < 14; });
      if (held >= 0) { sel = null; return true; }
      const me = toC([LEN * Math.cos(th * RAD), LEN * Math.sin(th * RAD)]);
      if (Math.hypot(x - me[0], y - me[1]) < 24) { held = 9; return true; }
      const hit = images(beads[0][0], beads[0][1], th).find((im) => { const [ix, iy] = toC([im.x, im.y]); return Math.hypot(x - ix, y - iy) < 12; });
      if (hit) { sel = hit; const path = rayPath(beads[0], eye(), hit, th, LEN); c.msg.say(path ? S.path(hit.seq.length) : S.hidden); }
      return false;
    }, (x, y) => {
      const mx = x - OX, my = OY - y;
      if (held === 9) { const a = Math.atan2(my, mx) / RAD; setTh(ANGLES.reduce((b, q) => (Math.abs(q - a) < Math.abs(b - a) ? q : b), ANGLES[0])); return; }
      const r = kit.clamp(Math.hypot(mx, my), PRR + 12, LEN - 12), a = kit.clamp(Math.atan2(my, mx), 4 * RAD, (th - 4) * RAD);
      beads[held] = [r * Math.cos(a), r * Math.sin(a)];
    });

    /** A see-through protractor about the hinge: 0° along the first mirror, numbers every 10° up to 100°. */
    const prot = (k = 1) => {
      ctx.save();
      ctx.fillStyle = 'rgba(255,250,225,0.6)'; ctx.strokeStyle = 'rgba(150,130,70,0.75)'; ctx.lineWidth = 1 / k;
      ctx.beginPath(); ctx.arc(OX, OY, PRR, 0, -102 * RAD, true); ctx.arc(OX, OY, PRR - 20, -102 * RAD, 0, false); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let d = 0; d <= 100; d++) {
        const t = -d * RAD, L = d % 10 === 0 ? 7 : d % 5 === 0 ? 5 : 3;
        kit.line(ctx, OX + Math.cos(t) * PRR, OY + Math.sin(t) * PRR, OX + Math.cos(t) * (PRR - L), OY + Math.sin(t) * (PRR - L), D.ink, (d % 10 === 0 ? 1 : 0.5) / Math.max(1, k * 0.8));
        if (k > 1 ? d % 10 === 0 : d % 30 === 0) kit.txt(ctx, String(d), OX + Math.cos(t) * (PRR - 13), OY + Math.sin(t) * (PRR - 13), { size: k > 1 ? 4 : 8, color: D.ink });
      }
      ctx.restore();
    };
    const mirrors = (k = 1) => {
      const x2 = OX + Math.cos(th * RAD) * LEN, y2 = OY - Math.sin(th * RAD) * LEN;
      if (k > 1) { kit.line(ctx, OX, OY, OX + LEN, OY, '#5d7896', 1.5 / k); kit.line(ctx, OX, OY, x2, y2, '#5d7896', 1.5 / k); return; }
      mirror(ctx, OX, OY, OX + LEN, OY, -1);
      mirror(ctx, OX, OY, x2, y2, 1);
    };

    c.view3d(() => ({ th, beads, n: imageCount(th) }));
    c.loop(() => {
      st.begin();
      kit.txt(ctx, S.top, 20, 18, { size: 12, align: 'left', color: D.mute });
      for (let k = 0; k < 360 / th; k++) { const a = k * th * RAD; kit.line(ctx, OX, OY, OX + Math.cos(a) * (LEN + 20), OY - Math.sin(a) * (LEN + 20), D.rule, 1, [4, 4]); }
      ctx.fillStyle = 'rgba(126,186,236,0.12)'; ctx.beginPath(); ctx.moveTo(OX, OY); ctx.arc(OX, OY, LEN, 0, -th * RAD, true); ctx.closePath(); ctx.fill();
      beads.forEach((b, i) => {
        for (const im of images(b[0], b[1], th)) {
          const [ix, iy] = toC([im.x, im.y]);
          ctx.save(); ctx.globalAlpha = 0.45; kit.circle(ctx, ix, iy, 8, BEADS[i], null); ctx.restore();
          if (i === 0) kit.txt(ctx, String(im.seq.length), ix + 12, iy - 10, { size: 10, color: D.mute });
        }
      });
      if (sel) { const [ix, iy] = toC([sel.x, sel.y]); kit.circle(ctx, ix, iy, 12, 'rgba(0,0,0,0)', D.ac, 2); }
      prot();
      mirrors();
      const E = eye(), [ex, ey] = toC(E);
      if (sel) {
        const path = rayPath(beads[0], E, sel, th, LEN);
        if (path) {
          for (let i = 1; i < path.length; i++) { const [a, b] = [toC(path[i - 1]), toC(path[i])]; ray(ctx, a[0], a[1], b[0], b[1], { w: 1.8 }); }
          const last = toC(path[path.length - 2]), [ix, iy] = toC([sel.x, sel.y]);
          kit.line(ctx, last[0], last[1], ix, iy, D.red, 1.2, [5, 4]);
        }
      }
      beads.forEach((b, i) => { const [bx, by] = toC(b); kit.circle(ctx, bx, by, 9, BEADS[i], D.ink, 1.5); });
      const me = toC([LEN * Math.cos(th * RAD), LEN * Math.sin(th * RAD)]);
      kit.circle(ctx, me[0], me[1], 6, '#fff', D.ac, 2);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(ex, ey, 12, 7, -(th / 2) * RAD, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.circle(ctx, ex, ey, 4, '#3b2a1a', null);
      kit.txt(ctx, S.eye, ex + 26, ey - 6, { size: 11, color: D.mute });
      // the pattern seen inside the kaleidoscope
      kit.txt(ctx, S.view, KX, 20, { size: 12, color: D.mute });
      kit.circle(ctx, KX, KY, KR + 7, '#2a2d34', null);
      kit.circle(ctx, KX, KY, KR, '#f4f1ea', null);
      ctx.save(); ctx.beginPath(); ctx.arc(KX, KY, KR, 0, Math.PI * 2); ctx.clip();
      const k = KR / (LEN - 5);
      for (let j = 0; j < 360 / th; j++) { const a = j * th * RAD; kit.line(ctx, KX, KY, KX + Math.cos(a) * KR, KY - Math.sin(a) * KR, 'rgba(90,110,140,0.25)', 1); }
      beads.forEach((b, i) => {
        for (const p of [{ x: b[0], y: b[1] }, ...images(b[0], b[1], th)]) kit.circle(ctx, KX + p.x * k, KY - p.y * k, 11, BEADS[i], 'rgba(0,0,0,0.35)', 1);
      });
      ctx.restore();
      // magnifier on the protractor where the second mirror crosses it
      const pm = toC([(PRR - 8) * Math.cos(th * RAD), (PRR - 8) * Math.sin(th * RAD)]);
      zoomAt(ctx, pm[0], pm[1], 3, [560, 394, 290, 78], (kz) => { prot(kz); mirrors(kz); }, S.zoom);
      kit.txt(ctx, sel ? '' : S.pick, 20, H - 14, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Айналар арасындағы бұрышты транспортирден оқып, қызыл моншақтың кескіндерін санаңыз.', 'Read the angle between the mirrors on the protractor and count the images of the red bead.'));
  },
});
