/** 8.4-3 Charging by friction and by contact: measure charges in a Faraday cylinder and count the electrons. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { PAIRS, E, rubCharge, share, pail } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Денелердің үйкеліс және жанасу арқылы электрленуін зерттеу, зарядты электрометрмен өлшеп, ауысқан электрондар санын есептеу.',
    equipment: ['Шыны, эбонит және полиэтилен таяқшалар', 'Жібек, жүн, жүн мата', 'Электрометрге қосылған Фарадей цилиндрі ($±60$ нКл)', 'Оқшаулағыш тұғырлардағы бірдей үш металл шар', 'Электрофор машинасы'],
    theory: [
      'Екі дене үйкелгенде электрондар бір денеден екіншісіне өтеді. Электрон алған дене теріс, электрон берген дене оң зарядталады. Заряд жоғалмайды: таяқша мен матаның зарядтары модулі бойынша тең, таңбалары қарама-қарсы, $$q_1 + q_2 = 0$$',
      'Кез келген заряд элементар зарядқа еселі: $q = N e$, мұндағы $e = 1,6·10^{-19}$ Кл. Демек ауысқан электрондар саны $$N = {|q|}/e$$',
      'Бірдей екі металл шар жанасқанда заряд олардың арасында тең бөлінеді: $$q_1^\' = q_2^\' = {q_1 + q_2}/2$$',
      'Фарадей цилиндрінің ішіне енгізілген дененің заряды электрометрдің көрсетуіне тең.',
    ],
    steps: [
      'Таяқша мен матаны таңдап, бірнеше рет үйкеңіз. Таяқшаны цилиндрге салып, электрометрдің көрсетуін енгізіп, кестеге жазыңыз.',
      'Дәл солай матаның зарядын, сосын таяқша мен матаны бірге өлшеңіз. Қосындысы неге тең?',
      'A шарын электрофор машинасынан зарядтап, өлшеңіз. A мен B шарларын түйістіріп, екеуінің де зарядын өлшеңіз. B мен C шарларымен қайталаңыз.',
      'Кестедегі $N$ бағанынан әр жағдайда қанша электрон ауысқанын қараңыз.',
    ],
    questions: [
      'Үйкелгенде таяқша мен матаның зарядтары туралы не айтуға болады? Бұл қандай заңға сәйкес?',
      'Шыны таяқша жібекпен үйкелгенде электрондар қай бағытта ауысады?',
      'A шарының заряды 48 нКл болса, A және B, сосын B және C түйіскеннен кейін әр шардың заряды қандай болады?',
    ],
  },
  en: {
    aim: 'To study charging by friction and by contact, to measure charge with an electrometer and to work out how many electrons were transferred.',
    equipment: ['Glass, ebonite and polythene rods', 'Silk, fur and a wool cloth', 'A Faraday cylinder on an electrometer ($±60$ nC)', 'Three identical metal spheres on insulating stands', 'An electrophorus machine'],
    theory: [
      'When two objects are rubbed together, electrons pass from one to the other. The object that gains electrons becomes negative, the one that loses them positive. Charge is conserved: the rod and the cloth get equal and opposite charges, $$q_1 + q_2 = 0$$',
      'Every charge is a whole number of elementary charges: $q = N e$, where $e = 1.6·10^{-19}$ C. So the number of electrons transferred is $$N = {|q|}/e$$',
      'When two identical metal spheres touch, the charge is shared equally: $$q_1^\' = q_2^\' = {q_1 + q_2}/2$$',
      'The electrometer shows the charge of whatever is put inside the Faraday cylinder.',
    ],
    steps: [
      'Choose a rod and a cloth and rub them a few times. Put the rod into the cylinder, enter the electrometer reading and record it.',
      'Measure the charge of the cloth in the same way, then the rod and the cloth together. What is the sum?',
      'Charge sphere A from the electrophorus machine and measure it. Let A and B touch and measure both. Repeat with B and C.',
      'Use the $N$ column of the table to see how many electrons were transferred each time.',
    ],
    questions: [
      'What can you say about the charges of the rod and the cloth after rubbing? Which law does this show?',
      'In which direction do electrons move when a glass rod is rubbed with silk?',
      'Sphere A has 48 nC. What is the charge of each sphere after A touches B, and then B touches C?',
    ],
  },
};

const W = 900, H = 480;
const RNG: B.Range = { min: -60, max: 60, minor: 2, major: 20, digits: 0 };
const MG: B.MeterGeo = { x: 664, y: 14, w: 222, h: 176 };
const SX = [90, 210, 330], SY = 330, SR = 28;
type Obj = 'none' | 'rod' | 'cloth' | 'both' | 'A' | 'B' | 'C';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үйкелетін таяқша мен мата, оқшаулағыш тұғырлардағы үш металл шар, Фарадей цилиндрі және электрометр', pair: 'Таяқша мен мата', put: 'Цилиндрге салу', none: 'Ештеңе', rod: 'Таяқша', cloth: 'Мата', both: 'Таяқша мен мата бірге', A: 'A шары', B: 'B шары', C: 'C шары', rub: 'Үйкеу', reset: 'Таяқша мен матаны зарядсыздандыру', charge: 'A шарын электрофордан зарядтау', touch: 'Түйістіру', touchPair: 'Түйістірілетін шарлар', ground: 'Шарларды жерге қосу', q: 'Электрометр көрсетуі q', zoom: 'Ұлғайтқыш', strokes: (n: number) => `Үйкеу саны: ${n}`, ok: 'Дұрыс!', bad: (v: string) => `Қате. q = ${v} нКл.`, need: 'Цилиндрге дене салып, көрсетуді енгізіңіз.', zoomQ: 'Ұлғайтқыш: электрометр', chart: 'Таяқша зарядының үйкеу санына тәуелділігі', col: { k: 'Үйкеу саны', n: '№', o: 'Дене', q: 'q, нКл', N: 'N = |q|/e, ×10⁹', s: 'Электрондар', ch: 'Тексеру' }, extra: 'артық', lack: 'жетіспейді', zero: '—', meter: 'Электрометр', cyl: 'Фарадей цилиндрі', nC: 'нКл' },
      { scene: 'A rod and a cloth to rub, three metal spheres on insulating stands, a Faraday cylinder and an electrometer', pair: 'Rod and cloth', put: 'Put into the cylinder', none: 'Nothing', rod: 'The rod', cloth: 'The cloth', both: 'Rod and cloth together', A: 'Sphere A', B: 'Sphere B', C: 'Sphere C', rub: 'Rub', reset: 'Discharge the rod and the cloth', charge: 'Charge sphere A from the electrophorus', touch: 'Let them touch', touchPair: 'Spheres to touch', ground: 'Earth the spheres', q: 'Electrometer reading q', zoom: 'Magnifier', strokes: (n: number) => `Strokes: ${n}`, ok: 'Correct!', bad: (v: string) => `Wrong. q = ${v} nC.`, need: 'Put something into the cylinder and enter the reading.', zoomQ: 'Magnifier: electrometer', chart: 'Charge of the rod against the number of strokes', col: { k: 'Strokes', n: 'No.', o: 'Object', q: 'q, nC', N: 'N = |q|/e, ×10⁹', s: 'Electrons', ch: 'Check' }, extra: 'extra', lack: 'missing', zero: '—', meter: 'Electrometer', cyl: 'Faraday cylinder', nC: 'nC' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, n = 0, obj: Obj = 'none', rubT = -1, touchT = -1, pair: [number, number] = [0, 1], shown = 0;
    const sph = [0, 0, 0];
    const qRod = () => rubCharge(PAIRS[pi].sign, PAIRS[pi].qmax, n);
    const reading = () => {
      const qs: Record<Obj, number> = { none: 0, rod: qRod(), cloth: -qRod(), both: pail(qRod(), -qRod()), A: sph[0], B: sph[1], C: sph[2] };
      return qs[obj] * 1e9;
    };
    const pS = c.select<string>({ label: S.pair, options: PAIRS.map((p, i) => ({ value: String(i), text: `${c.t(p.rodKk, p.rodEn)} + ${c.t(p.clothKk, p.clothEn)}` })), value: '0', onChange: (v) => { pi = Number(v); n = 0; qE.clear(); } });
    const rubB = c.button(S.rub, () => { if (rubT < 0) { rubT = 0; n++; qE.clear(); c.msg.say(S.strokes(n)); } });
    const resetB = c.button(S.reset, () => { n = 0; qE.clear(); });
    const oS = c.select<Obj>({ label: S.put, options: (['none', 'rod', 'cloth', 'both', 'A', 'B', 'C'] as Obj[]).map((o) => ({ value: o, text: S[o] })), value: 'none', onChange: (v) => { obj = v; qE.clear(); } });
    const chB = c.button(S.charge, () => { sph[0] = 2 * Math.round(kit.rand(20, 28)) * 1e-9; qE.clear(); });
    const tS = c.select<string>({ label: S.touchPair, options: ['01', '12', '02'].map((k) => ({ value: k, text: `${'ABC'[+k[0]]} + ${'ABC'[+k[1]]}` })), value: '01', onChange: (v) => { pair = [+v[0], +v[1]]; } });
    const touchB = c.button(S.touch, () => { if (touchT < 0) touchT = 0; qE.clear(); });
    const gB = c.button(S.ground, () => { sph.fill(0); qE.clear(); });
    const qE = c.entry({ label: S.q, unit: S.nC });
    type Row = { o: Obj; q: number; ok: boolean; n: number };
    const recB = c.button(c.w.record, () => {
      const x = qE.read();
      if (x === null || obj === 'none') { c.msg.say(S.need); return; }
      const ok = B.readOk(x, reading(), RNG.minor);
      table.add({ o: obj, q: x, ok, n });
      if (obj === 'rod') { dots.points.push([n, Math.abs(x)]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(reading(), 0)));
      c.result({ object: obj, q_nC: x, electrons: Math.round(Math.abs(x) * 1e-9 / E) });
    }, 'pri');
    c.panel(c.group('', pS.el, c.acts(rubB, resetB), tS.el, c.acts(chB), c.acts(touchB, gB)), c.group('', oS.el, qE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.o, cell: (r) => S[r.o] },
      { head: S.col.k, cell: (r) => (r.o === 'rod' || r.o === 'cloth' || r.o === 'both' ? String(r.n) : '—') },
      { head: S.col.q, cell: (r) => c.n(r.q, 0) },
      { head: S.col.N, cell: (r) => c.n((Math.abs(r.q) * 1e-9) / E / 1e9, 1) },
      { head: S.col.s, cell: (r) => (r.q < 0 ? S.extra : r.q > 0 ? S.lack : S.zero) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('үйкеу саны n', 'strokes n'), yLabel: c.t('|q|, нКл', '|q|, nC'), x: [0, 20], y: [0, 60] });
    const dots = chart.add({ name: '', color: D.ac, points: [], dots: true });

    const rodPic = (x: number, y: number, w: number, q: number) => {
      kit.box(ctx, x, y - 10, w, 20, PAIRS[pi].color, D.line, 9);
      for (let i = 0; i < 4; i++) B.signs(ctx, x + w * (0.2 + 0.2 * i), y, 8, q / 4, 4e-9, 3);
    };
    const clothPic = (x: number, y: number, q: number) => {
      kit.box(ctx, x, y, 110, 44, pi === 0 ? '#f3eef9' : '#b08a64', pi === 0 ? '#b7a9cf' : '#7a5d40', 10);
      for (let i = 0; i < 3; i++) B.signs(ctx, x + 22 + i * 33, y + 22, 12, q / 3, 4e-9, 4);
    };
    const sphereXY = (i: number): [number, number] => {
      if (touchT < 0 || !pair.includes(i)) return [SX[i], SY];
      const p = Math.sin(Math.min(1, touchT / 0.8) * Math.PI), other = pair[0] === i ? pair[1] : pair[0];
      const mid = (SX[i] + SX[other]) / 2, gap = Math.sign(SX[i] - SX[other]) * SR;
      return [SX[i] + (mid + gap - SX[i]) * p, SY - (Math.abs(i - other) > 1 ? 90 * p : 0)];
    };
    c.view3d(() => ({ pr: PAIRS[pi], n, obj, rubT, touchT, pair, sph, shown, qRod: qRod() }));
    c.loop((dt, t) => {
      if (rubT >= 0) { rubT += dt; if (rubT > 0.6) rubT = -1; }
      if (touchT >= 0) {
        const b = touchT; touchT += dt;
        if (b < 0.4 && touchT >= 0.4) [sph[pair[0]], sph[pair[1]]] = share(sph[pair[0]], sph[pair[1]]);
        if (touchT > 0.8) touchT = -1;
      }
      shown += (reading() - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 0, H - 24, W, 24, D.table, null, 0);
      // friction
      kit.box(ctx, 14, 14, 430, 186, '#fff', D.rule, 8);
      kit.txt(ctx, S.strokes(n), 26, 32, { size: 13, align: 'left', weight: 600 });
      const rx = rubT >= 0 ? 150 + 100 * Math.sin(rubT * 18) : 300;
      if (obj !== 'rod' && obj !== 'both') rodPic(60, 90, 300, qRod());
      if (obj !== 'cloth' && obj !== 'both') clothPic(rubT >= 0 ? rx : 300, rubT >= 0 ? 70 : 130, -qRod());
      kit.txt(ctx, `${c.t(PAIRS[pi].rodKk, PAIRS[pi].rodEn)} · ${c.t(PAIRS[pi].clothKk, PAIRS[pi].clothEn)}`, 26, 186, { size: 12, align: 'left', color: D.mute });
      // spheres
      for (let i = 0; i < 3; i++) {
        if (obj === 'ABC'[i]) continue;
        const [x, y] = sphereXY(i);
        kit.box(ctx, x - 4, y + SR, 8, H - 30 - y - SR, '#e4d9a8', D.woodDark, 2);
        kit.box(ctx, x - 24, H - 34, 48, 10, D.woodDark, null, 2);
        B.chargedBall(ctx, x, y, SR, sph[i], 6e-9, '#c9ccd3');
        kit.txt(ctx, 'ABC'[i], x, H - 12, { size: 13, weight: 700 });
      }
      // Faraday cylinder and electrometer
      // Faraday cylinder: an inner metal pail on an insulator inside an earthed shield, joined to the electrometer
      ctx.strokeStyle = '#9aa1ad'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 3]); ctx.beginPath(); ctx.moveTo(490, 222); ctx.lineTo(490, 412); ctx.lineTo(650, 412); ctx.lineTo(650, 222); ctx.stroke(); ctx.setLineDash([]);
      B.wire(ctx, [[490, 412], [490, 432]], D.line, 1.5); for (let i = 0; i < 3; i++) kit.line(ctx, 480 + i * 4, 432 + i * 5, 500 - i * 4, 432 + i * 5, D.line, 1.5);
      kit.box(ctx, 530, 386, 80, 14, '#e4d9a8', D.woodDark, 2);
      const pg = ctx.createLinearGradient(510, 0, 630, 0); pg.addColorStop(0, '#c3c8d0'); pg.addColorStop(0.5, '#eef0f3'); pg.addColorStop(1, '#b9bec7');
      ctx.fillStyle = pg; ctx.fillRect(510, 236, 120, 148);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(518, 236, 104, 140);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(510, 236); ctx.lineTo(510, 384); ctx.lineTo(630, 384); ctx.lineTo(630, 236); ctx.stroke();
      B.wire(ctx, [[630, 300], [656, 300], [656, 150], [MG.x, 150]], D.line, 1.5); kit.circle(ctx, 630, 300, 3, D.ink, null);
      kit.txt(ctx, S.cyl, 570, 428, { size: 12, color: D.mute });
      if (obj !== 'none') {
        kit.line(ctx, 570, 150, 570, 300, '#8a7f73', 1);
        if (obj === 'rod' || obj === 'both') rodPic(530, 300, 80, qRod());
        if (obj === 'cloth' || obj === 'both') { kit.box(ctx, 545, obj === 'both' ? 318 : 292, 50, 30, pi === 0 ? '#f3eef9' : '#b08a64', D.line, 8); B.signs(ctx, 570, obj === 'both' ? 333 : 307, 12, -qRod(), 6e-9, 4); }
        if (obj === 'A' || obj === 'B' || obj === 'C') B.chargedBall(ctx, 570, 320, 22, sph['ABC'.indexOf(obj)], 6e-9, '#c9ccd3');
      }
      J.dialZ(ctx, MG, shown, RNG, { letter: 'q', unit: S.nC, lang: c.lang, title: S.meter }, [664, 222, 222, 96], S.zoomQ);
      void t;
    });
    c.msg.say(c.t('Таяқшаны матамен үйкеп, оны Фарадей цилиндріне салыңыз.', 'Rub the rod with the cloth and put it into the Faraday cylinder.'));
  },
});
