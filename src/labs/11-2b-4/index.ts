/** 11.2B-4 Optical instruments: ray diagrams of a magnifier, a microscope and a telescope; Γ measured by comparing a magnified scale with a plain one. */
import * as kit from '../../kit';
import { TUBE, gamma, divisions, gammaFrom, magnifierObject, objectiveObject, type Kind } from './physics';
import { lens, objArrow } from '../_lib/C-optics';
import { trace, polyRay, eye } from '../_lib/Q-optics-rel';
import { card } from '../_lib/QA-B';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Лупаның, микроскоптың және телескоптың құрылысымен және оларда сәулелердің жүру жолымен танысу, аспаптардың бұрыштық үлкейтуін өлшеп, формуламен салыстыру.',
    equipment: ['Фокус аралығы өзгертілетін лупа және миллиметрлік шкала', 'Объективі мен окуляры ауыстырылатын микроскоп, объект-микрометр (бөлік құны $0,1$ мм)', 'Объективі мен окуляры ауыстырылатын телескоп, алыстағы жолақты рейка', 'Салыстыру шкаласы (бөлік құны $1$ мм)'],
    theory: [
      'Оптикалық аспаптар заттың көру бұрышын үлкейтеді. Бұрыштық үлкейту $$Γ = φ/{φ_0}$$ мұндағы $φ$ — зат аспап арқылы, $φ_0$ — қарапайым көзбен көрінетін бұрыш (жақын зат ең жақсы көру қашықтығында, $d_0 = 25$ см қашықтықта тұр деп алынады).',
      'Лупа — фокус аралығы шағын жинағыш линза. Зат линза мен фокустың арасына қойылады, көз заттың үлкейген жалған кескінін көреді: $$Γ = {d_0}/F$$',
      'Микроскоптың объективі заттың үлкейтілген нақты кескінін береді, ал окуляр бұл кескінді лупа сияқты үлкейтеді: $$Γ = {Δ d_0}/{F_1 F_2}$$ мұндағы $F_1$, $F_2$ — объектив пен окулярдың фокус аралықтары, $Δ$ — тубустың оптикалық ұзындығы (мұнда $Δ = 16$ см).',
      'Телескоптың (Кеплер түтігінің) объективі алыстағы заттың кескінін өзінің фокус жазықтығында береді, окуляр бұл кескінді үлкейтеді. Объективтің фокусы окулярдың фокусымен беттеседі: $$Γ = {F_1}/{F_2}$$',
      'Үлкейтуді өлшеу әдісі: бір көзбен аспап арқылы шкалаға, екінші көзбен салыстыру шкаласына қараймыз. Аспап арқылы көрінген бір бөлікке салыстыру шкаласының $N$ бөлігі сәйкес келсе, $Γ = N·{a_0}/a$, мұндағы $a$ — заттағы бөлік, $a_0$ — салыстыру шкаласының бөлігі.',
    ],
    steps: [
      'Аспапты таңдап, оның фокус аралықтарын орнатыңыз. Сызбадан сәулелердің жолын қарап шығыңыз.',
      '«Көрініс» терезесінде жоғарғы (үлкейтілген) шкаланың бір бөлігіне төменгі салыстыру шкаласының неше бөлігі $N$ сәйкес келетінін жарты бөлікке дейінгі дәлдікпен санаңыз.',
      '$N$-ді енгізіп, кестеге жазыңыз. Кестеде өлшенген үлкейту формула бойынша есептелген үлкейтумен салыстырылады.',
      'Әр аспап үшін фокус аралықтарын өзгертіп, кемінде 3 рет өлшеңіз.',
    ],
    questions: [
      'Неліктен лупаның фокус аралығы неғұрлым кіші болса, оның үлкейтуі соғұрлым үлкен?',
      'Микроскоптағы қай линза заттың нақты кескінін береді? Ол кескін қандай: тура ма, төңкерілген бе, үлкейген бе?',
      'Окулярының фокус аралығы $5$ см телескоптың үлкейтуі $Γ = 20$ болуы үшін объективтің фокус аралығы қандай болуы керек?',
      'Неліктен телескоптың объективі ұзын фокусты, ал окуляры қысқа фокусты болады?',
    ],
  },
  en: {
    aim: 'To learn how a magnifier, a microscope and a telescope are built and how rays pass through them, and to measure their angular magnification and compare it with the formula.',
    equipment: ['A magnifier of adjustable focal length and a millimetre scale', 'A microscope with exchangeable objective and eyepiece, a stage micrometer (divisions of $0.1$ mm)', 'A telescope with exchangeable objective and eyepiece, a distant striped staff', 'A comparison scale (divisions of $1$ mm)'],
    theory: [
      'Optical instruments make the angle at which an object is seen larger. The angular magnification is $$Γ = φ/{φ_0}$$ where $φ$ is the angle seen through the instrument and $φ_0$ the angle seen with the naked eye (a near object is taken at the distance of best vision, $d_0 = 25$ cm).',
      'A magnifier is a converging lens of short focal length. The object is placed between the lens and its focus, and the eye sees an enlarged virtual image: $$Γ = {d_0}/F$$',
      'The objective of a microscope gives an enlarged real image of the object, and the eyepiece magnifies that image like a magnifier: $$Γ = {Δ d_0}/{F_1 F_2}$$ where $F_1$ and $F_2$ are the focal lengths of the objective and the eyepiece and $Δ$ is the optical tube length (here $Δ = 16$ cm).',
      'The objective of a (Kepler) telescope forms an image of a distant object in its focal plane, and the eyepiece magnifies that image. The focus of the objective coincides with the focus of the eyepiece: $$Γ = {F_1}/{F_2}$$',
      'How magnification is measured: one eye looks at a scale through the instrument, the other at a comparison scale. If one division seen through the instrument covers $N$ divisions of the comparison scale, $Γ = N·{a_0}/a$, where $a$ is a division of the object and $a_0$ a division of the comparison scale.',
    ],
    steps: [
      'Choose an instrument and set its focal lengths. Follow the path of the rays in the diagram.',
      'In the "View" window count how many divisions $N$ of the lower comparison scale one division of the upper (magnified) scale covers, to half a division.',
      'Enter $N$ and record it. The table compares the measured magnification with the one from the formula.',
      'For each instrument change the focal lengths and measure at least 3 times.',
    ],
    questions: [
      'Why does a magnifier magnify more when its focal length is shorter?',
      'Which lens in a microscope forms a real image of the object? Is that image upright or inverted, enlarged or reduced?',
      'What focal length must the objective have for a telescope with a $5$ cm eyepiece to magnify $Γ = 20$ times?',
      'Why does a telescope have an objective of long focal length and an eyepiece of short focal length?',
    ],
  },
};

