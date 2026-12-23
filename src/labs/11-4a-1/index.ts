/** 11.4A-1 The Standard Model: measure V-shaped decays of neutral strange particles on bubble-chamber photographs (sagitta, opening angle, invariant mass), then check the conservation laws of the decay with its quark content. */
import * as kit from '../../kit';
import { mark } from '../_lib/D-mech';
import { rng } from '../_lib/F-nuclear';
import { loupe, bubbles, edgeRuler, protractorK } from '../_lib/QA-E';
import { FUNDAMENTAL, M, FILM, EVENTS, DECAYS, eventGeom, onArc, pFromR, rFromSagitta, invMass, charge, baryonNumber, strangeness, sameContent, quarkCharge, thirds, type DecayId } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көпіршікті камераның фотосуреттері бойынша бейтарап оғаш бөлшектердің V тәрізді ыдырауын зерттеу: іздердің қисықтық радиусы мен ашылу бұрышын өлшеп, бөлшектердің импульсін және ыдыраған бөлшектің инвариантты массасын табу, оны белгілі массалармен салыстырып бөлшекті анықтау; ыдыраудың кварктық құрамы бойынша сақталу заңдарын тексеру.',
    equipment: ['Магнит өрісіндегі ($B = 1,5$ Тл) сутекті көпіршікті камераның 6 фотосуреті (масштабы $1 : 1$)', 'Миллиметрлік бөліктері бар мөлдір сызғыш және ұлғайтқыш', 'Транспортир (бөлігі $1°$)', 'Бөлшектер массаларының кестесі, кварктар кестесі'],
    theory: [
      'Бейтарап бөлшек камерада із қалдырмайды. Ол екі зарядталған бөлшекке ыдырағанда, олардың іздері V әрпіне ұқсайды. Бейтарап $K^0$ және $Λ^0$ бөлшектері ($s$-кварты бар оғаш бөлшектер) әлсіз әсерлесу арқылы баяу ыдырайды ($∼10^{-10}$ с), сондықтан пайда болған нүктесінен бірнеше сантиметр ұшып барып ыдырайды: K⁰ → π⁺ + π⁻, Λ⁰ → p + π⁻, Λ̄⁰ → p̄ + π⁺.',
      'Суретке перпендикуляр $B$ өрісінде заряды $e$ бөлшек шеңбер доғасымен қозғалады: $p = eBr$. Ыңғайлы бірліктерде $p = 2,998·B·r$ (МэВ/$c$, Тл, см). Оң және теріс бөлшектер қарама-қарсы жаққа бұрылады. Баяу ауыр бөлшектің (протонның) ізі қалыңырақ: онда көпіршіктер жиірек орналасады.',
      'Радиусты сагитта әдісімен табады: доғаның екі нүктесін қосатын хорданың ұзындығы $L$, ал хорданың ортасынан доғаға дейінгі қашықтық (сагитта) $s$ болса, $$r = {L^2}/{8s} + s/2$$',
      'Ыдыраған бөлшектің массасы өнімдердің энергиясы мен импульсінен табылады (инвариантты масса): $$Mc^2 = √{m_1^2c^4 + m_2^2c^4 + 2(E_1E_2 - p_1p_2c^2 "cos" θ)}$$ мұндағы $E = √{p^2c^2 + m^2c^4}$, ал $θ$ — V төбесінде іздерге жүргізілген жанамалар арасындағы ашылу бұрышы. Табылған $M$-ді массалар кестесімен салыстырып, бөлшекті анықтайды.',
      'Ыдырау кезінде заряд $Q$ пен бариондық сан $B$ сақталады. Ал оғаштық $S$ (әр $s$-кварк $-1$, әр s̄ антикваркы $+1$) әлсіз ыдырауда бірге өзгереді: $s$-кварк $u$-кваркқа айналады. Сондықтан бұл бөлшектер ұзақ өмір сүреді.',
    ],
    steps: [
      '«1. Іздерді өлшеу» бөлімінде оқиғаны таңдаңыз. Суреттен шоқ бөлшегінің ізін, ол тоқтаған өзара әсерлесу нүктесін және одан бірнеше сантиметр қашықтағы V ыдырауын табыңыз. $B$ суреттің ішіне бағытталған: қай іздің оң, қайсысының теріс екенін тексеріңіз.',
      'Әр іздің бойында ұзындығы $L$ хорда белгіленген, хорданың ортасына перпендикуляр сызғыш қойылған. Ұлғайтқыштан сызғыштың нөлі (хорда) мен із арасындағы сагиттаны $s_+$ және $s_-$ $0,1$ см дәлдікпен оқыңыз.',
      'Транспортирдің нөлі оң іздің жанамасы бойымен қойылған. Ұлғайтқыштан теріс іздің жанамасы қиятын бөлікті оқып, ашылу бұрышын $θ$ $1°$ дәлдікпен табыңыз.',
      'Іздердің қалыңдығына қарап ыдырауды (гипотезаны) таңдаңыз, көрсетулерді енгізіп, «Кестеге жазу» батырмасын басыңыз. Кестеде $p_+$, $p_-$ және $M$ есептеледі: $M$ таңдалған бөлшектің массасына жуық болуы керек. Барлық 6 оқиғаны өлшеңіз.',
      '«2. Кварктық құрам» бөлімінде әр ыдырау үшін бөлшектерді кварктардан құрастырып, $Q$, $B$, $S$ сақтала ма екенін қараңыз да, «Тексеру» батырмасын басыңыз.',
    ],
    questions: [
      'Өлшеулеріңіз бойынша $K^0$ және $Λ^0$ оқиғаларының инвариантты массасының орташа мәні қандай? Ол кестедегі $497,6$ және $1115,7$ МэВ/$c^2$ мәндерінен неше пайызға ауытқиды?',
      '$Λ^0$ ыдырауларында оң іздің радиусы теріс іздікінен әлдеқайда үлкен. Неліктен? Протон ізінің қалыңдығы туралы не байқадыңыз?',
      'Сагиттаны $0,1$ см қателікпен оқу радиус пен импульстің салыстырмалы қателігіне қалай әсер етеді? Сіздің оқиғаларыңыздың қайсысында бұл қателік ең үлкен?',
      'Λ⁰ → p + π⁻ ыдырауында қай шамалар сақталады, қайсысы сақталмайды? Бұл $Λ^0$-дің туған нүктесінен бірнеше сантиметр ұшып барып ыдырайтынын қалай түсіндіреді?',
    ],
  },
  en: {
    aim: 'To study V-shaped decays of neutral strange particles on bubble-chamber photographs: to measure the radii of curvature of the tracks and the opening angle, find the momenta of the particles and the invariant mass of the decaying particle, and identify it by comparing with known masses; and to check the conservation laws of the decay from its quark content.',
    equipment: ['6 photographs of a hydrogen bubble chamber in a magnetic field ($B = 1.5$ T), scale $1 : 1$', 'A transparent ruler with millimetre marks and a magnifier', 'A protractor ($1°$ divisions)', 'A table of particle masses and a table of quarks'],
    theory: [
      'A neutral particle leaves no track in the chamber. When it decays into two charged particles, their tracks look like the letter V. The neutral $K^0$ and $Λ^0$ (strange particles, which contain an $s$ quark) decay slowly through the weak interaction ($∼10^{-10}$ s), so they fly a few centimetres from where they were made before they decay: K⁰ → π⁺ + π⁻, Λ⁰ → p + π⁻, Λ̄⁰ → p̄ + π⁺.',
      'In a field $B$ perpendicular to the photograph a particle of charge $e$ moves on an arc of a circle: $p = eBr$. In handy units $p = 2.998·B·r$ (MeV/$c$, T, cm). Positive and negative particles turn opposite ways. A slow heavy particle (a proton) leaves a thicker track: its bubbles lie closer together.',
      'The radius is found by the sagitta method: if a chord joining two points of the arc has length $L$ and the distance from the middle of the chord to the arc (the sagitta) is $s$, then $$r = {L^2}/{8s} + s/2$$',
      'The mass of the decaying particle follows from the energies and momenta of the products (the invariant mass): $$Mc^2 = √{m_1^2c^4 + m_2^2c^4 + 2(E_1E_2 - p_1p_2c^2 "cos" θ)}$$ where $E = √{p^2c^2 + m^2c^4}$ and $θ$ is the opening angle between the tangents to the tracks at the point of the V. Comparing $M$ with a table of masses identifies the particle.',
      'In the decay the charge $Q$ and the baryon number $B$ are conserved. The strangeness $S$ (each $s$ quark $-1$, each s̄ antiquark $+1$) changes by one in a weak decay: an $s$ quark turns into a $u$ quark. This is why these particles live so long.',
    ],
    steps: [
      'In Part 1, Measuring the tracks, choose an event. On the photograph find the track of a beam particle, the interaction point where it stops, and the V of the decay a few centimetres away. $B$ points into the photograph: check which track is positive and which is negative.',
      'A chord of length $L$ is marked along each track, and a ruler is laid across the middle of the chord. In the magnifiers read the sagittas $s_+$ and $s_-$ between the zero of the ruler (the chord) and the track, to $0.1$ cm.',
      'The zero of the protractor lies along the tangent to the positive track. In the magnifier read where the tangent to the negative track crosses the scale: this is the opening angle $θ$, to $1°$.',
      'From the thickness of the tracks choose the decay (your hypothesis), enter the readings and press Record in the table. The table works out $p_+$, $p_-$ and $M$: $M$ should be close to the mass of the particle you chose. Measure all 6 events.',
      'In Part 2, Quark content, build the particles of each decay from quarks, see whether $Q$, $B$ and $S$ are conserved, and press Check.',
    ],
    questions: [
      'What mean invariant masses did your measurements give for the $K^0$ and the $Λ^0$ events? By how many per cent do they differ from the table values $497.6$ and $1115.7$ MeV/$c^2$?',
      'In the $Λ^0$ decays the positive track has a much larger radius than the negative one. Why? What did you notice about the thickness of the proton track?',
      'How does an error of $0.1$ cm in the sagitta affect the relative error of the radius and the momentum? In which of your events is this error largest?',
      'Which quantities are conserved in the decay Λ⁰ → p + π⁻ and which is not? How does this explain why the $Λ^0$ flies a few centimetres from where it was made before it decays?',
    ],
  },
};

