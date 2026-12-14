/** 8.7-9 Shadow and penumbra: a ball lit by a lamp of diameter a throws a full shadow and a partial shadow on a screen. */
import * as kit from '../../kit';
import { umbra, penumbra, pointShadow } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың түзу сызықты таралуын көлеңке мен жартылай көлеңкенің пайда болуы арқылы зерттеу және олардың өлшемдерінің жарық көзінің өлшеміне және қашықтықтарға тәуелділігін анықтау.',
    equipment: ['Өлшемі өзгеретін жарық көзі (күңгірт шам)', 'Шар (мөлдір емес дене)', 'Экран, сызғыш', 'Компьютерлік модель'],
    theory: [
      'Біртекті ортада жарық түзу сызық бойымен таралады. Мөлдір емес дененің артында жарық түспейтін аймақ — көлеңке пайда болады.',
      'Нүктелік жарық көзі тек толық көлеңке береді. Оның диаметрі ұқсас үшбұрыштардан табылады: $$D_"к" = D · L/l$$ мұндағы $D$ — шардың диаметрі, $l$ — жарық көзінен шарға дейінгі, $L$ — экранға дейінгі қашықтық.',
      'Жарық көзінің өлшемі $a$ үлкен болса, толық көлеңкенің айналасында жартылай көлеңке пайда болады: оған жарық көзінің тек бір бөлігінің жарығы түседі. Толық көлеңке мен жартылай көлеңкенің сыртқы диаметрлері: $$D_"т" = a + (D - a) L/l, D_"ж" = (D + a) L/l - a$$',
      'Күн мен Айдың тұтылуы — табиғаттағы көлеңке мен жартылай көлеңкенің мысалы.',
    ],
    steps: [
      'Жарық көзінің диаметрін $a = 0$ етіп алыңыз (нүктелік көз). Экрандағы көлеңкенің шеті айқын екенін байқаңыз.',
      'Жарық көзінің диаметрін арттырыңыз. Экранның алдынан көрінісінде толық көлеңкенің және жартылай көлеңкенің диаметрлерін сызғыш бойынша оқыңыз (шкала центрден бастап өлшенеді, диаметр — екі радиус).',
      'Оқыған мәндерді енгізіп, кестеге жазыңыз. Экранға дейінгі қашықтықты $L$ өзгертіп, өлшеуді қайталаңыз.',
      'Шарды жарық көзіне жақындатып, $a$-ны өзгертіп, көлеңкенің өлшемдері қалай өзгеретінін зерттеңіз.',
    ],
    questions: [
      'Неге нүктелік жарық көзі жартылай көлеңке бермейді?',
      'Экранды алыстатқанда толық көлеңке мен жартылай көлеңкенің диаметрлері қалай өзгереді?',
      'Жарық көзі шардан үлкен болса, толық көлеңкеге не болады?',
      'Күннің толық тұтылуын Жердің қай жерінде көруге болады? Жартылай тұтылуды ше?',
    ],
  },
  en: {
    aim: 'To study the straight-line travel of light through the formation of a shadow and a penumbra, and to find how their sizes depend on the size of the light source and on the distances.',
    equipment: ['A light source of adjustable size (a frosted lamp)', 'A ball (an opaque body)', 'A screen, a ruler', 'A computer model'],
    theory: [
      'In a uniform medium light travels in straight lines. Behind an opaque body there is a region that light does not reach: the shadow.',
      'A point source gives only a full shadow. Its diameter follows from similar triangles: $$D_"s" = D · L/l$$ where $D$ is the diameter of the ball, $l$ the distance from the source to the ball and $L$ the distance to the screen.',
      'If the source has a size $a$, a penumbra appears around the full shadow (umbra): only part of the source lights it. The diameters of the umbra and of the outer edge of the penumbra are $$D_"u" = a + (D - a) L/l, D_"p" = (D + a) L/l - a$$',
      'Solar and lunar eclipses are examples of shadow and penumbra in nature.',
    ],
    steps: [
      'Set the source diameter to $a = 0$ (a point source). Notice that the edge of the shadow on the screen is sharp.',
      'Make the source bigger. On the front view of the screen read the diameters of the umbra and of the penumbra with the ruler (the scale starts at the centre, the diameter is two radii).',
      'Enter the readings and record them. Change the distance to the screen $L$ and repeat.',
      'Move the ball closer to the source and change $a$; find out how the sizes of the shadow change.',
    ],
    questions: [
      'Why does a point source give no penumbra?',
      'How do the diameters of the umbra and the penumbra change as the screen moves away?',
      'What happens to the umbra if the source is bigger than the ball?',
      'Where on the Earth can a total solar eclipse be seen? And a partial one?',
    ],
  },
};

