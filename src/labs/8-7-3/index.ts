/** 8.7-3 A simple periscope: two plane mirrors send light from a flag over a wall to the eye; the angle of the outgoing ray is measured with a protractor as one mirror is tilted (δ = 2Δφ). */
import * as kit from '../../kit';
import { RAD, trace, deviation, elevation, type Seg } from './physics';
import { ray, mirror } from '../_lib/C-optics';
import { infoCard } from '../_lib/QA-G';
import { zoomAt, frame, withinHalf, fitOrigin } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі жазық айнадан жасалған қарапайым перископтағы сәулелер жолын зерттеу: айналар қалай орналасқанда кескін көзге түсетінін анықтау және айнаны бұрғанда шыққан сәуленің қанша бұрышқа бұрылатынын өлшеу.',
    equipment: ['Екі жазық айна (немесе айна тақташалар)', 'Ұзын картон қорап немесе түтік', 'Транспортир, қайшы, скотч', 'Алыстағы зат (жалау)'],
    theory: [
      'Біртекті ортада жарық түзу сызық бойымен таралады, сондықтан қабырғаның арғы жағындағы жалауды тікелей көре алмаймыз. Перископта екі айна жарықты екі рет бұрады.',
      'Жазық айнада шағылу заңы орындалады: шағылу бұрышы түсу бұрышына тең, $β = α$. Горизонтқа $45°$ бұрышпен қойылған айна горизонталь сәулені $90°$-қа бұрады.',
      'Перископта айналар бір-біріне параллель, горизонтқа $45°$ бұрышпен орнатылады. Сонда шыққан сәуле кірген сәулеге параллель болады да, жалау көздің дәл алдында тура (төңкерілмеген) көрінеді.',
      'Айналардың көлбеулігі $φ_1$ және $φ_2$ әр түрлі болса, шыққан сәуле горизонтқа $δ$ бұрышпен шығады: $$δ = 2(φ_1 - φ_2)$$ Айнаны $Δφ$ бұрышқа бұрғанда шағылған сәуле $2Δφ$ бұрышқа бұрылады.',
    ],
    steps: [
      'Екі айнаны да $45°$ етіп қойыңыз. Жалаудан келген сәулелердің көзге горизонталь түскенін және «Бақылаушы көретіні» терезесінде жалаудың тура көрінетінін тексеріңіз.',
      'Жоғарғы айнаның көлбеулігін $φ_1$ өзгертіңіз. Шыққан сәуле горизонтқа қандай бұрыш $δ$ жасайды? Оны төменгі айнаның жанындағы транспортирден ұлғайтқыш арқылы $1°$ дәлдікпен оқыңыз.',
      'Оқыған $δ$ мәнін (жоғары не төмен екеніне қарамай) енгізіп, кестеге жазыңыз. Кестеде $Δφ = |φ_1 - φ_2|$ және $2Δφ$ есептеледі.',
      'Айналардың әр түрлі көлбеуліктерінде (төменгі айнаны да өзгертіп) кемінде алты өлшеу жасаңыз. Графиктен $δ$-ның $Δφ$-ға тәуелділігін анықтаңыз. Нағыз перископты картон қораптан жасап көріңіз.',
    ],
    questions: [
      'Айналар параллель болғанда сіз өлшеген $δ$ неге тең болды? Бұл жағдайда жалау қалай көрінді?',
      'Графиктегі нүктелер қандай сызық бойында жатыр? Түзудің көлбеулігі неге тең және ол шағылу заңымен қалай түсіндіріледі?',
      'Жоғарғы айнаны $5°$-қа бұрғанда «Бақылаушы көретіні» терезесіндегі көрініс қалай өзгерді? Неге?',
      'Перископтағы кескін тура ма, әлде төңкерілген бе? Перископ қай жерлерде қолданылады?',
    ],
  },
  en: {
    aim: 'To study the path of rays in a simple periscope made of two plane mirrors: to find how the mirrors must be placed for the image to reach the eye, and to measure how far the outgoing ray turns when a mirror is tilted.',
    equipment: ['Two plane mirrors (or mirror tiles)', 'A long cardboard box or tube', 'A protractor, scissors, sticky tape', 'A distant object (a flag)'],
    theory: [
      'In a uniform medium light travels in straight lines, so we cannot see a flag behind a wall directly. In a periscope two mirrors turn the light twice.',
      'A plane mirror obeys the law of reflection: the angle of reflection equals the angle of incidence, $β = α$. A mirror set at $45°$ to the horizontal turns a horizontal ray through $90°$.',
      'In a periscope the mirrors are parallel to each other and at $45°$ to the horizontal. Then the ray that comes out is parallel to the ray that went in, and the flag is seen straight ahead and upright.',
      'If the tilts of the mirrors $φ_1$ and $φ_2$ differ, the ray leaves at an angle $δ$ to the horizontal: $$δ = 2(φ_1 - φ_2)$$ Turning a mirror by $Δφ$ turns the reflected ray by $2Δφ$.',
    ],
    steps: [
      'Set both mirrors to $45°$. Check that the rays from the flag reach the eye horizontally and that the "What the observer sees" window shows the flag upright.',
      'Change the tilt $φ_1$ of the top mirror. What angle $δ$ does the outgoing ray make with the horizontal? Read it to $1°$ on the protractor next to the bottom mirror, through the magnifier.',
      'Enter the angle $δ$ you read (whether the ray goes up or down) and record it. The table works out $Δφ = |φ_1 - φ_2|$ and $2Δφ$.',
      'Make at least six measurements with different tilts of the mirrors (change the bottom mirror too). Use the graph to find how $δ$ depends on $Δφ$. Try making a real periscope from a cardboard box.',
    ],
    questions: [
      'What $δ$ did you measure when the mirrors were parallel? How did the flag look then?',
      'What kind of line do the points on the graph lie on? What is its slope, and how does the law of reflection explain it?',
      'How did the view in the "What the observer sees" window change when you turned the top mirror by $5°$? Why?',
      'Is the image in a periscope upright or upside down? Where are periscopes used?',
    ],
  },
};

