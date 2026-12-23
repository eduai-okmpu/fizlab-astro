/** 9.4A-1 Problems on the photoelectric effect: generated problems with checking and a worked solution. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { METALS, KINDS, makeProblem, answer, isRight, photonEnergy, kmax, redLimit, type Kind, type Problem } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Эйнштейннің фотоэффект теңдеуін қолданып, фотоэлектрондардың энергиясын, жылдамдығын, тежеуші кернеуді, қызыл шекараны және шығу жұмысын есептеуге дағдылану.',
    equipment: ['Металдардың шығу жұмысы кестесі', 'Физикалық тұрақтылар', 'Калькулятор'],
    theory: [
      'Фотон энергиясы: $$E = hν = {hc}/λ$$ Есептеуге ыңғайлы: $hc ≈ 1240 "эВ·нм"$, $1 "эВ" = 1,6·10^{-19} "Дж"$.',
      'Эйнштейн теңдеуі: $$hν = A + E_"к"$$ мұндағы $E_"к" = {mv^2}/2$ — фотоэлектронның ең үлкен кинетикалық энергиясы.',
      'Тежеуші кернеу: $eU_"т" = E_"к"$, яғни $U_"т"$ вольтпен $E_"к"$ электронвольтпен бірдей сан.',
      'Қызыл шекара: $hν_0 = A$, сондықтан $$λ_0 = {hc}/A$$ Ең үлкен жылдамдық: $$v = √{{2E_"к"}/m}$$',
    ],
    steps: [
      'Есеп түрін таңдап, «Жаңа есеп» батырмасын басыңыз. Шартты оқып, суреттегі деректерге қараңыз.',
      'Қажетті металдың шығу жұмысын оң жақтағы кестеден алыңыз.',
      'Есептеп, жауапты көрсетілген бірлікпен енгізіңіз де, «Тексеру» батырмасын басыңыз (рұқсат етілген қателік $2 %$).',
      'Қате болса, «Шешімі» батырмасымен шешуін қарап, қатені табыңыз. Әр түрден кемінде бір есеп шығарыңыз.',
    ],
    questions: [
      'Неге фотоэлектрондардың энергиясы жарық интенсивтілігіне емес, толқын ұзындығына тәуелді?',
      'Толқын ұзындығы екі есе кемісе, фотоэлектрондардың энергиясы екі есе артады ма? Жауабыңызды теңдеумен түсіндіріңіз.',
      'Көрінетін жарықпен (400–750 нм) кестедегі қай металдарда фотоэффект байқалады?',
    ],
  },
  en: {
    aim: 'To practise Einstein’s photoelectric equation: work out the energy and speed of photoelectrons, the stopping voltage, the red limit and the work function.',
    equipment: ['A table of work functions of metals', 'Physical constants', 'A calculator'],
    theory: [
      'Photon energy: $$E = hν = {hc}/λ$$ Handy values: $hc ≈ 1240 "eV·nm"$, $1 "eV" = 1.6·10^{-19} "J"$.',
      'Einstein’s equation: $$hν = A + E_k$$ where $E_k = {mv^2}/2$ is the largest kinetic energy of a photoelectron.',
      'Stopping voltage: $eU_s = E_k$, so $U_s$ in volts is the same number as $E_k$ in electronvolts.',
      'Red limit (threshold): $hν_0 = A$, so $$λ_0 = {hc}/A$$ Largest speed: $$v = √{{2E_k}/m}$$',
    ],
    steps: [
      'Choose the type of problem and press "New problem". Read it and look at the data in the picture.',
      'Take the work function of the metal from the table on the right.',
      'Work out the answer, enter it in the unit given and press "Check" (allowed error $2 %$).',
      'If it is wrong, press "Solution" to see the working and find your mistake. Solve at least one problem of each type.',
    ],
    questions: [
      'Why does the energy of photoelectrons depend on the wavelength, not on the intensity of light?',
      'If the wavelength is halved, does the energy of the photoelectrons double? Explain with the equation.',
      'Which metals in the table show the photoelectric effect with visible light (400–750 nm)?',
    ],
  },
};

const W = 900, H = 420;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Металл бетіне түскен фотон, энергия диаграммасы және шығу жұмысы кестесі', kind: 'Есеп түрі', any: 'Кез келген', kinds: { ek: 'Кинетикалық энергия', us: 'Тежеуші кернеу', red: 'Қызыл шекара', v: 'Ең үлкен жылдамдық', A: 'Шығу жұмысы' }, units: { ek: 'эВ', us: 'В', red: 'нм', v: 'км/с', A: 'эВ' }, ans: 'Жауап', next: 'Жаңа есеп', check: 'Тексеру', sol: 'Шешімі', need: 'Жауапты енгізіңіз.', ok: 'Дұрыс!', bad: 'Қате. Тағы тексеріп көріңіз немесе шешуін қараңыз.', tab: 'Шығу жұмысы A, эВ', unknown: 'Белгісіз металл', score: (a: number, b: number) => `Дұрыс: ${a} / ${b}`, col: { n: '№', k: 'Есеп', g: 'Берілгені', y: 'Сіздің жауабыңыз', r: 'Дұрыс жауап', ch: 'Тексеру' }, nm: 'нм', eV: 'эВ' },
      { scene: 'A photon hitting a metal surface, an energy diagram and a table of work functions', kind: 'Type of problem', any: 'Any', kinds: { ek: 'Kinetic energy', us: 'Stopping voltage', red: 'Red limit', v: 'Largest speed', A: 'Work function' }, units: { ek: 'eV', us: 'V', red: 'nm', v: 'km/s', A: 'eV' }, ans: 'Answer', next: 'New problem', check: 'Check', sol: 'Solution', need: 'Enter your answer.', ok: 'Correct!', bad: 'Wrong. Check again or look at the solution.', tab: 'Work function A, eV', unknown: 'Unknown metal', score: (a: number, b: number) => `Correct: ${a} of ${b}`, col: { n: 'No.', k: 'Problem', g: 'Given', y: 'Your answer', r: 'Right answer', ch: 'Check' }, nm: 'nm', eV: 'eV' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pick: 'any' | Kind = 'any', p: Problem = makeProblem('ek'), tried = false, solved = 0, t0 = 0;
    const metal = () => METALS[p.metal];
    const name = () => metal()[L];
    const f2 = (v: number, d = 2) => c.n(v, d);
    const text = (q: Problem): string => {
      const m = METALS[q.metal], A = `$A = ${f2(m.A)} "${S.eV}"$`, lam = `$λ = ${q.nm} "${S.nm}"$`;
      return c.t({
        ek: `${m.kk} бетіне толқын ұзындығы ${lam} жарық түседі. Фотоэлектрондардың ең үлкен кинетикалық энергиясын (эВ) табыңыз. ${A}.`,
        us: `${m.kk} катодты фотоэлементке ${lam} жарық түседі. Фототокты тоқтату үшін қандай тежеуші кернеу (В) керек? ${A}.`,
        red: `${m.kk} үшін ${A}. Фотоэффектінің қызыл шекарасын $λ_0$ (нм) табыңыз.`,
        v: `${m.kk} бетін ${lam} жарықпен жарықтандырады. Фотоэлектрондардың ең үлкен жылдамдығын (км/с) табыңыз. ${A}, $m = 9,11·10^{-31} "кг"$.`,
        A: `Белгісіз металды ${lam} жарықпен жарықтандырғанда тежеуші кернеу $U_"т" = ${f2(q.us)} "В"$ болды. Шығу жұмысын (эВ) табыңыз. Кестеден бұл қай металл екенін анықтаңыз.`,
      }, {
        ek: `Light of wavelength ${lam} falls on ${m.en.toLowerCase()}. Find the largest kinetic energy of the photoelectrons (eV). ${A}.`,
        us: `Light of wavelength ${lam} falls on a photocell with a ${m.en.toLowerCase()} cathode. What stopping voltage (V) stops the photocurrent? ${A}.`,
        red: `For ${m.en.toLowerCase()}, ${A}. Find the red limit $λ_0$ (nm) of the photoelectric effect.`,
        v: `${m.en} is lit by light of wavelength ${lam}. Find the largest speed of the photoelectrons (km/s). ${A}, $m = 9.11·10^{-31} "kg"$.`,
        A: `An unknown metal is lit by light of wavelength ${lam}; the stopping voltage is $U_s = ${f2(q.us)} "V"$. Find the work function (eV). Use the table to name the metal.`,
      })[q.kind];
    };
    const solution = (q: Problem): string => {
      const A = METALS[q.metal].A, E = photonEnergy(q.nm), ek = kmax(q.nm, A), k = c.t('к', 'k');
      const ph = `$E = {hc}/λ = {1240}/{${q.nm}} = ${f2(E)} "${S.eV}"$`;
      return {
        ek: `${ph}; $E_${k} = E - A = ${f2(E)} - ${f2(A)} = ${f2(ek)} "${S.eV}"$.`,
        us: `${ph}; $U = {E - A}/e = ${f2(ek)} "${S.units.us}"$.`,
        red: `$λ_0 = {hc}/A = {1240}/{${f2(A)}} = ${c.n(redLimit(A), 0)} "${S.nm}"$.`,
        v: `${ph}; $E_${k} = ${f2(ek)} "${S.eV}" = ${f2(ek * 1.602, 3)}·10^{-19} "${c.t('Дж', 'J')}"$; $v = √{{2E_${k}}/m} = ${c.n(answer(q), 0)} "${S.units.v}"$.`,
        A: `${ph}; $A = E - eU = ${f2(E)} - ${f2(q.us)} = ${f2(answer(q))} "${S.eV}"$ → ${METALS[q.metal][L]}.`,
      }[q.kind];
    };
    const task = c.note('');
    const solN = c.note('');
    const newProblem = () => {
      const kind = pick === 'any' ? KINDS[Math.floor(Math.random() * KINDS.length)] : pick;
      p = makeProblem(kind); tried = false; t0 = 0; aE.clear(); solN.set('');
      task.set(text(p)); aE.el.querySelector('.kit-unit')!.textContent = S.units[p.kind];
      c.msg.say('');
    };
    const kSel = c.select<string>({ label: S.kind, options: [{ value: 'any', text: S.any }, ...KINDS.map((k) => ({ value: k, text: S.kinds[k] }))], value: 'any', onChange: (v) => { pick = v as 'any' | Kind; newProblem(); } });
    const aE = c.entry({ label: S.ans, unit: S.units.ek });
    type Row = { p: Problem; a: number; ok: boolean };
    const chkB = c.button(S.check, () => {
      const a = aE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = isRight(a, answer(p));
      if (!tried) { table.add({ p, a, ok }); if (ok) solved++; tried = true; }
      c.msg.say(`${ok ? S.ok : S.bad} ${S.score(solved, table.rows.length)}`);
      c.result({ kind: p.kind, metal: metal().id, nm: p.nm, answer: a, ok: ok ? 1 : 0 });
    }, 'pri');
    const solB = c.button(S.sol, () => solN.set(solution(p)));
    const nB = c.button(S.next, newProblem);
    c.panel(c.group('', kSel.el, task.el), c.group('', aE.el, c.acts(chkB, solB, nB), solN.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => S.kinds[r.p.kind] },
      { head: S.col.g, cell: (r) => (r.p.kind === 'red' ? METALS[r.p.metal][L] : r.p.kind === 'A' ? `λ = ${r.p.nm} ${S.nm}, U = ${f2(r.p.us)} ${S.units.us}` : `${METALS[r.p.metal][L]}, λ = ${r.p.nm} ${S.nm}`) },
      { head: S.col.y, cell: (r) => `${c.n(r.a, r.p.kind === 'red' || r.p.kind === 'v' ? 0 : 2)} ${S.units[r.p.kind]}` },
      { head: S.col.r, cell: (r) => `${c.n(answer(r.p), r.p.kind === 'red' || r.p.kind === 'v' ? 0 : 2)} ${S.units[r.p.kind]}` },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    newProblem();

    c.view3d(() => ({ p, metal: metal(), tried, solved, t0 }));
    c.loop((dt) => {
      t0 += dt;
      st.begin();
      const red = p.kind === 'red', lamC = red ? 600 : p.nm;
      // metal plate with an incoming photon and an outgoing electron
      kit.box(ctx, 60, 300, 260, 40, '#c9ced6', D.metalDark, 3);
      kit.txt(ctx, p.kind === 'A' ? S.unknown : name(), 190, 320, { size: 13, weight: 600 });
      const k = (t0 % 2.4) / 1.2;
      const px = 90 + Math.min(k, 1) * 90, py = 90 + Math.min(k, 1) * 205;
      ctx.strokeStyle = F.wavelengthColor(lamC); ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= 40; i++) { const s = i / 40, x = 90 + (px - 90) * s, y = 90 + (py - 90) * s, o = Math.sin(s * 28 - t0 * 12) * 5; i ? ctx.lineTo(x + o * 0.9, y - o * 0.4) : ctx.moveTo(x, y); }
      ctx.stroke();
      kit.txt(ctx, red ? 'λ₀ = ?' : `λ = ${p.nm} ${S.nm}${p.nm < 380 ? c.t(' (УК, көрінбейді)', ' (UV, invisible)') : ''}`, 70, 70, { size: 13, weight: 600, align: 'left', color: red ? D.red : D.ink });
      if (k > 1) {
        const q = k - 1, ex = 185 + q * 110, ey = 296 - q * 190;
        kit.circle(ctx, ex, ey, 7, '#2f6fdf', null); kit.txt(ctx, 'e', ex, ey, { size: 10, color: '#fff', weight: 700 });
        kit.arrow(ctx, ex, ey, ex + 30, ey - 52, '#2f6fdf', 2);
      }
      const ask = p.kind === 'v' ? 'v = ?' : p.kind === 'us' ? (L === 'kk' ? 'Uт = ?' : 'Us = ?') : p.kind === 'ek' ? (L === 'kk' ? 'Eк = ?' : 'Ek = ?') : '';
      if (ask) kit.txt(ctx, ask, 300, 110, { size: 14, weight: 700, color: D.red });
      if (p.kind === 'A') kit.txt(ctx, `${L === 'kk' ? 'Uт' : 'Us'} = ${f2(p.us)} ${S.units.us}`, 300, 110, { size: 13, weight: 600 });
      // energy diagram
      const base = 360, sc = 38, A = metal().A, E = red ? A : photonEnergy(p.nm);
      kit.txt(ctx, c.t('Энергия', 'Energy'), 390, 52, { size: 12, weight: 600, align: 'left' });
      kit.line(ctx, 380, base, 590, base, D.ink, 1.2);
      ctx.fillStyle = F.wavelengthColor(lamC, 0.85); ctx.fillRect(400, base - Math.min(E, 7.5) * sc, 40, Math.min(E, 7.5) * sc);
      kit.txt(ctx, 'hν', 420, base - Math.min(E, 7.5) * sc - 12, { size: 13, weight: 600 });
      ctx.fillStyle = '#b7bcc6'; ctx.fillRect(500, base - A * sc, 40, A * sc);
      kit.txt(ctx, p.kind === 'A' ? 'A = ?' : 'A', 520, base - (A * sc) / 2, { size: 13, weight: 600, color: p.kind === 'A' ? D.red : D.ink });
      if (!red) { const ek = E - A; ctx.fillStyle = 'rgba(47,138,74,0.85)'; ctx.fillRect(500, base - E * sc, 40, ek * sc); kit.txt(ctx, L === 'kk' ? 'Eк' : 'Ek', 560, base - A * sc - (ek * sc) / 2, { size: 13, weight: 600, color: D.green }); }
      kit.line(ctx, 440, base - E * sc, 500, base - E * sc, D.mute, 1, [4, 3]);
      // reference table
      kit.box(ctx, 640, 30, 240, 34 + METALS.length * 26 + 86, '#f7f7f9', D.rule, 6);
      kit.txt(ctx, S.tab, 760, 50, { size: 13, weight: 600 });
      METALS.forEach((m, i) => {
        kit.txt(ctx, m[L], 660, 80 + i * 26, { size: 13, align: 'left' });
        kit.txt(ctx, c.n(m.A, 2), 860, 80 + i * 26, { size: 13, align: 'right' });
      });
      const y0 = 80 + METALS.length * 26 + 6;
      kit.txt(ctx, `hc ≈ 1240 ${S.eV}·${S.nm}`, 660, y0, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `1 ${S.eV} = 1,6·10⁻¹⁹ ${c.t('Дж', 'J')}`.replace('1,6', c.n(1.6, 1)), 660, y0 + 20, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `mₑ = ${c.n(9.11, 2)}·10⁻³¹ ${c.t('кг', 'kg')}`, 660, y0 + 40, { size: 12, align: 'left', color: D.mute });
    });
  },
});
