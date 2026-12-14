/** 8.7-1 Refractive index of glass: a laser ray enters a glass plate on a protractor disc; read β, compute n = sin α / sin β. */
import * as kit from '../../kit';
import { GLASSES, RAD, refraction, indexFrom, shift } from './physics';
import { ray, laser, disc, reflectance } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың ауадан шыныға өткендегі сынуын зерттеу, түсу және сыну бұрыштарын өлшеп, шынының сыну көрсеткішін анықтау.',
    equipment: ['Жарық көзі (лазерлік көрсеткіш)', 'Жазық параллель шыны пластина', 'Бөліктерінің құны $1°$ транспортир (оптикалық шайба)', 'Қарындаш, қағаз парағы'],
    theory: [
      'Жарық бір мөлдір ортадан екіншісіне өткенде екі орта шекарасында бағытын өзгертеді. Бұл құбылыс жарықтың сынуы деп аталады. Бұрыштар шекараға жүргізілген перпендикулярдан (нормальдан) өлшенеді.',
      'Сыну заңы: түскен сәуле, сынған сәуле және перпендикуляр бір жазықтықта жатады, ал бұрыштар синустарының қатынасы осы екі орта үшін тұрақты шама: $${"sin" α}/{"sin" β} = n$$ мұндағы $n$ — шынының ауаға қатысты сыну көрсеткіші.',
      'Ауадан шыныға өткенде $β < α$: сәуле перпендикулярға жақындайды. Пластинадан шыққан сәуле түскен сәулеге параллель, бірақ бүйірге ығысады.',
    ],
    steps: [
      'Шыны түрін таңдаңыз. Сырғытпамен немесе лазерді тышқанмен жылжытып, түсу бұрышын $α$ орнатыңыз.',
      'Шыны ішіндегі сәуленің жалғасы (үзік сызық) транспортир шкаласын қиятын жерден сыну бұрышын $β$ ұлғайтқыш арқылы оқыңыз.',
      'Оқыған $β$ мәнін енгізіп, «Кестеге жазу» батырмасын басыңыз. Кестеде $"sin" α$, $"sin" β$ және $n = {"sin" α}/{"sin" β}$ есептеледі.',
      'Түсу бұрышын $20°$–$80°$ аралығында өзгертіп, кемінде бес өлшеу жасаңыз. $n$ мәндерінің орташасын табыңыз.',
      '«Белгісіз шыны» үшін тәжірибені қайталап, оның сыну көрсеткішін анықтаңыз.',
    ],
    questions: [
      'Түсу бұрышы артқанда сыну бұрышы қалай өзгереді? Олардың қатынасы тұрақты ма?',
      '$"sin" α$-ның $"sin" β$-ға тәуелділік графигі қандай? Оның көлбеулігі нені көрсетеді?',
      'Белгісіз шынының сыну көрсеткіші неге тең? Ол кестедегі қай шыныға жақын?',
      'Пластинадан шыққан сәуле неге түскен сәулеге параллель болады?',
    ],
  },
  en: {
    aim: 'To study how light bends when it passes from air into glass, to measure the angles of incidence and refraction, and to find the refractive index of the glass.',
    equipment: ['A light source (laser pointer)', 'A glass plate with parallel faces', 'A protractor (optical disc) with $1°$ divisions', 'A pencil and a sheet of paper'],
    theory: [
      'When light passes from one transparent medium into another, it changes direction at the boundary. This is refraction. The angles are measured from the line perpendicular to the boundary (the normal).',
      'The law of refraction: the incident ray, the refracted ray and the normal lie in one plane, and the ratio of the sines of the angles is constant for the two media: $${"sin" α}/{"sin" β} = n$$ where $n$ is the refractive index of the glass relative to air.',
      'Going from air into glass, $β < α$: the ray bends towards the normal. The ray leaving the plate is parallel to the incident ray but shifted sideways.',
    ],
    steps: [
      'Choose the glass. Set the angle of incidence $α$ with the slider or by dragging the laser.',
      'Read the angle of refraction $β$ through the magnifier, where the extension of the ray in the glass (dashed line) crosses the protractor scale.',
      'Enter $β$ and press "Record in the table". The table works out $"sin" α$, $"sin" β$ and $n = {"sin" α}/{"sin" β}$.',
      'Change the angle of incidence between $20°$ and $80°$ and make at least five measurements. Find the mean value of $n$.',
      'Repeat for the "Unknown glass" and find its refractive index.',
    ],
    questions: [
      'How does the angle of refraction change as the angle of incidence grows? Is their ratio constant?',
      'What does the graph of $"sin" α$ against $"sin" β$ look like? What does its slope tell you?',
      'What is the refractive index of the unknown glass? Which glass in the list is it closest to?',
      'Why is the ray that leaves the plate parallel to the incident ray?',
    ],
  },
};

