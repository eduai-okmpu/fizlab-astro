/** 8.7-7 Ray paths in converging and diverging lenses: a parallel beam, and the image of an object built with three rays. */
import * as kit from '../../kit';
import { imageDist, magnification, props, power, type Props } from './physics';
import { ray, lens, objArrow } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жинағыш және шашыратқыш линзалардағы сәулелер жолын зерттеу және заттың линзадан қашықтығына байланысты кескіннің қасиеттерін анықтау.',
    equipment: ['Жинағыш және шашыратқыш линзалар', 'Параллель сәулелер шоғын беретін жарық көзі', 'Шам (зат), экран', 'Оптикалық скамья'],
    theory: [
      'Жинағыш линза оське параллель сәулелерді линзаның артындағы бас фокусқа $F$ жинайды. Шашыратқыш линза оларды шашыратады: шашыраған сәулелердің созындылары линзаның алдындағы жалған фокуста қиылысады. Шашыратқыш линзаның фокус аралығы теріс деп алынады.',
      'Кескін салу үшін үш сәуле қолданылады: оське параллель сәуле сынғаннан кейін фокус арқылы өтеді (шашыратқышта — созындысы фокус арқылы өтеді); оптикалық центр арқылы өтетін сәуле сынбайды; фокус арқылы өткен сәуле оське параллель шығады.',
      'Жұқа линза формуласы: $$1/F = 1/d + 1/f$$ Ұлғаю $Γ = f/d$. Оптикалық күш $D = 1/F$; жинағыш линзада $D > 0$, шашыратқышта $D < 0$.',
      'Жинағыш линза: $d > 2F$ — нақты, төңкерілген, кішірейген; $F < d < 2F$ — нақты, төңкерілген, үлкейген; $d < F$ — жалған, тура, үлкейген. Шашыратқыш линза әрқашан жалған, тура, кішірейген кескін береді.',
    ],
    steps: [
      '«Параллель шоқ» режимінде жинағыш және шашыратқыш линзалардағы сәулелер жолын салыстырыңыз.',
      '«Зат кескіні» режимін таңдаңыз. Затты сырғытпамен немесе тышқанмен жылжытыңыз: $d > 2F$, $d = 2F$, $F < d < 2F$, $d < F$.',
      'Әр жағдайда кескіннің түрін, бағытын және өлшемін анықтап, кестеге жазыңыз.',
      'Шашыратқыш линзамен тәжірибені қайталаңыз. Кескіннің қасиеттері затты жылжытқанда өзгере ме?',
    ],
    questions: [
      'Жинағыш линза нақты кескінді қандай жағдайда береді?',
      'Неге шашыратқыш линза әрқашан жалған кескін береді?',
      'Зат жинағыш линзаның фокусында тұрса, не болады?',
      'Лупа, фотоаппарат, проектор қандай линзаны және заттың қандай орнын пайдаланады?',
    ],
  },
  en: {
    aim: 'To study ray paths in converging and diverging lenses and to find the properties of the image for different distances of the object from the lens.',
    equipment: ['Converging and diverging lenses', 'A light source giving a parallel beam', 'A candle (object), a screen', 'An optical bench'],
    theory: [
      'A converging lens brings rays parallel to the axis together at the principal focus $F$ behind the lens. A diverging lens spreads them out: the extensions of the spread rays meet at a virtual focus in front of the lens. The focal length of a diverging lens is taken as negative.',
      'Three rays are used to build an image: a ray parallel to the axis passes through the focus after the lens (for a diverging lens its extension does); a ray through the optical centre goes straight on; a ray through the focus leaves parallel to the axis.',
      'The thin lens formula: $$1/F = 1/d + 1/f$$ The magnification is $Γ = f/d$. The optical power $D = 1/F$; $D > 0$ for a converging lens and $D < 0$ for a diverging one.',
      'Converging lens: $d > 2F$ — real, inverted, reduced; $F < d < 2F$ — real, inverted, enlarged; $d < F$ — virtual, upright, enlarged. A diverging lens always gives a virtual, upright, reduced image.',
    ],
    steps: [
      'In "Parallel beam" mode compare the rays in a converging and a diverging lens.',
      'Choose "Image of an object". Move the object with the slider or the mouse: $d > 2F$, $d = 2F$, $F < d < 2F$, $d < F$.',
      'Each time decide the kind of image, which way up it is and its size, and record it in the table.',
      'Repeat with a diverging lens. Do the properties of the image change as you move the object?',
    ],
    questions: [
      'When does a converging lens give a real image?',
      'Why does a diverging lens always give a virtual image?',
      'What happens when the object is at the focus of a converging lens?',
      'Which lens and which object position do a magnifying glass, a camera and a projector use?',
    ],
  },
};