const W = 900, H = 460, TX = 280, TW = 100, TOP = 70, BOT = 352, GROUND = 420, W1 = 150, W2 = 258, SPAN = 50;
const M1: [number, number] = [TX + TW / 2, 118], M2: [number, number] = [TX + TW / 2, 300], PR = 96, FX = 846;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қабырға артындағы жалауды көруге арналған екі айналы перископ, шыққан сәулені өлшейтін транспортир және бақылаушы көретін көрініс', t1: 'Жоғарғы айнаның көлбеулігі φ₁', t2: 'Төменгі айнаның көлбеулігі φ₂', d: 'Шыққан сәуленің бұрышы δ', wall: 'Қабырға', flag: 'Алыстағы жалау', obs: 'Бақылаушы', view: 'Бақылаушы көретіні', card: 'Айналар', zoom: 'Ұлғайтқыш: шыққан сәуле', up: 'сәуле жоғары бұрылған', down: 'сәуле төмен бұрылған', par: 'айналар параллель', need: 'δ бұрышын енгізіңіз.', blocked: 'Сәулелер түтіктің қабырғасына тиіп, сыртқа шықпайды. Көлбеуліктерді 45°-қа жақындатыңыз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Алшақ. Транспортир бойынша δ ≈ ${v}°.`, col: { n: '№', p1: 'φ₁, °', p2: 'φ₂, °', dp: 'Δφ, °', d: 'δ, °', d2: '2Δφ, °', ch: 'Тексеру' }, chart: 'Шыққан сәуленің бұрылу бұрышының айналар арасындағы бұрышқа тәуелділігі', ax: ['Δφ, °', 'δ, °'] },
      { scene: 'A two-mirror periscope for seeing a flag behind a wall, a protractor to measure the outgoing ray, and what the observer sees', t1: 'Tilt of the top mirror φ₁', t2: 'Tilt of the bottom mirror φ₂', d: 'Angle of the outgoing ray δ', wall: 'Wall', flag: 'A distant flag', obs: 'Observer', view: 'What the observer sees', card: 'Mirrors', zoom: 'Magnifier: the outgoing ray', up: 'the ray turns up', down: 'the ray turns down', par: 'mirrors parallel', need: 'Enter the angle δ.', blocked: 'The rays hit the wall of the tube and do not get out. Bring the tilts closer to 45°.', ok: 'Read correctly!', bad: (v: string) => `Too far off. On the protractor δ ≈ ${v}°.`, col: { n: 'No.', p1: 'φ₁, °', p2: 'φ₂, °', dp: 'Δφ, °', d: 'δ, °', d2: '2Δφ, °', ch: 'Check' }, chart: 'Turn of the outgoing ray against the angle between the mirrors', ax: ['Δφ, °', 'δ, °'] },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let p1 = 47, p2 = 45;
    const s1 = c.slider({ label: S.t1, unit: '°', min: 42, max: 48, step: 1, value: p1, onInput: (v) => { p1 = v; dE.clear(); } });
    const s2 = c.slider({ label: S.t2, unit: '°', min: 35, max: 55, step: 1, value: p2, onInput: (v) => { p2 = v; dE.clear(); } });
    const dE = c.entry({ label: S.d, unit: '°' });
    /** Mirror segment of half-length that keeps it inside the tube, tilt p (degrees) to the horizontal, rising to the right. */
    const seg = (m: [number, number], p: number): Seg => {
      const h = Math.min(66, (TW / 2 - 2) / Math.cos(p * RAD)), ux = Math.cos(p * RAD), uy = -Math.sin(p * RAD);
      return { x1: m[0] - ux * h, y1: m[1] - uy * h, x2: m[0] + ux * h, y2: m[1] + uy * h, mirror: true };
    };
    const walls = (): Seg[] => [
      { x1: TX, y1: TOP, x2: TX + TW, y2: TOP, mirror: false }, { x1: TX, y1: BOT, x2: TX + TW, y2: BOT, mirror: false },
      { x1: TX, y1: TOP, x2: TX, y2: W2, mirror: false }, { x1: TX + TW, y1: W1, x2: TX + TW, y2: BOT, mirror: false },
      { x1: 0, y1: GROUND, x2: W, y2: GROUND, mirror: false },
    ];
    const paths = () => [-12, 0, 12].map((h) => trace(FX - 14, M1[1] + h, -1, 0, [seg(M1, p1), seg(M2, p2), ...walls()], 1400));
    const out = () => { const r = paths()[1]; return r.angles.length === 2 ? elevation(r.dir[0], r.dir[1]) : null; };
    type Row = { p1: number; p2: number; d: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const d = dE.read(), e = out();
      if (e === null) { c.msg.say(S.blocked); return; }
      if (d === null || d < 0) { c.msg.say(S.need); return; }
      const ok = withinHalf(d, Math.abs(e), 1);
      table.add({ p1, p2, d, ok });
      pts.points.push([Math.abs(p1 - p2), d]); pts.points.sort((a, b) => a[0] - b[0]);
      const k = fitOrigin(pts.points); fit.points = k ? [[0, 0], [30, 30 * k]] : []; chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Math.abs(e), 1)));
      c.result({ phi1: p1, phi2: p2, delta: d });
    }, 'pri');
    c.panel(c.group('', s1.el, s2.el), c.group('', dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p1, cell: (r) => c.n(r.p1, 0) },
      { head: S.col.p2, cell: (r) => c.n(r.p2, 0) },
      { head: S.col.dp, cell: (r) => c.n(Math.abs(r.p1 - r.p2), 0) },
      { head: S.col.d, cell: (r) => c.n(r.d, 0) },
      { head: S.col.d2, cell: (r) => c.n(2 * Math.abs(r.p1 - r.p2), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 30], y: [0, 60] });
    const fit = chart.add({ name: '', color: '#adb5bd', points: [], dash: [6, 4] });
    const pts = chart.add({ name: '', color: D.ac, points: [], dots: true });

    /** A two-sided protractor centred where the ray leaves the bottom mirror: zero along the horizontal to the left, 0…50° up and down. */
    const hit = (): [number, number] => { const r = paths()[1]; return r.pts.length > 2 ? r.pts[2] : M2; };
    const prot = (k = 1) => {
      const [x, y] = hit(), band = 26;
      ctx.save();
      ctx.fillStyle = 'rgba(255,250,225,0.7)'; ctx.strokeStyle = 'rgba(150,130,70,0.8)'; ctx.lineWidth = 1 / k;
      ctx.beginPath(); ctx.arc(x, y, PR, Math.PI - (SPAN + 2) * RAD, Math.PI + (SPAN + 2) * RAD); ctx.arc(x, y, PR - band, Math.PI + (SPAN + 2) * RAD, Math.PI - (SPAN + 2) * RAD, true); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let d = -SPAN; d <= SPAN; d++) {
        const t = Math.PI - d * RAD, L = d % 10 === 0 ? 9 : d % 5 === 0 ? 6 : 3.5;
        kit.line(ctx, x + Math.cos(t) * PR, y + Math.sin(t) * PR, x + Math.cos(t) * (PR - L), y + Math.sin(t) * (PR - L), D.ink, (d % 10 === 0 ? 1.1 : 0.6) / Math.max(1, k * 0.7));
        if (d % 10 === 0) kit.txt(ctx, String(Math.abs(d)), x + Math.cos(t) * (PR - 17), y + Math.sin(t) * (PR - 17), { size: 9, color: D.ink });
      }
      ctx.restore();
    };
    const rays = (k = 1) => {
      paths().forEach((r, i) => {
        for (let j = 0; j + 1 < r.pts.length; j++) {
          const [x1, y1] = r.pts[j], [x2, y2] = r.pts[j + 1];
          ray(ctx, x1, y1, x2, y2, { color: '#e0322b', w: (i === 1 ? 2.2 : 1.2) / (k > 1 ? 2 : 1), alpha: i === 1 ? 1 : 0.55, mid: j === 0 || j === 2 });
        }
      });
    };

    c.view3d(() => ({ p1, p2, paths: paths(), out: out(), M1, M2, ap: [FX, W1, W2, TX, TW, TOP, BOT] }));
    c.loop((_, t) => {
      st.begin();
      ctx.fillStyle = D.sky; ctx.fillRect(0, 0, W, GROUND);
      ctx.fillStyle = D.grass; ctx.fillRect(0, GROUND, W, H - GROUND);
      // flag far away, the wall, the periscope tube
      kit.line(ctx, FX, 70, FX, GROUND, D.woodDark, 3);
      const wv = Math.sin(t * 3) * 4;
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(FX, 72); ctx.quadraticCurveTo(FX - 22, 80 + wv, FX - 44, 84); ctx.lineTo(FX, 98); ctx.closePath(); ctx.fill();
      kit.txt(ctx, S.flag, FX - 6, 56, { size: 11, color: D.mute, align: 'right' });
      ctx.fillStyle = '#c4704f'; ctx.fillRect(470, 200, 46, GROUND - 200);
      ctx.strokeStyle = '#9b4e33'; ctx.lineWidth = 1;
      for (let y = 200; y < GROUND; y += 14) { ctx.beginPath(); ctx.moveTo(470, y); ctx.lineTo(516, y); ctx.stroke(); }
      kit.txt(ctx, S.wall, 493, 188, { size: 11, color: D.mute });
      ctx.fillStyle = 'rgba(232,226,214,0.9)'; ctx.fillRect(TX, TOP, TW, BOT - TOP);
      ctx.strokeStyle = D.woodDark; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(TX, W2); ctx.lineTo(TX, TOP); ctx.lineTo(TX + TW, TOP); ctx.lineTo(TX + TW, TOP + 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(TX + TW, W1); ctx.lineTo(TX + TW, BOT); ctx.lineTo(TX, BOT); ctx.lineTo(TX, BOT - 4); ctx.stroke();
      kit.box(ctx, TX + TW / 2 - 10, BOT, 20, GROUND - BOT, D.woodDark, null, 0);
      prot();
      rays();
      for (const [m, p] of [[M1, p1], [M2, p2]] as const) { const s = seg(m, p); mirror(ctx, s.x1, s.y1, s.x2, s.y2, -1); }
      kit.txt(ctx, 'φ₁', TX + TW + 14, M1[1] + 44, { size: 13, weight: 600, color: D.violet });
      kit.txt(ctx, 'φ₂', TX + TW + 14, M2[1] - 40, { size: 13, weight: 600, color: D.violet });
      // the observer: head and eye on the horizontal through the bottom mirror
      kit.circle(ctx, 116, M2[1] + 2, 34, '#f2d2b6', '#b48a6a');
      ctx.fillStyle = '#fff'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(140, M2[1], 9, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.circle(ctx, 144, M2[1], 3.2, '#3b2a1a', null);
      kit.txt(ctx, S.obs, 116, M2[1] + 50, { size: 11, color: D.mute });
      // what the eye sees: the world shifted by the angle of the outgoing ray
      const e = out(), vx = 20, vy = 26, vw = 236, vh = 150, cy = vy + vh / 2, K = 6;
      ctx.save(); ctx.beginPath(); ctx.rect(vx, vy, vw, vh); ctx.clip();
      ctx.fillStyle = '#3a3c42'; ctx.fillRect(vx, vy, vw, vh);
      if (e !== null) {
        const off = -e * K, hor = cy + 8 + off;
        ctx.fillStyle = '#dbe8f7'; ctx.fillRect(vx, vy, vw, vh);
        ctx.fillStyle = D.grass; ctx.fillRect(vx, hor, vw, Math.max(0, vy + vh - hor));
        const px = vx + vw / 2 + 30;
        kit.line(ctx, px, hor + 6, px, cy - 36 + off, D.woodDark, 3);
        ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(px, cy - 36 + off); ctx.quadraticCurveTo(px - 18, cy - 30 + off + wv, px - 36, cy - 26 + off); ctx.lineTo(px, cy - 16 + off); ctx.closePath(); ctx.fill();
        kit.circle(ctx, vx + 48, hor - 14, 14, '#7fb069', null); kit.line(ctx, vx + 48, hor, vx + 48, hor - 4, D.woodDark, 3);
      }
      ctx.fillStyle = 'rgba(30,32,36,0.92)'; ctx.beginPath(); ctx.rect(vx, vy, vw, vh); ctx.arc(vx + vw / 2, cy, 68, 0, Math.PI * 2, true); ctx.fill();
      ctx.restore();
      frame(ctx, vx, vy, vw, vh, '', 'rgba(0,0,0,0)');
      kit.txt(ctx, S.view, vx + 2, vy - 10, { size: 11, align: 'left', color: D.mute });
      // mirror card and magnifier on the protractor
      const dir = e === null ? '' : Math.abs(e) < 0.5 ? S.par : e > 0 ? S.up : S.down;
      infoCard(ctx, 560, 196, 250, [[`φ₁ = ${c.n(p1, 0)}°,  φ₂ = ${c.n(p2, 0)}°`, D.violet, true], [dir, D.mute]], { title: S.card, size: 13, gap: 22 });
      const ea = (e ?? 0) * RAD;
      const [hx, hy] = hit();
      zoomAt(ctx, hx - Math.cos(ea) * (PR - 8), hy - Math.sin(ea) * (PR - 8), 3, [560, 296, 250, 112], (k) => { prot(k); rays(k); }, S.zoom);
    });
    c.msg.say(c.t('Шыққан сәуленің горизонтпен жасайтын бұрышын транспортирден оқыңыз.', 'Read the angle between the outgoing ray and the horizontal on the protractor.'));
  },
});
