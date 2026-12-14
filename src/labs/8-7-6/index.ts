/** 8.7-6 Ray paths in a concave spherical mirror: a parallel beam meets near the focus; three rays build the image of an object. */
import * as kit from '../../kit';
import { imageDist, magnification, axisCrossing, kind } from './physics';
import { ray, objArrow, reflect } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ойыс сфералық айнадағы сәулелер жолын зерттеу: параллель шоқтың фокуста жиналуын бақылау және заттың айнадан қашықтығына байланысты кескіннің түрін анықтау.',
    equipment: ['Ойыс сфералық айна', 'Параллель сәулелер шоғын беретін жарық көзі', 'Шам немесе жебе (зат)', 'Экран, сызғыш'],
    theory: [
      'Ойыс айнаның басты оптикалық осіне параллель сәулелер шағылғаннан кейін бір нүктеде — бас фокуста $F$ жиналады. Фокус айнаның полюсі мен қисықтық центрінің $C$ ортасында жатады: $$F = R/2$$ мұндағы $R$ — айнаның қисықтық радиусы. Осьтен алыс шеткі сәулелер айнаға сәл жақынырақ қиылысады.',
      'Кескін салу үшін үш сәулені қолданады: оське параллель сәуле шағылғаннан кейін фокус арқылы өтеді; фокус арқылы өткен сәуле оське параллель шағылады; полюске түскен сәуле оське симметриялы шағылады.',
      'Айнадан затқа дейінгі $d$ және кескінге дейінгі $f$ қашықтықтар формуламен байланысқан: $$1/F = 1/d + 1/f$$ Ұлғаю $Γ = f/d$. Зат фокустың арғы жағында тұрса, кескін нақты және төңкерілген, фокус пен айнаның арасында тұрса — жалған, тура және үлкейген.',
    ],
    steps: [
      '«Параллель шоқ» режимін таңдап, сәулелердің шағылғаннан кейін қай жерде жиналатынын бақылаңыз. Айнаның радиусын өзгертіп көріңіз.',
      '«Зат кескіні» режиміне ауысыңыз. Затты сырғытпамен немесе тышқанмен $d > 2F$, $d = 2F$, $F < d < 2F$ және $d < F$ аймақтарына қойыңыз.',
      'Әр жағдайда сәулелер жолына қарап, кескіннің түрін (нақты немесе жалған) және өлшемін анықтаңыз. Таңдауыңызды кестеге жазыңыз.',
      'Кестедегі $f$ пен $Γ$ мәндерін салыстырыңыз. Зат фокусқа жақындағанда кескін қалай өзгереді?',
    ],
    questions: [
      'Ойыс айнаға оське параллель түскен сәулелер қайда жиналады? Шеткі сәулелер неге дәл фокуста жиналмайды?',
      'Қандай жағдайда ойыс айна нақты кескін береді? Қашан жалған кескін береді?',
      'Зат фокуста тұрса, кескін қайда болады? Мұны қай жерде қолданады (прожектор, фара)?',
      'Ойыс айналар күнделікті өмірде қайда қолданылады?',
    ],
  },
  en: {
    aim: 'To study ray paths in a concave spherical mirror: to watch a parallel beam come together at the focus, and to find how the kind of image depends on the distance of the object from the mirror.',
    equipment: ['A concave spherical mirror', 'A light source giving a parallel beam', 'A candle or an arrow (the object)', 'A screen, a ruler'],
    theory: [
      'Rays parallel to the principal axis of a concave mirror meet after reflection at one point, the principal focus $F$. The focus is halfway between the pole of the mirror and its centre of curvature $C$: $$F = R/2$$ where $R$ is the radius of curvature. Edge rays far from the axis cross a little closer to the mirror.',
      'Three rays are used to build an image: a ray parallel to the axis passes through the focus after reflection; a ray through the focus is reflected parallel to the axis; a ray hitting the pole is reflected symmetrically about the axis.',
      'The object distance $d$ and the image distance $f$ are linked by $$1/F = 1/d + 1/f$$ The magnification is $Γ = f/d$. If the object is beyond the focus, the image is real and upside down; between the focus and the mirror, it is virtual, upright and enlarged.',
    ],
    steps: [
      'Choose "Parallel beam" and watch where the rays meet after reflection. Try changing the radius of the mirror.',
      'Switch to "Image of an object". Put the object with the slider or the mouse at $d > 2F$, $d = 2F$, $F < d < 2F$ and $d < F$.',
      'Each time, look at the rays and decide what the image is like (real or virtual) and its size. Record your choice in the table.',
      'Compare $f$ and $Γ$ in the table. How does the image change as the object comes closer to the focus?',
    ],
    questions: [
      'Where do rays parallel to the axis meet after reflection in a concave mirror? Why do edge rays not meet exactly at the focus?',
      'When does a concave mirror give a real image? When a virtual one?',
      'Where is the image when the object is at the focus? Where is this used (searchlight, car headlamp)?',
      'Where are concave mirrors used in everyday life?',
    ],
  },
};

