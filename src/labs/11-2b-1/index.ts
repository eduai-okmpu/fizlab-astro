/** 11.2B-1 Refractive index of a glass plate: pins mark the ray, a circle about the entry point, n = AE/CD read with a ruler. */
import * as kit from '../../kit';
import { PLATES, RAD, refractAngle, segments, indexFrom, randomN } from './physics';
import { ray } from '../_lib/C-optics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың шыныда сынуын зерттеу және жазық-параллель шыны пластинканың сыну көрсеткішін анықтау.',
    equipment: ['Жазық-параллель шыны пластинкалар', 'Жарық көзі немесе түйреуіштер (4 дана)', 'Ақ қағаз, циркуль', 'Миллиметрлік сызғыш'],
    theory: [
      'Жарық ауадан шыныға өткенде сынады. Сыну заңы: $${"sin" α}/{"sin" β} = n$$ мұндағы $α$ — түсу бұрышы, $β$ — сыну бұрышы, $n$ — шынының ауаға қатысты сыну көрсеткіші.',
      'Бұрыштарды өлшемей-ақ $n$-ді табуға болады. Сәуленің шыныға кіру нүктесі $B$-да перпендикуляр тұрғызып, центрі $B$ нүктесінде, радиусы $R$ шеңбер сызамыз. Ол түскен сәулені $A$ нүктесінде, сынған сәулені $C$ нүктесінде қияды. $A$ мен $C$-дан перпендикулярға $AE$ және $CD$ кесінділерін түсіреміз.',
      'Онда $"sin" α = {AE}/R$, $"sin" β = {CD}/R$, сондықтан $$n = {AE}/{CD}$$',
      'Пластинкадан шыққан сәуле түскен сәулеге параллель, бірақ бүйірге ығысқан.',
    ],
    steps: [
      'Пластинканы таңдап, сәуленің түсу бұрышын орнатыңыз. Түйреуіштер түскен және шыққан сәулелерді белгілейді.',
      'Ұлғайтқыштардағы сызғыштар бойынша $AE$ және $CD$ кесінділерінің ұзындығын миллиметрмен оқыңыз.',
      'Екі мәнді енгізіп, кестеге жазыңыз. Кестеде $n = AE/CD$ есептеледі.',
      'Түсу бұрышын өзгертіп, кемінде 3 рет өлшеңіз. $n$-нің орташа мәнін табыңыз. Белгісіз пластинканың сыну көрсеткішін анықтаңыз.',
    ],
    questions: [
      'Түсу бұрышы өзгергенде $AE/CD$ қатынасы өзгере ме? Неге?',
      'Пластинкадан шыққан сәуле неге түскен сәулеге параллель?',
      'Қай өлшеу дәлірек: үлкен түсу бұрышында ма, кіші бұрышта ма? Неге?',
      'Өлшеудің салыстырмалы қателігін бағалаңыз, егер сызғыштың бөлік құны $1$ мм болса.',
    ],
  },
  en: {
    aim: 'To study the refraction of light in glass and find the refractive index of a glass plate with parallel faces.',
    equipment: ['Glass plates with parallel faces', 'A light source or pins (4 of them)', 'White paper, a pair of compasses', 'A millimetre ruler'],
    theory: [
      'Light bends when it goes from air into glass. The law of refraction is $${"sin" α}/{"sin" β} = n$$ where $α$ is the angle of incidence, $β$ the angle of refraction and $n$ the refractive index of the glass relative to air.',
      'The index can be found without measuring angles. At the point $B$ where the ray enters the glass draw the normal and a circle of radius $R$ centred at $B$. It cuts the incident ray at $A$ and the refracted ray at $C$. Drop perpendiculars $AE$ and $CD$ from $A$ and $C$ to the normal.',
      'Then $"sin" α = {AE}/R$ and $"sin" β = {CD}/R$, so $$n = {AE}/{CD}$$',
      'The ray leaving the plate is parallel to the incident ray but shifted sideways.',
    ],
    steps: [
      'Choose a plate and set the angle of incidence. The pins mark the incident and the emerging rays.',
      'Read the lengths of $AE$ and $CD$ in millimetres on the rulers in the magnifiers.',
      'Enter both lengths and record them. The table works out $n = AE/CD$.',
      'Change the angle of incidence and measure at least 3 times. Find the mean $n$. Find the refractive index of the unknown plate.',
    ],
    questions: [
      'Does the ratio $AE/CD$ change when the angle of incidence changes? Why?',
      'Why is the ray leaving the plate parallel to the incident ray?',
      'Which measurement is more precise, at a large or at a small angle of incidence? Why?',
      'Estimate the relative error of the measurement if the ruler’s division is $1$ mm.',
    ],
  },
};

