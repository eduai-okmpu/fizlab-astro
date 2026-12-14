/** 11.4A-1 The Standard Model: an interactive table of quarks, leptons and bosons, and a builder of hadrons from quarks with charge checks. */
import * as kit from '../../kit';
import { mark } from '../_lib/D-mech';
import { FUNDAMENTAL, HADRONS, charge, baryonNumber, strangeness, charm, bottomness, hadronKind, sameContent, quarkCharge, thirds, bindingShare, type Kind } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Стандартты модельдің іргелі бөлшектерімен (кварктар, лептондар, калибрлік бозондар, Хиггс бозоны) танысу және кварктардан адрондарды құрастырып, олардың заряды мен кванттық сандарын есептеу.',
    equipment: ['Стандартты модельдің интерактивті кестесі', 'Адрон құрастырғыш (үш ұяшық)', 'Адрондардың кванттық сандары жазылған карточкалар'],
    theory: [
      'Стандартты модель бойынша зат 12 іргелі фермионнан (спині $1/2$) тұрады: 6 кварк ($u, d, c, s, t, b$) және 6 лептон ($e, μ, τ$ және үш нейтрино). Олар массасы өсетін үш ұрпаққа бөлінеді. Әрбір бөлшектің антибөлшегі бар.',
      'Әсерлесулерді калибрлік бозондар (спині $1$) тасымалдайды: глюон $g$ — күшті, фотон $γ$ — электромагниттік, $W^±$ және $Z^0$ — әлсіз әсерлесуді. Хиггс бозоны $H^0$ (спині $0$) бөлшектерге масса береді.',
      'Кварктардың заряды бөлшек: $u, c, t$ үшін $+{2}/{3}e$, $d, s, b$ үшін $-{1}/{3}e$; антикварктардың заряды қарама-қарсы. Кварктар жеке кездеспейді, тек «ақ» (түссіз) топтарда: бариондар (qqq — үш кварк), антибариондар (q̄q̄q̄ — үш антикварк), мезондар (qq̄ — кварк пен антикварк).',
      'Адронның заряды — кварктар зарядтарының қосындысы: $Q = q_1 + q_2 + q_3$. Бариондық сан $B = {N_1 - N_2}/3$, мұндағы $N_1$ — кварктар, $N_2$ — антикварктар саны. Әр $s$-кварк оғаштыққа $S = -1$, әр $c$-кварк сүйкімділікке $C = +1$, әр $b$-кварк сұлулыққа $B′ = -1$ қосады.',
    ],
    steps: [
      'Кестедегі бөлшектерді басып, олардың заряды, массасы мен спинін оқыңыз. Ұрпақтар бойынша массаның қалай өсетінін байқаңыз.',
      'Мақсат-адронды таңдаңыз. Оның карточкасындағы $B$, $S$, $C$, $B′$ сандары мен таңбасындағы зарядқа қарап, кварктық құрамын ойлаңыз.',
      'Кестедегі кваркты басып (немесе тізімнен таңдап, «Қосу» батырмасымен) ұяшықтарға қойыңыз. Антикварк керек болса, «Антикварк» режимін таңдаңыз.',
      'Кварктар зарядтарын қосып, адронның $Q$ зарядын есептеп енгізіңіз. «Тексеру» батырмасын басыңыз: құрамы мен заряды кестеде тексеріледі.',
      'Кемінде 8 түрлі адрон құрастырыңыз (бариондар да, мезондар да болсын).',
    ],
    questions: [
      'Неліктен екі кварктан немесе бір кварк пен бір лептоннан адрон құралмайды?',
      'Протон ($uud$) массасы шамамен $938$ МэВ$/c^2$, ал кварктар массаларының қосындысы шамамен $9$ МэВ$/c^2$. Протон массасының қалған бөлігі неден тұрады?',
      '$Ω^-$ барионы неліктен тек $s$-кварктардан тұрады? Оның зарядын кварктар зарядтары арқылы тексеріңіз.',
      'Антипротонның кварктық құрамы мен заряды қандай? Протон мен антипротонның қандай шамалары бірдей?',
    ],
  },
  en: {
    aim: 'To get to know the fundamental particles of the Standard Model (quarks, leptons, gauge bosons, the Higgs boson), and to build hadrons from quarks and work out their charge and quantum numbers.',
    equipment: ['An interactive table of the Standard Model', 'A hadron builder (three slots)', 'Cards with the quantum numbers of hadrons'],
    theory: [
      'In the Standard Model matter is made of 12 fundamental fermions (spin $1/2$): 6 quarks ($u, d, c, s, t, b$) and 6 leptons ($e, μ, τ$ and three neutrinos). They fall into three generations of growing mass. Every particle has an antiparticle.',
      'The forces are carried by gauge bosons (spin $1$): the gluon $g$ carries the strong force, the photon $γ$ the electromagnetic force, $W^±$ and $Z^0$ the weak force. The Higgs boson $H^0$ (spin $0$) gives particles their mass.',
      'Quarks have fractional charges: $+{2}/{3}e$ for $u, c, t$ and $-{1}/{3}e$ for $d, s, b$; antiquarks have the opposite charge. Quarks are never found alone, only in “white” (colourless) groups: baryons (qqq — three quarks), antibaryons (q̄q̄q̄ — three antiquarks), mesons (qq̄ — a quark and an antiquark).',
      'A hadron’s charge is the sum of its quark charges: $Q = q_1 + q_2 + q_3$. The baryon number is $B = {N_1 - N_2}/3$, where $N_1$ is the number of quarks and $N_2$ of antiquarks. Each $s$ quark adds $S = -1$ to strangeness, each $c$ quark adds $C = +1$ to charm, each $b$ quark adds $B′ = -1$ to bottomness.',
    ],
    steps: [
      'Click the particles in the table and read their charge, mass and spin. Notice how the mass grows from generation to generation.',
      'Choose a target hadron. From the numbers $B$, $S$, $C$, $B′$ on its card and the charge in its symbol, work out its quarks.',
      'Click a quark in the table (or choose it in the list and press Add) to put it into a slot. Choose the Antiquark mode when you need an antiquark.',
      'Add up the quark charges, work out the hadron’s charge $Q$ and enter it. Press Check: the content and the charge are checked in the table.',
      'Build at least 8 different hadrons (both baryons and mesons).',
    ],
    questions: [
      'Why can a hadron not be made of two quarks, or of a quark and a lepton?',
      'The proton ($uud$) has a mass of about $938$ MeV$/c^2$, but its quark masses add up to about $9$ MeV$/c^2$. What makes up the rest of the proton’s mass?',
      'Why is the $Ω^-$ baryon made of $s$ quarks only? Check its charge from the quark charges.',
      'What are the quark content and the charge of the antiproton? Which quantities are the same for the proton and the antiproton?',
    ],
  },
};