const W = 900, H = 440, AX = 172, VX = 745, VY = 190, VR = 125, OR = '#e8590c', GR = '#2f8a4a';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық аспаптағы сәулелер жолының сызбасы және аспап арқылы көрініс', kind: 'Аспап', kinds: { mag: 'Лупа', mic: 'Микроскоп', tel: 'Телескоп' }, F: 'Лупаның фокус аралығы F', F1: 'Объективтің фокус аралығы F₁', F2: 'Окулярдың фокус аралығы F₂', N: 'Бөліктер саны N', need: 'Бөліктер санын N жазыңыз.', ok: (g: string) => `Дұрыс! Γ = ${g}.`, bad: (v: string) => `Дәл емес. Бір үлкейген бөлікке ≈ ${v} бөлік сәйкес келеді.`, view: 'Көрініс', up: 'жоғарыда — аспап арқылы', down: 'төменде — салыстыру шкаласы', obj: 'объектив', eyep: 'окуляр', lensW: 'лупа', virt: 'жалған кескін', real: 'нақты кескін', far: 'алыстағы рейкадан', col: { n: '№', k: 'Аспап', f: 'Фокус аралықтары', N: 'N', gm: 'Γ (өлшеу)', gc: 'Γ (формула)', ch: 'Тексеру' }, chart: 'Өлшенген үлкейту мен есептелген үлкейту', ax: ['Γ (формула)', 'Γ (өлшеу)'] },
      { scene: 'A ray diagram of an optical instrument and the view through it', kind: 'Instrument', kinds: { mag: 'Magnifier', mic: 'Microscope', tel: 'Telescope' }, F: 'Focal length of the magnifier F', F1: 'Focal length of the objective F₁', F2: 'Focal length of the eyepiece F₂', N: 'Number of divisions N', need: 'Enter the number of divisions N.', ok: (g: string) => `Correct! Γ = ${g}.`, bad: (v: string) => `Too far off. One magnified division covers ≈ ${v} divisions.`, view: 'View', up: 'top: through the instrument', down: 'bottom: comparison scale', obj: 'objective', eyep: 'eyepiece', lensW: 'magnifier', virt: 'virtual image', real: 'real image', far: 'from a distant staff', col: { n: 'No.', k: 'Instrument', f: 'Focal lengths', N: 'N', gm: 'Γ (measured)', gc: 'Γ (formula)', ch: 'Check' }, chart: 'Measured against calculated magnification', ax: ['Γ (formula)', 'Γ (measured)'] },
    );
    const cm = c.t('см', 'cm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let kind: Kind = 'mag';
    const F = { mag: [5, 0], mic: [1.2, 2.5], tel: [60, 5] } as Record<Kind, [number, number]>;
    const f1 = () => F[kind][0], f2 = () => F[kind][1];
    const sl = (label: string, k: Kind, i: 0 | 1, min: number, max: number, step: number) =>
      c.slider({ label, unit: cm, min, max, step, value: F[k][i], digits: step < 1 ? 1 : 0, onInput: (v) => { F[k][i] = v; nE.clear(); } });
    const gMag = c.group('', sl(S.F, 'mag', 0, 2.5, 10, 0.5).el);
    const gMic = c.group('', sl(S.F1, 'mic', 0, 0.8, 2, 0.1).el, sl(S.F2, 'mic', 1, 2.5, 5, 0.5).el);
    const gTel = c.group('', sl(S.F1, 'tel', 0, 40, 100, 5).el, sl(S.F2, 'tel', 1, 4, 10, 0.5).el);
    const show = () => { gMag.hidden = kind !== 'mag'; gMic.hidden = kind !== 'mic'; gTel.hidden = kind !== 'tel'; };
    const kS = c.select<Kind>({ label: S.kind, options: (['mag', 'mic', 'tel'] as Kind[]).map((k) => ({ value: k, text: S.kinds[k] })), value: 'mag', onChange: (v) => { kind = v; show(); nE.clear(); } });
    const nE = c.entry({ label: S.N, unit: '' });
    const fText = (k: Kind, a: number, b: number) => (k === 'mag' ? `F = ${c.n(a, 1)} ${cm}` : `F₁ = ${c.n(a, k === 'mic' ? 1 : 0)} ${cm}, F₂ = ${c.n(b, 1)} ${cm}`);
    type Row = { k: Kind; a: number; b: number; N: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const N = nE.read(), Nt = divisions(kind, f1(), f2());
      if (N === null || N <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(N - Nt) <= 0.5 + 1e-9 + kit.slack(Nt);
      table.add({ k: kind, a: f1(), b: f2(), N, ok });
      dots.points.push([gamma(kind, f1(), f2()), gammaFrom(kind, N)]);
      const m = Math.max(10, ...dots.points.map((p) => Math.max(p[0], p[1])));
      diag.points = [[0, 0], [m * 1.05, m * 1.05]]; chart.setX(0, m * 1.05); chart.setY(0, m * 1.05);
      c.msg.say(ok ? S.ok(c.n(gammaFrom(kind, N), 1)) : S.bad(c.n(Nt, 1)));
      c.result({ instrument: kind, F1_cm: f1(), F2_cm: f2(), N, gamma: gammaFrom(kind, N) });
    }, 'pri');
    c.panel(c.group('', kS.el), gMag, gMic, gTel, c.group('', nE.el, c.acts(recB)));
    show();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => S.kinds[r.k] },
      { head: S.col.f, cell: (r) => fText(r.k, r.a, r.b) },
      { head: S.col.N, cell: (r) => c.n(r.N, 1) },
      { head: S.col.gm, cell: (r) => c.n(gammaFrom(r.k, r.N), 1) },
      { head: S.col.gc, cell: (r) => c.n(gamma(r.k, r.a, r.b), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 10], y: [0, 10] });
    const diag = chart.add({ name: '', color: '#adb5bd', points: [[0, 0], [10, 10]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.ac, points: [], dots: true });

    const fMark = (x: number, lbl = 'F') => { kit.circle(ctx, x, AX, 3, D.ink, null); kit.txt(ctx, lbl, x, AX + 13, { size: 11, weight: 600 }); };
    const go = (x0: number, y0: number, m: number, ls: { x: number; F: number }[], xEnd: number, col: string) => { const p = trace(x0, y0, m, ls, xEnd, AX); polyRay(ctx, p, col, 1.7); return p; };
    const FORM = { mag: 'Γ = φ / φ₀ = d₀ / F', mic: 'Γ = φ / φ₀ = Δ·d₀ / (F₁·F₂)', tel: 'Γ = φ / φ₀ = F₁ / F₂' } as const;

    const diagram = () => {
      kit.line(ctx, 15, AX, 590, AX, D.mute, 1, [8, 5]);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 600, 330); ctx.clip();
      if (kind === 'mag') {
        const k = 16, xl = 480, d = magnifierObject(f1()), xo = xl - d * k, xi = xl - 25 * k, ho = 14, hi = (ho * 25) / d;
        lens(ctx, xl, AX, 70, 'conv'); fMark(xl - f1() * k); fMark(xl + f1() * k, "F'");
        [[0, OR], [ho / (xl - xo), GR]].forEach(([m, col]) => {
          const p = go(xo, AX - ho, m as number, [{ x: xl, F: f1() * k }], xl + 70, col as string);
          const [x1, y1] = p[1], [x2, y2] = p[2];
          kit.line(ctx, x1, y1, xi, y1 + ((y2 - y1) / (x2 - x1)) * (xi - x1), col as string, 1, [4, 4]);
        });
        objArrow(ctx, xo, AX, ho, D.ac); objArrow(ctx, xi, AX, hi, D.violet, true);
        kit.txt(ctx, S.virt, xi, AX + 18, { size: 11, color: D.violet });
        kit.txt(ctx, `d₀ = 25 ${cm}`, (xi + xl) / 2, AX + 40, { size: 11, color: D.mute });
        kit.arrow(ctx, (xi + xl) / 2 - 40, AX + 28, xi + 2, AX + 28, D.mute, 1, 6); kit.arrow(ctx, (xi + xl) / 2 + 40, AX + 28, xl - 2, AX + 28, D.mute, 1, 6);
        kit.txt(ctx, S.lensW, xl, AX - 84, { size: 11, color: D.mute });
        eye(ctx, xl + 40, AX);
      } else if (kind === 'mic') {
        const k = 17, d1 = objectiveObject(f1()), xo = 46, x1 = xo + d1 * k, xi = x1 + (f1() + TUBE) * k, x2 = xi + f2() * k, ho = 8, hi = (ho * TUBE) / f1();
        const ls = [{ x: x1, F: f1() * k }, { x: x2, F: f2() * k }];
        lens(ctx, x1, AX, 36, 'conv'); lens(ctx, x2, AX, 140, 'conv');
        fMark(x1 + f1() * k, "F₁'"); fMark(x2 - f2() * k, 'F₂');
        go(xo, AX - ho, 0, ls, x2 + 70, OR);
        go(xo, AX - ho, ho / (x1 - xo), ls, x2 + 70, GR);
        // the image is in the eyepiece's focal plane: the rays leave parallel to the line from it through the eyepiece centre
        kit.line(ctx, xi, AX + hi, x2 + 70, AX + hi + ((AX - (AX + hi)) / (x2 - xi)) * (x2 + 70 - xi), D.mute, 1, [4, 4]);
        objArrow(ctx, xo, AX, ho, D.ac); objArrow(ctx, xi, AX, -hi, D.violet);
        kit.txt(ctx, S.real, xi - 8, AX + hi * 0.55, { size: 11, color: D.violet, align: 'right' });
        kit.txt(ctx, S.obj, x1, AX + 52, { size: 11, color: D.mute }); kit.txt(ctx, S.eyep, x2, AX - 152, { size: 11, color: D.mute });
        const xa = x1 + f1() * k;
        kit.arrow(ctx, (xa + xi) / 2 - 30, AX - 26, xa + 2, AX - 26, D.mute, 1, 6); kit.arrow(ctx, (xa + xi) / 2 + 30, AX - 26, xi - 2, AX - 26, D.mute, 1, 6);
        kit.txt(ctx, `Δ = ${TUBE} ${cm}`, (xa + xi) / 2, AX - 26, { size: 11, color: D.mute });
        eye(ctx, x2 + 30, AX);
      } else {
        const k = 4, x1 = 64, x2 = x1 + (f1() + f2()) * k, m0 = 0.035;
        const ls = [{ x: x1, F: f1() * k }, { x: x2, F: f2() * k }];
        lens(ctx, x1, AX, 64, 'conv'); lens(ctx, x2, AX, 40, 'conv'); kit.circle(ctx, x1 + f1() * k, AX, 3, D.ink, null); kit.txt(ctx, "F₁' = F₂", x1 + f1() * k - 6, AX - 16, { size: 11, weight: 600, align: 'right' });
        for (const h of [-44, 0, 44]) go(16, AX + h - m0 * (x1 - 16), m0, ls, x2 + 70, OR);
        kit.txt(ctx, S.far, 22, AX - 84, { size: 11, align: 'left', color: D.mute });
        kit.txt(ctx, S.obj, x1, AX + 80, { size: 11, color: D.mute }); kit.txt(ctx, S.eyep, x2, AX - 56, { size: 11, color: D.mute });
        kit.txt(ctx, `F₁ + F₂ = ${c.n(f1() + f2(), 1)} ${cm}`, (x1 + x2) / 2, AX + 80, { size: 11, color: D.mute });
        eye(ctx, x2 + 34, AX);
      }
      ctx.restore();
      card(ctx, 20, 340, 560, [`${S.kinds[kind]}: ${fText(kind, f1(), f2())}`, `${FORM[kind]}${kind === 'mic' ? `,   Δ = ${TUBE} ${cm}, d₀ = 25 ${cm}` : kind === 'mag' ? `,   d₀ = 25 ${cm}` : ''}`], { size: 14, gap: 28 });
    };

    const view = () => {
      const N = divisions(kind, f1(), f2()), p = kit.clamp(190 / N, 7, 18), x0 = VX - 100;
      ctx.save(); ctx.beginPath(); ctx.arc(VX, VY, VR, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = kind === 'tel' ? D.sky : '#fbfbf8'; ctx.fillRect(VX - VR, VY - VR, VR * 2, VR * 2);
      const big = N * p;
      if (kind === 'tel') {
        for (let i = -1; i * big < 240; i++) { ctx.fillStyle = i % 2 ? '#fff' : D.red; ctx.fillRect(x0 + i * big, VY - 70, big, 44); }
        ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.strokeRect(x0 - big, VY - 70, 600, 44);
        for (let i = -2; i * p < 240; i++) { ctx.fillStyle = i % 2 ? '#fff' : D.red; ctx.fillRect(x0 + i * p, VY + 14, p, 16); }
        ctx.strokeRect(x0 - 2 * p, VY + 14, 600, 16);
      } else {
        kit.box(ctx, VX - VR, VY - 78, VR * 2, 52, '#f3e3b9', null, 0);
        for (let i = 0; i * big < 240; i++) {
          kit.line(ctx, x0 + i * big, VY - 26, x0 + i * big, VY - 60, D.ink, 2.2);
          kit.txt(ctx, String(i), x0 + i * big + 8, VY - 66, { size: 14, weight: 600, align: 'left' });
        }
        kit.txt(ctx, kind === 'mic' ? c.t('0,1 мм', '0.1 mm') : c.t('1 мм', '1 mm'), VX + 40, VY - 90, { size: 11, color: D.mute });
      }
      kit.box(ctx, VX - VR, VY + 30, VR * 2, 40, '#ffffff', null, 0);
      for (let i = 0; x0 + i * p < VX + VR; i++) {
        const L = i % 10 === 0 ? 16 : i % 5 === 0 ? 12 : 7;
        kit.line(ctx, x0 + i * p, VY + 30, x0 + i * p, VY + 30 + L, D.ink, 1);
        if (i % 5 === 0) kit.txt(ctx, String(i), x0 + i * p, VY + 56, { size: 10, color: D.mute });
      }
      kit.line(ctx, x0, VY - 80, x0, VY + 74, 'rgba(29,43,216,0.35)', 1, [3, 3]);
      ctx.restore();
      kit.circle(ctx, VX, VY, VR, 'rgba(0,0,0,0)', D.line, 3);
      kit.txt(ctx, S.view, VX, VY - VR - 14, { size: 13, weight: 600 });
      kit.txt(ctx, S.up, VX, VY + VR + 18, { size: 12, color: D.mute });
      kit.txt(ctx, S.down, VX, VY + VR + 36, { size: 12, color: D.mute });
    };

    c.view3d(() => ({ kind, f1: f1(), f2: f2() }));
    c.loop(() => { st.begin(); diagram(); view(); });
    c.msg.say(c.t('Үлкейген шкаланың бір бөлігіне салыстыру шкаласының неше бөлігі сәйкес келетінін санаңыз.', 'Count how many comparison-scale divisions one magnified division covers.'));
  },
});
