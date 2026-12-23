/** 8.7-9 Shadow and penumbra: a ball lit by a lamp of diameter a throws a full shadow and a partial shadow on a screen; their diameters are read on a ruler across the screen. */
import * as kit from '../../kit';
import { umbra, penumbra, pointShadow } from './physics';
import { zoomAt, frame, withinHalf } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың түзу сызықты таралуын көлеңке мен жартылай көлеңкенің пайда болуы арқылы зерттеу және олардың өлшемдерінің жарық көзінің өлшеміне және қашықтықтарға тәуелділігін анықтау.',
    equipment: ['Өлшемі өзгеретін жарық көзі (күңгірт шам)', 'Шар (мөлдір емес дене)', 'Экран, сантиметрлік сызғыш', 'Оптикалық орындық'],
    theory: [
      'Біртекті ортада жарық түзу сызық бойымен таралады. Мөлдір емес дененің артында жарық түспейтін аймақ — көлеңке пайда болады.',
      'Нүктелік жарық көзі тек толық көлеңке береді. Оның диаметрі ұқсас үшбұрыштардан табылады: $$D_"к" = D · L/l$$ мұндағы $D$ — шардың диаметрі, $l$ — жарық көзінен шарға дейінгі, $L$ — экранға дейінгі қашықтық.',
      'Жарық көзінің өлшемі $a$ үлкен болса, толық көлеңкенің айналасында жартылай көлеңке пайда болады: оған жарық көзінің тек бір бөлігінің жарығы түседі. Толық көлеңке мен жартылай көлеңкенің сыртқы диаметрлері: $$D_"т" = a + (D - a) L/l, D_"ж" = (D + a) L/l - a$$',
      'Күн мен Айдың тұтылуы — табиғаттағы көлеңке мен жартылай көлеңкенің мысалы.',
    ],
    steps: [
      'Жарық көзінің диаметрін $a = 0$ етіп алыңыз (нүктелік көз). Экрандағы көлеңкенің шеті айқын екенін байқаңыз.',
      'Жарық көзінің диаметрін арттырыңыз. «Экран (алдынан)» терезесінде сызғыш көлеңкенің центрі арқылы өтеді, оның нөлі центрде. Ұлғайтқыштар арқылы толық көлеңкенің және жартылай көлеңкенің оң жақ шеттерін $1$ см дәлдікпен оқыңыз; диаметр — оқылған санның екі еселенгені.',
      'Диаметрлерді енгізіп, кестеге жазыңыз. Кестеде нүктелік көз беретін көлеңке $D · L/l$ де есептеледі. Экранға дейінгі қашықтықты $L$ өзгертіп, кемінде төрт рет өлшеңіз.',
      'Шардың орнын $l$ және жарық көзінің диаметрін $a$ өзгертіп, көлеңкелердің өлшемдері қалай өзгеретінін зерттеңіз.',
    ],
    questions: [
      'Сіздің өлшеулеріңізде $a = 0$ болғанда жартылай көлеңке болды ма? Неге нүктелік көз жартылай көлеңке бермейді?',
      'Экранды алыстатқанда толық көлеңке мен жартылай көлеңкенің диаметрлері қалай өзгерді? Кестедегі $D · L/l$ мәнімен салыстырыңыз.',
      'Жарық көзі шардан үлкен болғанда ($a > D$) толық көлеңкеге не болды?',
      'Күннің толық тұтылуын Жердің қай жерінде көруге болады? Жартылай тұтылуды ше?',
    ],
  },
  en: {
    aim: 'To study the straight-line travel of light through the formation of a shadow and a penumbra, and to find how their sizes depend on the size of the light source and on the distances.',
    equipment: ['A light source of adjustable size (a frosted lamp)', 'A ball (an opaque body)', 'A screen, a centimetre ruler', 'An optical bench'],
    theory: [
      'In a uniform medium light travels in straight lines. Behind an opaque body there is a region that light does not reach: the shadow.',
      'A point source gives only a full shadow. Its diameter follows from similar triangles: $$D_"s" = D · L/l$$ where $D$ is the diameter of the ball, $l$ the distance from the source to the ball and $L$ the distance to the screen.',
      'If the source has a size $a$, a penumbra appears around the full shadow (umbra): only part of the source lights it. The diameters of the umbra and of the outer edge of the penumbra are $$D_"u" = a + (D - a) L/l, D_"p" = (D + a) L/l - a$$',
      'Solar and lunar eclipses are examples of shadow and penumbra in nature.',
    ],
    steps: [
      'Set the source diameter to $a = 0$ (a point source). Notice that the edge of the shadow on the screen is sharp.',
      'Make the source bigger. In the "Screen (front view)" window a ruler runs through the centre of the shadow, with its zero at the centre. Read the right edges of the umbra and of the penumbra to $1$ cm through the magnifiers; the diameter is twice the reading.',
      'Enter the diameters and record them. The table also works out the shadow of a point source, $D · L/l$. Change the distance to the screen $L$ and measure at least four times.',
      'Change the position of the ball $l$ and the source diameter $a$, and find out how the sizes of the shadows change.',
    ],
    questions: [
      'In your measurements, was there a penumbra when $a = 0$? Why does a point source give no penumbra?',
      'How did the diameters of the umbra and the penumbra change as the screen moved away? Compare them with $D · L/l$ in the table.',
      'What happened to the umbra when the source was bigger than the ball ($a > D$)?',
      'Where on the Earth can a total solar eclipse be seen? And a partial one?',
    ],
  },
};

