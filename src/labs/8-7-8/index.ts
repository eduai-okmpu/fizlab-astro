/** 8.7-8 The eye and the camera: both form a real image; the eye changes its optical power, the camera moves its lens. */
import * as kit from '../../kit';
import { EYES, D_RELAX, AMPL, CAM_F, eyePower, imageMm, cameraMm, range, glassesFor, pupil } from './physics';
import { ray, lens } from '../_lib/C-optics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көз бен фотоаппараттың оптикалық жүйелерін салыстыру: екеуінде де нақты кескін қалай алынатынын және әр түрлі қашықтықтағы заттың анық кескіні қалай алынатынын анықтау.',
    equipment: ['Көздің оптикалық моделі', 'Фотоаппарат моделі (объектив $F = 50$ мм)', 'Әр түрлі қашықтықтағы зат (әріп кестесі)', 'Көзілдірік линзалары'],
    theory: [
      'Көз де, фотоаппарат та жинағыш линза арқылы заттың нақты, кішірейген, төңкерілген кескінін алады. Көзде кескін торқабықта, фотоаппаратта — матрицада (фотопленкада) пайда болады.',
      'Жұқа линза формуласы: $$1/F = 1/d + 1/f$$ Затқа дейінгі қашықтық $d$ өзгергенде анық кескін алу үшін не $F$-ті, не $f$-ті өзгерту керек.',
      'Көзде линзадан торқабыққа дейінгі қашықтық тұрақты (шамамен $17$ мм), сондықтан көз бұлшықеттері көз бұршағының қисықтығын, яғни оптикалық күшін $D = 1/F$ өзгертеді. Бұл аккомодация деп аталады. Фотоаппаратта объективтің фокус аралығы тұрақты, ал объектив матрицаға қатысты жылжиды.',
      'Көздің қарашығы мен фотоаппараттың диафрагмасы түсетін жарық мөлшерін реттейді. Алыстан көрмейтін көзге шашыратқыш ($D < 0$), жақыннан көрмейтін көзге жинағыш ($D > 0$) көзілдірік керек.',
    ],
    steps: [
      'Қалыпты көзді таңдап, затқа дейінгі қашықтықты $∞$-тен $0,2$ м-ге дейін өзгертіңіз. Көз бұршағының қалыңдығы мен оптикалық күшінің өзгерісін бақылаңыз.',
      'Сол қашықтықтарда фотоаппаратты фокустаңыз: объективті сырғытпамен жылжытып, матрицадағы кескін анық болатын орынды табыңыз. Әр жағдайды кестеге жазыңыз.',
      'Миопия мен гиперметропияны таңдаңыз. Қай қашықтықтарда кескін анық емес? Сәйкес көзілдірікті таңдап, кескіннің анық болғанын тексеріңіз.',
      'Жарықтандыруды өзгертіп, қарашық пен диафрагманың өзгерісін бақылаңыз.',
    ],
    questions: [
      'Көз бен фотоаппараттың қандай бөліктері бір-біріне сәйкес келеді?',
      'Көз жақын затқа қарағанда анық кескінді қалай алады? Фотоаппарат ше?',
      'Миопияда кескін торқабықтың қай жерінде пайда болады? Оны қандай линза түзетеді?',
      'Неге күңгірт жарықта кескіннің анықтық тереңдігі азаяды?',
    ],
  },
  en: {
    aim: 'To compare the optical systems of the eye and the camera: how both form a real image, and how each gets a sharp image of objects at different distances.',
    equipment: ['An optical model of the eye', 'A camera model (lens $F = 50$ mm)', 'An object (a letter chart) at different distances', 'Spectacle lenses'],
    theory: [
      'Both the eye and the camera use a converging lens to form a real, reduced, upside-down image of an object. In the eye the image falls on the retina, in a camera on the sensor (or film).',
      'The thin lens formula: $$1/F = 1/d + 1/f$$ When the object distance $d$ changes, either $F$ or $f$ must change to keep the image sharp.',
      'In the eye the distance from the lens to the retina is fixed (about $17$ mm), so the eye muscles change the curvature of the lens, that is its optical power $D = 1/F$. This is called accommodation. In a camera the focal length of the lens is fixed and the lens moves relative to the sensor.',
      'The pupil of the eye and the aperture of the camera control how much light gets in. A short-sighted eye needs diverging glasses ($D < 0$), a long-sighted eye converging glasses ($D > 0$).',
    ],
    steps: [
      'Choose the normal eye and change the object distance from $∞$ to $0.2$ m. Watch the thickness of the lens and its optical power change.',
      'At the same distances focus the camera: move the lens with the slider until the image on the sensor is sharp. Record each case.',
      'Choose myopia and hyperopia. At which distances is the image blurred? Choose the right glasses and check that the image becomes sharp.',
      'Change the light level and watch the pupil and the aperture change.',
    ],
    questions: [
      'Which parts of the eye and of the camera match each other?',
      'How does the eye get a sharp image of a near object? How does a camera?',
      'Where does the image form in a short-sighted eye? Which lens corrects it?',
      'Why is the depth of field smaller in dim light?',
    ],
  },
};