const W = 900, H = 520, PX0 = 14, PY0 = 14, PPC = 5, RX = 566, PR = 46;
const POS = '#c2410c', NEG = '#1d4ed8', TAN = 'rgba(122,79,194,0.9)';
const QK = ['u', 'd', 's', '~u', '~d', '~s'];
const QCOL: Record<string, string> = { u: '#e03131', d: '#2f9e44', s: '#7a4fc2' };
type Geo = ReturnType<typeof eventGeom>;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Көпіршікті камераның фотосуреті: V тәрізді ыдырау, хордалар, сызғыштар және транспортир, үш ұлғайтқыш; екінші бөлімде ыдыраудың кварктық құрамы', part: 'Бөлім', p1: '1. Іздерді өлшеу', p2: '2. Кварктық құрам', ev: 'Оқиға', dec: 'Ыдырау (гипотеза)', sp: 's₊ (оң із)', sn: 's₋ (теріс із)', th: 'Ашылу бұрышы θ', cm: 'см', deg: '°', nextE: 'Келесі оқиға', box: 'Бөлшек', boxes: ['Ыдырайтын', 'Оң бөлшек', 'Теріс бөлшек'], qk: 'Кварк', add: 'Қосу', back: 'Соңғысын алу', check: 'Тексеру', film: (n: number) => `Оқиға ${n}`, zp: 'Ұлғайтқыш: оң із, s₊', zn: 'Ұлғайтқыш: теріс із, s₋', zt: 'Ұлғайтқыш: транспортир, θ', Bdir: 'B = 1,5 Тл ⊗', scale: '10 см', need: 'Үш мәнді де енгізіңіз (s > 0).', ok: (m: string, p: string) => `Дұрыс! M = ${m} МэВ/c², демек бұл ${p}.`, badR: (a: string, b: string, t: string) => `Көрсетулер дәл емес: s₊ ≈ ${a} см, s₋ ≈ ${b} см, θ ≈ ${t}°.`, badH: (m: string) => `Көрсетулер дұрыс, бірақ M = ${m} МэВ/c² таңдалған бөлшектің массасына сәйкес келмейді. Қай із қалың (протон) екенін тексеріңіз.`, info: ['B суреттің ішіне бағытталған (⊗).', 'Қалың із — баяу ауыр бөлшек (p немесе p̄).', 'r = L²/(8s) + s/2,   p = 2,998·B·r', 'Массалар: K⁰ 497,6;  Λ⁰ 1115,7 МэВ/c²'], chords: (a: number, b: number) => `Хордалар: L₊ = ${a} см,  L₋ = ${b} см`, eq: 'Ыдырау', pal: 'Кварктар:', cons: 'Сақталу заңдары', qty: 'Шама', bef: 'Дейін', aft: 'Кейін', kept: 'Сақтала ма?', yes: 'иә', no: 'жоқ', weak: 'S сақталмайды (|ΔS| = 1): ыдырау әлсіз әсерлесу арқылы жүреді, сондықтан бөлшек ∼10⁻¹⁰ с өмір сүріп, бірнеше сантиметр ұшады.', pick: 'Бөлшектің қорабын басып таңдаңыз, сосын кварктарды басыңыз.', full: 'Бұл бөлшекте үш кварк бар. Артығын алып тастаңыз.', okQ: 'Тамаша! Құрамдар дұрыс: Q мен B сақталады, S бірге өзгереді.', badQ: 'Құрамы әлі дұрыс емес: ✗ белгісі бар бөлшекті тексеріңіз.', card: ['u: Q = +2/3,  S = 0', 'd: Q = −1/3,  S = 0', 's: Q = −1/3,  S = −1', 'Антикварктың (ū, d̄, s̄) Q мен S', 'таңбасы қарама-қарсы.', 'B: барион +1, антибарион −1, мезон 0'], col: { n: '№', e: 'Оқиға', s: 's₊; s₋, см', t: 'θ, °', p: 'p₊; p₋, МэВ/c', m: 'M, МэВ/c²', h: 'Бөлшек', r: 'Оқу', i: 'Анықтау' }, col2: { n: '№', d: 'Ыдырау', b: 'Құрастырылғаны', q: 'Q', bb: 'B', s: 'S', ch: 'Құрамы' }, t2: 'Кварктық құрам және сақталу заңдары', chart: 'Әр оқиғаның инвариантты массасы', start: 'Ұлғайтқыштардан s₊, s₋ және θ мәндерін оқып, ыдырауды таңдап, кестеге жазыңыз.' },
      { scene: 'A bubble-chamber photograph: a V-shaped decay, chords, rulers and a protractor, three magnifiers; in Part 2 the quark content of the decay', part: 'Part', p1: '1. Measuring the tracks', p2: '2. Quark content', ev: 'Event', dec: 'Decay (hypothesis)', sp: 's₊ (positive track)', sn: 's₋ (negative track)', th: 'Opening angle θ', cm: 'cm', deg: '°', nextE: 'Next event', box: 'Particle', boxes: ['Decaying', 'Positive', 'Negative'], qk: 'Quark', add: 'Add', back: 'Take last out', check: 'Check', film: (n: number) => `Event ${n}`, zp: 'Magnifier: positive track, s₊', zn: 'Magnifier: negative track, s₋', zt: 'Magnifier: protractor, θ', Bdir: 'B = 1.5 T ⊗', scale: '10 cm', need: 'Enter all three values (s > 0).', ok: (m: string, p: string) => `Correct! M = ${m} MeV/c², so this is a ${p}.`, badR: (a: string, b: string, t: string) => `The readings are off: s₊ ≈ ${a} cm, s₋ ≈ ${b} cm, θ ≈ ${t}°.`, badH: (m: string) => `The readings are right, but M = ${m} MeV/c² does not match the mass of the particle you chose. Check which track is thick (a proton).`, info: ['B points into the photograph (⊗).', 'A thick track is a slow heavy particle (p or p̄).', 'r = L²/(8s) + s/2,   p = 2.998·B·r', 'Masses: K⁰ 497.6;  Λ⁰ 1115.7 MeV/c²'], chords: (a: number, b: number) => `Chords: L₊ = ${a} cm,  L₋ = ${b} cm`, eq: 'The decay', pal: 'Quarks:', cons: 'Conservation laws', qty: 'Quantity', bef: 'Before', aft: 'After', kept: 'Conserved?', yes: 'yes', no: 'no', weak: 'S is not conserved (|ΔS| = 1): the decay goes through the weak interaction, so the particle lives ∼10⁻¹⁰ s and flies a few centimetres.', pick: 'Click the box of a particle to choose it, then click quarks.', full: 'This particle already has three quarks. Take one out.', okQ: 'Excellent! The content is right: Q and B are conserved, S changes by one.', badQ: 'The content is not right yet: look at the particle marked ✗.', card: ['u: Q = +2/3,  S = 0', 'd: Q = −1/3,  S = 0', 's: Q = −1/3,  S = −1', 'An antiquark (ū, d̄, s̄) has the', 'opposite Q and S.', 'B: baryon +1, antibaryon −1, meson 0'], col: { n: 'No.', e: 'Event', s: 's₊; s₋, cm', t: 'θ, °', p: 'p₊; p₋, MeV/c', m: 'M, MeV/c²', h: 'Particle', r: 'Readings', i: 'Identified' }, col2: { n: 'No.', d: 'Decay', b: 'Built', q: 'Q', bb: 'B', s: 'S', ch: 'Content' }, t2: 'Quark content and conservation laws', chart: 'Invariant mass of each event', start: 'Read s₊, s₋ and θ in the magnifiers, choose the decay and record.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let part: '1' | '2' = '1', ei = 0, hyp: DecayId = 'L', active = 0, flash = 0;
    let built: string[][] = [[], [], []];
    const dname = (d: DecayId) => `${DECAYS[d].sym} → ${DECAYS[d].pos} + ${DECAYS[d].neg}`;
    const qsym = (q: string) => (q.startsWith('~') ? `${q[1]}̄` : q);
    const frac = (v: number) => { const r = thirds(v), a = Math.abs(r), sg = r > 0 ? '+' : r < 0 ? '−' : ''; return a === 0 ? '0' : a % 3 === 0 ? `${sg}${a / 3}` : `${sg}${a}/3`; };
    const intS = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
    const setSel = (s: { el: HTMLElement; value: string }, v: string) => { (s.el.querySelector('select') as HTMLSelectElement).value = v; s.value = v; };

    // ── controls
    const pS = c.select<'1' | '2'>({ label: S.part, options: [{ value: '1', text: S.p1 }, { value: '2', text: S.p2 }], value: '1', onChange: (v) => { part = v; show(); } });
    const dS = c.select<DecayId>({ label: S.dec, options: (Object.keys(DECAYS) as DecayId[]).map((d) => ({ value: d, text: dname(d) })), value: 'L', onChange: (v) => { hyp = v; built = [[], [], []]; } });
    const eS = c.select<string>({ label: S.ev, options: EVENTS.map((_, i) => ({ value: String(i), text: S.film(i + 1) })), value: '0', onChange: (v) => { ei = Number(v); clr(); } });
    const spE = c.entry({ label: S.sp, unit: S.cm }), snE = c.entry({ label: S.sn, unit: S.cm }), thE = c.entry({ label: S.th, unit: S.deg });
    const clr = () => [spE, snE, thE].forEach((e) => e.clear());
    type Row = { e: number; sp: number; sn: number; th: number; pp: number; pn: number; m: number; h: DecayId; okR: boolean; okH: boolean };
    const recB = c.button(c.w.record, () => {
      const sp = spE.read(), sn = snE.read(), th = thE.read();
      if (sp === null || sn === null || th === null || sp <= 0 || sn <= 0) { c.msg.say(S.need); return; }
      const g = eventGeom(ei), dd = DECAYS[hyp];
      const pp = pFromR(rFromSagitta(g.pos.L, sp)), pn = pFromR(rFromSagitta(g.neg.L, sn));
      const m = invMass(dd.mPos, pp, dd.mNeg, pn, (th * Math.PI) / 180);
      const okR = Math.abs(sp - g.pos.s) <= 0.05 + 1e-9 + kit.slack(g.pos.s) && Math.abs(sn - g.neg.s) <= 0.05 + 1e-9 + kit.slack(g.neg.s) && Math.abs(th - g.open) <= 0.6 + kit.slack(g.open);
      const okH = hyp === g.e.d;
      table.add({ e: ei, sp, sn, th, pp, pn, m, h: hyp, okR, okH });
      (hyp === 'K' ? kDots : lDots).points.push([ei + 1, m]); chart.draw();
      c.msg.say(!okR ? S.badR(c.n(g.pos.s, 1), c.n(g.neg.s, 1), c.n(g.open, 0)) : okH ? S.ok(c.n(m, 0), dd.sym) : S.badH(c.n(m, 0)));
      c.result({ event: ei + 1, decay: hyp, s_pos_cm: sp, s_neg_cm: sn, theta_deg: th, M_MeV: Math.round(m * 10) / 10, readings: okR ? 1 : 0, identified: okH ? 1 : 0 });
    }, 'pri');
    const nextB = c.button(S.nextE, () => { ei = (ei + 1) % EVENTS.length; setSel(eS, String(ei)); clr(); });
    const bS = c.select<string>({ label: S.box, options: S.boxes.map((t, i) => ({ value: String(i), text: t })), value: '0', onChange: (v) => { active = Number(v); } });
    const qS = c.select<string>({ label: S.qk, options: QK.map((q) => ({ value: q, text: qsym(q) })), value: 'u', onChange: () => {} });
    const push = (q: string) => { if (built[active].length >= 3) { c.msg.say(S.full); return; } built[active].push(q); };
    const addB = c.button(S.add, () => push(qS.value));
    const backB = c.button(S.back, () => { built[active].pop(); });
    type Row2 = { d: DecayId; b: string; q: [number, number]; bb: [number, number]; s: [number, number]; ok: boolean };
    const sumOf = (f: (q: string[]) => number, k: number[]) => k.reduce((a, i) => a + f(built[i]), 0);
    const okBox = (i: number) => sameContent(built[i], [...DECAYS[hyp].quarks[i]]);
    const checkB = c.button(S.check, () => {
      const ok = [0, 1, 2].every(okBox), b = built.map((q) => q.map(qsym).join('') || '—');
      t2.add({ d: hyp, b: `${b[0]} → ${b[1]} + ${b[2]}`, q: [sumOf(charge, [0]), sumOf(charge, [1, 2])], bb: [sumOf(baryonNumber, [0]), sumOf(baryonNumber, [1, 2])], s: [sumOf(strangeness, [0]), sumOf(strangeness, [1, 2])], ok });
      c.msg.say(ok ? S.okQ : S.badQ);
      if (ok) flash = 1.5;
      c.result({ part: 2, decay: hyp, content: ok ? 1 : 0 });
    }, 'pri');
    const g1 = c.group('', eS.el, spE.el, snE.el, thE.el, c.acts(recB, nextB));
    const g2 = c.group('', bS.el, qS.el, c.acts(addB, backB, checkB));
    c.panel(c.group('', pS.el, dS.el), g1, g2);
    const show = () => { g1.style.display = part === '1' ? '' : 'none'; g2.style.display = part === '2' ? '' : 'none'; };
    show();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.e, cell: (r) => String(r.e + 1) },
      { head: S.col.s, cell: (r) => `${c.n(r.sp, 1)}; ${c.n(r.sn, 1)}` },
      { head: S.col.t, cell: (r) => c.n(r.th, 0) },
      { head: S.col.p, cell: (r) => `${c.n(r.pp, 0)}; ${c.n(r.pn, 0)}` },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.h, cell: (r) => DECAYS[r.h].sym },
      { head: S.col.r, cell: (r) => mark(r.okR) },
      { head: S.col.i, cell: (r) => mark(r.okH) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Оқиға нөмірі', 'Event number'), yLabel: c.t('M, МэВ/c²', 'M, MeV/c²'), x: [0, 7], y: [0, 1400], legend: true });
    chart.add({ name: 'm(K⁰)', color: '#adb5bd', points: [[0, M.K0], [7, M.K0]], dash: [5, 4] });
    chart.add({ name: 'm(Λ⁰)', color: '#868e96', points: [[0, M.L0], [7, M.L0]], dash: [2, 3] });
    const kDots = chart.add({ name: 'M: K⁰', color: '#2f6fdf', points: [], dots: true });
    const lDots = chart.add({ name: 'M: Λ⁰, Λ̄⁰', color: '#d9480f', points: [], dots: true });
    chart.draw();
    const t2 = c.table<Row2>([
      { head: S.col2.n, cell: (_, i) => String(i + 1) },
      { head: S.col2.d, cell: (r) => dname(r.d) },
      { head: S.col2.b, cell: (r) => r.b },
      { head: S.col2.q, cell: (r) => `${intS(r.q[0])} → ${intS(r.q[1])}` },
      { head: S.col2.bb, cell: (r) => `${intS(r.bb[0])} → ${intS(r.bb[1])}` },
      { head: S.col2.s, cell: (r) => `${intS(r.s[0])} → ${intS(r.s[1])}` },
      { head: S.col2.ch, cell: (r) => mark(r.ok) },
    ], S.t2);

    // ── Part 1: the photograph (cm on the film → px)
    const X = (x: number) => PX0 + x * PPC, Y = (y: number) => PY0 + y * PPC;
    const inFilm = (x: number, y: number) => x >= 0 && x <= FILM.w && y >= 0 && y <= FILM.h;
    const arcPts = (x: number, y: number, a: number, r: number, sg: number, len: number): [number, number][] => {
      const out: [number, number][] = [], n = Math.ceil(len / 0.6);
      for (let i = 0; i <= n; i++) { const [px, py] = onArc(x, y, a, r, sg, (i * len) / n / r); if (!inFilm(px, py)) break; out.push([X(px), Y(py)]); }
      return out;
    };
    /** Everything else on the photograph: beam tracks, the prongs of the interaction, delta electrons. */
    const backdrop = (i: number) => {
      const g = eventGeom(i), R = rng(17 + i * 31), e = g.e, out: { pts: [number, number][]; dense?: boolean }[] = [];
      for (let k = 0; k < 6; k++) {
        const y0 = 8 + k * 15 + R() * 6;
        if (Math.abs(y0 - e.y0) > 6) out.push({ pts: arcPts(0, y0, (R() - 0.5) * 0.04, 1400, -1, FILM.w * 1.2) });
      }
      out.push({ pts: arcPts(0, e.y0, 0, 1400, -1, e.x0) });
      for (let k = 0; k < 3; k++) {
        const a = g.dir + (k - 1) * 0.6 + (R() - 0.5) * 0.3, dense = k === 2;
        out.push({ pts: arcPts(e.x0, e.y0, dense ? g.dir + 1.3 : a, dense ? 400 : 30 + R() * 220, R() > 0.5 ? 1 : -1, dense ? 5 + R() * 4 : 20 + R() * 50), dense });
      }
      const sx = 74 + R() * 18, sy = 14 + R() * 70; // a second, unrelated interaction
      out.push({ pts: arcPts(0, sy, 0, 1400, -1, sx) });
      for (let k = 0; k < 4; k++) out.push({ pts: arcPts(sx, sy, (k - 1.5) * 0.45 + (R() - 0.5) * 0.3, 25 + R() * 160, k % 2 ? 1 : -1, 15 + R() * 30), dense: false });
      for (let k = 0; k < 3; k++) {
        const x = 40 + R() * 60, y = 8 + R() * 80, pts: [number, number][] = [];
        for (let q = 0; q < 80; q++) { const rr = 2.4 * (1 - q / 90), t = (q / 80) * 4 * Math.PI; pts.push([X(x + rr * Math.sin(t)), Y(y - rr * (1 - Math.cos(t)) + q * 0.015)]); }
        out.push({ pts });
      }
      return { g, out };
    };
    let bd = backdrop(0), bdi = 0;
    const tracksOf = (g: Geo) => [g.pos, g.neg].map((t) => ({ t, pts: arcPts(g.vx, g.vy, t.a, t.r, t.sg, Math.min(100, 2.4 * t.r)), dense: DECAYS[g.e.d][t.sg > 0 ? 'mPos' : 'mNeg'] > 500 }));
    const filmScene = (k: number, g: Geo) => {
      ctx.fillStyle = '#eef0ea'; ctx.fillRect(X(0), Y(0), FILM.w * PPC, FILM.h * PPC);
      if (k <= 2) for (const b of bd.out) bubbles(ctx, b.pts, { dense: b.dense, k, color: '#4a4f58' });
      const trk = tracksOf(g);
      for (const t of trk) bubbles(ctx, t.pts, { dense: t.dense, k, color: '#22262d' });
      return trk;
    };
    /** The chords with their end marks, the rulers across them, the tangents and the protractor at the V. */
    const tools = (k: number, g: Geo) => {
      const vx = X(g.vx), vy = Y(g.vy);
      for (const t of [g.pos, g.neg]) {
        const ex = X(t.end[0]), ey = Y(t.end[1]), mx = (vx + ex) / 2, my = (vy + ey) / 2, ax = X(t.mid[0]), ay = Y(t.mid[1]);
        kit.line(ctx, vx, vy, ex, ey, 'rgba(29,43,216,0.8)', 1.2 / k, k > 2 ? undefined : [5, 3]);
        const cl = Math.hypot(ex - vx, ey - vy), ux = (ex - vx) / cl, uy = (ey - vy) / cl;
        for (const [px, py] of [[vx, vy], [ex, ey]]) kit.line(ctx, px - uy * 5, py + ux * 5, px + uy * 5, py - ux * 5, 'rgba(29,43,216,0.9)', 1.4 / k);
        edgeRuler(ctx, mx, my, Math.atan2(ay - my, ax - mx), PPC, 0.6, 4, k);
      }
      protractorK(ctx, vx, vy, PR, g.pos.a, k);
      for (const t of [g.pos, g.neg]) kit.line(ctx, vx, vy, vx + Math.cos(t.a) * (PR + 24), vy + Math.sin(t.a) * (PR + 24), TAN, 1.3 / k, k > 2 ? undefined : [4, 3]);
    };
    const drawPart1 = () => {
      if (bdi !== ei) { bd = backdrop(ei); bdi = ei; }
      const g = bd.g;
      const trk = filmScene(1, g);
      for (let x = 10; x < FILM.w; x += 20) for (let y = 10; y < FILM.h; y += 20) { kit.line(ctx, X(x) - 4, Y(y), X(x) + 4, Y(y), '#9aa0a8', 1); kit.line(ctx, X(x), Y(y) - 4, X(x), Y(y) + 4, '#9aa0a8', 1); }
      kit.line(ctx, X(g.e.x0), Y(g.e.y0), X(g.vx), Y(g.vy), 'rgba(98,101,111,0.5)', 1, [2, 4]);
      tools(1, g);
      for (const t of trk) {
        const p = t.pts[Math.min(t.pts.length - 1, Math.round(t.pts.length * 0.75))];
        if (p) kit.txt(ctx, t.t.sg > 0 ? '+' : '−', p[0], p[1] + (t.t.sg > 0 ? -14 : 14), { size: 17, weight: 700, color: t.t.sg > 0 ? POS : NEG, bg: 'rgba(238,240,234,0.85)' });
      }
      ctx.strokeStyle = D.line; ctx.lineWidth = 2; ctx.strokeRect(X(0), Y(0), FILM.w * PPC, FILM.h * PPC);
      kit.txt(ctx, `${S.film(ei + 1)}    ${S.Bdir}`, X(1.6), Y(3), { size: 13, weight: 700, align: 'left', bg: 'rgba(238,240,234,0.9)' });
      kit.line(ctx, X(2), Y(95), X(12), Y(95), D.ink, 2.5); kit.txt(ctx, S.scale, X(7), Y(92.4), { size: 11, bg: 'rgba(238,240,234,0.9)' });
      // three magnifiers: the two sagittas and the protractor
      [g.pos, g.neg].forEach((t, j) => {
        const mx = (X(g.vx) + X(t.end[0])) / 2, my = (Y(g.vy) + Y(t.end[1])) / 2, ax = X(t.mid[0]), ay = Y(t.mid[1]);
        const b = Math.atan2(ay - my, ax - mx);
        loupe(ctx, (mx + ax) / 2, (my + ay) / 2, Math.max(14, (t.s + 1.7) * PPC), -Math.PI / 2 - b, [RX + j * 168, 34, 152, 152], (k) => { filmScene(k, g); tools(k, g); }, j ? S.zn : S.zp);
      });
      const ta = g.pos.a + (g.open * Math.PI) / 180;
      loupe(ctx, X(g.vx) + Math.cos(ta) * (PR - 8), Y(g.vy) + Math.sin(ta) * (PR - 8), 44, -Math.PI / 2 - ta, [RX, 222, 320, 112], (k) => { filmScene(k, g); tools(k, g); }, S.zt);
      kit.box(ctx, RX, 350, 320, 156, D.soft, D.rule, 8);
      kit.txt(ctx, S.chords(g.pos.L, g.neg.L), RX + 14, 370, { size: 13, weight: 700, align: 'left' });
      S.info.forEach((s, i) => kit.txt(ctx, s, RX + 14, 398 + i * 25, { size: 12, align: 'left', color: i === 2 ? D.ink : D.mute }));
    };

    // ── Part 2: the quark content of the decay
    const BOX = [[24, 64], [324, 64], [624, 64]] as const, BW = 252, BH = 168, PAL_Y = 274;
    const quarkBall = (x: number, y: number, r: number, q: string) => {
      const a = q.startsWith('~'), col = QCOL[q.replace('~', '')];
      kit.circle(ctx, x, y, r, a ? '#fff' : col, col, 2.5);
      kit.txt(ctx, q.replace('~', ''), x, y + 1, { size: r, weight: 700, color: a ? col : '#fff' });
      if (a) kit.line(ctx, x - r * 0.32, y - r * 0.55, x + r * 0.32, y - r * 0.55, col, 2);
    };
    const palX = (i: number) => 220 + i * 62;
    st.canvas.addEventListener('pointerdown', (e) => {
      if (part !== '2') return;
      const [x, y] = st.point(e);
      BOX.forEach(([bx, by], i) => { if (x >= bx && x <= bx + BW && y >= by && y <= by + BH) { active = i; setSel(bS, String(i)); } });
      QK.forEach((q, i) => { if (Math.hypot(x - palX(i), y - PAL_Y) < 22) push(q); });
      if (Math.abs(x - palX(6) - 20) < 26 && Math.abs(y - PAL_Y) < 20) built[active].pop();
    });
    const colX = [0, 150, 270, 390];
    const drawPart2 = (time: number) => {
      const dd = DECAYS[hyp], names = [dd.sym, dd.pos, dd.neg];
      kit.txt(ctx, `${S.eq}:  ${dname(hyp)}`, W / 2, 30, { size: 20, weight: 700 });
      BOX.forEach(([bx, by], i) => {
        const on = i === active, ok = okBox(i), any = built[i].length > 0;
        kit.box(ctx, bx, by, BW, BH, flash > 0 && ok ? '#e6f4ea' : '#fbfbfd', on ? D.ac : D.rule, 10);
        if (on) { ctx.lineWidth = 2.5; ctx.strokeStyle = D.ac; ctx.strokeRect(bx + 1.5, by + 1.5, BW - 3, BH - 3); }
        kit.txt(ctx, `${S.boxes[i]}: ${names[i]}`, bx + 14, by + 20, { size: 14, weight: 700, align: 'left' });
        if (any) kit.txt(ctx, ok ? '✓' : '✗', bx + BW - 18, by + 20, { size: 18, weight: 700, color: ok ? D.green : D.red });
        for (let k = 0; k < 3; k++) {
          const x = bx + 56 + k * 70, y = by + 72, q = built[i][k];
          ctx.setLineDash([4, 4]); kit.circle(ctx, x, y, 26, '#fff', D.mute, 1.2); ctx.setLineDash([]);
          if (q) { quarkBall(x, y + Math.sin(time * 2 + k) * 1.5, 22, q); kit.txt(ctx, frac(quarkCharge(q)), x, y + 40, { size: 12, weight: 600 }); }
        }
        if (any) kit.txt(ctx, `Q = ${frac(charge(built[i]))}    B = ${frac(baryonNumber(built[i]))}    S = ${intS(strangeness(built[i]))}`, bx + BW / 2, by + BH - 16, { size: 12, color: D.mute });
      });
      kit.txt(ctx, '→', 300, 148, { size: 26, weight: 700, color: D.mute });
      kit.txt(ctx, '+', 600, 148, { size: 26, weight: 700, color: D.mute });
      kit.txt(ctx, S.pal, 186, PAL_Y, { size: 13, align: 'right', color: D.mute });
      QK.forEach((q, i) => quarkBall(palX(i), PAL_Y, 20, q));
      kit.box(ctx, palX(6) - 6, PAL_Y - 18, 52, 36, '#f1f3f5', D.line, 8); kit.txt(ctx, '⌫', palX(6) + 20, PAL_Y + 1, { size: 18 });
      // the conservation table
      const TX0 = 24, TY0 = 322, done = built.every((b) => b.length > 0);
      kit.txt(ctx, S.cons, TX0, TY0, { size: 14, weight: 700, align: 'left' });
      [S.qty, S.bef, S.aft, S.kept].forEach((h, j) => kit.txt(ctx, h, TX0 + colX[j] + 10, TY0 + 26, { size: 12, weight: 600, align: 'left', color: D.mute }));
      ([['Q', charge], ['B', baryonNumber], ['S', strangeness]] as [string, (q: string[]) => number][]).forEach(([n, f], k) => {
        const y = TY0 + 56 + k * 30, b0 = sumOf(f, [0]), b1 = sumOf(f, [1, 2]), same = Math.abs(b0 - b1) < 1e-9;
        kit.line(ctx, TX0, y - 15, TX0 + 540, y - 15, D.rule, 1);
        const v = (x: number) => (n === 'S' ? intS(x) : frac(x));
        [n, done ? v(b0) : '?', done ? v(b1) : '?', done ? (same ? `${S.yes} ✓` : `${S.no} ✗`) : '?'].forEach((t, j) => kit.txt(ctx, t, TX0 + colX[j] + 10, y, { size: 14, weight: j === 0 ? 700 : 400, align: 'left', color: j === 3 && done ? (same ? D.green : D.red) : D.ink }));
      });
      if (done && [0, 1, 2].every(okBox)) kit.txtWrap(ctx, S.weak, TX0, 470, 550, { size: 12, color: D.violet, align: 'left' });
      else kit.txt(ctx, S.pick, TX0, 470, { size: 12, color: D.mute, align: 'left' });
      kit.box(ctx, 610, 318, 266, 188, D.soft, D.rule, 8);
      S.card.forEach((s, i) => kit.txt(ctx, s, 626, 344 + i * 27, { size: 13, align: 'left', color: i < 3 ? D.ink : D.mute }));
    };

    c.view3d(() => ({ part, ei, built, active, tracks: () => tracksOf(eventGeom(ei)), px: [PX0, PY0, PPC] }));
    c.loop((dt, time) => {
      flash = Math.max(0, flash - dt);
      st.begin();
      if (part === '1') drawPart1(); else drawPart2(time);
    });
    c.msg.say(S.start);
    c.root.append(standardModel(c));
  },
});