const W = 900, H = 460, BX = 420, BY = 210, PX = 3, R = 40, TH = 50, PL = 160, PR = 600;
const COLS = ['#1c7ed6', '#7048e8', '#0b7285', '#e8590c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қағаздағы шыны пластинка, сәуле жолы, түйреуіштер, шеңбер және AE, CD кесінділері', pl: 'Пластинка', a: 'Түсу бұрышы', AE: 'AE кесіндісі', CD: 'CD кесіндісі', need: 'AE және CD ұзындықтарын миллиметрмен жазыңыз.', ok: (n: string) => `Дұрыс! n = ${n}.`, bad: (a: string, b: string) => `Алшақ. AE ≈ ${a} мм, CD ≈ ${b} мм.`, zoom: 'Ұлғайтқыш', air: 'ауа', col: { n: '№', p: 'Пластинка', AE: 'AE, мм', CD: 'CD, мм', idx: 'n = AE/CD', ch: 'Тексеру' }, chart: 'AE-нің CD-ға тәуелділігі (көлбеулігі n)' },
      { scene: 'A glass plate on paper, the path of the ray, pins, a circle and the segments AE and CD', pl: 'Plate', a: 'Angle of incidence', AE: 'Segment AE', CD: 'Segment CD', need: 'Enter the lengths AE and CD in millimetres.', ok: (n: string) => `Correct! n = ${n}.`, bad: (a: string, b: string) => `Too far off. AE ≈ ${a} mm, CD ≈ ${b} mm.`, zoom: 'Magnifier', air: 'air', col: { n: 'No.', p: 'Plate', AE: 'AE, mm', CD: 'CD, mm', idx: 'n = AE/CD', ch: 'Check' }, chart: 'AE against CD (the slope is n)' },
    );
    const mm = c.t('мм', 'mm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const hiddenN = randomN();
    let pi = 0, a = 45;
    const n = () => PLATES[pi].n || hiddenN;
    const pS = c.select<string>({ label: S.pl, options: PLATES.map((q, i) => ({ value: String(i), text: q.n ? `${q[c.lang]}` : `${q[c.lang]} (n = ?)` })), value: '0', onChange: (v) => { pi = Number(v); aeE.clear(); cdE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 20, max: 75, step: 1, value: a, digits: 0, onInput: (v) => { a = v; aeE.clear(); cdE.clear(); } });
    const aeE = c.entry({ label: S.AE, unit: mm });
    const cdE = c.entry({ label: S.CD, unit: mm });
    type Row = { pi: number; AE: number; CD: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const AE = aeE.read(), CD = cdE.read(), sg = segments(a, n(), R);
      if (AE === null || CD === null || AE <= 0 || CD <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(AE - sg.AE) <= 0.5 + 1e-9 + kit.slack(sg.AE) && Math.abs(CD - sg.CD) <= 0.5 + 1e-9 + kit.slack(sg.CD);
      table.add({ pi, AE, CD, ok });
      series[pi].points.push([CD, AE]); series[pi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(indexFrom(AE, CD), 2)) : S.bad(c.n(sg.AE, 1), c.n(sg.CD, 1)));
      c.result({ plate: PLATES[pi].id, AE_mm: AE, CD_mm: CD, n: Number(indexFrom(AE, CD).toFixed(3)) });
    }, 'pri');
    c.panel(c.group('', pS.el, aS.el), c.group('', aeE.el, cdE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLATES[r.pi][c.lang] },
      { head: S.col.AE, cell: (r) => c.n(r.AE, 1) },
      { head: S.col.CD, cell: (r) => c.n(r.CD, 1) },
      { head: S.col.idx, cell: (r) => c.n(indexFrom(r.AE, r.CD), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('CD, мм', 'CD, mm'), yLabel: c.t('AE, мм', 'AE, mm'), x: [0, 30], y: [0, 40], legend: true });
    const series = PLATES.map((q, i) => chart.add({ name: q[c.lang], color: COLS[i], points: [], dots: true }));

    /** A ruler along a horizontal segment from (x0, y): `dir` = −1 numbers grow to the left, `up` puts it above the line. */
    const segRuler = (x0: number, y: number, dir: 1 | -1, up: boolean) => {
      const y0 = up ? y - 24 : y + 2, edge = up ? y - 2 : y + 2;
      const xs = [x0, x0 + dir * 46 * PX].sort((p, q) => p - q);
      kit.box(ctx, xs[0] - 4, y0, xs[1] - xs[0] + 8, 22, 'rgba(243,227,185,0.92)', D.woodDark, 2);
      ctx.strokeStyle = D.ink;
      for (let v = 0; v <= 45; v++) {
        const X = x0 + dir * v * PX, L = v % 10 === 0 ? 9 : v % 5 === 0 ? 6 : 3.5;
        ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(X, edge); ctx.lineTo(X, edge + (up ? -L : L)); ctx.stroke();
        if (v % 10 === 0) kit.txt(ctx, String(v), X, up ? y - 17 : y + 17, { size: 5 });
      }
    };

    const scene = () => {
      const b = refractAngle(a, n()), sa = Math.sin(a * RAD), ca = Math.cos(a * RAD), sb = Math.sin(b * RAD), cb = Math.cos(b * RAD);
      const r = R * PX, Ax = BX - r * sa, Ay = BY - r * ca, Cx = BX + r * sb, Cy = BY + r * cb;
      const ex = BX + TH * PX * Math.tan(b * RAD), ey = BY + TH * PX;
      // graph paper
      ctx.fillStyle = '#fdfdfb'; ctx.fillRect(10, 10, 620, H - 20);
      ctx.strokeStyle = 'rgba(120,170,200,0.18)'; ctx.lineWidth = 1;
      for (let x = 10; x <= 630; x += 15) { ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x, H - 10); ctx.stroke(); }
      for (let y = 10; y <= H - 10; y += 15) { ctx.beginPath(); ctx.moveTo(10, y); ctx.lineTo(630, y); ctx.stroke(); }
      // the plate
      kit.box(ctx, PL, BY, PR - PL, TH * PX, PLATES[pi].tint, '#4b7fb8', 2);
      kit.txt(ctx, PLATES[pi][c.lang], PL + 10, BY + TH * PX - 14, { size: 12, align: 'left', color: '#2c5d8f' });
      kit.txt(ctx, S.air, PL + 10, BY - 14, { size: 12, align: 'left', color: D.mute });
      // normal and circle
      kit.line(ctx, BX, BY - r - 30, BX, BY + r + 30, D.mute, 1, [6, 4]);
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(BX, BY, r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      // rays
      const far = 420;
      ray(ctx, BX - far * sa, BY - far * ca, BX, BY);
      ray(ctx, BX, BY, ex, ey);
      const out = Math.min(200, (625 - ex) / sa, (446 - ey) / ca);
      ray(ctx, ex, ey, ex + out * sa, ey + out * ca);
      for (const [x, y] of [[BX - 150 * sa, BY - 150 * ca], [BX - 230 * sa, BY - 230 * ca], [ex + 30 * sa, ey + 30 * ca], [ex + 70 * sa, ey + 70 * ca]]) if (y > 14 && y < H - 14 && x > 14 && x < 625) kit.circle(ctx, x, y, 4, '#2b2f36', '#fff', 1);
      // the segments and their rulers
      kit.line(ctx, Ax, Ay, BX, Ay, D.green, 2); kit.line(ctx, Cx, Cy, BX, Cy, D.green, 2);
      segRuler(BX, Ay, -1, true); segRuler(BX, Cy, 1, false);
      for (const [x, y, s, dx, dy] of [[Ax, Ay, 'A', -10, 12], [BX, Ay, 'E', 10, 10], [BX, BY, 'B', -12, 10], [Cx, Cy, 'C', 10, -12], [BX, Cy, 'D', -12, -10]] as [number, number, string, number, number][]) {
        kit.circle(ctx, x, y, 1.3, D.ink, null); kit.txt(ctx, s, x + dx, y + dy, { size: 12, weight: 700 });
      }
      return { Ax, Ay, Cx, Cy };
    };

    c.view3d(() => ({ a, n: n(), R }));
    c.loop(() => {
      st.begin();
      const p = scene();
      kit.inset(ctx, [p.Ax - 25, p.Ay - 28, 50, 34], [645, 24, 235, 160], () => scene(), `${S.zoom}: AE`);
      kit.inset(ctx, [p.Cx - 25, p.Cy - 6, 50, 34], [645, 206, 235, 160], () => scene(), `${S.zoom}: CD`);
      kit.txt(ctx, `R = ${R} ${mm}`, 650, 392, { size: 13, align: 'left' });
      kit.txt(ctx, `α = ${a}°`, 650, 416, { size: 13, align: 'left' });
      kit.txt(ctx, 'n = AE / CD', 650, 440, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Ұлғайтқыштағы сызғыштар бойынша AE мен CD кесінділерін миллиметрмен оқыңыз.', 'Read the segments AE and CD in millimetres on the rulers in the magnifiers.'));
  },
});
