/** 8.7-10 The law of reflection: a laser ray on a plane mirror at the centre of an optical disc; read the angle of reflection; turn the mirror. */
import * as kit from '../../kit';
import { RAD, reflectionAngle } from './physics';
import { ray, laser, disc, mirror } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { angleArc, infoCard } from '../_lib/QA-G';
import { zoomAt, withinHalf, linFit } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың шағылу заңын тексеру: шағылу бұрышының түсу бұрышына тәуелділігін зерттеу және айнаны бұрғанда шағылған сәуленің қалай бұрылатынын анықтау.',
    equipment: ['Жарық көзі (лазерлік көрсеткіш)', 'Жазық айна', 'Бөліктерінің құны $1°$ оптикалық шайба (транспортир)'],
    theory: [
      'Жарық екі орта шекарасына түскенде оның бір бөлігі кері қайтады: бұл жарықтың шағылуы. Түсу бұрышы $α$ — түскен сәуле мен айнаға түсу нүктесінде жүргізілген перпендикуляр арасындағы бұрыш, шағылу бұрышы $β$ — шағылған сәуле мен осы перпендикуляр арасындағы бұрыш.',
      'Шағылу заңы: түскен сәуле, шағылған сәуле және перпендикуляр бір жазықтықта жатады; шағылу бұрышы түсу бұрышына тең: $$β = α$$ Түскен және шағылған сәулелердің арасындағы бұрыш $2α$.',
      'Айнаны $δ$ бұрышқа бұрса, перпендикуляр да $δ$-ға бұрылады, ал шағылған сәуле $2δ$ бұрышқа бұрылады.',
    ],
    steps: [
      'Айнаның бұрылу бұрышын $δ = 0$ етіп қойыңыз. Жүгірткімен немесе лазерді тінтуірмен жылжытып, түсу бұрышын $α$ орнатыңыз.',
      'Шағылған сәуле шайба шкаласын қиятын жерден шағылу бұрышын $β$ ұлғайтқыш арқылы $1°$ дәлдікпен оқып, енгізіңіз және кестеге жазыңыз.',
      'Түсу бұрышын $10°$-тан $80°$-қа дейін өзгертіп, кемінде бес өлшеу жасаңыз. $β(α)$ графигін салыңыз.',
      'Түсу бұрышын өзгертпей, айнаны $δ$ бұрышқа бұрыңыз (қызыл үзік сызық — айнаның жаңа перпендикуляры). Шайбаның шкаласы бойынша (нөлден бастап) шағылған сәуленің бұрышын оқып, кестеге жазыңыз. Кестедегі $β - α$ бағаны сәуленің неше градусқа бұрылғанын көрсетеді. Әртүрлі $δ$ үшін қайталаңыз.',
    ],
    questions: [
      'Сіздің өлшеулеріңізде шағылу бұрышы түсу бұрышына тең болды ма? $δ = 0$ кезіндегі графиктің көлбеулігі неге тең?',
      'Түсу бұрышы $0°$ болғанда жарық қалай шағылады?',
      'Кестедегі $β - α$ мәндерін $δ$-мен салыстырыңыз. Айнаны $δ$ бұрышқа бұрғанда шағылған сәуле неге $2δ$-ға бұрылады?',
      'Шағылу заңы қайда қолданылады (перископ, фара, күн электр станциясы)?',
    ],
  },
  en: {
    aim: 'To test the law of reflection: to find how the angle of reflection depends on the angle of incidence, and how the reflected ray turns when the mirror is turned.',
    equipment: ['A light source (laser pointer)', 'A plane mirror', 'An optical disc (protractor) with $1°$ divisions'],
    theory: [
      'When light meets the boundary between two media, part of it comes back: this is reflection. The angle of incidence $α$ is between the incident ray and the line perpendicular to the mirror at the point of incidence (the normal); the angle of reflection $β$ is between the reflected ray and the normal.',
      'The law of reflection: the incident ray, the reflected ray and the normal lie in one plane; the angle of reflection equals the angle of incidence: $$β = α$$ The angle between the incident and reflected rays is $2α$.',
      'If the mirror turns through an angle $δ$, the normal also turns through $δ$, and the reflected ray turns through $2δ$.',
    ],
    steps: [
      'Set the turn of the mirror to $δ = 0$. Set the angle of incidence $α$ with the slider or by dragging the laser.',
      'Read the angle of reflection $β$ to $1°$ through the magnifier where the reflected ray crosses the scale of the disc. Enter it and record it.',
      'Change the angle of incidence from $10°$ to $80°$ and make at least five measurements. Plot $β(α)$.',
      'Keep the angle of incidence and turn the mirror by $δ$ (the red dashed line is the new normal of the mirror). Read the angle of the reflected ray on the disc scale (from the zero) and record it. The column $β - α$ in the table shows how many degrees the ray turned. Repeat for different $δ$.',
    ],
    questions: [
      'In your measurements, was the angle of reflection equal to the angle of incidence? What is the slope of the graph for $δ = 0$?',
      'How is light reflected when the angle of incidence is $0°$?',
      'Compare the values of $β - α$ in your table with $δ$. Why does the reflected ray turn through $2δ$ when the mirror turns through $δ$?',
      'Where is the law of reflection used (periscope, headlamp, solar power station)?',
    ],
  },
};