const W = 900, H = 460, CX = 290, CY = 232, R = 140, T = 120, LD = R + 30;
const COLS = ['#2f6fdf', '#2b8a3e', '#7a4fc2', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Транспортир үстіндегі шыны пластинаға түскен лазер сәулесі', glass: 'Шыны', a: 'Түсу бұрышы α', b: 'Сыну бұрышы β', air: 'Ауа', zoom: 'Ұлғайтқыш: β', need: 'Сыну бұрышын β енгізіңіз.', zero: 'α = 0° болғанда сәуле сынбайды. Үлкенірек бұрыш алыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. β ≈ ${v}°.`, shift: 'Сәуленің ығысуы', mm: 'мм', thick: 'Пластина қалыңдығы 24 мм', col: { n: '№', g: 'Шыны', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n', ch: 'Тексеру' }, chart: 'sin α-ның sin β-ға тәуелділігі' },
      { scene: 'A laser ray falling on a glass plate that lies on a protractor', glass: 'Glass', a: 'Angle of incidence α', b: 'Angle of refraction β', air: 'Air', zoom: 'Magnifier: β', need: 'Enter the angle of refraction β.', zero: 'At α = 0° the ray does not bend. Take a larger angle.', ok: 'Correct!', bad: (v: string) => `Wrong. β ≈ ${v}°.`, shift: 'Sideways shift of the ray', mm: 'mm', thick: 'Plate thickness 24 mm', col: { n: 'No.', g: 'Glass', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n', ch: 'Check' }, chart: 'sin α against sin β' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let gi = 0, a = 40;
    const g = () => GLASSES[gi];
    const beta = () => refraction(a, 1, g().n) ?? 0;
    const gS = c.select<string>({ label: S.glass, options: GLASSES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { gi = Number(v); bE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 0, max: 80, step: 1, value: a, onInput: (v) => { a = v; bE.clear(); } });
    const bE = c.entry({ label: S.b, unit: '°' });
    type Row = { g: number; a: number; b: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const b = bE.read();
      if (b === null) { c.msg.say(S.need); return; }
      if (a < 1 || b <= 0) { c.msg.say(S.zero); return; }
      const ok = Math.abs(b - beta()) <= 0.5 + 1e-6;
      table.add({ g: gi, a, b, ok });
      series[gi].points.push([Math.sin(b * RAD), Math.sin(a * RAD)]); series[gi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(beta(), 1)));
      c.result({ glass: g().id, alpha: a, beta: b, n: Number(indexFrom(a, b).toFixed(3)) });
    }, 'pri');
    c.panel(c.group('', gS.el, aS.el), c.group('', bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GLASSES[r.g][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.b, cell: (r) => c.n(r.b, 1) },
      { head: S.col.sa, cell: (r) => c.n(Math.sin(r.a * RAD), 3) },
      { head: S.col.sb, cell: (r) => c.n(Math.sin(r.b * RAD), 3) },
      { head: S.col.idx, cell: (r) => c.n(indexFrom(r.a, r.b), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'sin β', yLabel: 'sin α', x: [0, 0.8], y: [0, 1], legend: true });
    const series = GLASSES.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));

    const laserPos = (): [number, number] => [CX - Math.sin(a * RAD) * LD, CY - Math.cos(a * RAD) * LD];
    drag(st, (x, y) => { const [lx, ly] = laserPos(), k = 25 / LD; return Math.hypot(x - lx + (CX - lx) * k, y - ly + (CY - ly) * k) < 40; }, (x, y) => {
      aS.set(kit.clamp(Math.round(Math.atan2(CX - x, CY - y) / RAD), 0, 80));
    });

    const scene = () => {
      const b = beta() * RAD, ar = a * RAD;
      disc(ctx, CX, CY, R);
      ctx.fillStyle = g().tint; ctx.fillRect(40, CY, 500, T);
      ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.6; ctx.strokeRect(40, CY, 500, T);
      kit.line(ctx, CX, CY - R - 14, CX, CY + R + 14, D.mute, 1, [6, 4]);
      const [lx, ly] = laserPos();
      ray(ctx, lx, ly, CX, CY);
      const k = Math.max(0.15, reflectance(1, g().n, ar) * 3);
      ray(ctx, CX, CY, CX + Math.sin(ar) * (R + 10), CY - Math.cos(ar) * (R + 10), { alpha: Math.min(1, k), w: 1.6 });
      const ex = CX + Math.tan(b) * T, ey = CY + T;
      ray(ctx, CX, CY, ex, ey);
      const L = R + 14;
      if (T / Math.cos(b) < L) kit.line(ctx, ex, ey, CX + Math.sin(b) * L, CY + Math.cos(b) * L, '#555', 1.2, [4, 3]);
      const tl = (H - ey) / Math.cos(ar);
      ray(ctx, ex, ey, ex + Math.sin(ar) * tl, ey + Math.cos(ar) * tl);
      laser(ctx, lx, ly, Math.atan2(Math.cos(ar), Math.sin(ar)));
    };

    c.loop(() => {
      st.begin();
      scene();
      kit.txt(ctx, S.air, 60, CY - 16, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, g()[c.lang], 44, CY + T + 16, { size: 12, align: 'left', color: '#2c5d8f', bg: 'rgba(255,255,255,0.7)' });
      const b = beta() * RAD, px = CX + Math.sin(b) * (R + 8), py = CY + Math.cos(b) * (R + 8);
      kit.inset(ctx, [px - 26, py - 18, 52, 36], [580, 24, 300, 208], scene, S.zoom);
      kit.txt(ctx, `α = ${c.n(a, 0)}°`, 590, 268, { size: 16, align: 'left', weight: 600 });
      kit.txt(ctx, `n = ${g().id === 'x' ? '?' : c.n(g().n, 2)}`, 590, 298, { size: 15, align: 'left' });
      kit.txt(ctx, S.thick, 590, 330, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `${S.shift}: ${c.n(shift(24, a, g().n), 1)} ${S.mm}`, 590, 352, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Түсу бұрышын орнатып, шыны ішіндегі сәуленің бұрышын ұлғайтқыштан оқыңыз.', 'Set the angle of incidence and read the angle of the ray in the glass through the magnifier.'));
  },
});
