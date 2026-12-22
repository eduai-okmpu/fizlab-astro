/** 9.2A-1 Ways to measure force: calibrate a spring with known masses (F = kx), then measure unknown forces with it and with a spring balance. */
import * as kit from '../../kit';
import { BODIES, weightOf, extension, stiffness, fitStiffness, settle, within } from './physics';
import { mark } from '../_lib/D-mech';
import { zoomScale, panel } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Күшті өлшеудің практикалық тәсілдерін меңгеру: серіппені белгілі жүктермен градуирлеп, оның қатаңдығын табу және белгісіз күшті серіппенің созылуы бойынша және динамометрмен өлшеу.',
    equipment: ['Штатив', 'Серіппе (екі түрлі)', 'Миллиметрлік сызғыш', 'Массасы 100 г жүктер жиыны', 'Динамометр (0–5 Н, бөлік құны 0,1 Н)', 'Массалары белгісіз денелер'],
    theory: [
      'Күш — денелердің өзара әсерінің өлшемі, ол ньютонмен (Н) өлшенеді. Күшті оның әсерінен болатын деформация бойынша (серіппе, динамометр), денеге беретін үдеуі бойынша ($F = ma$) немесе белгілі күшпен теңестіру арқылы өлшеуге болады.',
      'Тыныштықтағы ілулі денеге серіппенің серпімділік күші мен ауырлық күші әсер етеді, олар тең: $$F_{серп} = mg$$ Массасы $100$ г жүктің салмағы $0,981$ Н.',
      'Гук заңы: серпімді деформация кезінде серпімділік күші созылуға пропорционал: $$F = kx, k = F/x$$ мұндағы $k$ — серіппенің қатаңдығы (Н/м). $F(x)$ графигі — координаталар басынан өтетін түзу, оның көлбеулігі $k$-ға тең.',
      'Градуирленген серіппемен белгісіз күшті созылу бойынша табуға болады: $F = kx$. Динамометр — шкаласы ньютонмен градуирленген дәл осындай серіппе.',
    ],
    steps: [
      'Серіппені таңдаңыз. Оған бір жүк іліңіз. Тербеліс басылғанша күтіңіз.',
      'Ұлғайтқыштан серіппе көрсеткішінің сызғыштағы орнын — созылуды $x$ (мм) оқыңыз. Динамометрдің көрсетуін $F$ (Н) оқыңыз. Енгізіп, кестеге жазыңыз.',
      '2, 3, 4 жүкпен қайталаңыз. Графиктен серіппенің қатаңдығын $k$ табыңыз.',
      'Массасы белгісіз денелерді іліп, олардың салмағын серіппе ($F = kx$) бойынша және динамометр бойынша анықтаңыз. Нәтижелерді салыстырыңыз. Екінші серіппемен қайталаңыз.',
    ],
    questions: [
      '$F(x)$ графигі неге координаталар басынан өтетін түзу болады? Екі серіппенің қайсысы қатаңырақ?',
      'Серіппе бойынша және динамометр бойынша анықталған күштер неге аздап өзгеше болуы мүмкін?',
      'Алманың массасын оның салмағы бойынша есептеңіз: $m = F/g$.',
      'Күшті өлшеудің тағы қандай тәсілдерін білесіз? Мысал келтіріңіз.',
    ],
  },
  en: {
    aim: 'To learn practical ways of measuring force: to calibrate a spring with known masses, find its stiffness, and measure an unknown force from the extension of the spring and with a spring balance.',
    equipment: ['A stand', 'Springs (two kinds)', 'A millimetre ruler', 'A set of 100 g masses', 'A spring balance (0–5 N, division 0.1 N)', 'Bodies of unknown mass'],
    theory: [
      'Force is the measure of how bodies act on each other; it is measured in newtons (N). A force can be measured by the deformation it causes (a spring, a spring balance), by the acceleration it gives a body ($F = ma$) or by balancing it with a known force.',
      'A body hanging at rest is acted on by the elastic force of the spring and by gravity, and they are equal: $$F_{el} = mg$$ The weight of a $100$ g mass is $0.981$ N.',
      'Hooke’s law: in elastic deformation the elastic force is proportional to the extension: $$F = kx, k = F/x$$ where $k$ is the stiffness of the spring (N/m). The graph of $F(x)$ is a straight line through the origin whose slope equals $k$.',
      'A calibrated spring gives an unknown force from its extension: $F = kx$. A spring balance is exactly such a spring with a scale marked in newtons.',
    ],
    steps: [
      'Choose a spring. Hang one mass on it. Wait until the oscillations die away.',
      'Read in the magnifier where the pointer of the spring is on the ruler: the extension $x$ (mm). Read the spring balance $F$ (N). Enter both and record.',
      'Repeat with 2, 3 and 4 masses. Find the stiffness $k$ of the spring from the graph.',
      'Hang the bodies of unknown mass and find their weight from the spring ($F = kx$) and with the spring balance. Compare the results. Repeat with the second spring.',
    ],
    questions: [
      'Why is the graph of $F(x)$ a straight line through the origin? Which of the two springs is stiffer?',
      'Why may the forces found with the spring and with the spring balance differ a little?',
      'Work out the mass of the apple from its weight: $m = F/g$.',
      'What other ways of measuring force do you know? Give an example.',
    ],
  },
};