const W = 900, H = 500, TX = 18, TY = 52, TW = 86, TH = 78, GAP = 6, BX = 506;
const KCOL: Record<Kind, string> = { quark: '#efe4fb', lepton: '#e2f2e4', gauge: '#fde6dc', higgs: '#fbf1c9' };
const COLOURS = ['#e03131', '#2f9e44', '#1c7ed6'], ANTI = ['#3bc9db', '#cc5de8', '#fab005'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Сол жақта Стандартты модель кестесі, оң жақта кварктардан адрон құрастырғыш', tgt: 'Мақсат-адрон', mode: 'Қосылатын', mq: 'Кварк', ma: 'Антикварк', qk: 'Кварк', add: 'Қосу', back: 'Соңғысын алу', clear: 'Ұяшықтарды тазалау', Q: 'Заряд Q', e: 'e', check: 'Тексеру', next: 'Келесі мақсат', gens: ['I ұрпақ', 'II ұрпақ', 'III ұрпақ', 'Бозондар'], quarks: 'кварктар', leptons: 'лептондар', bosons: 'бозондар', builder: 'Адрон құрастырғыш', goal: 'Мақсат', comp: 'Құрамы — ?', baryon: 'барион', antibaryon: 'антибарион', meson: 'мезон', none: 'мұндай адрон жоқ: түсі ақ емес', empty: 'Кваркты кестеден басыңыз', full: 'Ұяшықтар толы. Артығын алып тастаңыз.', notq: 'Адронды тек кварктардан құрастыруға болады.', needQ: 'Q зарядын есептеп енгізіңіз.', ok: 'Тамаша! Құрамы да, заряды да дұрыс.', badC: 'Құрамы дұрыс емес. Карточкадағы S, C, B′ сандарын тексеріңіз.', badQ: (q: string) => `Құрамы дұрыс, бірақ заряд қате: Q = ${q}.`, sel: 'Бөлшекті басыңыз: мәліметтер осында шығады.', q: 'заряд', m: 'масса', s: 'спин', MeV: 'МэВ/c²', GeV: 'ГэВ/c²', nu: '< 1 эВ/c²', glue: (m: string) => `Кварктар массасынан тыс масса: ${m} МэВ/c² (глюон өрісінің энергиясы)`, col: { n: '№', h: 'Адрон', b: 'Құрастырылғаны', q: 'Q, e', okc: 'Құрамы', okq: 'Заряд' }, start: 'Мақсат-адронды таңдап, кварктарды кестеден басып қойыңыз.' },
      { scene: 'On the left the table of the Standard Model, on the right a builder of hadrons from quarks', tgt: 'Target hadron', mode: 'Add as', mq: 'Quark', ma: 'Antiquark', qk: 'Quark', add: 'Add', back: 'Take last out', clear: 'Empty the slots', Q: 'Charge Q', e: 'e', check: 'Check', next: 'Next target', gens: ['Gen. I', 'Gen. II', 'Gen. III', 'Bosons'], quarks: 'quarks', leptons: 'leptons', bosons: 'bosons', builder: 'Hadron builder', goal: 'Target', comp: 'Content — ?', baryon: 'baryon', antibaryon: 'antibaryon', meson: 'meson', none: 'no such hadron: not white', empty: 'Click a quark in the table', full: 'The slots are full. Take one out.', notq: 'Hadrons are built from quarks only.', needQ: 'Work out the charge Q and enter it.', ok: 'Excellent! Both the content and the charge are right.', badC: 'The content is wrong. Check the numbers S, C, B′ on the card.', badQ: (q: string) => `The content is right but the charge is wrong: Q = ${q}.`, sel: 'Click a particle: its facts appear here.', q: 'charge', m: 'mass', s: 'spin', MeV: 'MeV/c²', GeV: 'GeV/c²', nu: '< 1 eV/c²', glue: (m: string) => `Mass beyond the quark masses: ${m} MeV/c² (energy of the gluon field)`, col: { n: 'No.', h: 'Hadron', b: 'Built', q: 'Q, e', okc: 'Content', okq: 'Charge' }, start: 'Choose a target hadron and click quarks in the table to put them in the slots.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ti = 0, sel = -1, anti = false, built: string[] = [], flash = 0;
    const tgt = () => HADRONS[ti];
    const frac = (v: number) => { const r = thirds(v), a = Math.abs(r), sg = r > 0 ? '+' : r < 0 ? '−' : ''; return a === 0 ? '0' : a % 3 === 0 ? `${sg}${a / 3}` : `${sg}${a === 1 ? '⅓' : a === 2 ? '⅔' : `${a}/3`}`; };
    const intS = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
    const mass = (m: number, neutrino: boolean) => (neutrino ? S.nu : m === 0 ? `0` : m >= 1000 ? `${c.n(m / 1000, 2)} ${S.GeV}` : `${c.n(m, m < 10 ? 2 : 1)} ${S.MeV}`);
    const tile = (i: number): [number, number] => { const f = FUNDAMENTAL[i]; if (f.kind === 'higgs') return [TX + 4 * (TW + GAP), TY]; const col = f.gen ? f.gen - 1 : 3, row = f.gen ? i % 4 : i - 12; return [TX + col * (TW + GAP), TY + row * (TH + GAP)]; };
    const push = (id: string) => {
      if (built.length >= 3) { c.msg.say(S.full); return; }
      built.push(anti ? `~${id}` : id); qE.clear();
    };

    const tS = c.select<string>({ label: S.tgt, options: HADRONS.map((h, i) => ({ value: String(i), text: `${h.sym} — ${h[L]}` })), value: '0', onChange: (v) => { ti = Number(v); built = []; qE.clear(); } });
    const mS = c.select<'q' | 'a'>({ label: S.mode, options: [{ value: 'q', text: S.mq }, { value: 'a', text: S.ma }], value: 'q', onChange: (v) => { anti = v === 'a'; } });
    const kS = c.select<string>({ label: S.qk, options: ['u', 'd', 's', 'c', 'b', 't'].map((q) => ({ value: q, text: q })), value: 'u', onChange: () => {} });
    const addB = c.button(S.add, () => push(kS.value));
    const backB = c.button(S.back, () => { built.pop(); });
    const clrB = c.button(S.clear, () => { built = []; });
    const qE = c.entry({ label: S.Q, unit: S.e });
    type Row = { h: string; b: string; q: number; okc: boolean; okq: boolean };
    const checkB = c.button(S.check, () => {
      const q = qE.read(), h = tgt();
      if (q === null) { c.msg.say(S.needQ); return; }
      const okc = sameContent(built, h.quarks), okq = okc && Math.abs(q - charge(h.quarks)) < 0.02;
      table.add({ h: h.sym, b: built.map((x) => (x.startsWith('~') ? `${x[1]}̄` : x)).join('') || '—', q, okc, okq });
      c.msg.say(!okc ? S.badC : okq ? S.ok : S.badQ(intS(charge(h.quarks))));
      if (okc && okq) flash = 1.2;
      c.result({ hadron: h.id, built: built.join(' '), Q: q, content: okc ? 1 : 0, charge: okq ? 1 : 0 });
    }, 'pri');
    const nextB = c.button(S.next, () => { ti = (ti + 1) % HADRONS.length; tS.el.querySelector('select')!.value = String(ti); tS.value = String(ti); built = []; qE.clear(); });
    c.panel(c.group('', tS.el, mS.el, kS.el, c.acts(addB, backB, clrB)), c.group('', qE.el, c.acts(checkB, nextB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.h, cell: (r) => r.h },
      { head: S.col.b, cell: (r) => r.b },
      { head: S.col.q, cell: (r) => c.n(r.q, Number.isInteger(r.q) ? 0 : 2) },
      { head: S.col.okc, cell: (r) => mark(r.okc) },
      { head: S.col.okq, cell: (r) => mark(r.okq) },
    ]);

    st.canvas.addEventListener('pointerdown', (e) => {
      const [x, y] = st.point(e);
      for (let i = 0; i < FUNDAMENTAL.length; i++) {
        const [tx, ty] = tile(i);
        if (x >= tx && x <= tx + TW && y >= ty && y <= ty + TH) { sel = i; if (FUNDAMENTAL[i].kind === 'quark') push(FUNDAMENTAL[i].id); return; }
      }
      for (let k = 0; k < built.length; k++) if (Math.hypot(x - (BX + 80 + k * 110), y - 178) < 32) { built.splice(k, 1); return; }
    });

    const fit: (t: string, x: number, y: number, maxW: number, size: number) => void = (t: string, x: number, y: number, maxW: number, size: number) => {
      ctx.font = kit.FONT(size);
      const sp = t.lastIndexOf(' ');
      if (ctx.measureText(t).width > maxW && sp > 0) { fit(t.slice(0, sp), x, y - 6, maxW, size - 1); fit(t.slice(sp + 1), x, y + 7, maxW, size - 1); return; }
      let sz = size;
      while (sz > 7 && ctx.measureText(t).width > maxW) { sz -= 0.5; ctx.font = kit.FONT(sz); }
      kit.txt(ctx, t, x, y, { size: sz, color: D.line });
    };
    const quarkBall = (x: number, y: number, r: number, q: string, k: number, kind: string | null) => {
      const isA = q.startsWith('~'), col = kind === 'meson' ? (isA ? ANTI[0] : COLOURS[0]) : (isA ? ANTI : COLOURS)[k % 3];
      kit.circle(ctx, x, y, r, col, D.ink, 1.2);
      kit.txt(ctx, q.replace('~', ''), x, y + 1, { size: r, weight: 700, color: '#fff' });
      if (isA) kit.line(ctx, x - r * 0.3, y - r * 0.55, x + r * 0.3, y - r * 0.55, '#fff', 2);
    };

    c.loop((dt, time) => {
      flash = Math.max(0, flash - dt);
      st.begin();
      // ── the table of the Standard Model
      S.gens.forEach((g, k) => kit.txt(ctx, g, TX + k * (TW + GAP) + TW / 2, TY - 14, { size: 12, weight: 600, color: D.mute }));
      FUNDAMENTAL.forEach((f, i) => {
        const [x, y] = tile(i), on = i === sel;
        kit.box(ctx, x, y, TW, TH, KCOL[f.kind], on ? D.ac : D.rule, 8);
        if (on) { ctx.lineWidth = 2.5; ctx.strokeStyle = D.ac; ctx.strokeRect(x + 1.5, y + 1.5, TW - 3, TH - 3); }
        kit.txt(ctx, f.id === 'W' ? '±1' : frac(f.q), x + 6, y + 12, { size: 10, align: 'left', color: D.mute });
        kit.txt(ctx, f.spin === 0.5 ? '½' : String(f.spin), x + TW - 6, y + 12, { size: 10, align: 'right', color: D.mute });
        kit.txt(ctx, f.sym, x + TW / 2, y + 36, { size: 22, weight: 700 });
        fit(f[L], x + TW / 2, y + 60, TW - 8, 11);
      });
      kit.txt(ctx, `■ ${S.quarks}`, TX, TY + 4 * (TH + GAP) + 6, { size: 12, align: 'left', color: '#9b72cf' });
      kit.txt(ctx, `■ ${S.leptons}`, TX + 110, TY + 4 * (TH + GAP) + 6, { size: 12, align: 'left', color: D.green });
      kit.txt(ctx, `■ ${S.bosons}`, TX + 220, TY + 4 * (TH + GAP) + 6, { size: 12, align: 'left', color: D.orange });
      // info about the selected particle
      kit.box(ctx, 14, 420, 474, 66, D.soft, null, 8);
      if (sel >= 0) {
        const f = FUNDAMENTAL[sel];
        kit.txt(ctx, `${f.sym} — ${f[L]}`, 26, 438, { size: 14, weight: 700, align: 'left' });
        kit.txt(ctx, `${S.q} ${f.id === 'W' ? '±1' : frac(f.q)}e,  ${S.m} ${mass(f.mass, f.kind === 'lepton' && f.q === 0)},  ${S.s} ${f.spin === 0.5 ? '½' : f.spin}`, 26, 460, { size: 12, align: 'left' });
        const extra = f.kind === 'gauge' || f.kind === 'higgs' ? (L === 'kk' ? f.forceKk : f.forceEn) : '';
        if (extra) kit.txt(ctx, extra, 26, 477, { size: 12, align: 'left', color: D.mute });
      } else kit.txt(ctx, S.sel, 251, 453, { size: 12, color: D.mute });

      // ── the hadron builder
      const h = tgt(), kind = hadronKind(built);
      kit.box(ctx, BX, 14, W - BX - 14, H - 28, '#fbfbfd', D.rule, 10);
      kit.txt(ctx, S.builder, BX + 16, 32, { size: 14, weight: 700, align: 'left' });
      kit.box(ctx, BX + 14, 46, W - BX - 42, 76, flash > 0 ? '#e6f4ea' : '#fff', flash > 0 ? D.green : D.line, 8);
      kit.txt(ctx, `${S.goal}: ${h.sym}`, BX + 28, 64, { size: 18, weight: 700, align: 'left' });
      kit.txt(ctx, h[L], BX + 28, 86, { size: 12, align: 'left', color: D.mute });
      const hk = hadronKind(h.quarks)!;
      kit.txt(ctx, `B = ${intS(baryonNumber(h.quarks))}   S = ${intS(strangeness(h.quarks))}   C = ${intS(charm(h.quarks))}   B′ = ${intS(bottomness(h.quarks))}`, BX + 28, 108, { size: 12, align: 'left' });
      kit.txt(ctx, `${S[hk]}, ${c.n(h.mass, 0)} ${S.MeV}`, W - 42, 64, { size: 11, align: 'right', color: D.mute });
      for (let k = 0; k < 3; k++) {
        const x = BX + 80 + k * 110;
        ctx.setLineDash([4, 4]); kit.circle(ctx, x, 178, 32, '#fff', D.mute, 1.2); ctx.setLineDash([]);
        if (built[k]) { quarkBall(x, 178, 28, built[k], k, kind); kit.txt(ctx, frac(quarkCharge(built[k])), x, 224, { size: 13, weight: 600 }); }
      }
      if (!built.length) kit.txt(ctx, S.empty, BX + 190, 224, { size: 12, color: D.mute });
      if (built.length) {
        kit.txt(ctx, `Q = ${built.map((q) => frac(quarkCharge(q))).join(' ')} = ?`, BX + 190, 254, { size: 14, weight: 600 });
        kit.txt(ctx, `B = ${c.n(baryonNumber(built), Number.isInteger(baryonNumber(built)) ? 0 : 2)}   S = ${intS(strangeness(built))}   C = ${intS(charm(built))}   B′ = ${intS(bottomness(built))}`, BX + 190, 278, { size: 12 });
        kit.txt(ctx, kind ? S[kind] : S.none, BX + 190, 300, { size: 13, weight: 600, color: kind ? D.green : D.red });
      }
      // a picture of the hadron: quarks held together by gluons
      const cx = BX + 190, cy = 384, R = 66;
      kit.circle(ctx, cx, cy, R, kind ? 'rgba(255,255,255,0.9)' : '#f8f9fa', kind ? D.line : D.rule, 1.5);
      const pts = built.map((_, k): [number, number] => { const a = time * 0.8 + (k * 2 * Math.PI) / built.length; return [cx + Math.cos(a) * 34, cy + Math.sin(a) * 30]; });
      for (let k = 0; k < pts.length; k++) for (let j = k + 1; j < pts.length; j++) kit.spring(ctx, pts[k][0], pts[k][1], pts[j][0], pts[j][1], 6, 7, '#adb5bd');
      pts.forEach(([x, y], k) => quarkBall(x, y, 15, built[k], k, kind));
      if (kind && sameContent(built, h.quarks)) kit.txtWrap(ctx, S.glue(c.n(bindingShare(h), 0)), cx, 464, 340, { size: 11, color: D.mute });
    });
    c.msg.say(S.start);
  },
});
