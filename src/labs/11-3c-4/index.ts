/** 11.3C-4 Nuclear reactions and conservation laws: find the unknown particle of famous reactions from the conservation of mass number and charge, then the energy yield Q from the masses. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { REACTIONS, unknown, qOf, label, mass, masses, sumA, sumZ, type Part } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ядролық реакцияларда массалық сан мен зарядтың сақталу заңдарын тексеру: белгісіз бөлшекті анықтау, реакцияның энергетикалық шығымын бөлшектердің массалары бойынша есептеу, энергия бөлетін және сіңіретін реакцияларды ажырату.',
    equipment: ['Атақты ядролық реакциялардың модельдері', 'Атом массаларының кестесі', 'Калькулятор'],
    theory: [
      'Ядролық реакция — ядроның басқа бөлшекпен (нейтрон, протон, α-бөлшек, басқа ядро) әрекеттесіп, жаңа ядролар мен бөлшектерге айналуы. Оны ${}_Z^A X$ белгілеуімен жазады, мысалы: $${}_7^{14}"N" + {}_2^4"He" → {}_8^{17}"O" + {}_1^1 p$$',
      'Реакцияда нуклондар саны (массалық сандардың қосындысы $ΣA$) және электр заряды (зарядтық сандардың қосындысы $ΣZ$) сақталады. Сонымен қатар энергия мен импульс сақталады.',
      'Реакцияның энергетикалық шығымы бөлшектер массаларының айырымымен анықталады: $$Q = (Σm_"бас" − Σm_"соң") c^2$$ $Q > 0$ болса, реакция энергия бөледі, $Q < 0$ болса, энергия сіңіреді — оны жүргізу үшін ұшып келетін бөлшектің кинетикалық энергиясы жеткілікті болуы керек.',
      'Атом массаларын (м.а.б.) алғанда электрондар массасы қысқарады. 1 м.а.б. массаға $931,5 "МэВ"$ энергия сәйкес келеді.',
    ],
    steps: [
      'Реакцияны таңдаңыз. Экрандағы теңдеуден белгісіз бөлшектің $X$ массалық санын $A$ және зарядтық санын $Z$ сақталу заңдары бойынша табыңыз.',
      '$A$ және $Z$ енгізіп, «A, Z тексеру» басыңыз. Дұрыс болса, бөлшек және оның массасы көрсетіледі.',
      'Массалар кестесі бойынша $Q$ есептеп (0,01 МэВ дәлдікпен), енгізіңіз және «Кестеге жазу» басыңыз.',
      'Барлық реакциялар үшін қайталаңыз. Қайсысы энергия бөледі, қайсысы сіңіреді? Бір нуклонға келетін энергияны ($Q/ΣA$ бағаны) бөліну мен синтез үшін салыстырыңыз.',
    ],
    questions: [
      'Ядролық реакцияларда қандай шамалар сақталады?',
      'Чедвик реакциясында пайда болған бөлшекті неге бұлттық камерада көру қиын болды?',
      'Неге Резерфорд реакциясы өздігінен жүрмейді, ал α-бөлшектің энергиясы жеткілікті болса жүреді?',
      'Бір реакциядағы энергия бойынша бөліну мен синтезді салыстырыңыз. Бір нуклонға шаққанда қайсысы көп энергия береді?',
    ],
  },
  en: {
    aim: 'To check the conservation of mass number and charge in nuclear reactions: find the unknown particle, work out the energy yield of the reaction from the masses of the particles, and tell reactions that release energy from those that absorb it.',
    equipment: ['Models of famous nuclear reactions', 'A table of atomic masses', 'A calculator'],
    theory: [
      'In a nuclear reaction a nucleus interacts with another particle (a neutron, a proton, an α particle or another nucleus) and turns into new nuclei and particles. It is written with the symbols ${}_Z^A X$, for example: $${}_7^{14}"N" + {}_2^4"He" → {}_8^{17}"O" + {}_1^1 p$$',
      'In a reaction the number of nucleons (the sum of mass numbers $ΣA$) and the electric charge (the sum of charge numbers $ΣZ$) are conserved. Energy and momentum are conserved too.',
      'The energy yield of a reaction comes from the difference of the masses: $$Q = (Σm_"before" − Σm_"after") c^2$$ If $Q > 0$, the reaction releases energy; if $Q < 0$, it absorbs energy, and the incoming particle must bring enough kinetic energy.',
      'When atomic masses (in u) are used, the masses of the electrons cancel. A mass of 1 u corresponds to $931.5 "MeV"$.',
    ],
    steps: [
      'Choose a reaction. From the equation on the screen find the mass number $A$ and the charge number $Z$ of the unknown particle $X$ using the conservation laws.',
      'Enter $A$ and $Z$ and press "Check A, Z". If they are right, the particle and its mass are shown.',
      'Work out $Q$ from the table of masses (to 0.01 MeV), enter it and press "Record in the table".',
      'Repeat for all the reactions. Which of them release energy, and which absorb it? Compare the energy per nucleon (the $Q/ΣA$ column) for fission and fusion.',
    ],
    questions: [
      'Which quantities are conserved in nuclear reactions?',
      'Why was the particle produced in Chadwick’s reaction hard to see in a cloud chamber?',
      'Why does Rutherford’s reaction not go by itself, but does go when the α particle has enough energy?',
      'Compare fission and fusion by the energy of one reaction. Which gives more energy per nucleon?',
    ],
  },
};

const W = 900, H = 470;
const TX = 400, TY = 160;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Ядролық реакция: ұшып келетін бөлшек, нысана-ядро, реакция өнімдері, сақталу заңдары және массалар кестесі', re: 'Реакция', A: 'Массалық сан A', Z: 'Зарядтық сан Z', Q: 'Энергетикалық шығым Q', MeV: 'МэВ', chkAZ: 'A, Z тексеру', needAZ: 'A және Z енгізіңіз.', needQ: 'Q мәнін енгізіңіз.', first: 'Алдымен X бөлшегін табыңыз.', okAZ: (s: string) => `Дұрыс! X = ${s}. Енді Q есептеңіз.`, badA: 'Массалық сандардың қосындысы сақталмайды.', badZ: 'Зарядтық сандардың қосындысы сақталмайды.', okQ: 'Дұрыс!', badQ: (q: string) => `Қате. Q = ${q} МэВ.`, sums: 'Сақталу заңдары', before: 'реакцияға дейін', after: 'реакциядан кейін', mass: 'Массалар, м.а.б.', uc: '1 м.а.б. · c² = 931,5 МэВ', exo: 'энергия бөледі', endo: 'энергия сіңіреді', col: { i: '№', r: 'Реакция', x: 'X', Q: 'Q, МэВ', ch: 'Тексеру', qa: 'Q/ΣA, МэВ', t: 'Түрі' }, sm: 'Σm' },
      { scene: 'A nuclear reaction: the incoming particle, the target nucleus, the products, the conservation laws and a table of masses', re: 'Reaction', A: 'Mass number A', Z: 'Charge number Z', Q: 'Energy yield Q', MeV: 'MeV', chkAZ: 'Check A, Z', needAZ: 'Enter A and Z.', needQ: 'Enter Q.', first: 'Find the particle X first.', okAZ: (s: string) => `Correct! X = ${s}. Now work out Q.`, badA: 'The sum of mass numbers is not conserved.', badZ: 'The sum of charge numbers is not conserved.', okQ: 'Correct!', badQ: (q: string) => `Wrong. Q = ${q} MeV.`, sums: 'Conservation laws', before: 'before', after: 'after', mass: 'Masses, u', uc: '1 u · c² = 931.5 MeV', exo: 'releases energy', endo: 'absorbs energy', col: { i: 'No.', r: 'Reaction', x: 'X', Q: 'Q, MeV', ch: 'Check', qa: 'Q/ΣA, MeV', t: 'Type' }, sm: 'Σm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ri = 0, solved = false, qShown = false, t0 = 0, clock = 0;
    const r = () => REACTIONS[ri];
    const nm = (q: Part, i: number, side: 'in' | 'out') => (side === 'out' && i === r().x && !solved ? `${(q.n ?? 1) > 1 ? q.n : ''}X` : label(q));
    const eq = (side: 'in' | 'out') => (side === 'in' ? r().in : r().out).map((q, i) => nm(q, i, side)).join(' + ');
    const rSel = c.select<string>({ label: S.re, options: REACTIONS.map((x, i) => ({ value: String(i), text: `${x.year} — ${x[L]}` })), value: '0', onChange: (v) => { ri = Number(v); solved = false; qShown = false; aE.clear(); zE.clear(); qE.clear(); t0 = clock; } });
    const aE = c.entry({ label: S.A, unit: '' }), zE = c.entry({ label: S.Z, unit: '' });
    const azB = c.button(S.chkAZ, () => {
      const a = aE.read(), z = zE.read();
      if (a === null || z === null) { c.msg.say(S.needAZ); return; }
      const u = unknown(r());
      solved = a === u.A && z === u.Z;
      c.msg.say(solved ? S.okAZ(label({ ...r().out[r().x], n: 1 })) : a !== u.A ? S.badA : S.badZ);
      if (solved) t0 = clock;
    });
    const qE = c.entry({ label: S.Q, unit: S.MeV });
    type Row = { r: number; Q: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!solved) { c.msg.say(S.first); return; }
      const q = qE.read();
      if (q === null) { c.msg.say(S.needQ); return; }
      const t = qOf(r()), ok = Math.abs(q - t) <= 0.05;
      qShown = true;
      table.add({ r: ri, Q: q, ok });
      c.msg.say(ok ? S.okQ : S.badQ(c.n(t, 2)));
      c.result({ reaction: r().id, Q_MeV: q });
    }, 'pri');
    c.panel(c.group('', rSel.el, aE.el, zE.el, c.acts(azB)), c.group('', qE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (x) => `${REACTIONS[x.r].in.map(label).join(' + ')} → ${REACTIONS[x.r].out.map(label).join(' + ')}` },
      { head: S.col.x, cell: (x) => label({ ...REACTIONS[x.r].out[REACTIONS[x.r].x], n: 1 }) },
      { head: S.col.Q, cell: (x) => c.n(x.Q, 2) },
      { head: S.col.ch, cell: (x) => (x.ok ? '✓' : '✗') },
      { head: S.col.qa, cell: (x) => c.n(qOf(REACTIONS[x.r]) / sumA(REACTIONS[x.r].in), 3) },
      { head: S.col.t, cell: (x) => (qOf(REACTIONS[x.r]) > 0 ? S.exo : S.endo) },
    ]);

    const drawP = (q: Part, x: number, y: number, unk: boolean) => {
      if (unk) { kit.circle(ctx, x, y, 14, '#fff3c4', D.orange, 2); kit.txt(ctx, '?', x, y, { size: 15, weight: 700, color: D.orange }); return; }
      const rr = Math.max(3, Math.min(10, 36 / (0.52 * Math.sqrt(q.A))));
      F.nucleus(ctx, x, y, q.Z, q.A - q.Z, rr);
    };
    c.loop((dt) => {
      clock += dt;
      const R = r(), ph = ((clock - t0) % 4.6) / 4.6;
      st.begin();
      kit.txt(ctx, `${eq('in')}  →  ${eq('out')}`, W / 2, 34, { size: 24, weight: 600 });
      // animation: projectile, target, products
      const [tg, pr] = R.in;
      kit.line(ctx, 40, TY, TX - 30, TY, D.rule, 1.5, [6, 5]);
      if (ph < 0.35) {
        drawP(tg, TX, TY, false);
        const x = 60 + (TX - 46 - 60) * (ph / 0.35);
        drawP(pr, x, TY, false); kit.arrow(ctx, x - 44, TY, x - 18, TY, D.mute, 1.5, 6);
        kit.txt(ctx, label(pr), x, TY - 30, { size: 14 }); kit.txt(ctx, label(tg), TX, TY - 52, { size: 14 });
      } else {
        const f = Math.min(1, (ph - 0.35) / 0.45), k = R.out.length;
        if (f < 0.3) { ctx.strokeStyle = `rgba(217,130,43,${0.9 * (1 - f / 0.3)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(TX, TY, 18 + 140 * f, 0, Math.PI * 2); ctx.stroke(); }
        R.out.forEach((q, i) => {
          const ang = (k === 2 ? [-0.5, 0.5] : [-0.62, 0.04, 0.66])[i], d = 18 + f * 200 / q.A ** 0.3;
          const x = TX + Math.cos(ang) * d * 1.5, y = TY + Math.sin(ang) * d * 0.75;
          const unk = i === R.x && !solved;
          kit.line(ctx, TX, TY, x, y, unk ? 'rgba(217,130,43,0.45)' : 'rgba(61,64,72,0.25)', 1.5, [4, 4]);
          for (let m = 0; m < (q.n ?? 1); m++) drawP({ ...q, n: 1 }, x + m * 16, y + (m - ((q.n ?? 1) - 1) / 2) * 12, unk);
          kit.txt(ctx, nm(q, i, 'out'), x, y - 34, { size: 14, color: unk ? D.orange : D.ink });
        });
      }
      // conservation laws
      kit.box(ctx, 30, 270, 440, 180, '#fbfbfc', D.line, 6);
      kit.txt(ctx, S.sums, 44, 288, { size: 12, weight: 700, align: 'left' });
      kit.txt(ctx, S.before, 250, 288, { size: 11, color: D.mute }); kit.txt(ctx, S.after, 390, 288, { size: 11, color: D.mute });
      const term = (q: Part, v: number | string) => ((q.n ?? 1) > 1 ? `${q.n}·${v}` : String(v));
      const outSum = (f: (q: Part) => number, val: number) => `${R.out.map((q, i) => term(q, solved || i !== R.x ? f(q) : '?')).join(' + ')} = ${solved ? val : '?'}`;
      const rows: [string, string, string][] = [
        ['ΣA', `${R.in.map((q) => q.A).join(' + ')} = ${sumA(R.in)}`, outSum((q) => q.A, sumA(R.out))],
        ['ΣZ', `${R.in.map((q) => q.Z).join(' + ')} = ${sumZ(R.in)}`, outSum((q) => q.Z, sumZ(R.out))],
        [S.sm, c.n(masses(R.in).reduce((s, m) => s + m, 0), 6), solved ? c.n(masses(R.out).reduce((s, m) => s + m, 0), 6) : '?'],
      ];
      rows.forEach(([h, a, b], i) => {
        kit.txt(ctx, h, 48, 318 + i * 34, { size: 14, weight: 700, align: 'left' });
        kit.txt(ctx, a, 250, 318 + i * 34, { size: 13 }); kit.txt(ctx, b, 390, 318 + i * 34, { size: 13, color: solved ? D.green : D.ink });
      });
      if (qShown) { const q = qOf(R); kit.txt(ctx, `Q = ${c.n(q, 2)} ${S.MeV}: ${q > 0 ? S.exo : S.endo}`, 250, 428, { size: 14, weight: 700, color: q > 0 ? D.green : D.red }); }
      // masses
      kit.box(ctx, 490, 270, 380, 180, '#fbfbfc', D.line, 6);
      kit.txt(ctx, S.mass, 504, 288, { size: 12, weight: 700, align: 'left' });
      const list: { q: Part; unk: boolean }[] = [];
      const add = (q: Part, unk: boolean) => { if (!list.some((e) => e.q.k === q.k)) list.push({ q: { ...q, n: 1 }, unk }); };
      R.in.forEach((q) => add(q, false)); R.out.forEach((q, i) => add(q, i === R.x && !solved));
      list.forEach((e, i) => kit.txt(ctx, `m(${e.unk ? 'X' : label(e.q)}) = ${e.unk ? '?' : c.n(mass(e.q), 6)}`, 504, 316 + i * 24, { size: 14, align: 'left' }));
      kit.txt(ctx, S.uc, 504, 316 + list.length * 24 + 6, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('X бөлшегінің A және Z мәндерін табыңыз.', 'Find A and Z of the particle X.'));
  },
});