const W = 900, H = 480, SXp = 170, Y0 = 120, PXMM = 2, RX = 222, DX = 640, DTOP = 66, DLEN = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген серіппе мен миллиметрлік сызғыш, оң жақта сол денені ұстап тұрған динамометр', body: 'Дене', spring: 'Серіппе', sp: ['1-серіппе', '2-серіппе (қатаңырақ)'], x: 'Созылу x', F: 'Динамометр F', mm: 'мм', N: 'Н', need: 'x пен F мәндерін енгізіңіз.', wait: 'Тербеліс басылғанша күтіңіз.', ok: 'Дұрыс оқылды!', bad: (x: string, F: string) => `Қате. x = ${x} мм, F = ${F} Н.`, zoomX: 'Сызғыш (ұлғайтылған)', zoomF: 'Динамометр (ұлғайтылған)', card: 'Тәжірибе', read: 'Көрсеткіштерді оқуға болады', col: { n: '№', b: 'Дене', s: 'Серіппе', x: 'x, мм', F: 'F, Н', k: 'k = F/x, Н/м', kx: 'F = k̄x, Н', ch: 'Тексеру' }, chart: 'Серпімділік күшінің созылуға тәуелділігі', start: 'Серіппеге жүк іліп, созылуды сызғыштан және күшті динамометрден оқыңыз.', none: '—' },
      { scene: 'A spring hanging from a stand next to a millimetre ruler; on the right a spring balance holding the same body', body: 'Body', spring: 'Spring', sp: ['Spring 1', 'Spring 2 (stiffer)'], x: 'Extension x', F: 'Spring balance F', mm: 'mm', N: 'N', need: 'Enter x and F.', wait: 'Wait until the oscillations die away.', ok: 'Read correctly!', bad: (x: string, F: string) => `Wrong. x = ${x} mm, F = ${F} N.`, zoomX: 'Ruler (magnified)', zoomF: 'Spring balance (magnified)', card: 'Experiment', read: 'Ready to read', col: { n: 'No.', b: 'Body', s: 'Spring', x: 'x, mm', F: 'F, N', k: 'k = F/x, N/m', kx: 'F = k̄x, N', ch: 'Check' }, chart: 'Elastic force against extension', start: 'Hang a mass on the spring, read the extension on the ruler and the force on the spring balance.', none: '—' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const K = [kit.rand(36, 44, 1), kit.rand(76, 84, 1)];
    let bi = 0, si = 0, t = 0;
    const F0 = () => weightOf(BODIES[bi].m), x0 = () => extension(F0(), K[si]) * 1000;
    const bS = c.select<string>({ label: S.body, options: BODIES.map((b, i) => ({ value: String(i), text: b[c.lang] })), value: '0', onChange: (v) => { bi = Number(v); t = 0; xE.clear(); fE.clear(); } });
    const sS = c.select<string>({ label: S.spring, options: S.sp.map((s, i) => ({ value: String(i), text: s })), value: '0', onChange: (v) => { si = Number(v); t = 0; xE.clear(); fE.clear(); } });
    const xE = c.entry({ label: S.x, unit: S.mm });
    const fE = c.entry({ label: S.F, unit: S.N });
    type Row = { body: number; s: number; x: number; F: number; ok: boolean };
    const kBar = (s: number) => fitStiffness(table.rows.filter((r) => r.s === s && BODIES[r.body].known).map((r) => [r.x / 1000, r.F]));
    const recB = c.button(c.w.record, () => {
      const x = xE.read(), F = fE.read();
      if (x === null || F === null || x <= 0) { c.msg.say(S.need); return; }
      if (t < 2.5) { c.msg.say(S.wait); return; }
      const ok = within(x, x0(), 1) && within(F, F0(), 0.1);
      table.add({ body: bi, s: si, x, F, ok });
      series[si].points.push([x, F]);
      const k = kBar(si); fits[si].points = k ? [[0, 0], [120, k * 0.12]] : [];
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(x0(), 1), c.n(F0(), 2)));
      c.result({ body: BODIES[bi].id, spring: si + 1, x, F, k: stiffness(F, x / 1000), correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', sS.el, bS.el), c.group('', xE.el, fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BODIES[r.body][c.lang] },
      { head: S.col.s, cell: (r) => String(r.s + 1) },
      { head: S.col.x, cell: (r) => c.n(r.x, 0) },
      { head: S.col.F, cell: (r) => c.n(r.F, 2) },
      { head: S.col.k, cell: (r) => c.n(stiffness(r.F, r.x / 1000), 1) },
      { head: S.col.kx, cell: (r) => (kBar(r.s) ? c.n(kBar(r.s) * r.x / 1000, 2) : S.none) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('x, мм', 'x, mm'), yLabel: c.t('F, Н', 'F, N'), x: [0, 120], y: [0, 5], legend: true });
    const fits = [chart.add({ name: '', color: '#9bb8ef', points: [], dash: [5, 4] }), chart.add({ name: '', color: '#f0b98a', points: [], dash: [5, 4] })];
    const series = [chart.add({ name: S.sp[0], color: '#2f6fdf', points: [], dots: true }), chart.add({ name: S.sp[1], color: D.orange, points: [], dots: true })];
    chart.draw();

    const body = (x: number, y: number) => {
      const b = BODIES[bi];
      if (b.known) { let yy = y; for (let i = 0; i < Math.round(b.m * 10); i++) yy = kit.weight(ctx, x, yy, c.t('100 г', '100 g'), 18, 34); return; }
      kit.line(ctx, x, y, x, y + 8, D.line, 1.6);
      if (b.id === 'apple') { kit.circle(ctx, x, y + 26, 18, '#e03131', '#a61e1e', 1.5); kit.line(ctx, x, y + 8, x + 3, y + 12, '#5c3d1e', 2); kit.circle(ctx, x - 6, y + 20, 4, 'rgba(255,255,255,0.5)', null); }
      else if (b.id === 'stone') { ctx.fillStyle = '#9a9a92'; ctx.strokeStyle = '#5f5f58'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - 22, y + 20); ctx.lineTo(x - 8, y + 8); ctx.lineTo(x + 18, y + 12); ctx.lineTo(x + 24, y + 34); ctx.lineTo(x + 2, y + 46); ctx.lineTo(x - 20, y + 38); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else kit.box(ctx, x - 26, y + 8, 52, 30, D.wood, D.woodDark, 2);
    };
    const ruler = () => {
      kit.box(ctx, RX - 4, Y0 - 12, 40, 330, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: RX - 4, y: Y0, from: 0, to: 150, px: PXMM, minor: 1, major: 10, vertical: true, down: true, side: 1, tick: 12, size: 10 });
    };

    c.view3d(() => ({ body: BODIES[bi], si, k: K[si], F0: F0(), x0: x0(), t }));
    c.loop((dt) => {
      t += dt;
      const x = settle(x0(), t), py = Y0 + x * PXMM, F = settle(F0(), t);
      st.begin();
      // stand
      kit.box(ctx, 50, 452, 220, 14, D.metal, D.metalDark, 3);
      kit.box(ctx, 82, 40, 10, 414, D.metal, D.metalDark, 2);
      kit.box(ctx, 82, 36, 110, 10, D.metal, D.metalDark, 2);
      // ruler and spring
      ruler();
      kit.txt(ctx, S.mm, RX + 46, Y0 - 6, { size: 10, color: D.mute, align: 'left' });
      kit.line(ctx, SXp, 46, SXp, 56, D.line, 2);
      kit.spring(ctx, SXp, 56, SXp, py - 6, 14, 16 - si * 2, si ? '#8a5a2b' : D.line);
      kit.line(ctx, SXp, py - 6, SXp, py, D.line, 2);
      kit.line(ctx, SXp, py, RX - 2, py, D.red, 2);
      body(SXp, py);
      zoomScale(ctx, [320, 64, 160, 380], { value: x, span: 50, minor: 1, major: 10, vertical: true, fmt: (v) => c.n(v, 0), unit: S.mm, label: S.zoomX, spot: [RX - 8, py - 15, 44, 30], min: 0, max: 150 });
      // spring balance
      const hook = kit.dynamometer(ctx, DX, DTOP, F, 5, { minor: 0.1, major: 1, len: DLEN, unit: S.N });
      kit.line(ctx, DX, 20, DX, DTOP - 22, D.metalDark, 2);
      kit.box(ctx, DX - 60, 12, 120, 10, D.metal, D.metalDark, 2);
      body(DX, hook - 4);
      const fy = DTOP + 16 + F * (DLEN / 5);
      zoomScale(ctx, [728, 64, 150, 226], { value: F, span: 1.3, minor: 0.1, major: 1, every: 0.5, vertical: true, fmt: (v) => c.n(v, 1), unit: S.N, label: S.zoomF, spot: [DX - 14, fy - 14, 40, 28], fill: '#fff', min: 0, max: 5 });
      // what hangs and on which spring
      const b = BODIES[bi];
      panel(ctx, 696, 306, 192, 140, S.card);
      kit.txt(ctx, S.sp[si], 708, 340, { size: 14, weight: 600, align: 'left', color: si ? '#8a5a2b' : D.ink });
      kit.txtWrap(ctx, `${S.body}: ${b[c.lang]}`, 708, 366, 172, { size: 13, align: 'left' });
      kit.txt(ctx, b.known ? `m = ${c.n(b.m * 1000, 0)} ${c.t('г', 'g')}` : 'm = ?', 708, 400, { size: 13, align: 'left', color: b.known ? D.ink : D.mute });
      kit.txtWrap(ctx, t < 2.5 ? S.wait : S.read, 708, 424, 172, { size: 12, align: 'left', color: t < 2.5 ? D.orange : D.green });
    });
    c.msg.say(S.start);
  },
});
