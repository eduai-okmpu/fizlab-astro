/** 8.7-11 Total internal reflection: light leaves a semicircular glass block through its flat face; refraction disappears at the critical angle. */
import * as kit from '../../kit';
import { BLOCKS, RAD, outAngle, critical, ratio, indexFromCritical } from './physics';
import { ray, laser, disc, reflectance } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың оптикалық тығыз ортадан (шыныдан) оптикалық тығыздығы аз ортаға (ауаға) өткендегі сынуын зерттеу, толық ішкі шағылу құбылысын бақылау және шекті бұрышты өлшеп, сыну көрсеткішін анықтау.',
    equipment: ['Жартыцилиндр шыны (және органикалық шыны) денелер', 'Жарық көзі (лазерлік көрсеткіш)', 'Бөліктерінің құны $1°$ оптикалық шайба', 'Жартыцилиндр ыдыстағы су'],
    theory: [
      'Жарық шыныдан ауаға өткенде перпендикулярдан алыстай сынады: сыну бұрышы $β$ түсу бұрышынан $α$ үлкен. Сыну заңы бұл жағдайда: $${"sin" α}/{"sin" β} = 1/n$$ мұндағы $n$ — шынының сыну көрсеткіші.',
      'Түсу бұрышы артқан сайын сынған сәуле әлсіреп, екі орта шекарасына жақындайды, ал шағылған сәуле жарығырақ болады. $β = 90°$ болатын түсу бұрышы шекті бұрыш $α_0$ деп аталады: $$"sin" α_0 = 1/n$$',
      '$α ≥ α_0$ болғанда сынған сәуле мүлде жоғалады, жарық түгелдей кері шағылады. Бұл толық ішкі шағылу. Оны оптикалық талшықтарда, призмалы дүрбілерде, жол белгілерінің шағылдырғыштарында қолданады.',
      'Жартыцилиндрдің дөңес бетіне центрге бағытталған сәуле радиус бойымен түседі, сондықтан онда сынбайды: сәуле тек жазық бетте сынады.',
    ],
    steps: [
      'Затты таңдаңыз. Лазерді тышқанмен немесе сырғытпамен жылжытып, түсу бұрышын $α$ орнатыңыз. Сәуле жартыцилиндрдің центріне бағытталған.',
      'Ауаға шыққан сынған сәуленің бұрышын $β$ ұлғайтқыш арқылы шайба шкаласынан оқып, енгізіңіз және кестеге жазыңыз. Бұрыштың бірнеше мәні үшін қайталаңыз.',
      'Түсу бұрышын баяу арттырып, сынған сәуленің жоғалатын сәтін табыңыз. Осы шекті бұрышты $α_0$ енгізіп, «Шекті бұрышты жазу» батырмасын басыңыз.',
      'Шекті бұрыштан сыну көрсеткішін $n = 1/{"sin" α_0}$ есептеңіз. Басқа заттар үшін тәжірибені қайталаңыз.',
    ],
    questions: [
      'Жарық шыныдан ауаға өткенде қай бұрыш үлкен: түсу бұрышы ма, сыну бұрышы ма?',
      'Түсу бұрышы артқанда сынған және шағылған сәулелердің жарықтығы қалай өзгереді?',
      'Қай заттың шекті бұрышы ең кіші? Неге?',
      'Жарық ауадан шыныға өткенде толық ішкі шағылу бола ма? Неге?',
    ],
  },
  en: {
    aim: 'To study the refraction of light going from an optically denser medium (glass) into a less dense one (air), to observe total internal reflection, and to find the refractive index by measuring the critical angle.',
    equipment: ['Semicircular blocks of glass (and acrylic)', 'A light source (laser pointer)', 'An optical disc with $1°$ divisions', 'Water in a semicircular dish'],
    theory: [
      'When light goes from glass into air it bends away from the normal: the angle of refraction $β$ is larger than the angle of incidence $α$. The law of refraction here reads $${"sin" α}/{"sin" β} = 1/n$$ where $n$ is the refractive index of the glass.',
      'As the angle of incidence grows, the refracted ray gets weaker and comes closer to the boundary, while the reflected ray gets brighter. The angle of incidence for which $β = 90°$ is the critical angle $α_0$: $$"sin" α_0 = 1/n$$',
      'For $α ≥ α_0$ the refracted ray disappears completely and all the light is reflected back. This is total internal reflection. It is used in optical fibres, prism binoculars and road reflectors.',
      'A ray aimed at the centre of the block enters the curved face along a radius, so it does not bend there: it bends only at the flat face.',
    ],
    steps: [
      'Choose the material. Set the angle of incidence $α$ by dragging the laser or with the slider. The ray is aimed at the centre of the block.',
      'Read the angle $β$ of the refracted ray in the air on the disc scale through the magnifier, enter it and record it. Repeat for several angles.',
      'Increase the angle of incidence slowly and find the moment the refracted ray disappears. Enter this critical angle $α_0$ and press "Record the critical angle".',
      'Work out the refractive index from the critical angle, $n = 1/{"sin" α_0}$. Repeat for the other materials.',
    ],
    questions: [
      'When light goes from glass into air, which angle is larger: the angle of incidence or the angle of refraction?',
      'How does the brightness of the refracted and reflected rays change as the angle of incidence grows?',
      'Which material has the smallest critical angle? Why?',
      'Can total internal reflection happen when light goes from air into glass? Why?',
    ],
  },
};