const W = 900, H = 500, EX = 470, EY = 125, ME = 9, SX = 700, CY = 375, MC = 4;
const DISTS = [Infinity, 5, 2, 1, 0.5, 0.25, 0.2];
const COLS = ['#2f6fdf', '#d64535', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Көздің қимасы және фотоаппарат: заттан келген сәулелер, торқабықтағы және матрицадағы кескін', eye: 'Көз', gl: 'Көзілдірік', none: 'Жоқ', div: 'шашыратқыш', conv: 'жинағыш', d: 'Затқа дейінгі қашықтық', m: 'м', light: 'Жарықтандыру', v: 'Объектив–матрица қашықтығы', mm: 'мм', dpt: 'дптр', auto: 'Автофокус', retina: 'Торқабықтағы кескін', sensor: 'Матрицадағы кескін', camera: 'Фотоаппарат', lensE: 'көз бұршағы', ret: 'торқабық', mat: 'матрица', sharp: 'анық', blurry: 'бұлдыр', eyeT: (p: string) => `Көз: бұршақ–торқабық тұрақты, оптикалық күш ${p} дптр (өзгереді)`, camT: (v: string) => `Фотоаппарат: F = 50 мм (тұрақты), объектив–матрица ${v} мм (өзгереді)`, rangeT: (a: string, b: string) => `Анық көру аймағы: ${a} … ${b}`, ok: 'Жазылды.', col: { n: '№', e: 'Көз', g: 'Көзілдірік, дптр', d: 'd, м', P: 'Көз күші, дптр', es: 'Көз', v: 'v, мм', cs: 'Фотоаппарат' }, chart: 'Көздің оптикалық күшінің 1/d-ға тәуелділігі' },
      { scene: 'A section of the eye and a camera: rays from the object, the image on the retina and on the sensor', eye: 'Eye', gl: 'Glasses', none: 'None', div: 'diverging', conv: 'converging', d: 'Object distance', m: 'm', light: 'Light level', v: 'Lens to sensor distance', mm: 'mm', dpt: 'D', auto: 'Autofocus', retina: 'Image on the retina', sensor: 'Image on the sensor', camera: 'Camera', lensE: 'eye lens', ret: 'retina', mat: 'sensor', sharp: 'sharp', blurry: 'blurred', eyeT: (p: string) => `Eye: lens to retina fixed, optical power ${p} dioptres (changes)`, camT: (v: string) => `Camera: F = 50 mm (fixed), lens to sensor ${v} mm (changes)`, rangeT: (a: string, b: string) => `Sharp vision from ${a} to ${b}`, ok: 'Recorded.', col: { n: 'No.', e: 'Eye', g: 'Glasses, D', d: 'd, m', P: 'Eye power, D', es: 'Eye', v: 'v, mm', cs: 'Camera' }, chart: 'Optical power of the eye against 1/d' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ei = 0, gi = 0, di = 0, light = 0.5, cam = 50, Pshown = D_RELAX;
    const dist = () => DISTS[di], v = () => EYES[ei].v;
    const GL = [0, glassesFor(EYES[1].v), glassesFor(EYES[2].v)];
    const glasses = () => GL[gi];
    const dTxt = (d: number) => (Number.isFinite(d) ? `${c.n(d, d < 1 ? 2 : 0)} ${S.m}` : '∞');
    const eS = c.select<string>({ label: S.eye, options: EYES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (val) => { ei = Number(val); } });
    const gS = c.select<string>({ label: S.gl, options: GL.map((g, i) => ({ value: String(i), text: i === 0 ? S.none : `${g > 0 ? '+' : ''}${c.n(g, 1)} ${S.dpt} (${g > 0 ? S.conv : S.div})` })), value: '0', onChange: (val) => { gi = Number(val); } });
    const dS = c.select<string>({ label: S.d, options: DISTS.map((d, i) => ({ value: String(i), text: dTxt(d) })), value: '0', onChange: (val) => { di = Number(val); } });
    const lS = c.slider({ label: S.light, unit: '%', min: 0, max: 100, step: 5, value: 50, onInput: (val) => { light = val / 100; } });
    const vS = c.slider({ label: S.v, unit: S.mm, min: 50, max: 70, step: 0.1, value: cam, digits: 1, onInput: (val) => { cam = val; } });
    const autoB = c.button(S.auto, () => { const a = cam, b = Math.round(cameraMm(dist()) * 10) / 10; kit.tween(700, (p) => vS.set(a + (b - a) * p)); });
    const eyeImg = () => imageMm(dist(), eyePower(dist(), v(), glasses()));
    const eyeSharp = () => Math.abs(eyeImg() - v()) < 0.06, camSharp = () => Math.abs(cam - cameraMm(dist())) < 0.15;
    type Row = { e: number; g: number; d: number; P: number; es: boolean; v: number; cs: boolean };
    const recB = c.button(c.w.record, () => {
      const P = eyePower(dist(), v(), glasses()) - glasses();
      table.add({ e: ei, g: glasses(), d: dist(), P, es: eyeSharp(), v: cam, cs: camSharp() });
      series[ei].points.push([Number.isFinite(dist()) ? 1 / dist() : 0, P]); series[ei].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(S.ok);
      c.result({ eye: EYES[ei].id, glasses_D: Number(glasses().toFixed(2)), d_m: Number.isFinite(dist()) ? dist() : 'inf', eyePower_D: Number(P.toFixed(2)), camera_mm: cam });
    }, 'pri');
    c.panel(c.group('', eS.el, gS.el, dS.el, lS.el), c.group('', vS.el, c.acts(autoB, recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.e, cell: (r) => EYES[r.e][c.lang] },
      { head: S.col.g, cell: (r) => (r.g ? c.n(r.g, 1) : '0') },
      { head: S.col.d, cell: (r) => (Number.isFinite(r.d) ? c.n(r.d, 2) : '∞') },
      { head: S.col.P, cell: (r) => c.n(r.P, 1) },
      { head: S.col.es, cell: (r) => (r.es ? '✓' : '✗') },
      { head: S.col.v, cell: (r) => c.n(r.v, 1) },
      { head: S.col.cs, cell: (r) => (r.cs ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/d, м⁻¹', '1/d, m⁻¹'), yLabel: c.t('D, дптр', 'D, dioptres'), x: [0, 5], y: [57, 64], legend: true });
    const series = EYES.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));

    /** A letter "E" turned upside down (images are inverted), blurred by drawing it many times around a circle of radius b. */
    const letter = (x: number, y: number, b: number) => {
      const n = b < 0.6 ? 1 : 16;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        ctx.save(); ctx.globalAlpha = n > 1 ? Math.max(0.08, 1.8 / n) : 1;
        ctx.translate(x + (n > 1 ? Math.cos(a) * b : 0), y + (n > 1 ? Math.sin(a) * b : 0)); ctx.rotate(Math.PI);
        kit.txt(ctx, 'E', 0, 0, { size: 46, weight: 700 }); ctx.restore();
      }
    };
    const view = (x: number, y: number, title: string, b: number) => {
      kit.box(ctx, x, y, 130, 120, '#fff', D.line, 4);
      kit.txt(ctx, title, x + 65, y - 10, { size: 11, color: D.mute });
      ctx.save(); ctx.beginPath(); ctx.rect(x + 2, y + 2, 126, 116); ctx.clip(); letter(x + 65, y + 62, b); ctx.restore();
      kit.txt(ctx, b < 0.6 ? S.sharp : S.blurry, x + 65, y + 134, { size: 12, color: b < 0.6 ? D.green : D.red, weight: 600 });
    };
    /** Light from the object (at the left) gathered by an opening ±a at lens x, meeting at fx, cut off at the screen sx. */
    const cone = (lx: number, y: number, a: number, fx: number, sx: number) => {
      const src = Number.isFinite(dist()) ? lx - Math.min(300, 60 + 55 * Math.log2(dist() / 0.2)) : null;
      for (const s of [-1, 1]) {
        if (src === null) ray(ctx, lx - 300, y + s * a, lx, y + s * a, { color: '#e8a10c', w: 1.4 });
        else ray(ctx, src, y, lx, y + s * a, { color: '#e8a10c', w: 1.4 });
        const k = Math.min(1, (sx - lx) / (fx - lx));
        ray(ctx, lx, y + s * a, lx + (fx - lx) * k, y + s * a * (1 - k), { color: '#e8a10c', w: 1.4, mid: false });
        if (k < 1) kit.line(ctx, sx, y + s * a * (1 - k), fx, y, '#e8a10c', 1, [3, 3]);
      }
      if (src !== null) kit.circle(ctx, src, y, 4, D.ink, null);
      kit.txt(ctx, `d = ${dTxt(dist())}`, src ?? lx - 300, y - 40, { size: 12, align: 'left', color: D.mute });
    };

    c.loop((dt) => {
      const Pt = eyePower(dist(), v(), glasses()) - glasses();
      Pshown += (Pt - Pshown) * Math.min(1, dt * 4);
      st.begin();
      // the eye
      const R = EX + v() * ME, p = pupil(light), img = imageMm(dist(), Pshown + glasses());
      ctx.fillStyle = 'rgba(240,246,252,0.9)'; ctx.strokeStyle = D.line; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(EX + (v() * ME) / 2 - 10, EY, (v() * ME) / 2 + 10, 100, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(EX + (v() * ME) / 2 - 10, EY, (v() * ME) / 2 + 8, 97, 0, -0.9, 0.9); ctx.stroke();
      kit.txt(ctx, S.ret, R + 40, EY - 84, { size: 11, color: '#c0392b' });
      if (glasses()) lens(ctx, EX - 42, EY, 46, glasses() > 0 ? 'conv' : 'div');
      cone(EX, EY, (p / 2) * ME, EX + img * ME, R);
      const acc = kit.clamp((Pshown - D_RELAX) / AMPL, 0, 1.6);
      ctx.fillStyle = 'rgba(170,205,240,0.7)'; ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(EX, EY, 9 + 7 * acc, 40, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (const s of [-1, 1]) kit.box(ctx, EX - 16, s < 0 ? EY - 50 : EY + (p / 2) * ME, 6, 50 - (p / 2) * ME, '#5b3a1e', null, 1);
      kit.txt(ctx, S.lensE, EX, EY - 62, { size: 11, color: D.mute });
      kit.txt(ctx, S.eyeT(c.n(Pshown, 1)), 20, 238, { size: 12, align: 'left' });
      const [far, nr] = range(v());
      kit.txt(ctx, S.rangeT(dTxt(nr), dTxt(far)), 20, 20, { size: 12, align: 'left', color: D.mute });
      view(752, 28, S.retina, Math.min(22, ((p * Math.abs(img - v())) / img) * 40));
      // the camera
      const lx = SX - cam * MC, A = CAM_F / (2 + 14 * light), fx = lx + cameraMm(dist()) * MC;
      kit.box(ctx, SX - 300, CY - 62, 320, 124, '#3d4048', D.ink, 8);
      ctx.fillStyle = '#f4f5f7'; ctx.fillRect(SX - 292, CY - 54, 304, 108);
      kit.box(ctx, SX - 4, CY - 46, 8, 92, '#2c6e49', null, 1);
      kit.txt(ctx, S.mat, SX, CY + 56, { size: 11, color: D.mute });
      cone(lx, CY, (A / 2) * MC, fx, SX);
      lens(ctx, lx, CY, 40, 'conv');
      for (const s of [-1, 1]) kit.box(ctx, lx - 10, s < 0 ? CY - 52 : CY + (A / 2) * MC, 4, 52 - (A / 2) * MC, '#222', null, 0);
      kit.txt(ctx, `${S.camera}, f/${c.n(2 + 14 * light, 1)}`, SX - 150, CY - 74, { size: 12, weight: 600 });
      kit.txt(ctx, S.camT(c.n(cam, 1)), 20, H - 10, { size: 12, align: 'left' });
      view(752, 300, S.sensor, Math.min(22, ((A * Math.abs(cam - cameraMm(dist()))) / cameraMm(dist())) * 25));
    });
    c.msg.say(c.t('Қашықтықты өзгертіп, көз бұршағының қалай өзгеретінін бақылаңыз, сосын фотоаппаратты фокустаңыз.', 'Change the distance and watch the eye lens change, then focus the camera.'));
  },
});
