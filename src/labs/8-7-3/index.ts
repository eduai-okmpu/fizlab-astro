/** 8.7-3 A simple periscope: two plane mirrors in a tube let an observer see over a wall; rays are traced through the mirrors. */
import * as kit from '../../kit';
import { RAD, trace, turnByTwo, type Seg } from './physics';
import { ray, mirror } from '../_lib/C-optics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі жазық айнадан қарапайым перископ құрастыру, айналардың қалай орналасуы керек екенін анықтау және перископтағы сәулелер жолын зерттеу.',
    equipment: ['Екі жазық айна (немесе айна тақташалар)', 'Ұзын картон қорап немесе түтік', 'Қайшы, желім, транспортир', 'Компьютерлік модель'],
    theory: [
      'Біртекті ортада жарық түзу сызық бойымен таралады, сондықтан кедергінің арғы жағындағы затты тікелей көре алмаймыз.',
      'Жазық айнада шағылу заңы орындалады: шағылу бұрышы түсу бұрышына тең, $β = α$. $45°$ бұрышпен қойылған айна сәулені $90°$-қа бұрады.',
      'Перископта екі айна бір-біріне параллель, түтік осіне $45°$ бұрышпен орнатылады. Жоғарғы айна сәулені төмен бұрады, төменгі айна оны бақылаушының көзіне жібереді. Шыққан сәуле кірген сәулеге параллель болады, ал кескін тура (төңкерілмеген) болады.',
      'Айналар арасындағы бұрыш $φ$ болса, сәуле екі шағылудан кейін $2φ$ бұрышқа бұрылады. Параллель айналарда $φ = 0$.',
    ],
    steps: [
      'Бақылаушы мен жалауды қосатын түзу (үзік сызық) қабырғаға тірелетінін байқаңыз: жалау тікелей көрінбейді.',
      'Екі айнаның көлбеулігін $45°$ етіп орнатыңыз. Сәулелердің бақылаушының көзіне жеткенін тексеріңіз.',
      'Бір айнаның көлбеулігін өзгертіңіз. Сәулелер көзге жете ме? Айналардағы түсу бұрыштарын жазып алыңыз.',
      'Түтіктің ұзындығын өзгертіп, жалауды көру үшін перископ қандай биік болуы керек екенін анықтаңыз.',
      'Әр жағдайды «Кестеге жазу» батырмасымен жазыңыз. Нағыз перископты картон қораптан жасап көріңіз.',
    ],
    questions: [
      'Перископтағы айналар қалай орналасуы керек? Неге дәл $45°$?',
      'Перископтан шыққан сәуле кірген сәулеге неге параллель болады?',
      'Перископтағы кескін тура ма, әлде төңкерілген бе?',
      'Перископ қай жерлерде қолданылады?',
    ],
  },
  en: {
    aim: 'To make a simple periscope from two plane mirrors, to find how the mirrors must be placed, and to study the path of rays in the periscope.',
    equipment: ['Two plane mirrors (or mirror tiles)', 'A long cardboard box or tube', 'Scissors, glue, a protractor', 'A computer model'],
    theory: [
      'In a uniform medium light travels in straight lines, so we cannot see an object directly behind an obstacle.',
      'A plane mirror obeys the law of reflection: the angle of reflection equals the angle of incidence, $β = α$. A mirror set at $45°$ turns a ray through $90°$.',
      'In a periscope the two mirrors are parallel to each other and at $45°$ to the tube. The top mirror turns the ray down, the bottom mirror sends it into the observer’s eye. The ray that comes out is parallel to the ray that went in, and the image is upright.',
      'If the angle between the mirrors is $φ$, two reflections turn the ray through $2φ$. For parallel mirrors $φ = 0$.',
    ],
    steps: [
      'Notice that the straight line from the observer to the flag (dashed) runs into the wall: the flag cannot be seen directly.',
      'Set both mirrors to a tilt of $45°$. Check that the rays reach the observer’s eye.',
      'Change the tilt of one mirror. Do the rays still reach the eye? Note the angles of incidence on the mirrors.',
      'Change the length of the tube and find how tall the periscope must be to see the flag.',
      'Record each case with "Record in the table". Try making a real periscope from a cardboard box.',
    ],
    questions: [
      'How must the mirrors in a periscope be placed? Why exactly $45°$?',
      'Why is the ray that leaves the periscope parallel to the ray that enters it?',
      'Is the image in a periscope upright or upside down?',
      'Where are periscopes used?',
    ],
  },
};