const W = 900, H = 460, CX = 290, CY = 190, R = 150, LD = R + 30;
const COLS = ['#2f6fdf', '#2b8a3e', '#0b7285', '#7a4fc2'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық шайбадағы жартыцилиндр шыны және оның центріне бағытталған лазер сәулесі', m: 'Зат', a: 'Түсу бұрышы α', b: 'Сыну бұрышы β (ауада)', a0: 'Шекті бұрыш α₀', recC: 'Шекті бұрышты жазу', air: 'Ауа', zoom: 'Ұлғайтқыш', tir: 'Толық ішкі шағылу!', need: 'Бұрышты енгізіңіз.', gone: 'Сынған сәуле жоқ: толық ішкі шағылу. Шекті бұрышты енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. β ≈ ${v}°.`, badC: (v: string) => `Қате. Шекті бұрыш ≈ ${v}°.`, okC: (n: string) => `Дұрыс! n = ${n}.`, col: { n: '№', m: 'Зат', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n = sin β / sin α', ch: 'Тексеру' }, chart: 'sin β-ның sin α-ға тәуелділігі' },
      { scene: 'A semicircular glass block on an optical disc and a laser ray aimed at its centre', m: 'Material', a: 'Angle of incidence α', b: 'Angle of refraction β (in air)', a0: 'Critical angle α₀', recC: 'Record the critical angle', air: 'Air', zoom: 'Magnifier', tir: 'Total internal reflection!', need: 'Enter the angle.', gone: 'There is no refracted ray: total internal reflection. Enter the critical angle.', ok: 'Correct!', bad: (v: string) => `Wrong. β ≈ ${v}°.`, badC: (v: string) => `Wrong. The critical angle is ≈ ${v}°.`, okC: (n: string) => `Correct! n = ${n}.`, col: { n: 'No.', m: 'Material', a: 'α, °', b: 'β, °', sa: 'sin α', sb: 'sin β', idx: 'n = sin β / sin α', ch: 'Check' }, chart: 'sin β against sin α' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, a = 25;
    const m = () => BLOCKS[mi];
    const beta = () => outAngle(a, m().n);
    const mS = c.select<string>({ label: S.m, options: BLOCKS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); bE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 0, max: 85, step: 0.5, value: a, digits: 1, onInput: (v) => { a = v; bE.clear(); } });
    const bE = c.entry({ label: S.b, unit: '°' });
    const cE = c.entry({ label: S.a0, unit: '°' });
    type Row = { m: number; a: number; b: number; ok: boolean };
    const add = (r: Row) => {
      table.add(r);
      series[r.m].points.push([Math.sin(r.a * RAD), Math.sin(r.b * RAD)]); series[r.m].points.sort((p, q) => p[0] - q[0]); chart.draw();
    };
    const recB = c.button(c.w.record, () => {
      const b = bE.read(), bt = beta();
      if (bt === null) { c.msg.say(S.gone); return; }
      if (b === null || a < 1) { c.msg.say(S.need); return; }
      const ok = Math.abs(b - bt) <= 0.5 + 1e-9;
      add({ m: mi, a, b, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(bt, 1)));
      c.result({ material: m().id, alpha: a, beta: b, ratio: Number(ratio(a, b).toFixed(3)) });
    }, 'pri');
    const recC = c.button(S.recC, () => {
      const a0 = cE.read();
      if (a0 === null || a0 <= 0 || a0 >= 90) { c.msg.say(S.need); return; }
      const ok = Math.abs(a0 - critical(m().n)) <= 0.5 + 1e-9;
      add({ m: mi, a: a0, b: 90, ok });
      c.msg.say(ok ? S.okC(c.n(indexFromCritical(a0), 2)) : S.badC(c.n(critical(m().n), 1)));
      c.result({ material: m().id, critical: a0, n: Number(indexFromCritical(a0).toFixed(3)) });
    });
    c.panel(c.group('', mS.el, aS.el), c.group('', bE.el, c.acts(recB)), c.group('', cE.el, c.acts(recC)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => BLOCKS[r.m][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.a, 1) },
      { head: S.col.b, cell: (r) => c.n(r.b, 1) },
      { head: S.col.sa, cell: (r) => c.n(Math.sin(r.a * RAD), 3) },
      { head: S.col.sb, cell: (r) => c.n(Math.sin(r.b * RAD), 3) },
      { head: S.col.idx, cell: (r) => c.n(1 / ratio(r.a, r.b), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'sin α', yLabel: 'sin β', x: [0, 0.8], y: [0, 1], legend: true });
    const series = BLOCKS.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));

    const laserPos = (): [number, number] => [CX - Math.sin(a * RAD) * LD, CY + Math.cos(a * RAD) * LD];
    drag(st, (x, y) => { const [lx, ly] = laserPos(), k = 25 / LD; return Math.hypot(x - lx + (CX - lx) * k, y - ly + (CY - ly) * k) < 40; }, (x, y) => {
      aS.set(kit.clamp(Math.round((Math.atan2(CX - x, y - CY) / RAD) * 2) / 2, 0, 85));
    });

    const scene = () => {
      const ar = a * RAD, b = beta(), Rf = reflectance(m().n, 1, ar);
      disc(ctx, CX, CY, R);
      ctx.fillStyle = m().tint; ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(CX - R + 20, CY); ctx.arc(CX, CY, R - 20, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.line(ctx, CX, CY - R - 14, CX, CY + R + 14, D.mute, 1, [6, 4]);
      const [lx, ly] = laserPos();
      ray(ctx, lx, ly, CX, CY);
      ray(ctx, CX, CY, CX + Math.sin(ar) * (R + 18), CY + Math.cos(ar) * (R + 18), { alpha: Math.max(0.15, Math.min(1, Rf * 2.5)) });
      if (b !== null) { const br = b * RAD; ray(ctx, CX, CY, CX + Math.sin(br) * (R + 18), CY - Math.cos(br) * (R + 18), { alpha: Math.max(0.12, 1 - Rf) }); }
      laser(ctx, lx, ly, Math.atan2(-Math.cos(ar), Math.sin(ar)));
    };

    c.loop(() => {
      st.begin();
      scene();
      kit.txt(ctx, S.air, CX - 60, CY - 40, { size: 13, color: D.mute });
      kit.txt(ctx, m()[c.lang], CX + 60, CY + R + 30, { size: 12, align: 'left', color: '#2c5d8f' });
      const b = beta(), q = (b ?? a) * RAD, s = b === null ? 1 : -1;
      const px = CX + Math.sin(q) * (R + 8), py = CY + s * Math.cos(q) * (R + 8);
      kit.inset(ctx, [px - 26, py - 18, 52, 36], [580, 24, 300, 200], scene, b === null ? `${S.zoom}: α` : `${S.zoom}: β`);
      kit.txt(ctx, `α = ${c.n(a, 1)}°`, 590, 262, { size: 16, align: 'left', weight: 600 });
      kit.txt(ctx, `n = ${c.n(m().n, 2)}`, 590, 290, { size: 14, align: 'left' });
      if (b === null) kit.txt(ctx, S.tir, 590, 324, { size: 16, align: 'left', weight: 700, color: D.red });
      else if (b > 80) kit.txt(ctx, c.t('Сынған сәуле бетке жақын…', 'The refracted ray is close to the surface…'), 590, 324, { size: 13, align: 'left', color: D.orange });
    });
    c.msg.say(c.t('Лазерді жылжытып, сынған сәуленің бұрышын оқыңыз; сосын ол жоғалатын бұрышты табыңыз.', 'Move the laser and read the angle of the refracted ray, then find the angle at which it disappears.'));
  },
});