const W = 900, H = 460, CX = 290, CY = 262, R = 160, LD = R + 30;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Оптикалық шайба центріндегі жазық айнаға түскен лазер сәулесі', a: 'Түсу бұрышы α (шайба бойынша)', dl: 'Айнаның бұрылуы δ', b: 'Шағылған сәуленің бұрышы β', zoom: 'Ұлғайтқыш: шағылған сәуле', card: 'Өлшеу', read: 'β — шкаладан оқыңыз (нөлден бастап)', need: 'Бұрышты β енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Дәл емес. Шкала бойынша β ≈ ${v}°.`, normal: 'айнаның перпендикуляры', col: { n: '№', a: 'α, °', d: 'δ, °', b: 'β, °', ba: 'β − α, °', ch: 'Тексеру' }, chart: 'Шағылған сәуле бұрышының түсу бұрышына тәуелділігі', s0: 'δ = 0°', s1: 'δ ≠ 0°' },
      { scene: 'A laser ray falling on a plane mirror at the centre of an optical disc', a: 'Angle of incidence α (on the disc)', dl: 'Turn of the mirror δ', b: 'Angle of the reflected ray β', zoom: 'Magnifier: the reflected ray', card: 'Measurement', read: 'β: read it on the scale (from the zero)', need: 'Enter the angle β.', ok: 'Correct!', bad: (v: string) => `Too far off. On the scale β ≈ ${v}°.`, normal: 'normal to the mirror', col: { n: 'No.', a: 'α, °', d: 'δ, °', b: 'β, °', ba: 'β − α, °', ch: 'Check' }, chart: 'Angle of the reflected ray against the angle of incidence', s0: 'δ = 0°', s1: 'δ ≠ 0°' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let a = 30, dl = 0;
    /** Angle of the reflected ray from the disc's zero line: the mirror's normal is turned by δ. */
    const beta = () => dl + reflectionAngle(a + dl);
    const aS = c.slider({ label: S.a, unit: '°', min: 0, max: 80, step: 1, value: a, onInput: (v) => { a = Math.min(v, 88 - 2 * dl); if (a !== v) aS.set(a, true); bE.clear(); } });
    const dS = c.slider({ label: S.dl, unit: '°', min: 0, max: 10, step: 1, value: 0, onInput: (v) => { dl = v; if (a > 88 - 2 * dl) aS.set(88 - 2 * dl); bE.clear(); } });
    const bE = c.entry({ label: S.b, unit: '°' });
    type Row = { a: number; d: number; b: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const b = bE.read();
      if (b === null) { c.msg.say(S.need); return; }
      const ok = withinHalf(b, beta(), 1);
      table.add({ a, d: dl, b, ok });
      (dl === 0 ? s0 : s1).points.push([a, b]); s0.points.sort((p, q) => p[0] - q[0]);
      const fit = s0.points.length > 1 ? linFit(s0.points) : null; f0.points = fit ? [[0, fit[0]], [90, fit[0] + 90 * fit[1]]] : []; chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(beta(), 0)));
      c.result({ alpha: a, delta: dl, beta: b });
    }, 'pri');
    c.panel(c.group('', aS.el, dS.el), c.group('', bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.d, cell: (r) => c.n(r.d, 0) },
      { head: S.col.b, cell: (r) => c.n(r.b, 0) },
      { head: S.col.ba, cell: (r) => c.n(r.b - r.a, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'α, °', yLabel: 'β, °', x: [0, 90], y: [0, 90], legend: true });
    const f0 = chart.add({ name: '', color: D.ac, points: [], dash: [6, 4] });
    const s0 = chart.add({ name: S.s0, color: D.ac, points: [], dots: true });
    const s1 = chart.add({ name: S.s1, color: D.orange, points: [], dots: true });

    const laserPos = (): [number, number] => [CX - Math.sin(a * RAD) * LD, CY - Math.cos(a * RAD) * LD];
    drag(st, (x, y) => { const [lx, ly] = laserPos(), k = 25 / LD; return Math.hypot(x - lx + (CX - lx) * k, y - ly + (CY - ly) * k) < 40; }, (x, y) => {
      aS.set(kit.clamp(Math.round(Math.atan2(CX - x, CY - y) / RAD), 0, 80));
    });

    const scene = (zk = 1) => {
      const ar = a * RAD, br = beta() * RAD, dr = dl * RAD, w = zk > 1 ? 1.2 : 2.2;
      disc(ctx, CX, CY, R);
      const L = R + 14, mx = Math.cos(dr) * L, my = Math.sin(dr) * L;
      ctx.fillStyle = 'rgba(200,210,222,0.55)'; ctx.beginPath(); ctx.moveTo(CX - mx, CY - my); ctx.lineTo(CX + mx, CY + my); ctx.lineTo(CX + mx - Math.sin(dr) * 16, CY + my + Math.cos(dr) * 16); ctx.lineTo(CX - mx - Math.sin(dr) * 16, CY - my + Math.cos(dr) * 16); ctx.closePath(); ctx.fill();
      mirror(ctx, CX - mx, CY - my, CX + mx, CY + my, -1);
      if (dl) kit.line(ctx, CX, CY, CX + Math.sin(dr) * (R + 14), CY - Math.cos(dr) * (R + 14), D.red, 1.2, [4, 3]);
      const [lx, ly] = laserPos();
      ray(ctx, lx, ly, CX, CY, { w });
      ray(ctx, CX, CY, CX + Math.sin(br) * (R + 20), CY - Math.cos(br) * (R + 20), { w });
      laser(ctx, lx, ly, Math.atan2(Math.cos(ar), Math.sin(ar)));
    };

    c.view3d(() => ({ a, dl, b: beta() }));
    c.loop(() => {
      st.begin();
      scene();
      const br = beta() * RAD, px = CX + Math.sin(br) * (R + 8), py = CY - Math.cos(br) * (R + 8);
      if (dl) kit.txt(ctx, S.normal, CX + Math.sin(dl * RAD) * (R + 30), CY - Math.cos(dl * RAD) * (R + 30) - 4, { size: 11, color: D.red, bg: 'rgba(255,255,255,0.8)' });
      if (!dl && a >= 3) { angleArc(ctx, CX, CY, 46, -Math.PI / 2 - a * RAD, -Math.PI / 2, 'α', D.violet); angleArc(ctx, CX, CY, 46, -Math.PI / 2, -Math.PI / 2 + br, 'β', D.green); }
      zoomAt(ctx, px, py, 3, [586, 30, 296, 206], scene, S.zoom);
      infoCard(ctx, 586, 266, 296, [[`α = ${c.n(a, 0)}°`, D.violet, true], [`δ = ${c.n(dl, 0)}°`, dl ? D.red : D.ink], [S.read, D.green]], { title: S.card, size: 14, gap: 26 });
    });
    c.msg.say(c.t('Түсу бұрышын орнатып, шағылған сәуленің бұрышын ұлғайтқыштан оқыңыз.', 'Set the angle of incidence and read the angle of the reflected ray through the magnifier.'));
  },
});