const W = 900, H = 460, TX = 300, TW = 60, BOT = 400, GROUND = 420, EX = 212, EY = 370;
const FX = 836;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қабырға артындағы жалауды көруге арналған екі айналы перископ', t1: 'Жоғарғы айнаның көлбеулігі', t2: 'Төменгі айнаның көлбеулігі', len: 'Түтіктің ұзындығы', cm: 'см', wall: 'Қабырға', flag: 'Алыстағы жалау', obs: 'Бақылаушы', eye: 'Бақылаушы көретіні', seen: 'Жалау көрінеді!', not: 'Сәулелер көзге жетпейді', blocked: 'Сәуле қабырғаға тіреледі', par: 'Шыққан сәуле кірген сәулеге параллель', turn: (v: string) => `Шыққан сәуле ${v}° бұрылған`, yes: 'иә', no: 'жоқ', ok: 'Жазылды. Жалау көрінеді.', bad: 'Жазылды. Жалау көрінбейді: айналарды түзетіңіз.', col: { n: '№', L: 'Түтік, см', t1: 'Жоғ. айна, °', t2: 'Төм. айна, °', a1: 'α₁, °', a2: 'α₂, °', turn: 'Бұрылу 2φ, °', ch: 'Көрінеді ме' } },
      { scene: 'A two-mirror periscope for seeing a flag behind a wall', t1: 'Tilt of the top mirror', t2: 'Tilt of the bottom mirror', len: 'Tube length', cm: 'cm', wall: 'Wall', flag: 'A distant flag', obs: 'Observer', eye: 'What the observer sees', seen: 'The flag is visible!', not: 'The rays miss the eye', blocked: 'The ray hits the wall', par: 'The ray leaves parallel to the ray that entered', turn: (v: string) => `The ray leaves turned by ${v}°`, yes: 'yes', no: 'no', ok: 'Recorded. The flag is visible.', bad: 'Recorded. The flag is not visible: adjust the mirrors.', col: { n: 'No.', L: 'Tube, cm', t1: 'Top mirror, °', t2: 'Bottom mirror, °', a1: 'α₁, °', a2: 'α₂, °', turn: 'Turn 2φ, °', ch: 'Visible' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let t1 = 45, t2 = 35, L = 110;
    const s1 = c.slider({ label: S.t1, unit: '°', min: 20, max: 70, step: 1, value: t1, onInput: (v) => { t1 = v; } });
    const s2 = c.slider({ label: S.t2, unit: '°', min: 20, max: 70, step: 1, value: t2, onInput: (v) => { t2 = v; } });
    const sL = c.slider({ label: S.len, unit: S.cm, min: 60, max: 130, step: 5, value: L, onInput: (v) => { L = v; } });

    const top = () => BOT - L * 2.5;
    const mirrorSeg = (cy: number, tilt: number): Seg => {
      const p = -tilt * RAD, h = Math.min(42, 29 / Math.cos(p));
      return { x1: TX + TW / 2 - Math.cos(p) * h, y1: cy - Math.sin(p) * h, x2: TX + TW / 2 + Math.cos(p) * h, y2: cy + Math.sin(p) * h, mirror: true };
    };
    const solve = () => {
      const T = top(), m1 = mirrorSeg(T + 30, t1), m2 = mirrorSeg(BOT - 30, t2);
      const segs: Seg[] = [m1, m2,
        { x1: TX, y1: T, x2: TX + TW, y2: T, mirror: false }, { x1: TX, y1: T, x2: TX, y2: BOT - 60, mirror: false },
        { x1: TX + TW, y1: T + 60, x2: TX + TW, y2: BOT, mirror: false }, { x1: TX, y1: BOT, x2: TX + TW, y2: BOT, mirror: false },
        { x1: 430, y1: 200, x2: 480, y2: 200, mirror: false }, { x1: 430, y1: 200, x2: 430, y2: GROUND, mirror: false }, { x1: 480, y1: 200, x2: 480, y2: GROUND, mirror: false },
        { x1: EX, y1: EY - 12, x2: EX, y2: EY + 12, mirror: false }, { x1: 0, y1: GROUND, x2: W, y2: GROUND, mirror: false }, { x1: 0, y1: 0, x2: 0, y2: GROUND, mirror: false },
      ];
      const rays = [0, 1, 2, 3, 4].map((k) => trace(FX, T + 8 + k * 11, -1, 0, segs, 2000, 8));
      const hits = rays.filter((r) => { const [x, y] = r.pts[r.pts.length - 1]; return Math.abs(x - EX) < 0.5 && Math.abs(y - EY) <= 12; });
      const main = hits[0] ?? rays[2];
      return { T, m1, m2, rays, seen: hits.length > 0, main };
    };
    type Row = { L: number; t1: number; t2: number; a: number[]; seen: boolean };
    const recB = c.button(c.w.record, () => {
      const s = solve();
      table.add({ L, t1, t2, a: s.main.angles, seen: s.seen });
      c.msg.say(s.seen ? S.ok : S.bad);
      c.result({ tube_cm: L, top_deg: t1, bottom_deg: t2, visible: s.seen ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', s1.el, s2.el, sL.el), c.group('', c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.L, cell: (r) => c.n(r.L, 0) },
      { head: S.col.t1, cell: (r) => c.n(r.t1, 0) },
      { head: S.col.t2, cell: (r) => c.n(r.t2, 0) },
      { head: S.col.a1, cell: (r) => (r.a.length > 0 ? c.n(r.a[0], 0) : '—') },
      { head: S.col.a2, cell: (r) => (r.a.length > 1 ? c.n(r.a[1], 0) : '—') },
      { head: S.col.turn, cell: (r) => c.n(turnByTwo(r.t1, r.t2), 0) },
      { head: S.col.ch, cell: (r) => (r.seen ? '✓' : '✗') },
    ]);

    const flag = (x: number, y: number, k: number) => {
      kit.line(ctx, x, y, x, y + 70 * k, '#6b4f2a', 2.5);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34 * k, y + 10 * k); ctx.lineTo(x, y + 20 * k); ctx.closePath(); ctx.fill();
    };

    c.loop(() => {
      const s = solve(), T = s.T;
      st.begin();
      ctx.fillStyle = D.sky; ctx.fillRect(0, 0, W, GROUND);
      ctx.fillStyle = D.grass; ctx.fillRect(0, GROUND, W, H - GROUND);
      // brick wall
      kit.box(ctx, 430, 200, 50, GROUND - 200, '#c97a5a', '#8a4b33', 0);
      for (let y = 214; y < GROUND; y += 14) kit.line(ctx, 430, y, 480, y, '#8a4b33', 1);
      kit.txt(ctx, S.wall, 455, 188, { size: 12, color: D.mute });
      // a distant flag on a pole
      kit.line(ctx, 850, 70, 850, GROUND, '#6b4f2a', 3);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(850, 70); ctx.lineTo(806, 84); ctx.lineTo(850, 98); ctx.closePath(); ctx.fill();
      kit.txt(ctx, S.flag, 830, 112, { size: 12, color: D.mute });
      // direct line of sight runs into the wall
      kit.line(ctx, EX, EY, 430, EY, D.mute, 1.2, [5, 4]);
      kit.txt(ctx, '✗', 418, EY - 12, { size: 16, color: D.red, weight: 700 });
      // the tube
      ctx.fillStyle = 'rgba(200,170,120,0.25)'; ctx.fillRect(TX, T, TW, BOT - T);
      ctx.strokeStyle = '#8a6a3b'; ctx.lineWidth = 4; ctx.beginPath();
      ctx.moveTo(TX + TW, T + 60); ctx.lineTo(TX + TW, BOT); ctx.lineTo(TX, BOT); ctx.moveTo(TX, BOT - 60); ctx.lineTo(TX, T); ctx.lineTo(TX + TW, T); ctx.stroke();
      kit.box(ctx, TX + 18, BOT, 24, GROUND - BOT, '#8a6a3b', null, 0);
      // rays
      for (const r of s.rays) for (let i = 1; i < r.pts.length; i++) {
        const [a, b] = [r.pts[i - 1], r.pts[i]];
        const q = Math.min(1, 600 / Math.hypot(b[0] - a[0], b[1] - a[1]));
        ray(ctx, a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, { w: 1.4, alpha: 0.8, mid: i === 1 });
      }
      mirror(ctx, s.m1.x1, s.m1.y1, s.m1.x2, s.m1.y2, 1); mirror(ctx, s.m2.x1, s.m2.y1, s.m2.x2, s.m2.y2, -1);
      const ang = s.main.angles;
      if (ang[0] !== undefined) kit.txt(ctx, `α₁ = ${c.n(ang[0], 0)}°`, TX - 10, T + 30, { size: 13, align: 'right', bg: 'rgba(255,255,255,0.8)' });
      if (ang[1] !== undefined) kit.txt(ctx, `α₂ = ${c.n(ang[1], 0)}°`, TX + TW + 6, BOT - 46, { size: 12, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      // observer
      kit.circle(ctx, EX - 40, EY - 6, 34, '#f1d3b5', '#a2795a');
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(EX - 10, EY, 11, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.circle(ctx, EX - 5, EY, 4, s.seen ? D.green : '#5a4a3a', null);
      kit.txt(ctx, S.obs, EX - 40, EY + 42, { size: 12, color: D.mute });
      // what the observer sees
      kit.box(ctx, 20, 16, 190, 150, s.seen ? '#eef3fb' : '#d8d9de', D.line, 4);
      kit.txt(ctx, S.eye, 28, 30, { size: 11, align: 'left', color: D.mute });
      if (s.seen) flag(100, 50, 1);
      kit.txtWrap(ctx, s.seen ? S.seen : S.not, 115, 134, 176, { size: 13, color: s.seen ? D.green : D.red });
      const turn = turnByTwo(t1, t2);
      kit.txt(ctx, turn === 0 ? S.par : S.turn(c.n(turn, 0)), 520, 440, { size: 13, align: 'left', color: turn === 0 ? D.green : D.ink });
    });
    c.msg.say(c.t('Айналардың көлбеулігін өзгертіп, жалау көрінетін жағдайды табыңыз.', 'Change the tilt of the mirrors and find when the flag can be seen.'));
  },
});
