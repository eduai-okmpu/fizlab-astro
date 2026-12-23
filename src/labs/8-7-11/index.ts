/** 8.7-11 Total internal reflection: light leaves a semicircular block through its flat face; β is read on an optical disc, and the refracted ray disappears at the critical angle, sin α₀ = 1/n. */
import * as kit from '../../kit';
import { BLOCKS, RAD, outAngle, critical, ratio, indexFromCritical, unknownBlock } from './physics';
import { ray, laser, disc, reflectance } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { angleArc, infoCard } from '../_lib/QA-G';
import { zoomAt, fitOrigin, withinHalf } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың оптикалық тығыз ортадан (шыныдан) оптикалық тығыздығы аз ортаға (ауаға) өткендегі сынуын зерттеу, толық ішкі шағылу құбылысын бақылау және шекті бұрышты өлшеп, сыну көрсеткішін анықтау.',
    equipment: ['Жартыцилиндр пішінді шыны, органикалық шыны, флинтглас денелер және белгісіз мөлдір зат', 'Жартыцилиндр ыдыстағы су', 'Жарық көзі (лазерлік көрсеткіш)', 'Бөлік құны $1°$ оптикалық шайба'],
    theory: [
      'Жарық шыныдан ауаға өткенде перпендикулярдан алыстай сынады: сыну бұрышы $β$ түсу бұрышынан $α$ үлкен. Сыну заңы бұл жағдайда: $${"sin" β}/{"sin" α} = n$$ мұндағы $n$ — заттың сыну көрсеткіші.',
      'Түсу бұрышы артқан сайын сынған сәуле әлсіреп, екі орта шекарасына жақындайды, ал шағылған сәуле жарығырақ болады. $β = 90°$ болатын түсу бұрышы шекті бұрыш $α_0$ деп аталады: $$"sin" α_0 = 1/n$$',
      '$α ≥ α_0$ болғанда сынған сәуле мүлде жоғалады, жарық түгелдей кері шағылады. Бұл толық ішкі шағылу. Оны оптикалық талшықтарда, призмалы дүрбілерде, жол белгілерінің шағылдырғыштарында қолданады.',
      'Жартыцилиндрдің дөңес бетіне центрге бағытталған сәуле радиус бойымен түседі, сондықтан онда сынбайды: сәуле тек жазық бетте сынады.',
    ],
    steps: [
      'Затты таңдаңыз. Лазерді тінтуірмен немесе жүгірткімен жылжытып, түсу бұрышын $α$ орнатыңыз. Сәуле жартыцилиндрдің центріне бағытталған.',
      'Ауаға шыққан сынған сәуленің бұрышын $β$ ұлғайтқыш арқылы шайба шкаласынан $1°$ дәлдікпен оқып, енгізіңіз және кестеге жазыңыз. $α$-ның бес-алты мәні үшін қайталаңыз.',
      'Түсу бұрышын баяу арттырып, сынған сәуленің жоғалатын сәтін табыңыз. Осы шекті бұрышты $α_0$ енгізіп, «Шекті бұрышты жазу» батырмасын басыңыз. Кестеде $n = 1/{"sin" α_0}$ есептеледі.',
      'Басқа заттар үшін тәжірибені қайталаңыз. Белгісіз заттың сыну көрсеткішін екі тәсілмен табыңыз: графиктің көлбеулігінен және шекті бұрыштан.',
    ],
    questions: [
      'Сіздің өлшеулеріңізде қай бұрыш үлкен болды: түсу бұрышы ма, сыну бұрышы ма? Түсу бұрышы артқанда сынған және шағылған сәулелердің жарықтығы қалай өзгерді?',
      'Графиктің көлбеулігінен және шекті бұрыштан табылған $n$ мәндері сәйкес келді ме?',
      'Сіз өлшеген заттардың қайсысының шекті бұрышы ең кіші болды? Бұл оның сыну көрсеткішімен қалай байланысты?',
      'Жарық ауадан шыныға өткенде толық ішкі шағылу бола ма? Неге?',
    ],
  },
  en: {
    aim: 'To study the refraction of light going from an optically denser medium (glass) into a less dense one (air), to observe total internal reflection, and to find the refractive index by measuring the critical angle.',
    equipment: ['Semicircular blocks of glass, acrylic and flint glass and of an unknown transparent material', 'Water in a semicircular dish', 'A light source (laser pointer)', 'An optical disc with $1°$ divisions'],
    theory: [
      'When light goes from glass into air it bends away from the normal: the angle of refraction $β$ is larger than the angle of incidence $α$. The law of refraction here reads $${"sin" β}/{"sin" α} = n$$ where $n$ is the refractive index of the material.',
      'As the angle of incidence grows, the refracted ray gets weaker and comes closer to the boundary, while the reflected ray gets brighter. The angle of incidence for which $β = 90°$ is the critical angle $α_0$: $$"sin" α_0 = 1/n$$',
      'For $α ≥ α_0$ the refracted ray disappears completely and all the light is reflected back. This is total internal reflection. It is used in optical fibres, prism binoculars and road reflectors.',
      'A ray aimed at the centre of the block enters the curved face along a radius, so it does not bend there: it bends only at the flat face.',
    ],
    steps: [
      'Choose the material. Set the angle of incidence $α$ by dragging the laser or with the slider. The ray is aimed at the centre of the block.',
      'Read the angle $β$ of the refracted ray in the air to $1°$ on the disc scale through the magnifier, enter it and record it. Repeat for five or six values of $α$.',
      'Increase the angle of incidence slowly and find the moment the refracted ray disappears. Enter this critical angle $α_0$ and press "Record the critical angle". The table works out $n = 1/{"sin" α_0}$.',
      'Repeat for the other materials. Find the refractive index of the unknown material in two ways: from the slope of the graph and from the critical angle.',
    ],
    questions: [
      'In your measurements, which angle was larger: the angle of incidence or the angle of refraction? How did the brightness of the refracted and reflected rays change as the angle of incidence grew?',
      'Did the values of $n$ from the slope of the graph and from the critical angle agree?',
      'Which of the materials you measured had the smallest critical angle? How is this related to its refractive index?',
      'Can total internal reflection happen when light goes from air into glass? Why?',
    ],
  },
};

