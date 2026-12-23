/** 8.7-8 The eye and the camera: focus a camera and read the lens-to-sensor distance on its scale; find the near and far points of a normal, a short-sighted and a long-sighted eye on a ruler. */
import * as kit from '../../kit';
import { EYES, CAM_F, eyePower, imageMm, cameraMm, range, ringToV, focalMm, blurMm, eyeBlur, SHARP_MM } from './physics';
import { ray, lens } from '../_lib/C-optics';
import { infoCard } from '../_lib/QA-G';
import { zoomAt, frame, blurred, pointer, withinHalf } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көз бен фотоаппараттың оптикалық жүйелерін салыстыру: фотоаппаратты әртүрлі қашықтықтағы затқа фокустап, объектив пен матрицаның арақашықтығын өлшеу; қалыпты, алыстан көрмейтін және жақыннан көрмейтін көздің ең жақын және ең алыс анық көру нүктелерін анықтау.',
    equipment: ['Фотоаппарат моделі (объектив $F = 50$ мм, фокустау шкаласы)', 'Көздің оптикалық моделі', 'Әріптер кестесі, сызғыш'],
    theory: [
      'Көз де, фотоаппарат та жинағыш линза арқылы заттың нақты, кішірейген, төңкерілген кескінін алады. Көзде кескін торқабықта, фотоаппаратта матрицада пайда болады. Жұқа линза формуласы: $$1/F = 1/d + 1/f$$',
      'Фотоаппаратта объективтің фокус аралығы $F$ тұрақты. Зат жақындағанда кескін алыстайды, сондықтан фокустағанда объектив матрицадан алыстатылады: $$f = {dF}/{d - F}$$',
      'Көзде көз бұршағынан торқабыққа дейінгі қашықтық тұрақты (шамамен $17$ мм). Жақын затқа қарағанда көз бұлшықеттері бұршақты дөңестеп, оның оптикалық күшін $D = 1/F$ арттырады. Бұл аккомодация. Бұршақ ең дөңес болғанда анық көрінетін нүкте — жақын нүкте, бұршақ ең жалпақ болғанда — алыс нүкте.',
      'Алыстан көрмейтін көзде (миопия) алыс нүкте жақын, оны шашыратқыш көзілдірік түзетеді: $D = -1/d_"алыс"$. Жақыннан көрмейтін көзде (гиперметропия) жақын нүкте алыс, оны жинағыш көзілдірік түзетеді: $D = 4 - 1/d_"жақын"$ (кітапты $25$ см-ден оқу үшін, қашықтықтар метрмен).',
    ],
    steps: [
      'Фотоаппарат. Затқа дейінгі қашықтықты таңдаңыз. Фокустау сақинасын бұрап, «Матрицадағы кескін» терезесінде кескінді анық етіңіз.',
      'Фокустау шкаласынан (ұлғайтқышпен) объектив пен матрица арасындағы қашықтықты $f$ $0{,}1$ мм дәлдікпен оқып, енгізіңіз де, «Фотоаппарат: жазу» батырмасын басыңыз. Кестеде $F = {df}/{d + f}$ есептеледі. Барлық қашықтықтар үшін қайталаңыз.',
      'Көз. Көздің түрін таңдаңыз. Әріптер кестесін көзге жақындатып, торқабықтағы кескін бұлдырай бастайтын орынды табыңыз: бұл жақын нүкте. Сызғыштан оның қашықтығын оқыңыз.',
      'Кестені көзден алыстатып, кескін тағы бұлдырай ма, тексеріңіз: бұлдыраса, бұл алыс нүкте. $100$ см-ге дейін бұлдырамаса, алыс нүктенің өрісін бос қалдырыңыз ($∞$). «Көз: жазу» батырмасын басыңыз. Үш көз үшін де қайталаңыз.',
    ],
    questions: [
      'Сіздің өлшеулеріңізде зат жақындаған сайын объектив пен матрицаның арақашықтығы қалай өзгерді? Кестедегі $F$ мәндері тұрақты ма?',
      'Фотоаппарат пен көз жақын затқа қалай фокусталады? Олардың айырмашылығы неде?',
      'Үш көздің жақын және алыс нүктелерін салыстырыңыз. Миопияда және гиперметропияда қандай көзілдірік керек (кестедегі мәндер)?',
      'Көз бен фотоаппараттың қандай бөліктері бір-біріне сәйкес келеді (объектив, диафрагма, матрица)?',
    ],
  },
  en: {
    aim: 'To compare the optical systems of the eye and the camera: to focus a camera on objects at different distances and measure the distance between the lens and the sensor; to find the nearest and the farthest points of clear vision of a normal, a short-sighted and a long-sighted eye.',
    equipment: ['A camera model (lens $F = 50$ mm, focusing scale)', 'An optical model of the eye', 'A letter chart, a ruler'],
    theory: [
      'Both the eye and the camera use a converging lens to form a real, reduced, upside-down image of an object. In the eye the image falls on the retina, in a camera on the sensor. The thin lens formula: $$1/F = 1/d + 1/f$$',
      'In a camera the focal length $F$ of the lens is fixed. As the object comes closer, the image moves further back, so to focus, the lens is moved away from the sensor: $$f = {dF}/{d - F}$$',
      'In the eye the distance from the lens to the retina is fixed (about $17$ mm). To look at a near object the eye muscles make the lens rounder and raise its optical power $D = 1/F$. This is accommodation. The point seen sharply with the roundest lens is the near point; with the flattest lens, the far point.',
      'A short-sighted eye (myopia) has a near far point; diverging glasses correct it: $D = -1/d_"far"$. A long-sighted eye (hyperopia) has a distant near point; converging glasses correct it: $D = 4 - 1/d_"near"$ (to read a book at $25$ cm, distances in metres).',
    ],
    steps: [
      'Camera. Choose the object distance. Turn the focusing ring until the "Image on the sensor" window is sharp.',
      'On the focusing scale (use the magnifier) read the distance $f$ between the lens and the sensor to $0.1$ mm, enter it and press "Camera: record". The table works out $F = {df}/{d + f}$. Repeat for all the distances.',
      'Eye. Choose the kind of eye. Move the letter chart towards the eye and find where the image on the retina starts to blur: this is the near point. Read its distance on the ruler.',
      'Move the chart away from the eye and check whether the image blurs again: if it does, that is the far point. If it stays sharp up to $100$ cm, leave the far point box empty ($∞$). Press "Eye: record". Repeat for all three eyes.',
    ],
    questions: [
      'In your measurements, how did the distance between the lens and the sensor change as the object came closer? Are the values of $F$ in the table constant?',
      'How do a camera and an eye focus on a near object? What is the difference?',
      'Compare the near and far points of the three eyes. Which glasses are needed for myopia and for hyperopia (values in the table)?',
      'Which parts of the eye and of the camera match each other (lens, aperture, sensor)?',
    ],
  },
};

