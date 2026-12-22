/** 8.4-2 A home-made electroscope: charge it by contact and by induction, read the leaf angle, find the sign of a mystery rod. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { zoom } from '../_lib/QA-A';
import { leafAngle, leafCharge, contact, grounded } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қарапайым электроскоп жасап, онымен денелердің зарядталғанын анықтау, электроскопты жанасу және индукция (әсер ету) арқылы зарядтау, белгісіз зарядтың таңбасын табу.',
    equipment: ['Шыны құты, тығын', 'Ұшында шары бар мыс сым немесе пластик таяқша (өзек)', 'Екі фольга жапырақша', 'Жібекпен үйкелген шыны таяқша, жүнмен үйкелген эбонит таяқша', 'Заряды белгісіз таяқша'],
    theory: [
      'Электроскоптың жапырақшалары бірдей таңбамен зарядталғанда бір-бірінен тебіледі. Заряд неғұрлым көп болса, жапырақшалардың ауытқу бұрышы $α$ соғұрлым үлкен.',
      'Зарядталған таяқшаны шарға тигізсек, зарядтың бір бөлігі электроскопқа өтеді (жанасу арқылы электрлену). Таяқшаны тигізбей жақындатсақ, шарға қарама-қарсы таңбалы, ал жапырақшаларға таяқшамен аттас заряд жиналады (индукция арқылы электрлену).',
      'Шарды саусақпен ұстағанда электроскоп жермен қосылады. Жақын тұрған таяқшаның әсерінен ол таяқшаға қарама-қарсы таңбамен зарядталып қалады.',
      'Зарядталған электроскопқа аттас зарядты таяқшаны жақындатсақ, $α$ артады, ал әр аттас зарядты таяқшаны жақындатсақ, $α$ кемиді.',
    ],
    steps: [
      'Электроскопты құрастырыңыз: шарды жапырақшалармен жалғайтын өзекті таңдаңыз. Мыс сыммен және пластик таяқшамен тексеріп, қайсысымен электроскоп жұмыс істейтінін анықтаңыз.',
      'Шыны таяқшаны таңдап, оны шарға біртіндеп жақындатыңыз. Әр қашықтықта жапырақшалардың бұрышын оқып, кестеге жазыңыз: $α(d)$ графигі сызылады.',
      'Таяқшаны шарға тигізіп, алыстатыңыз. Электроскоп зарядталып қалды ма?',
      'Шарды саусақпен ұстап, электроскопты зарядсыздандырыңыз. Таяқша жақын тұрғанда саусақты алып, сосын таяқшаны алыстатыңыз: индукция арқылы зарядтау.',
      'Электроскопты белгілі таңбамен зарядтап, белгісіз таяқшаны жақындатыңыз. Бұрыштың өзгерісі бойынша оның таңбасын анықтаңыз.',
    ],
    questions: [
      'Неге зарядталған таяқшаны тигізбей жақындатқанда да жапырақшалар ажырайды?',
      'Шыны таяқшаның көмегімен электроскопты теріс зарядтауға бола ма? Қалай?',
      'Белгісіз зарядтың таңбасын электроскоппен қалай анықтауға болады?',
      'Неге электроскоптың өзегі металдан, ал тығыны оқшаулағыштан жасалады? Пластик өзекпен не байқадыңыз?',
    ],
  },
  en: {
    aim: 'To make a simple electroscope, to use it to detect charge, to charge it by contact and by induction, and to find the sign of an unknown charge.',
    equipment: ['A glass jar and a stopper', 'A copper wire or a plastic stick (the stem) with a ball (knob) on top', 'Two foil leaves', 'A glass rod rubbed with silk and an ebonite rod rubbed with fur', 'A rod with an unknown charge'],
    theory: [
      'When the leaves of an electroscope carry charge of the same sign, they repel each other. The larger the charge, the larger the angle $α$ between each leaf and the vertical.',
      'If a charged rod touches the knob, part of its charge passes to the electroscope (charging by contact). If the rod is only brought near, charge of the opposite sign gathers on the knob and charge of the same sign as the rod on the leaves (charging by induction).',
      'Touching the knob with a finger connects the electroscope to the earth. With a charged rod nearby, it is left with charge opposite to the rod.',
      'Bring a rod with the same sign towards a charged electroscope and $α$ grows; bring a rod with the opposite sign and $α$ falls.',
    ],
    steps: [
      'Assemble the electroscope: choose the stem that joins the knob to the leaves. Try a copper wire and a plastic stick and find out which one makes the electroscope work.',
      'Choose the glass rod and move it closer to the knob step by step. At each distance read the leaf angle and record it: the graph $α(d)$ is drawn.',
      'Touch the knob with the rod and move the rod away. Is the electroscope still charged?',
      'Touch the knob with a finger to discharge it. With the rod near, take the finger away, then move the rod away: charging by induction.',
      'Charge the electroscope with a known sign and bring the mystery rod near. Use the change of the angle to find its sign.',
    ],
    questions: [
      'Why do the leaves open even when the charged rod does not touch the knob?',
      'Can you give the electroscope a negative charge with a glass rod? How?',
      'How can an electroscope tell you the sign of an unknown charge?',
      'Why is the stem of an electroscope made of metal and its stopper of an insulator? What did you see with the plastic stem?',
    ],
  },
};

const W = 900, H = 460;
const X0 = 280, KY = 110, PY = 300, LEAF = 104, RS = 106, PXD = 8; // knob, leaf pivot, leaf length, scale radius, px per cm
const ROD = { glass: 12e-9, ebonite: -12e-9 };
type RodId = 'glass' | 'ebonite' | 'mystery';
const rad = (d: number) => (d * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Шыны құтыдағы электроскоп, бұрыш шкаласы және зарядталған таяқша', rod: 'Таяқша', glass: 'Шыны (жібекпен үйкелген)', ebonite: 'Эбонит (жүнмен үйкелген)', mystery: 'Белгісіз таяқша', d: 'Таяқшадан шарға дейінгі қашықтық', touch: 'Таяқшаны шарға тигізу', finger: 'Шарды саусақпен ұстау', fingerOff: 'Саусақты алу', rerub: 'Таяқшаны қайта үйкеу', a: 'Жапырақшаның бұрышы α', plus: 'Белгісіз заряд: +', minus: 'Белгісіз заряд: −', zoom: 'Ұлғайтқыш', zoomA: 'Ұлғайтқыш: жапырақша мен шкала', stem: 'Өзек', copper: 'мыс сым', plastic: 'пластик таяқша', metalOk: 'Мыс сым — өткізгіш: заряд шардан жапырақшаларға өтеді.', plasticNo: 'Пластик — оқшаулағыш: заряд жапырақшаларға жетпейді, олар ашылмайды.', chart: 'Жапырақша бұрышының таяқшаға дейінгі қашықтыққа тәуелділігі', ok: 'Дұрыс!', bad: (v: string) => `Қате. α = ${v}°.`, need: 'Бұрышты енгізіңіз.', right: 'Дұрыс! Келесі белгісіз таяқша дайын.', wrong: 'Жоқ. Электроскопты белгілі таңбамен зарядтап, бұрыш қалай өзгеретінін тексеріңіз.', pick: 'Алдымен белгісіз таяқшаны таңдаңыз.', col: { n: '№', rod: 'Таяқша', d: 'd, см', f: 'Саусақ', a: 'α, °', ch: 'Тексеру' }, yes: 'иә', no: 'жоқ', jar: 'Электроскоп', unk: '?' },
      { scene: 'An electroscope in a glass jar, an angle scale and a charged rod', rod: 'Rod', glass: 'Glass (rubbed with silk)', ebonite: 'Ebonite (rubbed with fur)', mystery: 'Mystery rod', d: 'Distance from the rod to the knob', touch: 'Touch the knob with the rod', finger: 'Touch the knob with a finger', fingerOff: 'Take the finger away', rerub: 'Rub the rod again', a: 'Leaf angle α', plus: 'Mystery charge is +', minus: 'Mystery charge is −', zoom: 'Magnifier', zoomA: 'Magnifier: leaf and scale', stem: 'Stem', copper: 'copper wire', plastic: 'plastic stick', metalOk: 'Copper is a conductor: charge passes from the knob to the leaves.', plasticNo: 'Plastic is an insulator: no charge reaches the leaves, so they stay closed.', chart: 'Leaf angle against the distance to the rod', ok: 'Correct!', bad: (v: string) => `Wrong. α = ${v}°.`, need: 'Enter the angle.', right: 'Correct! A new mystery rod is ready.', wrong: 'No. Charge the electroscope with a known sign and see how the angle changes.', pick: 'Choose the mystery rod first.', col: { n: 'No.', rod: 'Rod', d: 'd, cm', f: 'Finger', a: 'α, °', ch: 'Check' }, yes: 'yes', no: 'no', jar: 'Electroscope', unk: '?' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const newMystery = () => (Math.random() < 0.5 ? -1 : 1) * kit.rand(8, 16) * 1e-9;
    let metal = true, rod: RodId = 'glass', mystery = newMystery(), qRod = ROD.glass, qE = 0, dist = 20, finger = false, a = 0, touchT = -1;
    const fullCharge = () => (rod === 'mystery' ? mystery : ROD[rod]);
    const dShown = () => (touchT < 0 ? dist : dist * Math.abs(Math.cos(Math.min(1, touchT / 0.8) * Math.PI)));
    const qLeaves = () => (metal ? leafCharge(qE, qRod, dShown() / 100) : 0);
    const truth = () => deg(leafAngle(qLeaves()));
    const stemSel = c.select<'metal' | 'plastic'>({ label: S.stem, options: [{ value: 'metal', text: S.copper }, { value: 'plastic', text: S.plastic }], value: 'metal', onChange: (v) => { metal = v === 'metal'; aE.clear(); c.msg.say(metal ? S.metalOk : S.plasticNo); } });
    const rodSel = c.select<RodId>({ label: S.rod, options: [{ value: 'glass', text: S.glass }, { value: 'ebonite', text: S.ebonite }, { value: 'mystery', text: S.mystery }], value: 'glass', onChange: (v) => { rod = v; qRod = fullCharge(); aE.clear(); } });
    const dS = c.slider({ label: S.d, unit: c.t('см', 'cm'), min: 2, max: 30, step: 1, value: dist, onInput: (v) => { dist = v; aE.clear(); } });
    const touchB = c.button(S.touch, () => { if (touchT < 0) touchT = 0; aE.clear(); });
    const fingerB = c.button(S.finger, () => { finger = !finger; fingerB.textContent = finger ? S.fingerOff : S.finger; aE.clear(); });
    const rerubB = c.button(S.rerub, () => { qRod = fullCharge(); aE.clear(); });
    const aE = c.entry({ label: S.a, unit: '°' });
    type Row = { rod: RodId; d: number; f: boolean; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const x = aE.read();
      if (x === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(x - truth()) <= 1 + 1e-9 + kit.slack(truth());
      table.add({ rod, d: dist, f: finger, a: x, ok });
      if (!finger && rod !== 'mystery') { pts[rod].points.push([dist, x]); pts[rod].points.sort((p, q) => p[0] - q[0]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(truth(), 0)));
      c.result({ rod, d_cm: dist, finger: finger ? 1 : 0, alpha_deg: x });
    }, 'pri');
    const guess = (s: number) => {
      if (rod !== 'mystery') { c.msg.say(S.pick); return; }
      if (Math.sign(mystery) === s) { c.msg.say(S.right); c.result({ mystery: s > 0 ? '+' : '−' }); mystery = newMystery(); qRod = mystery; }
      else c.msg.say(S.wrong);
    };
    const plusB = c.button(S.plus, () => guess(1)), minusB = c.button(S.minus, () => guess(-1));
    c.panel(c.group('', stemSel.el, rodSel.el, dS.el, c.acts(touchB), c.acts(fingerB, rerubB)), c.group('', aE.el, c.acts(recB), c.acts(plusB, minusB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.rod, cell: (r) => S[r.rod] },
      { head: S.col.d, cell: (r) => String(r.d) },
      { head: S.col.f, cell: (r) => (r.f ? S.yes : S.no) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('d, см', 'd, cm'), yLabel: 'α, °', x: [0, 30], y: [0, 60], legend: true });
    const pts = { glass: chart.add({ name: S.glass, color: '#3a9ad9', points: [], dots: true }), ebonite: chart.add({ name: S.ebonite, color: '#3b3b44', points: [], dots: true }) };

    const scaleArc = () => {
      ctx.strokeStyle = D.ink; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(X0, PY, RS, 0, Math.PI / 2); ctx.stroke();
      for (let d = 0; d <= 90; d += 2) {
        const s = Math.sin(rad(d)), co = Math.cos(rad(d)), Lt = d % 10 === 0 ? 10 : 5;
        kit.line(ctx, X0 + s * RS, PY + co * RS, X0 + s * (RS - Lt), PY + co * (RS - Lt), D.ink, d % 10 === 0 ? 1.2 : 0.8);
        if (d % 10 === 0) kit.txt(ctx, String(d), X0 + s * (RS + 13), PY + co * (RS + 13), { size: 10 });
      }
    };
    const leaf = (sgn: number, q: number) => {
      ctx.save(); ctx.translate(X0, PY); ctx.rotate(-sgn * a);
      ctx.fillStyle = 'rgba(214,190,110,0.9)'; ctx.strokeStyle = '#9b7a2f'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-1, 0); ctx.lineTo(sgn * 9, 6); ctx.lineTo(sgn * 7, LEAF); ctx.lineTo(-sgn * 1, LEAF - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      B.signs(ctx, sgn * 4, LEAF * 0.6, 12, q / 2, 1.5e-9, 3);
      ctx.restore();
    };
    const scene = () => {
      // jar
      ctx.fillStyle = 'rgba(225,238,248,0.55)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(150, 190, 260, 240, 18); ctx.fill(); ctx.stroke();
      kit.box(ctx, X0 - 40, 168, 80, 26, '#b98a5a', D.woodDark, 4);
      scaleArc();
      if (metal) { kit.line(ctx, X0, KY, X0, PY, '#b5651d', 4); kit.line(ctx, X0, PY, X0, PY + 6, '#b5651d', 3); }
      else kit.box(ctx, X0 - 4, KY, 8, PY - KY + 6, '#f4f0e2', '#b9b29a', 3);
      const ql = qLeaves();
      leaf(1, ql); leaf(-1, ql);
      B.chargedBall(ctx, X0, KY, 20, qE - ql, 1.5e-9, '#c9ccd3');
      // rod
      const tip = X0 + 24 + dShown() * PXD;
      const col = rod === 'glass' ? 'rgba(190,225,240,0.95)' : rod === 'ebonite' ? '#3b3b44' : '#8b7bb5';
      kit.box(ctx, tip, KY - 9, 300, 18, col, D.line, 8);
      B.signs(ctx, tip + 30, KY, 9, qRod / 3, 1.5e-9, 3); B.signs(ctx, tip + 60, KY, 9, qRod / 3, 1.5e-9, 3);
      if (rod === 'mystery') kit.txt(ctx, S.unk, tip + 150, KY, { size: 15, weight: 700, color: '#fff' });
      if (finger) { kit.box(ctx, X0 - 70, KY - 46, 60, 24, '#f1c9a5', '#b88b62', 11); kit.line(ctx, X0 - 18, KY - 30, X0 - 12, KY - 16, '#b88b62', 2); }
    };
    c.view3d(() => ({ metal, rod, d: dShown(), qRod, qE, qL: qLeaves(), finger, a }));
    c.loop((dt) => {
      if (touchT >= 0) {
        const before = touchT; touchT += dt;
        if (before < 0.4 && touchT >= 0.4) [qE, qRod] = contact(qE, qRod);
        if (touchT >= 0.8) touchT = -1;
      }
      if (finger) qE = metal ? grounded(qRod, dShown() / 100) : 0;
      a += (leafAngle(qLeaves()) - a) * Math.min(1, dt * 5);
      st.begin();
      kit.box(ctx, 0, H - 26, W, 26, D.table, null, 0);
      kit.box(ctx, 120, 430, 320, 8, D.woodDark, null, 2);
      scene();
      kit.txt(ctx, S.jar, X0, 448, { size: 12, color: D.mute });
      const tipX = X0 + Math.sin(a) * RS, tipY = PY + Math.cos(a) * RS;
      zoom(ctx, [tipX - 34, tipY - 22, 68, 44], [560, 200, 320, 196], () => scene(), S.zoomA);
      kit.txt(ctx, `d = ${dist} ${c.t('см', 'cm')}`, 560, 420, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, `${S.stem}: ${metal ? S.copper : S.plastic}`, 880, 420, { size: 12, align: 'right', color: metal ? D.mute : D.orange });
    });
    c.msg.say(c.t('Таяқшаны шарға жақындатып, жапырақшаларды бақылаңыз.', 'Bring the rod towards the knob and watch the leaves.'));
  },
});