const W = 900, H = 460, CX = 290, CY = 214, R = 150, RB = 128, LD = R + 18;
const COLS = ['#2f6fdf', '#2b8a3e', '#0b7285', '#7a4fc2', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық шайбадағы жартыцилиндр зат және оның центріне бағытталған лазер сәулесі', m: 'Зат', a: 'Түсу бұрышы α', b: 'Сыну бұрышы β (ауада)', a0: 'Шекті бұрыш α₀', recC: 'Шекті бұрышты жазу', air: 'Ауа', zoomB: 'Ұлғайтқыш: ауаға шыққан сәуле', zoomA: 'Ұлғайтқыш: түскен сәуле', tir: 'Толық ішкі шағылу', near: 'Сынған сәуле бетке жақын', read: 'β — шкаладан оқыңыз', card: 'Өлшеу', mean: (n: string, k: number) => `графиктен n = ${n} (${k} өлшеу)`, none: 'Бұл зат үшін өлшеу әлі жоқ', need: 'Бұрышты енгізіңіз.', gone: 'Сынған сәуле жоқ: толық ішкі шағылу. Шекті бұрышты енгізіңіз.', ok: (n: string) => `Дұрыс! sin β / sin α = ${n}.`, bad: (v: string) => `Дәл емес. Шкала бойынша β ≈ ${v}°.`, badC: (v: string) => `Дәл емес. Шекті бұрыш ≈ ${v}°.`, okC: (n: string) => `Дұрыс! n = ${n}.`, col: { n: '№', m: 'Зат', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n', ch: 'Тексеру' }, chart: 'sin β-ның sin α-ға тәуелділігі (түзудің көлбеулігі — n)' },
      { scene: 'A semicircular block on an optical disc and a laser ray aimed at its centre', m: 'Material', a: 'Angle of incidence α', b: 'Angle of refraction β (in air)', a0: 'Critical angle α₀', recC: 'Record the critical angle', air: 'Air', zoomB: 'Magnifier: the ray leaving into the air', zoomA: 'Magnifier: the incident ray', tir: 'Total internal reflection', near: 'The refracted ray is close to the surface', read: 'β: read it on the scale', card: 'Measurement', mean: (n: string, k: number) => `from the graph n = ${n} (${k} readings)`, none: 'No readings for this material yet', need: 'Enter the angle.', gone: 'There is no refracted ray: total internal reflection. Enter the critical angle.', ok: (n: string) => `Correct! sin β / sin α = ${n}.`, bad: (v: string) => `Too far off. On the scale β ≈ ${v}°.`, badC: (v: string) => `Too far off. The critical angle is ≈ ${v}°.`, okC: (n: string) => `Correct! n = ${n}.`, col: { n: 'No.', m: 'Material', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n', ch: 'Check' }, chart: 'sin β against sin α (the slope of the line is n)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const nx = unknownBlock();
    let mi = 0, a = 25;
    const nOf = (i: number) => (BLOCKS[i].id === 'x' ? nx : BLOCKS[i].n);
    const beta = () => outAngle(a, nOf(mi));
    const mS = c.select<string>({ label: S.m, options: BLOCKS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); bE.clear(); cE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 0, max: 85, step: 0.5, value: a, digits: 1, onInput: (v) => { a = v; bE.clear(); } });
    const bE = c.entry({ label: S.b, unit: '°' });
    const cE = c.entry({ label: S.a0, unit: '°' });
    type Row = { m: number; a: number; b: number; ok: boolean };
    const add = (r: Row) => {
      table.add(r);
      if (r.b < 90) {
        dots[r.m].points.push([Math.sin(r.a * RAD), Math.sin(r.b * RAD)]); dots[r.m].points.sort((p, q) => p[0] - q[0]);
        const k = fitOrigin(dots[r.m].points); lines[r.m].points = k ? [[0, 0], [Math.min(0.8, 1 / k), Math.min(1, 0.8 * k)]] : [];
      }
      chart.draw();
    };
    const recB = c.button(c.w.record, () => {
      const b = bE.read(), bt = beta();
      if (bt === null) { c.msg.say(S.gone); return; }
      if (b === null || a < 1) { c.msg.say(S.need); return; }
      const ok = withinHalf(b, bt, 1);
      add({ m: mi, a, b, ok });
      c.msg.say(ok ? S.ok(c.n(1 / ratio(a, b), 2)) : S.bad(c.n(bt, 1)));
      c.result({ material: BLOCKS[mi].id, alpha: a, beta: b, n: Number((1 / ratio(a, b)).toFixed(3)) });
    }, 'pri');
    const recC = c.button(S.recC, () => {
      const a0 = cE.read();
      if (a0 === null || a0 <= 0 || a0 >= 90) { c.msg.say(S.need); return; }
      const ok = withinHalf(a0, critical(nOf(mi)), 1);
      add({ m: mi, a: a0, b: 90, ok });
      c.msg.say(ok ? S.okC(c.n(indexFromCritical(a0), 2)) : S.badC(c.n(critical(nOf(mi)), 1)));
      c.result({ material: BLOCKS[mi].id, critical: a0, n: Number(indexFromCritical(a0).toFixed(3)) });
    });
    c.panel(c.group('', mS.el, aS.el), c.group('', bE.el, c.acts(recB)), c.group('', cE.el, c.acts(recC)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => BLOCKS[r.m][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.a, 1) },
      { head: S.col.b, cell: (r) => c.n(r.b, 0) },
      { head: S.col.sa, cell: (r) => c.n(Math.sin(r.a * RAD), 3) },
      { head: S.col.sb, cell: (r) => c.n(Math.sin(r.b * RAD), 3) },
      { head: S.col.idx, cell: (r) => c.n(1 / ratio(r.a, r.b), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'sin α', yLabel: 'sin β', x: [0, 0.8], y: [0, 1], legend: true });
    const dots = BLOCKS.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));
    const lines = BLOCKS.map((_, i) => chart.add({ name: '', color: COLS[i], points: [], dash: [6, 4] }));

    const laserPos = (): [number, number] => [CX - Math.sin(a * RAD) * LD, CY + Math.cos(a * RAD) * LD];
    drag(st, (x, y) => { const [lx, ly] = laserPos(); return Math.hypot(x - lx, y - ly) < 40 && y > CY; }, (x, y) => {
      aS.set(kit.clamp(Math.round((Math.atan2(CX - x, y - CY) / RAD) * 2) / 2, 0, 85));
    });

    const scene = (zk = 1) => {
      const ar = a * RAD, b = beta(), Rf = reflectance(nOf(mi), 1, ar), w = zk > 1 ? 1.2 : 2.2;
      disc(ctx, CX, CY, R);
      ctx.fillStyle = BLOCKS[mi].tint; ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(CX - RB, CY); ctx.arc(CX, CY, RB, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.line(ctx, CX, CY - R - 14, CX, CY + R + 14, D.mute, 1, [6, 4]);
      const [lx, ly] = laserPos();
      ray(ctx, lx, ly, CX, CY, { w });
      ray(ctx, CX, CY, CX + Math.sin(ar) * (R + 18), CY + Math.cos(ar) * (R + 18), { alpha: Math.max(0.15, Math.min(1, Rf * 2.5)), w });
      if (b !== null) { const br = b * RAD; ray(ctx, CX, CY, CX + Math.sin(br) * (R + 30), CY - Math.cos(br) * (R + 30), { alpha: Math.max(0.15, 1 - Rf), w }); }
      laser(ctx, lx, ly, Math.atan2(-Math.cos(ar), Math.sin(ar)));
    };

    c.view3d(() => ({ g: BLOCKS[mi], a, b: beta(), n: nOf(mi) }));
    c.loop(() => {
      st.begin();
      scene();
      const b = beta();
      if (a >= 3) {
        angleArc(ctx, CX, CY, 44, Math.PI / 2, Math.PI / 2 + a * RAD, 'α', D.violet);
        if (b !== null) angleArc(ctx, CX, CY, 52, -Math.PI / 2, -Math.PI / 2 + b * RAD, 'β', D.green);
      }
      kit.txt(ctx, S.air, CX - 96, CY - 30, { size: 13, color: D.mute, bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, BLOCKS[mi][c.lang], 30, H - 18, { size: 13, align: 'left', color: '#2c5d8f' });
      if (b !== null) zoomAt(ctx, CX + Math.sin(b * RAD) * (R + 6), CY - Math.cos(b * RAD) * (R + 6), 3, [586, 30, 296, 206], scene, S.zoomB);
      else zoomAt(ctx, CX - Math.sin(a * RAD) * (R + 6), CY + Math.cos(a * RAD) * (R + 6), 3, [586, 30, 296, 206], scene, S.zoomA);
      const pts = dots[mi].points, k = fitOrigin(pts);
      infoCard(ctx, 586, 266, 296, [
        [`α = ${c.n(a, 1)}°`, D.violet, true],
        b === null ? [S.tir, D.red, true] : b > 80 ? [S.near, D.orange] : [S.read, D.green],
        [pts.length && k ? S.mean(c.n(k, 2), pts.length) : S.none, D.mute],
      ], { title: `${S.card}: ${BLOCKS[mi][c.lang]}`, size: 14, gap: 26 });
    });
    c.msg.say(c.t('Лазерді жылжытып, сынған сәуленің бұрышын оқыңыз; сосын ол жоғалатын бұрышты табыңыз.', 'Move the laser and read the angle of the refracted ray, then find the angle at which it disappears.'));
  },
});