const W = 900, H = 460, AY = 200, EF = 610, PXC = 4.6, MMK = 7.5, XS = 862, CK = 4, SX = 120, SPX = 20, RY = 330, AP = 17.9;
const DIST = [0.25, 0.3, 0.4, 0.5, 0.75, 1, 2, 5, Infinity];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Фотоаппарат немесе көз моделі, әріптер кестесі, фокустау шкаласы не сызғыш және кескін', cam: 'Фотоаппарат', eye: 'Көз', d: 'Затқа дейінгі қашықтық d', ring: 'Фокустау сақинасы', f: 'Объектив–матрица f', recC: 'Фотоаппарат: жазу', type: 'Көздің түрі', pos: 'Әріптер кестесі көзден', nearE: 'Жақын нүкте', farE: 'Алыс нүкте (∞ болса — бос)', recE: 'Көз: жазу', m: 'м', inf: '∞ (өте алыс)', sens: 'Матрицадағы кескін', ret: 'Торқабықтағы кескін', scale: 'Фокустау шкаласы, мм', ruler: 'Сызғыш, см', zoom: 'Ұлғайтқыш', lensP: (p: string) => `Көздің оптикалық күші ${p} дптр`, camF: `Объектив F = ${CAM_F} мм`, retina: 'торқабық', sensor: 'матрица', chart: 'әріптер кестесі', sharp: 'анық', blur: 'бұлдыр', needF: 'f қашықтығын миллиметрмен жазыңыз.', blurry: 'Кескін бұлдыр. Алдымен фокустаңыз.', okC: (F: string) => `Дұрыс! F = ${F} мм.`, badC: (v: string) => `Дәл емес. Шкала бойынша f ≈ ${v} мм.`, needN: 'Жақын нүктені сантиметрмен жазыңыз.', okE: 'Дұрыс табылды!', badE: (n: string, f: string) => `Дәл емес. Жақын нүкте ≈ ${n} см, алыс нүкте ≈ ${f}.`, colC: { n: '№', d: 'd, м', f: 'f, мм', F: 'F, мм', ch: 'Тексеру' }, colE: { n: '№', e: 'Көз', nr: 'Жақын нүкте, см', fr: 'Алыс нүкте, см', A: 'Аккомодация, дптр', g: 'Көзілдірік, дптр', ch: 'Тексеру' }, chartT: 'Фотоаппарат: объектив–матрица қашықтығының затқа дейінгі қашықтыққа тәуелділігі', ax: ['d, м', 'f, мм'], tC: 'Фотоаппарат кестесі', tE: 'Көз кестесі' },
      { scene: 'A camera or an eye model, a letter chart, a focusing scale or a ruler, and the image', cam: 'Camera', eye: 'Eye', d: 'Object distance d', ring: 'Focusing ring', f: 'Lens to sensor f', recC: 'Camera: record', type: 'Kind of eye', pos: 'Letter chart from the eye', nearE: 'Near point', farE: 'Far point (empty if ∞)', recE: 'Eye: record', m: 'm', inf: '∞ (very far)', sens: 'Image on the sensor', ret: 'Image on the retina', scale: 'Focusing scale, mm', ruler: 'Ruler, cm', zoom: 'Magnifier', lensP: (p: string) => `Optical power of the eye ${p} D`, camF: `Lens F = ${CAM_F} mm`, retina: 'retina', sensor: 'sensor', chart: 'letter chart', sharp: 'sharp', blur: 'blurred', needF: 'Enter the distance f in millimetres.', blurry: 'The image is blurred. Focus first.', okC: (F: string) => `Correct! F = ${F} mm.`, badC: (v: string) => `Too far off. On the scale f ≈ ${v} mm.`, needN: 'Enter the near point in centimetres.', okE: 'Found correctly!', badE: (n: string, f: string) => `Too far off. Near point ≈ ${n} cm, far point ≈ ${f}.`, colC: { n: 'No.', d: 'd, m', f: 'f, mm', F: 'F, mm', ch: 'Check' }, colE: { n: 'No.', e: 'Eye', nr: 'Near point, cm', fr: 'Far point, cm', A: 'Accommodation, D', g: 'Glasses, D', ch: 'Check' }, chartT: 'Camera: lens-to-sensor distance against the object distance', ax: ['d, m', 'f, mm'], tC: 'Camera table', tE: 'Eye table' },
    );
    const cm = c.t('см', 'cm'), mm = c.t('мм', 'mm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: 'cam' | 'eye' = 'cam', di = 3, ringP = 20, ei = 0, pos = 40;
    const dM = () => DIST[di], v = () => ringToV(ringP), vt = () => cameraMm(dM());
    const fmtD = (d: number) => (Number.isFinite(d) ? c.n(d, 2) : '∞');
    const camBlur = () => blurMm(AP, vt(), v());
    const eyeV = () => EYES[ei].v;
    const truth = (): [number, number] => { const [far, near] = range(eyeV()); return [near * 100, far * 100]; };
    const dS = c.select<string>({ label: S.d, options: DIST.map((d, i) => ({ value: String(i), text: Number.isFinite(d) ? `${c.n(d, 2)} ${S.m}` : S.inf })), value: String(di), onChange: (x) => { di = Number(x); mode = 'cam'; fE.clear(); } });
    const rS = c.slider({ label: S.ring, unit: '%', min: 0, max: 100, step: 0.5, value: ringP, digits: 1, onInput: (x) => { ringP = x; mode = 'cam'; fE.clear(); } });
    const fE = c.entry({ label: S.f, unit: mm });
    const eS = c.select<string>({ label: S.type, options: EYES.map((e, i) => ({ value: String(i), text: e[c.lang] })), value: '0', onChange: (x) => { ei = Number(x); mode = 'eye'; } });
    const pS = c.slider({ label: S.pos, unit: cm, min: 10, max: 100, step: 0.5, value: pos, digits: 1, onInput: (x) => { pos = x; mode = 'eye'; } });
    const nE = c.entry({ label: S.nearE, unit: cm }), farE = c.entry({ label: S.farE, unit: cm });
    type RowC = { d: number; f: number; ok: boolean };
    type RowE = { e: number; near: number; far: number; ok: boolean };
    const recC = c.button(S.recC, () => {
      mode = 'cam';
      const f = fE.read();
      if (f === null || f <= 0) { c.msg.say(S.needF); return; }
      const sharp = camBlur() <= 0.03, ok = sharp && withinHalf(f, v(), 0.1);
      tC.add({ d: dM(), f, ok });
      if (Number.isFinite(dM())) { pts.points.push([dM(), f]); pts.points.sort((a, b) => a[0] - b[0]); }
      chart.draw();
      c.msg.say(!sharp ? S.blurry : ok ? S.okC(c.n(focalMm(dM(), f), 1)) : S.badC(c.n(v(), 2)));
      c.result({ d_m: Number.isFinite(dM()) ? dM() : 'inf', f_mm: f, F_mm: Number(focalMm(dM(), f).toFixed(2)) });
    }, 'pri');
    const recE = c.button(S.recE, () => {
      mode = 'eye';
      const near = nE.read(), far = farE.read() ?? Infinity;
      if (near === null || near <= 0) { c.msg.say(S.needN); return; }
      const [tn, tf] = truth();
      const okF = Number.isFinite(tf) ? Math.abs(far - tf) <= 1 + 1e-9 : !Number.isFinite(far) + kit.slack(tf);
      const ok = Math.abs(near - tn) <= 1 + 1e-9 + kit.slack(tn) && okF;
      tE.add({ e: ei, near, far, ok });
      c.msg.say(ok ? S.okE : S.badE(c.n(tn, 0), Number.isFinite(tf) ? `${c.n(tf, 0)} ${cm}` : '∞'));
      c.result({ eye: EYES[ei].id, near_cm: near, far_cm: Number.isFinite(far) ? far : 'inf' });
    }, 'pri');
    c.panel(c.group(S.cam, dS.el, rS.el, fE.el, c.acts(recC)), c.group(S.eye, eS.el, pS.el, nE.el, farE.el, c.acts(recE)));
    const tC = c.table<RowC>([
      { head: S.colC.n, cell: (_, i) => String(i + 1) },
      { head: S.colC.d, cell: (r) => fmtD(r.d) },
      { head: S.colC.f, cell: (r) => c.n(r.f, 1) },
      { head: S.colC.F, cell: (r) => c.n(focalMm(r.d, r.f), 1) },
      { head: S.colC.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.tC);
    const chart = c.chart({ title: S.chartT, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 5], y: [49, 64] });
    const pts = chart.add({ name: '', color: D.ac, points: [], dots: true });
    const glasses = (r: RowE) => (EYES[r.e].id === 'myopia' && Number.isFinite(r.far) ? -100 / r.far : EYES[r.e].id === 'hyper' ? 4 - 100 / r.near : 0);
    const tE = c.table<RowE>([
      { head: S.colE.n, cell: (_, i) => String(i + 1) },
      { head: S.colE.e, cell: (r) => EYES[r.e][c.lang] },
      { head: S.colE.nr, cell: (r) => c.n(r.near, 1) },
      { head: S.colE.fr, cell: (r) => (Number.isFinite(r.far) ? c.n(r.far, 1) : '∞') },
      { head: S.colE.A, cell: (r) => c.n(100 / r.near - (Number.isFinite(r.far) ? 100 / r.far : 0), 1) },
      { head: S.colE.g, cell: (r) => c.n(glasses(r), 1) },
      { head: S.colE.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.tE);

    const ROWS = c.t(['Ш Б', 'М Н К', 'Ы М Б Ш'], ['E F', 'T O Z', 'L P E D']);
    /** A letter chart: three rows of letters, centred at (x, y), k = size; turned upside down when flip. */
    const letters = (x: number, y: number, k: number, flip: boolean, alpha = 1) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); if (flip) ctx.rotate(Math.PI); ctx.scale(k, k);
      kit.txt(ctx, ROWS[0], 0, -16, { size: 22, weight: 700 }); kit.txt(ctx, ROWS[1], 0, 8, { size: 14, weight: 700 }); kit.txt(ctx, ROWS[2], 0, 24, { size: 9, weight: 700 });
      ctx.restore();
    };
    const chartCard = (x: number) => { kit.box(ctx, x - 26, AY - 40, 52, 80, '#fff', D.line, 3); letters(x, AY, 0.62, false); };
    const camScale = (k = 1) => {
      kit.box(ctx, SX - 10, RY, 13 * SPX + 20, 30, '#f2f3f6', D.line, 3);
      for (let i = 0; i <= 130; i++) {
        const X = SX + (i / 10) * SPX, L = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4.5;
        kit.line(ctx, X, RY, X, RY + L, D.ink, (i % 10 === 0 ? 1 : 0.6) / Math.max(1, k * 0.6));
        if (i % 10 === 0) kit.txt(ctx, String(50 + i / 10), X, RY + 21, { size: k > 1 ? 5 : 10 });
      }
      pointer(ctx, SX + (v() - 50) * SPX, RY);
    };
    const eyeRuler = (k = 1) => {
      kit.box(ctx, EF - 100 * PXC - 10, RY, 100 * PXC + 20, 30, '#f3e3b9', D.woodDark, 2);
      for (let i = 0; i <= 100; i++) {
        const X = EF - i * PXC, L = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4.5;
        kit.line(ctx, X, RY, X, RY + L, D.ink, (i % 10 === 0 ? 1 : 0.6) / Math.max(1, k * 0.6));
        if (i % 10 === 0) kit.txt(ctx, String(i), X, RY + 21, { size: k > 1 ? 5 : 10 });
      }
      pointer(ctx, EF - pos * PXC, RY);
    };

    const drawCam = () => {
      const xl = XS - v() * CK, xi = xl + vt() * CK, ox = 200;
      chartCard(ox);
      kit.txt(ctx, Number.isFinite(dM()) ? `d = ${c.n(dM(), 2)} ${S.m}` : 'd = ∞', ox, AY + 56, { size: 12, weight: 600 });
      kit.line(ctx, ox + 34, AY, XS + 10, AY, D.mute, 1, [8, 5]);
      for (const s of [-1, 0, 1]) {
        const ya = AY + s * 24, yi = AY + 10;
        ray(ctx, ox + 26, AY - 30, xl, ya, { color: '#e8a10c', w: 1.4, mid: s === 0 });
        const xe = Math.min(XS, xi);
        ray(ctx, xl, ya, xe, ya + ((yi - ya) * (xe - xl)) / (xi - xl), { color: '#e8a10c', w: 1.4, mid: false });
        if (xi < XS) ray(ctx, xi, yi, XS, yi + ((yi - ya) * (XS - xi)) / (xi - xl), { color: '#e8a10c', w: 1.4, mid: false });
      }
      kit.box(ctx, 676, AY - 66, 204, 132, 'rgba(61,64,72,0.16)', D.ink, 8);
      kit.box(ctx, xl - 14, AY - 40, 676 - xl + 14, 80, 'rgba(61,64,72,0.12)', D.line, 3);
      lens(ctx, xl, AY, 34, 'conv');
      kit.box(ctx, XS - 3, AY - 44, 6, 88, D.green, null, 1);
      kit.txt(ctx, S.sensor, XS - 4, AY + 56, { size: 11, color: D.mute, align: 'right' });
    };
    const drawEye = () => {
      const P = eyePower(pos / 100, eyeV()), i = imageMm(pos / 100, P), xr = 820, xl = xr - eyeV() * MMK, ox = EF - pos * PXC;
      chartCard(ox);
      const front = xl - 22, rx = (xr - front) / 2;
      ctx.fillStyle = '#f3f7fd'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(front + rx, AY, rx, 84, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = D.red; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(front + rx, AY, rx, 84, 0, -1.1, 1.1); ctx.stroke();
      kit.line(ctx, ox + 30, AY, xr, AY, D.mute, 1, [8, 5]);
      const xi = xl + i * MMK, yi = AY + Math.min(30, (i * 50) / pos / 10 * MMK);
      for (const s of [-1, 0, 1]) {
        const ya = AY + s * 15;
        ray(ctx, ox + 26, AY - 30, xl, ya, { color: '#e8a10c', w: 1.4, mid: s === 0 });
        const xe = Math.min(xr - 4, xi);
        ray(ctx, xl, ya, xe, ya + ((yi - ya) * (xe - xl)) / (xi - xl), { color: '#e8a10c', w: 1.4, mid: false });
        if (xi < xr - 4) ray(ctx, xi, yi, xr - 4, yi + ((yi - ya) * (xr - 4 - xi)) / (xi - xl), { color: '#e8a10c', w: 1.4, mid: false });
      }
      kit.box(ctx, xl - 8, AY - 46, 5, 30, '#6b4f3a', null, 1); kit.box(ctx, xl - 8, AY + 16, 5, 30, '#6b4f3a', null, 1);
      const th = 7 + (P - 1000 / 17) * 2.2;
      ctx.fillStyle = 'rgba(170,205,240,0.75)'; ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(xl, AY, th, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.txt(ctx, S.retina, xr + 6, AY - 70, { size: 11, color: D.red, align: 'left' });
      return P;
    };

    c.view3d(() => ({ mode, d: dM(), v: v(), eye: EYES[ei], pos }));
    c.loop((_, t) => {
      st.begin();
      let blurPx: number, P = 0;
      if (mode === 'cam') { drawCam(); camScale(); blurPx = Math.min(30, camBlur() * 40); }
      else { P = drawEye(); eyeRuler(); blurPx = Math.min(30, eyeBlur(pos / 100, eyeV()) * 500); }
      // the image on the sensor / retina, upside down
      const vx = 20, vy = 26, vw = 200, vh = 124, sharp = mode === 'cam' ? camBlur() <= 0.03 : eyeBlur(pos / 100, eyeV()) <= SHARP_MM;
      frame(ctx, vx, vy, vw, vh, '', '#fffdf6');
      ctx.save(); ctx.beginPath(); ctx.rect(vx + 2, vy + 2, vw - 4, vh - 4); ctx.clip();
      blurred(blurPx, (dx, dy, al) => letters(vx + vw / 2 + dx, vy + vh / 2 + dy, 1.5, true, al));
      ctx.restore();
      kit.txt(ctx, mode === 'cam' ? S.sens : S.ret, vx + 2, vy - 10, { size: 11, align: 'left', color: D.mute });
      kit.txt(ctx, sharp ? S.sharp : S.blur, vx + vw / 2, vy + vh + 14, { size: 12, weight: 600, color: sharp ? D.green : D.red });
      if (mode === 'cam') {
        infoCard(ctx, 620, 14, 262, [[S.cam, D.ink, true], S.camF], { size: 13, gap: 22 });
        kit.txt(ctx, S.scale, SX - 10, RY - 12, { size: 11, align: 'left', color: D.mute });
        zoomAt(ctx, SX + (v() - 50) * SPX, RY + 9, 4, [440, 312, 300, 128], camScale, S.zoom);
      } else {
        infoCard(ctx, 620, 14, 262, [[EYES[ei][c.lang], D.ink, true], S.lensP(c.n(P, 1))], { size: 12, gap: 22 });
        kit.txt(ctx, S.ruler, EF - 100 * PXC - 10, RY - 12, { size: 11, align: 'left', color: D.mute });
        zoomAt(ctx, EF - pos * PXC, RY + 9, 3, [636, 312, 246, 96], eyeRuler, S.zoom);
      }
    });
    c.msg.say(c.t('Фокустау сақинасын бұрап, кескінді анық етіңіз, сосын шкаладан f-ті оқыңыз.', 'Turn the focusing ring to make the image sharp, then read f on the scale.'));
  },
});