const W = 900, H = 430, LX = 500, AY = 200, K = 6, HO = 36, LH = 125;
const LENSES = [10, 15, 20, -10, -15, -20];
type Guess = { real: 'r' | 'v'; up: 'u' | 'i'; size: 'bigger' | 'smaller' | 'equal' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Линза, оның бас осі, фокустары және сәулелер жолы', lens: 'Линза', conv: 'Жинағыш', div: 'Шашыратқыш', mode: 'Режим', modes: { beam: 'Параллель шоқ', obj: 'Зат кескіні' }, d: 'Заттан линзаға дейін d', cm: 'см', dpt: 'дптр', q1: 'Кескін', a1: { r: 'нақты', v: 'жалған' }, q2: 'Бағыты', a2: { u: 'тура', i: 'төңкерілген' }, q3: 'Өлшемі', a3: { bigger: 'үлкейген', smaller: 'кішірейген', equal: 'затқа тең' }, inf: 'Зат фокуста: сынған сәулелер параллель, кескін жоқ.', beamOnly: 'Алдымен «Зат кескіні» режимін таңдаңыз.', ok: 'Дұрыс!', bad: (s: string) => `Қате. Кескін: ${s}.`, far: 'Кескін суреттен тыс', col: { n: '№', F: 'F, см', d: 'd, см', f: 'f, см', G: 'Γ', t: 'Сіздің жауабыңыз', ch: 'Тексеру' } },
      { scene: 'A lens, its principal axis, its foci and the paths of rays', lens: 'Lens', conv: 'Converging', div: 'Diverging', mode: 'Mode', modes: { beam: 'Parallel beam', obj: 'Image of an object' }, d: 'Object distance d', cm: 'cm', dpt: 'dioptres', q1: 'Image', a1: { r: 'real', v: 'virtual' }, q2: 'Which way up', a2: { u: 'upright', i: 'inverted' }, q3: 'Size', a3: { bigger: 'enlarged', smaller: 'reduced', equal: 'same size' }, inf: 'The object is at the focus: the rays leave parallel, there is no image.', beamOnly: 'First choose "Image of an object".', ok: 'Correct!', bad: (s: string) => `Wrong. The image is ${s}.`, far: 'The image is off the picture', col: { n: 'No.', F: 'F, cm', d: 'd, cm', f: 'f, cm', G: 'Γ', t: 'Your answer', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let F = 15, mode: 'beam' | 'obj' = 'beam', d = 40;
    const g: Guess = { real: 'r', up: 'i', size: 'smaller' };
    const say = (p: Props | Guess) => 'upright' in p
      ? `${S.a1[p.real ? 'r' : 'v']}, ${S.a2[p.upright ? 'u' : 'i']}, ${S.a3[p.size]}`
      : `${S.a1[p.real]}, ${S.a2[p.up]}, ${S.a3[p.size]}`;
    const lS = c.select<string>({ label: S.lens, options: LENSES.map((f) => ({ value: String(f), text: `${f > 0 ? S.conv : S.div}, F = ${c.n(f, 0)} ${S.cm}` })), value: '15', onChange: (v) => { F = Number(v); } });
    const mS = c.select<'beam' | 'obj'>({ label: S.mode, options: (['beam', 'obj'] as const).map((m) => ({ value: m, text: S.modes[m] })), value: 'beam', onChange: (v) => { mode = v; } });
    const dS = c.slider({ label: S.d, unit: S.cm, min: 4, max: 60, step: 1, value: d, onInput: (v) => { d = v; if (mode === 'beam') c.msg.say(S.beamOnly); } });
    const q1 = c.select<'r' | 'v'>({ label: S.q1, options: (['r', 'v'] as const).map((m) => ({ value: m, text: S.a1[m] })), value: 'r', onChange: (v) => { g.real = v; } });
    const q2 = c.select<'u' | 'i'>({ label: S.q2, options: (['u', 'i'] as const).map((m) => ({ value: m, text: S.a2[m] })), value: 'i', onChange: (v) => { g.up = v; } });
    const q3 = c.select<'bigger' | 'smaller' | 'equal'>({ label: S.q3, options: (['bigger', 'smaller', 'equal'] as const).map((m) => ({ value: m, text: S.a3[m] })), value: 'smaller', onChange: (v) => { g.size = v; } });
    type Row = { F: number; d: number; g: Guess; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (mode !== 'obj') { c.msg.say(S.beamOnly); return; }
      const p = props(d, F);
      if (!p) { c.msg.say(S.inf); return; }
      const ok = (p.real ? 'r' : 'v') === g.real && (p.upright ? 'u' : 'i') === g.up && p.size === g.size;
      table.add({ F, d, g: { ...g }, ok });
      c.msg.say(ok ? S.ok : S.bad(say(p)));
      c.result({ F_cm: F, d_cm: d, real: p.real ? 1 : 0, upright: p.upright ? 1 : 0, size: p.size });
    }, 'pri');
    c.panel(c.group('', lS.el, mS.el, dS.el), c.group('', q1.el, q2.el, q3.el, c.acts(recB)));
    const fOf = (r: Row) => imageDist(r.d, r.F) ?? NaN;
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.F, cell: (r) => c.n(r.F, 0) },
      { head: S.col.d, cell: (r) => c.n(r.d, 0) },
      { head: S.col.f, cell: (r) => c.n(fOf(r), 1) },
      { head: S.col.G, cell: (r) => c.n(Math.abs(magnification(r.d, fOf(r))), 2) },
      { head: S.col.t, cell: (r) => say(r.g) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    drag(st, (x, y) => mode === 'obj' && Math.abs(x - (LX - d * K)) < 16 && y > AY - HO - 14 && y < AY + 6, (x) => dS.set((LX - x) / K));

    /** A ray that meets the lens at height yh (up is +) with slope m leaves with slope m − yh/F (thin lens). */
    const through = (x0: number, y0: number, yh: number, color: string, I: [number, number] | null) => {
      const FK = F * K, m = (yh - y0) / (LX - x0), m2 = m - yh / FK, xe = W - 10;
      ray(ctx, x0, AY - y0, LX, AY - yh, { color });
      ray(ctx, LX, AY - yh, xe, AY - (yh + m2 * (xe - LX)), { color, mid: false });
      if (I && I[0] < LX) kit.line(ctx, LX, AY - yh, I[0], I[1], color, 1, [5, 4]);
    };

    c.loop(() => {
      st.begin();
      const FK = F * K;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, AY + 150); ctx.clip();
      kit.line(ctx, 10, AY, W - 10, AY, D.mute, 1, [8, 5]);
      if (mode === 'beam') {
        for (let h = -100; h <= 100; h += 25) through(10, h, h, '#e8a10c', null);
        if (F < 0) for (let h = -100; h <= 100; h += 25) if (h) kit.line(ctx, LX, AY - h, LX + FK, AY, '#e8a10c', 1, [4, 4]);
      } else {
        const f = imageDist(d, F), xo = LX - d * K;
        const I = f === null ? null : [LX + f * K, AY - magnification(d, f) * HO] as [number, number];
        objArrow(ctx, xo, AY, HO, D.ac);
        through(xo, HO, HO, D.red, I);
        through(xo, HO, 0, '#7a4fc2', I);
        if (Math.abs(d - F) > 0.5) { const yh = (-HO * F) / (d - F); if (Math.abs(yh) < LH) through(xo, HO, yh, D.green, I); }
        if (I) objArrow(ctx, I[0], AY, AY - I[1], f! > 0 ? D.green : D.violet, f! < 0);
        if (I && (I[0] < 10 || I[0] > W - 10 || Math.abs(I[1] - AY) > 145)) kit.txt(ctx, S.far, 20, 24, { size: 12, align: 'left', color: D.red });
        if (!I) kit.txt(ctx, S.inf, 20, 24, { size: 12, align: 'left', color: D.red });
      }
      ctx.restore();
      lens(ctx, LX, AY, LH, F > 0 ? 'conv' : 'div');
      for (const [x, s] of [[LX - FK, 'F'], [LX + FK, 'F'], [LX - 2 * FK, '2F'], [LX + 2 * FK, '2F']] as const) {
        kit.circle(ctx, x, AY, 3, D.ink, null); kit.txt(ctx, s, x, AY + 15, { size: 12, weight: 600 });
      }
      kit.txt(ctx, `D = ${power(F) > 0 ? '+' : ''}${c.n(power(F), 1)} ${S.dpt}`, LX, AY - LH - 18, { size: 13, weight: 600 });
      // scale along the axis, zero at the lens
      const SY = AY + 166;
      kit.line(ctx, LX - 75 * K, SY, LX + 60 * K, SY, D.line, 1);
      for (let v = -75; v <= 60; v++) {
        const X = LX + v * K, L = v % 10 === 0 ? 10 : v % 5 === 0 ? 7 : 4;
        kit.line(ctx, X, SY, X, SY + L, D.line, 1);
        if (v % 10 === 0) kit.txt(ctx, String(Math.abs(v)), X, SY + 20, { size: 10, color: D.mute });
      }
      kit.txt(ctx, S.cm, LX + 60 * K + 22, SY + 20, { size: 10, color: D.mute });
    });
    c.msg.say(c.t('Параллель шоқтың линзадан өтуін бақылаңыз, сосын «Зат кескіні» режиміне ауысыңыз.', 'Watch a parallel beam pass the lens, then switch to "Image of an object".'));
  },
});