/** Reference table of the Standard Model: 12 fermions in three generations and the bosons. */
function standardModel(c: kit.Ctx): HTMLElement {
  const T = c.t(
    { h: 'Анықтама: Стандартты модельдің іргелі бөлшектері', gen: ['I буын', 'II буын', 'III буын'], q: 'Кварктар', l: 'Лептондар', b: 'Бозондар', m: 'масса', ch: 'заряд', sp: 'спин', note: 'Әр бөлшектің антибөлшегі бар (заряды қарама-қарсы). Кварктар бос күйде кездеспейді: олар адрондардың (протон, нейтрон, мезондар) құрамында болады. Массалар МэВ/c² және ГэВ/c² бірлігімен берілген.', mev: 'МэВ/c²', gev: 'ГэВ/c²', zero: '≈ 0', fermion: 'Фермиондар — затты құрайды', boson: 'Бозондар — әсерлесуді тасымалдайды' },
    { h: 'Reference: the fundamental particles of the Standard Model', gen: ['Generation I', 'Generation II', 'Generation III'], q: 'Quarks', l: 'Leptons', b: 'Bosons', m: 'mass', ch: 'charge', sp: 'spin', note: 'Every particle has an antiparticle with the opposite charge. Quarks are never found alone: they are bound inside hadrons (protons, neutrons, mesons). Masses are in MeV/c² and GeV/c².', mev: 'MeV/c²', gev: 'GeV/c²', zero: '≈ 0', fermion: 'Fermions make up matter', boson: 'Bosons carry the interactions' },
  );
  const frac = (q: number) => { const t = Math.round(q * 3); if (t === 0) return '0'; const sg = t > 0 ? '+' : '−'; const a = Math.abs(t); return a % 3 === 0 ? `${sg}${a / 3}` : `${sg}${a}/3`; };
  const mass = (m: number) => m === 0 ? T.zero : m >= 1000 ? `${c.n(m / 1000, m >= 100000 ? 1 : 2)} ${T.gev}` : `${c.n(m, m < 1 ? 3 : m < 10 ? 2 : 1)} ${T.mev}`;
  const spin = (s: number) => s === 0.5 ? '1/2' : String(s);
  const card = (f: (typeof FUNDAMENTAL)[number]) => kit.h('div', { class: `sm-card sm-${f.kind}` },
    kit.h('b', { text: f.sym }),
    kit.h('span', { class: 'sm-name', text: c.t(f.kk, f.en) }),
    kit.h('span', { text: `${T.m}: ${mass(f.mass)}` }),
    kit.h('span', { text: `${T.ch}: ${f.id === 'W' ? '±1' : frac(f.q)}   ${T.sp}: ${spin(f.spin)}` }),
    f.forceKk ? kit.h('span', { class: 'sm-force', text: c.t(f.forceKk, f.forceEn!) }) : null);
  const by = (kind: string, gen: number) => FUNDAMENTAL.filter((f) => f.kind === kind && f.gen === gen);
  const grid = kit.h('div', { class: 'sm-grid' });
  grid.append(kit.h('div', {}), ...T.gen.map((g) => kit.h('div', { class: 'sm-colh', text: g })), kit.h('div', { class: 'sm-colh', text: T.b }));
  const bosons = FUNDAMENTAL.filter((f) => f.kind === 'gauge' || f.kind === 'higgs');
  (['quark', 'lepton'] as const).forEach((kind, r) => {
    for (let row = 0; row < 2; row++) {
      grid.append(kit.h('div', { class: 'sm-rowh', text: row === 0 ? (kind === 'quark' ? T.q : T.l) : '' }));
      for (let g = 1; g <= 3; g++) grid.append(card(by(kind, g)[row]));
      grid.append(card(bosons[r * 2 + row]));
    }
  });
  grid.append(kit.h('div', {}), kit.h('div', { class: 'sm-legend', text: T.fermion }), kit.h('div', {}), card(bosons[4]));
  return kit.h('section', { class: 'kit-group sm' }, kit.h('h3', { text: T.h }), kit.h('div', { class: 'kit-scroll' }, grid), kit.h('p', { class: 'kit-note', text: T.note }), kit.h('p', { class: 'kit-note', text: T.boson }));
}