const W = 900, H = 440, P0 = 790, AY = 200, K = 7, AP = 112, HO = 36;
const MIRRORS = [30, 40, 50];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ойыс сфералық айна, оның осі, фокусы және сәулелер', R: 'Қисықтық радиусы R', mode: 'Режим', modes: { beam: 'Параллель шоқ', obj: 'Зат кескіні' }, d: 'Заттан айнаға дейін d', cm: 'см', type: 'Кескін', types: { real: 'нақты', virt: 'жалған' }, size: 'Кескіннің өлшемі', sizes: { bigger: 'үлкейген', smaller: 'кішірейген', equal: 'затқа тең' }, inf: 'Зат фокуста: шағылған сәулелер параллель, кескін жоқ.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Қате. Кескін ${a}, ${b}.`, beamOnly: 'Алдымен «Зат кескіні» режимін таңдаңыз.', aber: 'Шеткі сәулелер айнаға жақынырақ қиылысады', far: 'Кескін суреттен тыс', col: { n: '№', F: 'F, см', d: 'd, см', f: 'f, см', G: 'Γ', t: 'Сіздің жауабыңыз', ch: 'Тексеру' } },
      { scene: 'A concave spherical mirror, its axis, focus and rays', R: 'Radius of curvature R', mode: 'Mode', modes: { beam: 'Parallel beam', obj: 'Image of an object' }, d: 'Object distance d', cm: 'cm', type: 'Image', types: { real: 'real', virt: 'virtual' }, size: 'Image size', sizes: { bigger: 'enlarged', smaller: 'reduced', equal: 'same size' }, inf: 'The object is at the focus: the reflected rays are parallel, there is no image.', ok: 'Correct!', bad: (a: string, b: string) => `Wrong. The image is ${a}, ${b}.`, beamOnly: 'First choose "Image of an object".', aber: 'Edge rays cross closer to the mirror', far: 'The image is off the picture', col: { n: 'No.', F: 'F, cm', d: 'd, cm', f: 'f, cm', G: 'Γ', t: 'Your answer', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let R = 40, mode: 'beam' | 'obj' = 'beam', d = 50, guessT: 'real' | 'virt' = 'real', guessS: 'bigger' | 'smaller' | 'equal' = 'smaller';
    const F = () => R / 2;
    const rS = c.select<string>({ label: S.R, options: MIRRORS.map((r) => ({ value: String(r), text: `${r} ${S.cm} (F = ${r / 2} ${S.cm})` })), value: '40', onChange: (v) => { R = Number(v); } });
    const mS = c.select<'beam' | 'obj'>({ label: S.mode, options: (['beam', 'obj'] as const).map((m) => ({ value: m, text: S.modes[m] })), value: 'beam', onChange: (v) => { mode = v; } });
    const dS = c.slider({ label: S.d, unit: S.cm, min: 5, max: 80, step: 1, value: d, onInput: (v) => { d = v; if (mode === 'beam') c.msg.say(S.beamOnly); } });
    const tS = c.select<'real' | 'virt'>({ label: S.type, options: (['real', 'virt'] as const).map((m) => ({ value: m, text: S.types[m] })), value: 'real', onChange: (v) => { guessT = v; } });
    const zS = c.select<'bigger' | 'smaller' | 'equal'>({ label: S.size, options: (['bigger', 'smaller', 'equal'] as const).map((m) => ({ value: m, text: S.sizes[m] })), value: 'smaller', onChange: (v) => { guessS = v; } });
    type Row = { F: number; d: number; t: 'real' | 'virt'; s: 'bigger' | 'smaller' | 'equal'; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (mode !== 'obj') { c.msg.say(S.beamOnly); return; }
      const k = kind(d, F());
      if (!k) { c.msg.say(S.inf); return; }
      const ok = (k.real ? 'real' : 'virt') === guessT && k.size === guessS;
      table.add({ F: F(), d, t: guessT, s: guessS, ok });
      c.msg.say(ok ? S.ok : S.bad(S.types[k.real ? 'real' : 'virt'], S.sizes[k.size]));
      c.result({ F_cm: F(), d_cm: d, real: k.real ? 1 : 0, size: k.size });
    }, 'pri');
    c.panel(c.group('', rS.el, mS.el, dS.el), c.group('', tS.el, zS.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.F, cell: (r) => c.n(r.F, 0) },
      { head: S.col.d, cell: (r) => c.n(r.d, 0) },
      { head: S.col.f, cell: (r) => c.n(imageDist(r.d, r.F) ?? NaN, 1) },
      { head: S.col.G, cell: (r) => c.n(magnification(r.d, imageDist(r.d, r.F) ?? NaN), 2) },
      { head: S.col.t, cell: (r) => `${S.types[r.t]}, ${S.sizes[r.s]}` },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    drag(st, (x, y) => mode === 'obj' && Math.abs(x - (P0 - d * K)) < 16 && y > AY - HO - 14 && y < AY + 6, (x) => dS.set((P0 - x) / K));

    const RK = () => R * K, CX = () => P0 - RK();
    /** Far intersection of a ray with the mirror circle. */
    const hitArc = (x: number, y: number, dx: number, dy: number): [number, number] => {
      const ox = x - CX(), oy = y - AY, b = ox * dx + oy * dy, cc = ox * ox + oy * oy - RK() * RK(), t = -b + Math.sqrt(Math.max(0, b * b - cc));
      return [x + dx * t, y + dy * t];
    };
    const toEdge = (x: number, y: number, dx: number, dy: number): [number, number] => { const t = dx < 0 ? (x - 10) / -dx : 900; return [x + dx * t, y + dy * t]; };

    c.loop(() => {
      st.begin();
      const rk = RK(), cx = CX(), Fx = P0 - F() * K, th = Math.asin(AP / rk);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, AY + 150); ctx.clip();
      kit.line(ctx, 10, AY, W - 10, AY, D.mute, 1, [8, 5]);
      if (mode === 'beam') {
        for (let h = -100; h <= 100; h += 20) {
          if (h === 0) continue;
          const [ax, ay] = hitArc(10, AY + h, 1, 0), nx = (cx - ax) / rk, ny = (AY - ay) / rk, [rx, ry] = reflect(1, 0, nx, ny);
          ray(ctx, 10, AY + h, ax, ay, { color: '#e8a10c', w: 1.5 });
          const xe = Math.max(10, Fx - 120), te = (xe - ax) / rx;
          ray(ctx, ax, ay, ax + rx * te, ay + ry * te, { color: '#e8a10c', w: 1.5, mid: false });
        }
        const edge = P0 - axisCrossing(100 / K, R) * K;
        kit.line(ctx, edge, AY - 8, edge, AY + 8, D.red, 2);
        kit.txt(ctx, S.aber, edge - 6, AY + 118, { size: 12, align: 'right', color: D.mute });
      } else {
        const f = imageDist(d, F()), xo = P0 - d * K, tip: [number, number] = [xo, AY - HO];
        objArrow(ctx, xo, AY, HO, D.ac);
        const dirs: [number, number][] = [[1, 0]];
        if (Math.abs(d - F()) > 0.5) { const vx = Fx - xo, vy = AY - tip[1], s = vx >= 0 ? 1 : -1, n = Math.hypot(vx, vy); dirs.push([(s * vx) / n, (s * vy) / n]); }
        const I = f === null ? null : [P0 - f * K, AY + magnification(d, f) * HO * (f > 0 ? 1 : -1)] as [number, number];
        for (const [dx, dy] of dirs) {
          const [ax, ay] = hitArc(tip[0], tip[1], dx, dy);
          ray(ctx, tip[0], tip[1], ax, ay);
          let ox = -1, oy = 0;
          if (I) { const vx = I[0] - ax, vy = I[1] - ay, s = f! > 0 ? 1 : -1, n = Math.hypot(vx, vy); ox = (s * vx) / n; oy = (s * vy) / n; }
          else { const [rx, ry] = reflect(dx, dy, (cx - ax) / rk, (AY - ay) / rk); ox = rx; oy = ry; }
          const e = toEdge(ax, ay, ox, oy);
          ray(ctx, ax, ay, e[0], e[1], { mid: false });
          if (I && f! < 0) kit.line(ctx, ax, ay, I[0], I[1], D.red, 1, [5, 4]);
        }
        // the ray to the pole reflects symmetrically about the axis
        const pd = Math.hypot(P0 - xo, HO), px = (P0 - xo) / pd, py = HO / pd;
        ray(ctx, tip[0], tip[1], P0, AY, { color: '#7a4fc2' });
        const e = toEdge(P0, AY, -px, py);
        ray(ctx, P0, AY, e[0], e[1], { color: '#7a4fc2', mid: false });
        if (I && f! < 0) kit.line(ctx, P0, AY, I[0], I[1], '#7a4fc2', 1, [5, 4]);
        if (I) objArrow(ctx, I[0], AY, AY - I[1], f! > 0 ? D.green : D.violet, f! < 0);
        if (I && (I[0] < 10 || I[0] > W - 10 || Math.abs(I[1] - AY) > 145)) kit.txt(ctx, S.far, 20, 24, { size: 12, align: 'left', color: D.red });
        if (!I) kit.txt(ctx, S.inf, 20, 24, { size: 12, align: 'left', color: D.red });
      }
      ctx.restore();
      // the mirror: an arc of radius R about C, silvered on the back
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1;
      for (let a = -th; a <= th; a += 0.035) { const x = cx + Math.cos(a) * rk, y = AY + Math.sin(a) * rk; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y + 5); ctx.stroke(); }
      ctx.strokeStyle = '#5d7896'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, AY, rk, -th, th); ctx.stroke();
      for (const [x, s] of [[Fx, 'F'], [cx, 'C']] as const) { kit.circle(ctx, x, AY, 3.5, D.ink, null); kit.txt(ctx, s, x, AY - 14, { size: 13, weight: 600 }); }
      // scale along the axis, zero at the pole
      const SY = AY + 172;
      kit.line(ctx, P0 - 85 * K, SY, P0, SY, D.line, 1);
      for (let v = 0; v <= 85; v++) {
        const X = P0 - v * K, L = v % 10 === 0 ? 10 : v % 5 === 0 ? 7 : 4;
        kit.line(ctx, X, SY, X, SY + L, D.line, 1);
        if (v % 10 === 0) kit.txt(ctx, String(v), X, SY + 20, { size: 10, color: D.mute });
      }
      kit.txt(ctx, S.cm, P0 + 20, SY + 20, { size: 10, color: D.mute });
    });
    c.msg.say(c.t('Параллель шоқтың шағылуын бақылаңыз, сосын «Зат кескіні» режиміне ауысыңыз.', 'Watch the parallel beam reflect, then switch to "Image of an object".'));
  },
});
