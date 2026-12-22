/** 11.3C-4 Nuclear reactions and conservation laws: measure the ranges of the two α particles of ⁷Li + p → 2α (and ⁶Li + d → 2α) in a cloud chamber, get their energies and the measured Q, compare it with Q from the mass defect; then find unknown particles from the conservation of A and Z. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import * as Q from '../_lib/QA-F';
import { REACTIONS, unknown, qOf, label, MEAS, qMass, alphas, energyOf, qMeasured } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Литий ядросының протонмен ыдырау реакциясында (Кокрофт пен Уолтон тәжірибесі) пайда болған екі α-бөлшектің Вильсон камерасындағы жүгірісін өлшеп, олардың энергиясын анықтау, реакцияның энергетикалық шығымын $Q$ тәжірибеден табу және оны массалар айырымы бойынша есептелген мәнмен салыстыру; ядролық реакцияларда массалық сан мен зарядтың сақталуын тексеру.',
    equipment: ['Протондар мен дейтрондардың үдеткіші (0,2–0,6 МэВ)', 'Литий нысаналары (⁷Li және ⁶Li)', 'Вильсон камерасы және оның суреттері', 'Миллиметрлік бөліктері бар сызғыш және ұлғайтқыш', 'Атом массаларының кестесі'],
    theory: [
      'Ядролық реакцияда нуклондар саны мен электр заряды сақталады: $ΣA$ және $ΣZ$ реакцияға дейін және одан кейін бірдей. Толық энергия мен импульс те сақталады.',
      'Реакцияның энергетикалық шығымы бөлшектер массаларының айырымымен анықталады: $$Q = (Σm_"бас" - Σm_"соң") c^2$$ 1 м.а.б. массаға $931,5 "МэВ"$ энергия сәйкес келеді. ${}_3^7"Li" + {}_1^1 p → 2 {}_2^4"He"$ реакциясы үшін $Q = 17,35 "МэВ"$, ${}_3^6"Li" + {}_1^2 d → 2 {}_2^4"He"$ үшін $Q = 22,37 "МэВ"$.',
      'Энергияның сақталу заңы бойынша ұшып келген бөлшектің кинетикалық энергиясы $T$ мен $Q$ екі α-бөлшекке беріледі: $$E_1 + E_2 = T + Q, Q = E_1 + E_2 - T$$',
      'α-бөлшек ауада атомдарды иондап, энергиясын біртіндеп жоғалтады да, белгілі бір жол жүріп тоқтайды. Бұл жол — бөлшектің жүгірісі $R$. Қалыпты қысымдағы ауада Гейгер ережесі орындалады: $$R = 0,31·E^{3/2}, E = (R/{0,31})^{2/3}$$ мұндағы $R$ сантиметрмен, $E$ мегаэлектронвольтпен алынады.',
    ],
    steps: [
      'Реакцияны және үдетілген бөлшектердің энергиясын $T$ таңдаңыз. Камерада бір оқиғаның екі α-бөлшегінің тректері көрінеді.',
      'Сызғышты 1-трек бойымен қойыңыз («Сызғыш» тізімінен таңдаңыз немесе трекке басыңыз). Ұлғайтқыштан трек аяқталатын жерді миллиметрге дейін оқып, $R_1$ енгізіңіз. 2-трек үшін $R_2$ мәнін дәл осылай өлшеңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Кесте Гейгер ережесі бойынша $E_1$, $E_2$ энергияларын және $Q = E_1 + E_2 - T$ мәнін есептейді.',
      '«Жаңа сурет» батырмасымен келесі оқиғаны алыңыз. Әр энергияда кемінде 2 оқиғаны, үш энергияның бәрінде өлшеңіз, содан кейін екінші реакция үшін қайталаңыз.',
      '$E_1 + E_2$ шамасының $T$-ға тәуелділік графигінде түзудің $T = 0$ кездегі мәні $Q$-ға тең. Оны массалар айырымы бойынша есептелген $Q$-мен салыстырыңыз.',
      '2-бөлім. Төмендегі тізімнен реакцияны таңдап, $X$ бөлшегінің $A$ және $Z$ сандарын сақталу заңдары бойынша табыңыз, енгізіп, «A, Z тексеру» батырмасын басыңыз.',
    ],
    questions: [
      'Өлшеуіңізден шыққан $Q$ мәні массалар айырымы бойынша есептелген мәннен неше пайызға ауытқиды? Бұл тәжірибе $E = mc^2$ байланысын қалай растайды?',
      'Неге бір оқиғадағы екі α-бөлшектің жүгірістері әртүрлі, ал кестедегі $E_1 + E_2 - T$ мәні барлық оқиғада бірдей дерлік? Бұл қандай сақталу заңдарының салдары?',
      'Графигіңіздегі түзудің еңісі неге 1-ге жақын? Сызғышпен оқудың 1 мм қателігі $E$ мен $Q$-ға қандай қателік береді?',
      '⁶Li + d реакциясы неге көбірек энергия бөледі? 2-бөлімдегі реакциялардың қайсысы энергия сіңіреді және оны жүргізу үшін не қажет?',
    ],
  },
  en: {
    aim: 'To measure in a cloud chamber the ranges of the two α particles produced when lithium is split by protons (the Cockcroft–Walton experiment), find their energies and the energy yield $Q$ of the reaction from experiment, and compare it with the value calculated from the masses; to check that mass number and charge are conserved in nuclear reactions.',
    equipment: ['An accelerator for protons and deuterons (0.2–0.6 MeV)', 'Lithium targets (⁷Li and ⁶Li)', 'A cloud chamber and its photographs', 'A ruler with millimetre divisions and a magnifier', 'A table of atomic masses'],
    theory: [
      'In a nuclear reaction the number of nucleons and the electric charge are conserved: $ΣA$ and $ΣZ$ are the same before and after the reaction. Total energy and momentum are conserved too.',
      'The energy yield of a reaction comes from the difference of the masses: $$Q = (Σm_"before" - Σm_"after") c^2$$ A mass of 1 u corresponds to $931.5 "MeV"$. For ${}_3^7"Li" + {}_1^1 p → 2 {}_2^4"He"$ the yield is $Q = 17.35 "MeV"$, for ${}_3^6"Li" + {}_1^2 d → 2 {}_2^4"He"$ it is $Q = 22.37 "MeV"$.',
      'By the conservation of energy, the kinetic energy $T$ of the incoming particle and $Q$ go to the two α particles: $$E_1 + E_2 = T + Q, Q = E_1 + E_2 - T$$',
      'An α particle ionises the atoms of air, loses its energy bit by bit and stops after a definite path, its range $R$. In air at normal pressure Geiger’s rule holds: $$R = 0.31·E^{3/2}, E = (R/{0.31})^{2/3}$$ with $R$ in centimetres and $E$ in megaelectronvolts.',
    ],
    steps: [
      'Choose the reaction and the energy $T$ of the accelerated particles. The chamber shows the tracks of the two α particles of one event.',
      'Lay the ruler along track 1 (choose it in the "Ruler" list or click the track). Read in the magnifier where the track ends, to a millimetre, and enter $R_1$. Measure $R_2$ for track 2 the same way.',
      'Press "Record in the table". The table works out the energies $E_1$ and $E_2$ by Geiger’s rule and $Q = E_1 + E_2 - T$.',
      'Take the next event with "New photo". Measure at least 2 events at each of the three energies, then repeat for the second reaction.',
      'On the graph of $E_1 + E_2$ against $T$ the value of the line at $T = 0$ equals $Q$. Compare it with $Q$ calculated from the masses.',
      'Part 2. Choose a reaction in the list below, find $A$ and $Z$ of the particle $X$ from the conservation laws, enter them and press "Check A, Z".',
    ],
    questions: [
      'By what percentage does your measured $Q$ differ from the value calculated from the masses? How does this experiment confirm $E = mc^2$?',
      'Why do the two α particles of one event have different ranges, while $E_1 + E_2 - T$ in your table is almost the same for every event? Which conservation laws does this show?',
      'Why is the slope of the line on your graph close to 1? What error in $E$ and $Q$ does a 1 mm error in reading the ruler give?',
      'Why does ⁶Li + d release more energy? Which of the reactions in part 2 absorb energy, and what is needed to make them go?',
    ],
  },
};

const W = 900, H = 500, C = { x: 235, y: 250, r: 222 }, PX = 14; // chamber photo: 14 px per cm
const MG = { x: 480, y: 34, w: 410, h: 160 }, MK = MG.w / 3; // magnifier: 3 cm wide

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Вильсон камерасы: литий нысанасы, протондар шоғы, екі α-бөлшектің тректері, трек бойымен қойылған сызғыш, ұлғайтқыш және энергия балансы', re: 'Реакция', T: 'Бөлшектер энергиясы T', MeV: 'МэВ', cm: 'см', photo: 'Жаңа сурет', ruler: 'Сызғыш', tr: (k: number) => `${k}-трек бойымен`, R1: 'Жүгіріс R₁', R2: 'Жүгіріс R₂', need: 'Екі тректің де жүгірісін енгізіңіз.', ok: (q: string, m: string) => `Дұрыс! Q = ${q} МэВ (массалар бойынша ${m} МэВ). Жаңа сурет алыңыз.`, bad: (k: number) => `${k}-тректің жүгірісі дәл оқылмады. Ұлғайтқышта трек аяқталатын соңғы тамшыны сызғыш бөлігімен салыстырыңыз.`, mag: (k: number) => `Ұлғайтқыш: ${k}-тректің соңы`, target: 'Li нысанасы', ev: (n: number) => `Оқиға № ${n}`, geiger: 'R = 0,31·E·√E (R — см, E — МэВ)', qf: 'Q = E₁ + E₂ − T', before: 'Дейін: T + Q', after: 'Кейін: E₁ + E₂', bal: 'Энергия балансы, МэВ', rec: 'жазылмаған', p2: '2-бөлім: белгісіз бөлшек X', rx: 'Реакция', A: 'Массалық сан A', Z: 'Зарядтық сан Z', chk: 'A, Z тексеру', needAZ: 'A және Z енгізіңіз.', okAZ: (s: string) => `Дұрыс! X = ${s}.`, badA: 'Массалық сандардың қосындысы сақталмайды.', badZ: 'Зарядтық сандардың қосындысы сақталмайды.', exo: 'энергия бөледі', endo: 'энергия сіңіреді', col: { i: '№', r: 'Реакция', T: 'T, МэВ', R1: 'R₁, см', R2: 'R₂, см', E1: 'E₁, МэВ', E2: 'E₂, МэВ', Q: 'Q = E₁ + E₂ − T, МэВ', Qm: 'Q (массалар), МэВ', ch: 'Тексеру' }, chart: 'α-бөлшектердің энергиялар қосындысының T-ға тәуелділігі', res: (s: string) => `Графиктен ($T = 0$ кезде): ${s}` },
      { scene: 'A cloud chamber: the lithium target, the proton beam, the tracks of two α particles, a ruler laid along a track, a magnifier and the energy balance', re: 'Reaction', T: 'Particle energy T', MeV: 'MeV', cm: 'cm', photo: 'New photo', ruler: 'Ruler', tr: (k: number) => `along track ${k}`, R1: 'Range R₁', R2: 'Range R₂', need: 'Enter the ranges of both tracks.', ok: (q: string, m: string) => `Correct! Q = ${q} MeV (from the masses ${m} MeV). Take a new photo.`, bad: (k: number) => `The range of track ${k} is not read correctly. In the magnifier compare the last droplet of the track with the ruler divisions.`, mag: (k: number) => `Magnifier: end of track ${k}`, target: 'Li target', ev: (n: number) => `Event No. ${n}`, geiger: 'R = 0.31·E·√E (R in cm, E in MeV)', qf: 'Q = E₁ + E₂ − T', before: 'Before: T + Q', after: 'After: E₁ + E₂', bal: 'Energy balance, MeV', rec: 'not recorded', p2: 'Part 2: the unknown particle X', rx: 'Reaction', A: 'Mass number A', Z: 'Charge number Z', chk: 'Check A, Z', needAZ: 'Enter A and Z.', okAZ: (s: string) => `Correct! X = ${s}.`, badA: 'The sum of mass numbers is not conserved.', badZ: 'The sum of charge numbers is not conserved.', exo: 'releases energy', endo: 'absorbs energy', col: { i: 'No.', r: 'Reaction', T: 'T, MeV', R1: 'R₁, cm', R2: 'R₂, cm', E1: 'E₁, MeV', E2: 'E₂, MeV', Q: 'Q = E₁ + E₂ − T, MeV', Qm: 'Q (masses), MeV', ch: 'Check' }, chart: 'Sum of the α energies against T', res: (s: string) => `From the graph (at $T = 0$): ${s}` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    type Ev = { mi: number; T: number; R: [number, number]; dir: [number, number]; seed: number; off: number[]; t0: number; done?: [number, number] };
    let mi = 0, T = 0.4, sel = 0, clock = 0, count = 0, ev: Ev;
    const short = (m: (typeof MEAS)[number]) => `${m.tA}Li(${m.bs},α)α`.replace(/^\d/, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
    const fog = Array.from({ length: 140 }, (_, i) => { const r = F.rng(7 + i); return [r() * 2 - 1, r() * 2 - 1, r()]; });
    const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
    const newEvent = () => {
      const phi = (0.9 + Math.random() * 1.35) * (Math.random() < 0.5 ? 1 : -1), a = alphas(MEAS[mi], T, phi);
      const R = a.E.map((E) => Math.round(0.31 * E ** 1.5 * (1 + 0.006 * gauss()) * 1000) / 1000) as [number, number];
      ev = { mi, T, R, dir: a.dir, seed: Math.floor(Math.random() * 1000), off: [Math.random() - 0.5, Math.random() - 0.5], t0: clock };
      count++; r1E.clear(); r2E.clear();
    };
    const mSel = c.select<string>({ label: S.re, options: MEAS.map((m, i) => ({ value: String(i), text: m[L] })), value: '0', onChange: (v) => { mi = Number(v); newEvent(); } });
    const tSel = c.select<string>({ label: S.T, options: [0.2, 0.4, 0.6].map((v) => ({ value: String(v), text: `${c.n(v, 2)} ${S.MeV}` })), value: '0.4', onChange: (v) => { T = Number(v); newEvent(); } });
    const phB = c.button(S.photo, () => newEvent());
    const rSel = c.select<string>({ label: S.ruler, options: [0, 1].map((k) => ({ value: String(k), text: S.tr(k + 1) })), value: '0', onChange: (v) => (sel = Number(v)) });
    const r1E = c.entry({ label: S.R1, unit: S.cm }), r2E = c.entry({ label: S.R2, unit: S.cm });
    type Row = { mi: number; T: number; R: [number, number]; ok: [boolean, boolean] };
    const recB = c.button(c.w.record, () => {
      const a = r1E.read(), b = r2E.read();
      if (a === null || b === null || a <= 0 || b <= 0) { c.msg.say(S.need); return; }
      const ok: [boolean, boolean] = [N.withinHalf(a, ev.R[0], 0.1), N.withinHalf(b, ev.R[1], 0.1)];
      table.add({ mi: ev.mi, T: ev.T, R: [a, b], ok });
      ev.done = [energyOf(a), energyOf(b)];
      series[ev.mi].points.push([ev.T, ev.done[0] + ev.done[1]]);
      const out = MEAS.map((m, i) => { const p = series[i].points; if (new Set(p.map((q) => q[0])).size < 2) { fits[i].points = []; return ''; } const f = N.fitLine(p); fits[i].points = [[0, f.a], [0.7, f.a + 0.7 * f.b]]; return `${short(m)}: $Q ≈ ${c.n(f.a, 2)} "${S.MeV}"$`; }).filter(Boolean);
      if (out.length) res.set(S.res(out.join('; ')));
      chart.draw();
      const qm = qMeasured(ev.done[0], ev.done[1], ev.T);
      c.msg.say(ok[0] && ok[1] ? S.ok(c.n(qm, 2), c.n(qMass(MEAS[ev.mi]), 2)) : S.bad(ok[0] ? 2 : 1));
      c.result({ reaction: MEAS[ev.mi].id, T_MeV: ev.T, R1_cm: a, R2_cm: b, Q_MeV: Math.round(qm * 100) / 100 });
    }, 'pri');
    const res = c.note('');
    // part 2: the unknown particle
    let ri = 0;
    const eqTxt = (solved: boolean) => { const r = REACTIONS[ri]; return `${r.in.map(label).join(' + ')} → ${r.out.map((q, i) => (i === r.x && !solved ? `${(q.n ?? 1) > 1 ? q.n : ''}X` : label(q))).join(' + ')}`; };
    const eqN = c.note(eqTxt(false));
    const xSel = c.select<string>({ label: S.rx, options: REACTIONS.map((x, i) => ({ value: String(i), text: `${x.year} — ${x[L]}` })), value: '0', onChange: (v) => { ri = Number(v); eqN.set(eqTxt(false)); aE.clear(); zE.clear(); } });
    const aE = c.entry({ label: S.A, unit: '' }), zE = c.entry({ label: S.Z, unit: '' });
    const azB = c.button(S.chk, () => {
      const a = aE.read(), z = zE.read();
      if (a === null || z === null) { c.msg.say(S.needAZ); return; }
      const r = REACTIONS[ri], u = unknown(r), ok = a === u.A && z === u.Z, q = qOf(r);
      if (ok) eqN.set(`${eqTxt(true)};  Q = ${c.n(q, 2)} ${S.MeV}: ${q > 0 ? S.exo : S.endo}`);
      c.msg.say(ok ? S.okAZ(label({ ...r.out[r.x], n: 1 })) : a !== u.A ? S.badA : S.badZ);
      c.result({ reaction: r.id, A: a, Z: z });
    });
    c.panel(c.group('', mSel.el, tSel.el, c.acts(phB), rSel.el), c.group('', r1E.el, r2E.el, c.acts(recB), res.el), c.group(S.p2, xSel.el, eqN.el, aE.el, zE.el, c.acts(azB)));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (r) => short(MEAS[r.mi]) },
      { head: S.col.T, cell: (r) => c.n(r.T, 2) },
      { head: S.col.R1, cell: (r) => c.n(r.R[0], Math.round(r.R[0] * 100) % 10 ? 2 : 1) },
      { head: S.col.R2, cell: (r) => c.n(r.R[1], Math.round(r.R[1] * 100) % 10 ? 2 : 1) },
      { head: S.col.E1, cell: (r) => c.n(energyOf(r.R[0]), 2) },
      { head: S.col.E2, cell: (r) => c.n(energyOf(r.R[1]), 2) },
      { head: S.col.Q, cell: (r) => c.n(qMeasured(energyOf(r.R[0]), energyOf(r.R[1]), r.T), 2) },
      { head: S.col.Qm, cell: (r) => c.n(qMass(MEAS[r.mi]), 2) },
      { head: S.col.ch, cell: (r) => r.ok.map((o) => (o ? '✓' : '✗')).join(' ') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('T, МэВ', 'T, MeV'), yLabel: c.t('E₁ + E₂, МэВ', 'E₁ + E₂, MeV'), x: [0, 0.7], y: [16, 24], legend: true });
    const series = MEAS.map((m, i) => chart.add({ name: short(m), color: i ? '#7a4fc2' : '#d64535', points: [], dots: true }));
    const fits = MEAS.map((m, i) => chart.add({ name: c.t(`түзу, ${short(m)}`, `line, ${short(m)}`), color: i ? '#b9a6dd' : '#e8a199', points: [], dash: [6, 4] }));
    newEvent();

    const tip = (k: number) => [C.x + Math.cos(ev.dir[k]) * ev.R[k] * PX, C.y - Math.sin(ev.dir[k]) * ev.R[k] * PX] as const;
    F.dragger(st, {
      pick: (x, y) => { const d = [0, 1].map((k) => { const [tx, ty] = tip(k), L2 = (tx - C.x) ** 2 + (ty - C.y) ** 2, t = Math.max(0, Math.min(1, ((x - C.x) * (tx - C.x) + (y - C.y) * (ty - C.y)) / L2)); return Math.hypot(x - C.x - t * (tx - C.x), y - C.y - t * (ty - C.y)); }); const k = d[0] < d[1] ? 0 : 1; return d[k] < 14 ? k : null; },
      move: (k) => { sel = k; },
      drop: (k) => { const s = rSel.el.querySelector('select'); if (s) s.value = String(k); },
    });

    c.view3d(() => ({ mi, T, ev, count, ri }));
    c.loop((dt) => {
      clock += dt;
      const m = MEAS[ev.mi], grow = Math.min(1, (clock - ev.t0) / 0.6);
      st.begin();
      // —— the chamber ——
      const g = ctx.createRadialGradient(C.x, C.y, 20, C.x, C.y, C.r);
      g.addColorStop(0, '#2a303b'); g.addColorStop(1, '#14171d');
      kit.circle(ctx, C.x, C.y, C.r + 7, '#d5d9e0', D.line, 2);
      kit.circle(ctx, C.x, C.y, C.r, g as unknown as string, D.metalDark, 2);
      for (const [fx, fy, s] of fog) if (fx * fx + fy * fy < 0.95) kit.circle(ctx, C.x + fx * C.r, C.y + fy * C.r, 0.6 + s, `rgba(235,238,244,${0.12 + 0.18 * s})`, null);
      // beam pipe, beam and target
      kit.box(ctx, C.x - C.r - 8, C.y - 7, C.r - 6, 14, '#9aa1ad', D.line, 2);
      for (let k = 0; k < 6; k++) { const x = C.x - C.r + ((clock * 160 + k * 38) % (C.r - 18)); kit.circle(ctx, x, C.y, 2.2, '#ff8f7d', null); }
      kit.box(ctx, C.x - 3, C.y - 12, 6, 24, '#c6ccd6', '#e9edf3', 1);
      kit.txt(ctx, `${m.bs}, T = ${c.n(ev.T, 2)} ${S.MeV}`, C.x - 120, C.y - 20, { size: 12, color: '#f0f2f6' });
      kit.txt(ctx, S.target, C.x + 4, C.y + 24, { size: 11, color: '#cfd5df', align: 'left' });
      if (grow < 1) kit.circle(ctx, C.x, C.y, 6 + 30 * grow, `rgba(255,210,140,${0.6 * (1 - grow)})`, null);
      // the two α tracks and the ruler along the chosen one
      for (const k of [0, 1]) { const [tx, ty] = tip(k); Q.track(ctx, C.x, C.y, tx, ty, ev.seed + k, { grow, tail: 7 }); kit.txt(ctx, String(k + 1), tx + Math.cos(ev.dir[k]) * 14, ty - Math.sin(ev.dir[k]) * 14, { size: 13, weight: 700, color: k === sel ? '#ffd166' : '#cfd5df' }); }
      Q.rulerAlong(ctx, C.x, C.y, -ev.dir[sel], Math.min(15, Math.ceil(ev.R[sel]) + 1), PX, { off: 7 });
      const [ex, ey] = tip(sel);
      ctx.strokeStyle = 'rgba(29,43,216,0.75)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.strokeRect(ex - 18, ey - 18, 36, 36); ctx.setLineDash([]);
      kit.line(ctx, ex + (ex > MG.x ? 0 : 18), ey - 18, MG.x, MG.y + MG.h, 'rgba(29,43,216,0.35)', 1, [4, 3]);

      // —— magnifier at the end of the chosen track ——
      const R = ev.R[sel], a0 = Math.round((R - 1.5 + 0.9 * ev.off[sel]) * 10) / 10, X = (v: number) => MG.x + (v - a0) * MK;
      ctx.save(); ctx.beginPath(); ctx.rect(MG.x, MG.y, MG.w, MG.h); ctx.clip();
      ctx.fillStyle = '#1b1f27'; ctx.fillRect(MG.x, MG.y, MG.w, MG.h);
      for (const [fx, fy, s] of fog.slice(0, 50)) kit.circle(ctx, MG.x + (fx + 1) * MG.w / 2, MG.y + (fy + 1) * 45, 1 + 2 * s, `rgba(235,238,244,${0.08 + 0.12 * s})`, null);
      if (grow >= 1) Q.track(ctx, MG.x - 40, MG.y + 70, X(R), MG.y + 70, ev.seed * 3 + sel, { w: 5, tail: 18, alpha: 0.95 });
      const ry = MG.y + 92;
      ctx.fillStyle = 'rgba(243,227,185,0.96)'; ctx.fillRect(MG.x, ry, MG.w, MG.h);
      for (let v = Math.ceil(a0 * 10) / 10; v <= a0 + 3.001; v += 0.1) {
        const r = Math.round(v * 10), x = Math.round(X(v)) + 0.5;
        kit.line(ctx, x, ry, x, ry + (r % 10 === 0 ? 22 : r % 5 === 0 ? 15 : 9), D.ink, r % 10 === 0 ? 1.4 : 1);
        if (r % 10 === 0 && x > MG.x + 14 && x < MG.x + MG.w - 14) kit.txt(ctx, String(r / 10), x, ry + 36, { size: 14, weight: 600 });
      }
      kit.txt(ctx, S.cm, MG.x + MG.w - 8, ry + 54, { size: 11, color: D.mute, align: 'right' });
      ctx.restore();
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.strokeRect(MG.x, MG.y, MG.w, MG.h);
      kit.txt(ctx, S.mag(sel + 1), MG.x, MG.y - 12, { size: 12, weight: 600, align: 'left' });

      // —— reaction card ——
      kit.box(ctx, MG.x, 212, MG.w, 122, D.soft, D.rule, 6);
      kit.txt(ctx, `${m.tA === 7 ? '⁷₃Li + ¹₁p' : '⁶₃Li + ²₁d'}  →  ⁴₂He + ⁴₂He`, MG.x + 14, 234, { size: 17, weight: 600, align: 'left' });
      kit.txt(ctx, S.ev(count), MG.x + MG.w - 14, 234, { size: 12, color: D.mute, align: 'right' });
      kit.txt(ctx, c.t('Гейгер ережесі:', 'Geiger’s rule:') + '  ' + S.geiger, MG.x + 14, 264, { size: 13, align: 'left' });
      kit.txt(ctx, c.t('Энергияның сақталуы:', 'Energy conservation:') + '  ' + S.qf, MG.x + 14, 290, { size: 13, align: 'left' });
      kit.txt(ctx, c.t('Сызғыш суреттегі трек бойымен қойылған, бөлігі 1 мм.', 'The ruler lies along the track on the photo, divisions 1 mm.'), MG.x + 14, 316, { size: 12, color: D.mute, align: 'left' });

      // —— energy balance of this event ——
      const bx = 600, k = 9.2, qm = qMass(m);
      kit.txt(ctx, S.bal, MG.x, 356, { size: 12, weight: 600, align: 'left' });
      const bar = (y: number, parts: [number, string][], text: string) => {
        let x = bx;
        for (const [v, col] of parts) { kit.box(ctx, x, y - 11, v * k, 22, col, null, 2); x += v * k; }
        kit.txt(ctx, text, x + 8, y, { size: 12, align: 'left' });
      };
      kit.txt(ctx, S.before, MG.x, 388, { size: 12, align: 'left' });
      bar(388, [[ev.T, '#6c8fe0'], [qm, '#e4a35a']], `${c.n(ev.T + qm, 2)} ${S.MeV}`);
      kit.txt(ctx, S.after, MG.x, 424, { size: 12, align: 'left' });
      if (ev.done) bar(424, [[ev.done[0], '#5fae78'], [ev.done[1], '#9fd2ad']], `${c.n(ev.done[0] + ev.done[1], 2)} ${S.MeV}`);
      else kit.txt(ctx, S.rec, bx, 424, { size: 12, color: D.mute, align: 'left' });
      kit.txt(ctx, c.t('көк — T, сары — Q (массалар бойынша), жасыл — E₁ және E₂ (өлшеу)', 'blue — T, amber — Q (from masses), green — E₁ and E₂ (measured)'), MG.x, 458, { size: 11, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Сызғышты 1-трек бойымен қойып, ұлғайтқыштан оның жүгірісін оқыңыз.', 'Lay the ruler along track 1 and read its range in the magnifier.'));
  },
});