const W = 900, H = 440, X0 = 46, AY = 220, K = 4, FX = 720, FY = 225, KF = 5;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жарық көзі, шар және экран бүйірінен; экранның алдынан көрінісі', a: 'Жарық көзінің диаметрі a', D: 'Шардың диаметрі D', l: 'Көзден шарға дейін l', L: 'Көзден экранға дейін L', cm: 'см', u: 'Толық көлеңке диаметрі', p: 'Жартылай көлеңке диаметрі', src: 'Жарық көзі', ball: 'Шар', scr: 'Экран', front: 'Экран (алдынан)', need: 'Екі диаметрді де енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, p: string) => `Қате. Толық көлеңке ${u} см, жартылай көлеңке ${p} см.`, point: 'Нүктелік көз: жартылай көлеңке жоқ', noU: 'Толық көлеңке экранға жетпейді', col: { n: '№', a: 'a, см', D: 'D, см', l: 'l, см', L: 'L, см', u: 'Dт, см', p: 'Dж, см', ch: 'Тексеру' }, chart: 'Көлеңке диаметрлерінің экранға дейінгі қашықтыққа тәуелділігі', su: 'толық көлеңке', sp: 'жартылай көлеңке' },
      { scene: 'A light source, a ball and a screen seen from the side; the screen seen from the front', a: 'Source diameter a', D: 'Ball diameter D', l: 'Source to ball l', L: 'Source to screen L', cm: 'cm', u: 'Umbra diameter', p: 'Penumbra diameter', src: 'Light source', ball: 'Ball', scr: 'Screen', front: 'Screen (front view)', need: 'Enter both diameters.', ok: 'Correct!', bad: (u: string, p: string) => `Wrong. Umbra ${u} cm, penumbra ${p} cm.`, point: 'Point source: no penumbra', noU: 'The umbra does not reach the screen', col: { n: 'No.', a: 'a, cm', D: 'D, cm', l: 'l, cm', L: 'L, cm', u: 'Du, cm', p: 'Dp, cm', ch: 'Check' }, chart: 'Shadow diameters against the distance to the screen', su: 'umbra', sp: 'penumbra' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let a = 2, Db = 6, l = 30, L = 90;
    const clear = () => { uE.clear(); pE.clear(); };
    const aS = c.slider({ label: S.a, unit: S.cm, min: 0, max: 6, step: 1, value: a, onInput: (v) => { a = v; clear(); } });
    const dS = c.slider({ label: S.D, unit: S.cm, min: 2, max: 8, step: 1, value: Db, onInput: (v) => { Db = v; clear(); } });
    const lS = c.slider({ label: S.l, unit: S.cm, min: 25, max: 60, step: 5, value: l, onInput: (v) => { l = v; if (L < l + 20) LS.set(l + 20); clear(); } });
    const LS = c.slider({ label: S.L, unit: S.cm, min: 70, max: 120, step: 5, value: L, onInput: (v) => { L = Math.max(v, l + 20); if (L !== v) LS.set(L, true); clear(); } });
    const uE = c.entry({ label: S.u, unit: S.cm }), pE = c.entry({ label: S.p, unit: S.cm });
    type Row = { a: number; D: number; l: number; L: number; u: number; p: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), p = pE.read();
      if (u === null || p === null) { c.msg.say(S.need); return; }
      const tu = umbra(a, Db, l, L), tp = penumbra(a, Db, l, L);
      const ok = Math.abs(u - tu) <= 1 + 1e-9 && Math.abs(p - tp) <= 1 + 1e-9;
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
      { head: S.col.u, cell: (r) => c.n(r.u, 1) },
      { head: S.col.p, cell: (r) => c.n(r.p, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('L, см', 'L, cm'), yLabel: c.t('D, см', 'D, cm'), x: [60, 120], y: [0, 40], autoY: true, legend: true });
    const su = chart.add({ name: S.su, color: '#343a40', points: [], dots: true });
    const sp = chart.add({ name: S.sp, color: '#adb5bd', points: [], dots: true });

    c.loop(() => {
      st.begin();
      const xs = X0, xb = X0 + l * K, xe = X0 + L * K;
      const u = (x: number) => a / 2 + ((Db - a) / 2) * (x / l), p = (x: number) => -a / 2 + ((Db + a) / 2) * (x / l);
      // side view: lit region, penumbra and umbra between the ball and the screen
      ctx.fillStyle = 'rgba(255,236,150,0.25)'; ctx.fillRect(xs, AY - 190, xe - xs, 380);
      ctx.fillStyle = 'rgba(120,120,130,0.35)'; ctx.beginPath();
      ctx.moveTo(xb, AY - p(l) * K); ctx.lineTo(xe, AY - p(L) * K); ctx.lineTo(xe, AY + p(L) * K); ctx.lineTo(xb, AY + p(l) * K); ctx.closePath(); ctx.fill();
      const xEnd = a > Db ? Math.min(L, (l * a) / (a - Db)) : L;
      ctx.fillStyle = 'rgba(40,40,48,0.75)'; ctx.beginPath();
      ctx.moveTo(xb, AY - u(l) * K); ctx.lineTo(X0 + xEnd * K, AY - Math.max(0, u(xEnd)) * K); ctx.lineTo(X0 + xEnd * K, AY + Math.max(0, u(xEnd)) * K); ctx.lineTo(xb, AY + u(l) * K); ctx.closePath(); ctx.fill();
      // boundary rays from the edges of the source past the edges of the ball
      for (const s of [-1, 1]) {
        kit.line(ctx, xs, AY - (s * a * K) / 2, xe, AY - s * u(L) * K, '#c88a00', 1.2);
        kit.line(ctx, xs, AY + (s * a * K) / 2, xe, AY - s * p(L) * K, '#e8a10c', 1.2, [5, 4]);
      }
      kit.line(ctx, xs, AY, xe + 6, AY, D.mute, 1, [6, 4]);
      // source, ball, screen
      if (a > 0) { ctx.fillStyle = '#fff6c4'; ctx.strokeStyle = '#c88a00'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(xs, AY, 5, (a * K) / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      else kit.circle(ctx, xs, AY, 3.5, '#c88a00', null);
      kit.txt(ctx, S.src, xs, AY + 40, { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.8)' });
      kit.circle(ctx, xb, AY, (Db * K) / 2, '#6c7a89', D.ink, 1.2);
      kit.txt(ctx, S.ball, xb, AY - (Db * K) / 2 - 12, { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.8)' });
      kit.box(ctx, xe, AY - 190, 6, 380, '#f7f7f4', D.line, 1);
      kit.txt(ctx, S.scr, xe + 3, AY - 200, { size: 11, color: D.mute });
      // distance scale under the side view
      for (let v = 0; v <= 120; v += 5) { kit.line(ctx, X0 + v * K, AY + 196, X0 + v * K, AY + (v % 10 ? 200 : 204), D.line, 1); if (v % 20 === 0) kit.txt(ctx, String(v), X0 + v * K, AY + 212, { size: 9, color: D.mute }); }
      // the screen from the front, with a ruler from the centre
      const bx = FX - 150, by = FY - 195;
      kit.box(ctx, bx, by, 300, 390, '#fffbe6', D.line, 4);
      kit.txt(ctx, S.front, bx + 8, by + 13, { size: 11, align: 'left', color: D.mute });
      ctx.save(); ctx.beginPath(); ctx.rect(bx + 2, by + 2, 296, 386); ctx.clip();
      const rp = p(L) * KF, ru = Math.max(0, u(L)) * KF;
      if (rp > ru + 0.5) {
        const gr = ctx.createRadialGradient(FX, FY, ru, FX, FY, rp);
        gr.addColorStop(0, 'rgba(70,70,78,0.9)'); gr.addColorStop(1, 'rgba(170,170,176,0.75)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(FX, FY, rp, 0, Math.PI * 2); ctx.fill();
      }
      if (ru > 0) kit.circle(ctx, FX, FY, ru, 'rgba(35,35,42,0.95)', null);
      ctx.restore();
      kit.line(ctx, FX + 110, by + 12, FX + 110, by + 378, D.line, 1);
      for (let v = -36; v <= 36; v++) {
        const y = FY - v * KF, L2 = v % 10 === 0 ? 12 : v % 5 === 0 ? 8 : 4;
        kit.line(ctx, FX + 110, y, FX + 110 - L2, y, D.ink, 1);
        if (v % 10 === 0) kit.txt(ctx, String(Math.abs(v)), FX + 124, y, { size: 10, color: D.mute });
      }
      kit.line(ctx, FX, FY, FX + 110, FY, D.mute, 1, [3, 3]);
      if (a === 0) kit.txt(ctx, S.point, FX, by + 372, { size: 12, color: D.mute, bg: 'rgba(255,255,255,0.8)' });
      else if (u(L) <= 0) kit.txt(ctx, S.noU, FX, by + 372, { size: 12, color: D.red, bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, `${c.t('Нүктелік көзде', 'For a point source')}: ${c.n(pointShadow(Db, l, L), 1)} ${S.cm}`, 20, 18, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Экранның алдынан көрінісінде көлеңкелердің шеттерін сызғыштан оқыңыз.', 'Read the edges of the shadows on the ruler in the front view of the screen.'));
  },
});