const W = 900, H = 460, X0 = 46, AY = 200, K = 4, FX = 744, FY = 132, KF = 4.2, VW = 296, VH = 230;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жарық көзі, шар және экран бүйірінен; экранның алдынан көрінісі және сызғыш', a: 'Жарық көзінің диаметрі a', D: 'Шардың диаметрі D', l: 'Көзден шарға дейін l', L: 'Көзден экранға дейін L', cm: 'см', u: 'Толық көлеңке диаметрі', p: 'Жартылай көлеңке диаметрі', src: 'Жарық көзі', ball: 'Шар', scr: 'Экран', front: 'Экран (алдынан), сызғыш см', zu: 'Толық көлеңкенің шеті', zp: 'Жартылай көлеңкенің шеті', need: 'Екі диаметрді де енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, p: string) => `Дәл емес. Толық көлеңке ≈ ${u} см, жартылай көлеңке ≈ ${p} см.`, point: 'Нүктелік көз: жартылай көлеңке жоқ', noU: 'Толық көлеңке экранға жетпейді', col: { n: '№', a: 'a, см', D: 'D, см', l: 'l, см', L: 'L, см', u: 'Dт, см', p: 'Dж, см', s: 'D·L/l, см', ch: 'Тексеру' }, chart: 'Көлеңке диаметрлерінің экранға дейінгі қашықтыққа тәуелділігі', su: 'толық көлеңке', sp: 'жартылай көлеңке' },
      { scene: 'A light source, a ball and a screen seen from the side; the screen seen from the front with a ruler', a: 'Source diameter a', D: 'Ball diameter D', l: 'Source to ball l', L: 'Source to screen L', cm: 'cm', u: 'Umbra diameter', p: 'Penumbra diameter', src: 'Light source', ball: 'Ball', scr: 'Screen', front: 'Screen (front view), ruler in cm', zu: 'Edge of the umbra', zp: 'Edge of the penumbra', need: 'Enter both diameters.', ok: 'Correct!', bad: (u: string, p: string) => `Too far off. Umbra ≈ ${u} cm, penumbra ≈ ${p} cm.`, point: 'Point source: no penumbra', noU: 'The umbra does not reach the screen', col: { n: 'No.', a: 'a, cm', D: 'D, cm', l: 'l, cm', L: 'L, cm', u: 'Du, cm', p: 'Dp, cm', s: 'D·L/l, cm', ch: 'Check' }, chart: 'Shadow diameters against the distance to the screen', su: 'umbra', sp: 'penumbra' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let a = 2, Db = 6, l = 30, L = 90;
    const clear = () => { uE.clear(); pE.clear(); };
    const aS = c.slider({ label: S.a, unit: S.cm, min: 0, max: 8, step: 1, value: a, onInput: (v) => { a = v; clear(); } });
    const dS = c.slider({ label: S.D, unit: S.cm, min: 2, max: 8, step: 1, value: Db, onInput: (v) => { Db = v; clear(); } });
    const lS = c.slider({ label: S.l, unit: S.cm, min: 25, max: 60, step: 5, value: l, onInput: (v) => { l = v; if (L < l + 20) LS.set(l + 20); clear(); } });
    const LS = c.slider({ label: S.L, unit: S.cm, min: 70, max: 120, step: 5, value: L, onInput: (v) => { L = Math.max(v, l + 20); if (L !== v) LS.set(L, true); clear(); } });
    const uE = c.entry({ label: S.u, unit: S.cm }), pE = c.entry({ label: S.p, unit: S.cm });
    type Row = { a: number; D: number; l: number; L: number; u: number; p: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), p = pE.read();
      if (u === null || p === null) { c.msg.say(S.need); return; }
      const tu = umbra(a, Db, l, L), tp = penumbra(a, Db, l, L);
      const ok = withinHalf(u, tu, 2) && withinHalf(p, tp, 2);
      table.add({ a, D: Db, l, L, u, p, ok });
      su.points.push([L, u]); sp.points.push([L, p]); su.points.sort((x, y) => x[0] - y[0]); sp.points.sort((x, y) => x[0] - y[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tu, 1), c.n(tp, 1)));
      c.result({ a_cm: a, D_cm: Db, l_cm: l, L_cm: L, umbra_cm: u, penumbra_cm: p });
    }, 'pri');
    c.panel(c.group('', aS.el, dS.el, lS.el, LS.el), c.group('', uE.el, pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.D, cell: (r) => c.n(r.D, 0) },
      { head: S.col.l, cell: (r) => c.n(r.l, 0) },
      { head: S.col.L, cell: (r) => c.n(r.L, 0) },
      { head: S.col.u, cell: (r) => c.n(r.u, 0) },
      { head: S.col.p, cell: (r) => c.n(r.p, 0) },
      { head: S.col.s, cell: (r) => c.n(pointShadow(r.D, r.l, r.L), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('L, см', 'L, cm'), yLabel: c.t('D, см', 'D, cm'), x: [60, 120], y: [0, 40], autoY: true, legend: true });
    const su = chart.add({ name: S.su, color: '#343a40', points: [], dots: true });
    const sp = chart.add({ name: S.sp, color: '#adb5bd', points: [], dots: true });

    /** The screen from the front: penumbra, umbra and a ruler through the centre with its zero at the centre. */
    const face = (k = 1) => {
      const rp = (penumbra(a, Db, l, L) / 2) * KF, ru = (umbra(a, Db, l, L) / 2) * KF;
      ctx.save(); ctx.beginPath(); ctx.rect(FX - VW / 2 + 2, FY - VH / 2 + 2, VW - 4, VH - 4); ctx.clip();
      ctx.fillStyle = '#fffbe6'; ctx.fillRect(FX - VW / 2, FY - VH / 2, VW, VH);
      if (rp > ru + 0.5) {
        const gr = ctx.createRadialGradient(FX, FY, ru, FX, FY, rp);
        gr.addColorStop(0, 'rgba(70,70,78,0.9)'); gr.addColorStop(1, 'rgba(190,190,196,0.6)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(FX, FY, rp, 0, Math.PI * 2); ctx.fill();
      }
      if (ru > 0) kit.circle(ctx, FX, FY, ru, 'rgba(35,35,42,0.96)', null);
      kit.box(ctx, FX - VW / 2 + 8, FY, VW - 16, 26, 'rgba(255,250,225,0.6)', 'rgba(150,130,70,0.8)', 2);
      for (let v = -34; v <= 34; v++) {
        const X = FX + v * KF, L2 = v % 10 === 0 ? 12 : v % 5 === 0 ? 8 : 5;
        kit.line(ctx, X, FY, X, FY + L2, v % 10 === 0 || k > 1 ? D.ink : '#9aa0a8', (v % 10 === 0 ? 1 : 0.6) / Math.max(1, k * 0.6));
        if (v % 10 === 0 || (k > 1 && v % 5 === 0)) kit.txt(ctx, String(Math.abs(v)), X, FY + 19, { size: k > 1 ? 4 : 9, color: v % 10 === 0 ? D.ink : D.mute });
      }
      ctx.restore();
    };

    c.view3d(() => ({ a, Db, l, L }));
    c.loop(() => {
      st.begin();
      const xs = X0, xb = X0 + l * K, xe = X0 + L * K;
      const u = (x: number) => a / 2 + ((Db - a) / 2) * (x / l), p = (x: number) => -a / 2 + ((Db + a) / 2) * (x / l);
      ctx.fillStyle = 'rgba(255,236,150,0.22)'; ctx.beginPath(); ctx.moveTo(xs, AY - (a * K) / 2); ctx.lineTo(xe, AY - 170); ctx.lineTo(xe, AY + 170); ctx.lineTo(xs, AY + (a * K) / 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(120,120,130,0.35)'; ctx.beginPath();
      ctx.moveTo(xb, AY - p(l) * K); ctx.lineTo(xe, AY - p(L) * K); ctx.lineTo(xe, AY + p(L) * K); ctx.lineTo(xb, AY + p(l) * K); ctx.closePath(); ctx.fill();
      const xEnd = a > Db ? Math.min(L, (l * a) / (a - Db)) : L;
      ctx.fillStyle = 'rgba(40,40,48,0.75)'; ctx.beginPath();
      ctx.moveTo(xb, AY - u(l) * K); ctx.lineTo(X0 + xEnd * K, AY - Math.max(0, u(xEnd)) * K); ctx.lineTo(X0 + xEnd * K, AY + Math.max(0, u(xEnd)) * K); ctx.lineTo(xb, AY + u(l) * K); ctx.closePath(); ctx.fill();
      for (const s of [-1, 1]) {
        kit.line(ctx, xs, AY - (s * a * K) / 2, xe, AY - s * u(L) * K, '#c88a00', 1.2);
        kit.line(ctx, xs, AY + (s * a * K) / 2, xe, AY - s * p(L) * K, '#e8a10c', 1.2, [5, 4]);
      }
      kit.line(ctx, xs, AY, xe + 6, AY, D.mute, 1, [6, 4]);
      if (a > 0) { ctx.fillStyle = '#fff6c4'; ctx.strokeStyle = '#c88a00'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(xs, AY, 6, (a * K) / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      else kit.circle(ctx, xs, AY, 3.5, '#c88a00', null);
      kit.line(ctx, xs, AY + Math.max(6, (a * K) / 2), xs, AY + 196, D.metalDark, 2);
      kit.txt(ctx, S.src, xs + 4, AY + 48, { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.8)' });
      kit.circle(ctx, xb, AY, (Db * K) / 2, '#6c7a89', D.ink, 1.2);
      kit.line(ctx, xb, AY + (Db * K) / 2, xb, AY + 196, D.metalDark, 2);
      kit.txt(ctx, S.ball, xb, AY - (Db * K) / 2 - 12, { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.8)' });
      kit.box(ctx, xe, AY - 180, 6, 376, '#f7f7f4', D.line, 1);
      kit.txt(ctx, S.scr, xe + 3, AY - 190, { size: 11, color: D.mute });
      kit.box(ctx, X0 - 10, AY + 196, 120 * K + 20, 22, '#eceef2', D.line, 3);
      for (let v = 0; v <= 120; v += 5) { kit.line(ctx, X0 + v * K, AY + 196, X0 + v * K, AY + (v % 10 ? 201 : 205), D.ink, 1); if (v % 20 === 0) kit.txt(ctx, String(v), X0 + v * K, AY + 211, { size: 9, color: D.ink }); }
      // the screen from the front, and magnifiers on the right edges
      face();
      frame(ctx, FX - VW / 2, FY - VH / 2, VW, VH, '', 'rgba(0,0,0,0)');
      kit.txt(ctx, S.front, FX - VW / 2 + 2, FY - VH / 2 - 9, { size: 11, align: 'left', color: D.mute });
      const rp = (penumbra(a, Db, l, L) / 2) * KF, ru = (umbra(a, Db, l, L) / 2) * KF;
      if (a === 0) kit.txt(ctx, S.point, FX, FY + VH / 2 - 14, { size: 12, color: D.mute, bg: 'rgba(255,255,255,0.85)' });
      else if (u(L) <= 0) kit.txt(ctx, S.noU, FX, FY + VH / 2 - 14, { size: 12, color: D.red, bg: 'rgba(255,255,255,0.85)' });
      zoomAt(ctx, Math.min(FX + ru, FX + VW / 2 - 18), FY + 6, 3, [596, 300, 140, 108], face, S.zu);
      zoomAt(ctx, Math.min(FX + rp, FX + VW / 2 - 18), FY + 6, 3, [748, 300, 140, 108], face, S.zp);
    });
    c.msg.say(c.t('Ұлғайтқыштардан көлеңкелердің шеттерін оқыңыз; диаметр — екі еселенген оқылым.', 'Read the edges of the shadows in the magnifiers; the diameter is twice the reading.'));
  },
});
