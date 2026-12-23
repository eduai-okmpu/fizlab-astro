/** 8.7-1 Refractive index of glass: a laser ray enters a semicircular glass block at the centre of an optical disc; β is read on the disc, n = sin α / sin β. */
import * as kit from '../../kit';
import { GLASSES, RAD, refraction, indexFrom, unknownN } from './physics';
import { ray, laser, disc, reflectance } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { angleArc, infoCard } from '../_lib/QA-G';
import { zoomAt, fitOrigin, withinHalf, mean } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың ауадан шыныға өткендегі сынуын зерттеу, түсу және сыну бұрыштарын өлшеп, шынының сыну көрсеткішін анықтау.',
    equipment: ['Жарық көзі (лазерлік көрсеткіш)', 'Жартыцилиндр пішінді шыны денелер (кронглас, органикалық шыны, флинтглас, белгісіз шыны)', 'Бөлік құны $1°$ оптикалық шайба', 'Қарындаш, қағаз парағы'],
    theory: [
      'Жарық бір мөлдір ортадан екіншісіне өткенде екі орта шекарасында бағытын өзгертеді. Бұл құбылыс жарықтың сынуы деп аталады. Бұрыштар шекараға жүргізілген перпендикулярдан өлшенеді: $α$ — түсу бұрышы, $β$ — сыну бұрышы.',
      'Сыну заңы: түскен сәуле, сынған сәуле және перпендикуляр бір жазықтықта жатады, ал бұрыштар синустарының қатынасы осы екі орта үшін тұрақты шама: $${"sin" α}/{"sin" β} = n$$ мұндағы $n$ — шынының ауаға қатысты сыну көрсеткіші. Ауадан шыныға өткенде $β < α$: сәуле перпендикулярға жақындайды.',
      'Сәуле жартыцилиндрдің жазық бетінің центріне түседі. Шыны ішінде ол радиус бойымен жүреді де, дөңес беттен сынбай шығады. Сондықтан $β$ бұрышын шайбаның шкаласынан тікелей оқуға болады.',
      'Анықтамалық мәндер: кронглас $n = 1{,}52$, органикалық шыны $n = 1{,}49$, флинтглас $n = 1{,}65$.',
    ],
    steps: [
      'Шыны түрін таңдаңыз. Жүгірткімен немесе лазерді тінтуірмен жылжытып, түсу бұрышын $α$ орнатыңыз.',
      'Шыныдан шыққан сәуле шайба шкаласын қиятын жерде сыну бұрышын $β$ ұлғайтқыш арқылы $1°$ дәлдікпен оқыңыз. Шкаладағы сандар перпендикулярдан бастап саналады.',
      '$β$ мәнін енгізіп, «Кестеге жазу» батырмасын басыңыз. Кестеде $"sin" α$, $"sin" β$ және $n = {"sin" α}/{"sin" β}$ есептеледі.',
      'Түсу бұрышын $20°$-тан $80°$-қа дейін өзгертіп, әр шыны үшін кемінде бес өлшеу жасаңыз. Графиктегі түзудің көлбеулігі $n$-ге тең.',
      '«Белгісіз шыны» үшін тәжірибені қайталап, оның сыну көрсеткішін анықтаңыз.',
    ],
    questions: [
      'Сіздің өлшеулеріңізде түсу бұрышы артқанда сыну бұрышы қалай өзгерді? $α$ мен $β$ бұрыштарының айырымы тұрақты ма, әлде $n$ тұрақты ма?',
      '$"sin" α$-ның $"sin" β$-ға тәуелділік графигі қандай болды? Түзудің көлбеулігінен табылған $n$ кестедегі орташа мәнге сәйкес келе ме?',
      'Белгісіз шынының сыну көрсеткіші неге тең болды? Ол қай шыныға жақын?',
      '$α = 0°$ болғанда сәуле неге сынбайды? $α$-ны қанша арттырсаңыз да, $β$ неге $90°$-қа жетпейді?',
    ],
  },
  en: {
    aim: 'To study how light bends when it passes from air into glass, to measure the angles of incidence and refraction, and to find the refractive index of the glass.',
    equipment: ['A light source (laser pointer)', 'Semicircular glass blocks (crown glass, acrylic, flint glass, an unknown glass)', 'An optical disc with $1°$ divisions', 'A pencil and a sheet of paper'],
    theory: [
      'When light passes from one transparent medium into another, it changes direction at the boundary. This is refraction. The angles are measured from the line perpendicular to the boundary (the normal): $α$ is the angle of incidence and $β$ the angle of refraction.',
      'The law of refraction: the incident ray, the refracted ray and the normal lie in one plane, and the ratio of the sines of the angles is constant for the two media: $${"sin" α}/{"sin" β} = n$$ where $n$ is the refractive index of the glass relative to air. Going from air into glass, $β < α$: the ray bends towards the normal.',
      'The ray falls on the centre of the flat face of the semicircular block. Inside the glass it runs along a radius and leaves the curved face without bending. So the angle $β$ can be read straight off the disc scale.',
      'Reference values: crown glass $n = 1.52$, acrylic $n = 1.49$, flint glass $n = 1.65$.',
    ],
    steps: [
      'Choose the glass. Set the angle of incidence $α$ with the slider or by dragging the laser.',
      'Read the angle of refraction $β$ to $1°$ through the magnifier, where the ray leaving the glass crosses the disc scale. The numbers on the scale are counted from the normal.',
      'Enter $β$ and press "Record in the table". The table works out $"sin" α$, $"sin" β$ and $n = {"sin" α}/{"sin" β}$.',
      'Change the angle of incidence from $20°$ to $80°$ and make at least five measurements for each glass. The slope of the line on the graph equals $n$.',
      'Repeat for the "Unknown glass" and find its refractive index.',
    ],
    questions: [
      'In your measurements, how did the angle of refraction change as the angle of incidence grew? Is the difference between $α$ and $β$ constant, or is $n$?',
      'What did the graph of $"sin" α$ against $"sin" β$ look like? Does the $n$ found from the slope of the line agree with the mean value in the table?',
      'What refractive index did you find for the unknown glass? Which glass is it closest to?',
      'Why does the ray not bend at $α = 0°$? Why does $β$ never reach $90°$, however large you make $α$?',
    ],
  },
};

const W = 900, H = 460, CX = 290, CY = 230, R = 150, RB = 126, LD = R + 18;
const COLS = ['#2f6fdf', '#2b8a3e', '#7a4fc2', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық шайбаның центріндегі жартыцилиндр шыныға түскен лазер сәулесі', glass: 'Шыны', a: 'Түсу бұрышы α', b: 'Сыну бұрышы β', air: 'Ауа', zoom: 'Ұлғайтқыш: шыныдан шыққан сәуле', need: 'Сыну бұрышын β енгізіңіз.', zero: 'α = 0° болғанда сәуле сынбайды. Үлкенірек бұрыш алыңыз.', ok: (n: string) => `Дұрыс! n = ${n}.`, bad: (v: string) => `Дәл емес. Шкала бойынша β ≈ ${v}°.`, card: 'Өлшеу', read: 'β — шкаладан оқыңыз', mean: (n: string, k: number) => `n (орташа) = ${n}, ${k} өлшеу`, none: 'Бұл шыны үшін өлшеу әлі жоқ', col: { n: '№', g: 'Шыны', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n', ch: 'Тексеру' }, chart: 'sin α-ның sin β-ға тәуелділігі (түзудің көлбеулігі — n)' },
      { scene: 'A laser ray falling on a semicircular glass block at the centre of an optical disc', glass: 'Glass', a: 'Angle of incidence α', b: 'Angle of refraction β', air: 'Air', zoom: 'Magnifier: the ray leaving the glass', need: 'Enter the angle of refraction β.', zero: 'At α = 0° the ray does not bend. Take a larger angle.', ok: (n: string) => `Correct! n = ${n}.`, bad: (v: string) => `Too far off. On the scale β ≈ ${v}°.`, card: 'Measurement', read: 'β: read it on the scale', mean: (n: string, k: number) => `n (mean) = ${n}, ${k} readings`, none: 'No readings for this glass yet', col: { n: 'No.', g: 'Glass', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n', ch: 'Check' }, chart: 'sin α against sin β (the slope of the line is n)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const nx = unknownN();
    let gi = 0, a = 40;
    const nOf = (i: number) => (GLASSES[i].id === 'x' ? nx : GLASSES[i].n);
    const beta = () => refraction(a, 1, nOf(gi)) ?? 0;
    const gS = c.select<string>({ label: S.glass, options: GLASSES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { gi = Number(v); bE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 0, max: 80, step: 1, value: a, onInput: (v) => { a = v; bE.clear(); } });
    const bE = c.entry({ label: S.b, unit: '°' });
    type Row = { g: number; a: number; b: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const b = bE.read();
      if (b === null) { c.msg.say(S.need); return; }
      if (a < 1 || b <= 0) { c.msg.say(S.zero); return; }
      const ok = withinHalf(b, beta(), 1);
      table.add({ g: gi, a, b, ok });
      dots[gi].points.push([Math.sin(b * RAD), Math.sin(a * RAD)]); dots[gi].points.sort((p, q) => p[0] - q[0]);
      const k = fitOrigin(dots[gi].points);
      lines[gi].points = k ? [[0, 0], [Math.min(0.8, 1 / k), Math.min(1, 0.8 * k)]] : [];
      chart.draw();
      c.msg.say(ok ? S.ok(c.n(indexFrom(a, b), 2)) : S.bad(c.n(beta(), 1)));
      c.result({ glass: GLASSES[gi].id, alpha: a, beta: b, n: Number(indexFrom(a, b).toFixed(3)) });
    }, 'pri');
    c.panel(c.group('', gS.el, aS.el), c.group('', bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GLASSES[r.g][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.b, cell: (r) => c.n(r.b, 0) },
      { head: S.col.sa, cell: (r) => c.n(Math.sin(r.a * RAD), 3) },
      { head: S.col.sb, cell: (r) => c.n(Math.sin(r.b * RAD), 3) },
      { head: S.col.idx, cell: (r) => c.n(indexFrom(r.a, r.b), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'sin β', yLabel: 'sin α', x: [0, 0.8], y: [0, 1], legend: true });
    const dots = GLASSES.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));
    const lines = GLASSES.map((_, i) => chart.add({ name: '', color: COLS[i], points: [], dash: [6, 4] }));

    const laserPos = (): [number, number] => [CX - Math.sin(a * RAD) * LD, CY - Math.cos(a * RAD) * LD];
    drag(st, (x, y) => { const [lx, ly] = laserPos(); return Math.hypot(x - lx, y - ly) < 40 && y < CY; }, (x, y) => {
      aS.set(kit.clamp(Math.round(Math.atan2(CX - x, CY - y) / RAD), 0, 80));
    });

    const scene = (zk = 1) => {
      const b = beta() * RAD, ar = a * RAD, w = zk > 1 ? 1.2 : 2.2;
      disc(ctx, CX, CY, R);
      // the semicircular block: flat face along the diameter, through the centre
      ctx.fillStyle = GLASSES[gi].tint; ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(CX - RB, CY); ctx.arc(CX, CY, RB, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.line(ctx, CX - R - 14, CY, CX + R + 14, CY, D.mute, 1, [3, 3]);
      kit.line(ctx, CX, CY - R - 14, CX, CY + R + 14, D.mute, 1, [6, 4]);
      const [lx, ly] = laserPos();
      ray(ctx, lx, ly, CX, CY, { w });
      const k = Math.max(0.12, Math.min(1, reflectance(1, nOf(gi), ar) * 3));
      ray(ctx, CX, CY, CX + Math.sin(ar) * (R + 4), CY - Math.cos(ar) * (R + 4), { alpha: k, w: 1.6 });
      ray(ctx, CX, CY, CX + Math.sin(b) * (R + 34), CY + Math.cos(b) * (R + 34), { w });
      laser(ctx, lx, ly, Math.atan2(Math.cos(ar), Math.sin(ar)));
    };

    c.view3d(() => ({ g: GLASSES[gi], a, b: beta() }));
    c.loop(() => {
      st.begin();
      scene();
      const b = beta() * RAD;
      if (a >= 3) {
        angleArc(ctx, CX, CY, 44, -Math.PI / 2 - a * RAD, -Math.PI / 2, 'α', D.violet);
        angleArc(ctx, CX, CY, 52, Math.PI / 2 - b, Math.PI / 2, 'β', D.green);
      }
      kit.txt(ctx, S.air, 36, CY - 60, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, GLASSES[gi][c.lang], 30, H - 22, { size: 13, align: 'left', color: '#2c5d8f' });
      zoomAt(ctx, CX + Math.sin(b) * (R + 6), CY + Math.cos(b) * (R + 6), 3, [586, 30, 296, 206], scene, S.zoom);
      const pts = dots[gi].points;
      const nm = mean(table.rows.filter((r) => r.g === gi).map((r) => indexFrom(r.a, r.b)));
      infoCard(ctx, 586, 266, 296, [
        [`α = ${c.n(a, 0)}°`, D.violet, true],
        [S.read, D.green],
        [pts.length ? S.mean(c.n(nm, 2), pts.length) : S.none, D.mute],
      ], { title: `${S.card}: ${GLASSES[gi][c.lang]}`, size: 14, gap: 26 });
    });
    c.msg.say(c.t('Түсу бұрышын орнатып, шыныдан шыққан сәуленің бұрышын ұлғайтқыштан оқыңыз.', 'Set the angle of incidence and read the angle of the ray leaving the glass through the magnifier.'));
  },
});
