/** 11.2C-3 Mass–energy equivalence: a balance weighs the particles before and after a nuclear process; Δm and E = Δm·931.5 MeV are worked out from its readings. */
import * as kit from '../../kit';
import { SPECIES, PROCESSES, total, defect, energyMeV, energyPerMass, coalFor, U_MEV } from './physics';
import { balance, nucleus, sci } from '../_lib/Q-optics-rel';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Масса мен энергияның байланысын зерттеу: ядролық процестердегі масса ақауын анықтап, бөлінетін энергияны $E = Δm c^2$ формуласы бойынша есептеу.',
    equipment: ['Өте дәл таразы (бөлшектердің массасын атомдық масса бірлігімен көрсетеді)', 'Бөлшектер мен ядролар жиыны (модель)', 'Атомдық массалар кестесі'],
    theory: [
      'Эйнштейн бойынша дененің массасы мен энергиясы өзара байланысты. Массасы $m$ тыныштықтағы дененің тыныштық энергиясы: $$E_0 = m c^2$$ мұндағы $c = 3·10^8$ м/с — жарық жылдамдығы.',
      'Жүйенің энергиясы $ΔE$ шамасына өзгерсе, оның массасы $Δm = {ΔE}/{c^2}$ шамасына өзгереді. Реакция өнімдерінің массасы бастапқы бөлшектердің массасынан аз болса, энергия бөлінеді: $$E = Δm c^2$$',
      'Ядро физикасында массаны атомдық масса бірлігімен (м.а.б.) өлшейді: $1 "м.а.б." = 1,66·10^{-27}$ кг. Оның энергиялық баламасы $1 "м.а.б." · c^2 = 931,5$ МэВ, мұндағы $1 "МэВ" = 1,6·10^{-13}$ Дж.',
      'Ядроның массасы оны құрайтын протондар мен нейтрондардың массаларының қосындысынан аз. Бұл айырма масса ақауы деп аталады, ал $E_"б" = Δm c^2$ — ядроның байланыс энергиясы.',
    ],
    steps: [
      'Процесті таңдаңыз. Сол жақ табақшада реакцияға дейінгі бөлшектер тұр, таразы олардың жалпы массасын $m_1$ көрсетеді.',
      '«Реакцияны бастау» батырмасын басыңыз. Оң жақ табақшаға реакция өнімдері түседі. Таразының көрсетуін $m_2$ оқыңыз.',
      'Масса ақауын $Δm = m_1 - m_2$ және бөлінген энергияны $E = Δm · 931,5$ МэВ есептеп, енгізіңіз де, кестеге жазыңыз.',
      'Барлық процестерді зерттеңіз. Зат массасын өзгертіп, бөлінетін энергияны көмірдің жану жылуымен салыстырыңыз.',
      'Барлық процестердің нүктелері $E(Δm)$ графигінде бір түзудің бойында жата ма? Түзудің еңісі неге тең?',
    ],
    questions: [
      'Неліктен ядролық реакцияларда бөлінетін энергия химиялық реакциялардағыдан миллиондаған есе көп?',
      'Электрон мен позитрон аннигиляцияланғанда олардың массасы қайда кетеді?',
      'Көмір жанғанда да масса азая ма? $1$ кг көмір жанғанда ($2,9·10^7$ Дж) масса қаншаға азаяды? Неліктен оны өлшеу мүмкін емес?',
      'Қай процесте бастапқы массаның ең үлкен үлесі энергияға айналады?',
    ],
  },
  en: {
    aim: 'To study the link between mass and energy: to find the mass defect in nuclear processes and to work out the energy released with $E = Δm c^2$.',
    equipment: ['A very precise balance (shows the mass of particles in atomic mass units)', 'A set of particles and nuclei (a model)', 'A table of atomic masses'],
    theory: [
      'According to Einstein, the mass and the energy of a body are linked. A body of mass $m$ at rest has the rest energy $$E_0 = m c^2$$ where $c = 3·10^8$ m/s is the speed of light.',
      'If the energy of a system changes by $ΔE$, its mass changes by $Δm = {ΔE}/{c^2}$. If the products of a reaction have less mass than the particles it started with, energy is released: $$E = Δm c^2$$',
      'In nuclear physics mass is measured in atomic mass units (u): $1 "u" = 1.66·10^{-27}$ kg. Its energy equivalent is $1 "u" · c^2 = 931.5$ MeV, where $1 "MeV" = 1.6·10^{-13}$ J.',
      'A nucleus has less mass than the protons and neutrons it is made of. The difference is called the mass defect, and $E_"b" = Δm c^2$ is the binding energy of the nucleus.',
    ],
    steps: [
      'Choose a process. The particles before the reaction are on the left pan, and the balance shows their total mass $m_1$.',
      'Press "Start the reaction". The products land on the right pan. Read the balance $m_2$.',
      'Work out the mass defect $Δm = m_1 - m_2$ and the energy released $E = Δm · 931.5$ MeV, enter them and record them.',
      'Study all the processes. Change the mass of matter and compare the energy released with the heat from burning coal.',
      'Do the points of all the processes lie on one straight line on the $E(Δm)$ graph? What is its slope?',
    ],
    questions: [
      'Why do nuclear reactions release millions of times more energy than chemical reactions?',
      'Where does the mass of an electron and a positron go when they annihilate?',
      'Does burning coal reduce its mass too? By how much does the mass drop when $1$ kg of coal burns ($2.9·10^7$ J)? Why can this not be measured?',
      'In which process is the largest share of the starting mass turned into energy?',
    ],
  },
};

const W = 900, H = 470, BX = 450, BY = 110, BL = 230;
type Phase = 'ready' | 'react' | 'done';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Реакцияға дейінгі және кейінгі бөлшектерді салыстыратын екі табақшалы таразы', pr: 'Процесс', go: 'Реакцияны бастау', fuel: 'Реакцияға түсетін зат массасы', dm: 'Масса ақауы Δm', E: 'Энергия E', first: 'Алдымен реакцияны бастап, таразының екі көрсетуін оқыңыз.', need: 'Δm-ды м.а.б.-мен, E-ні МэВ-пен жазыңыз.', ok: (e: string) => `Дұрыс! E = ${e} МэВ.`, bad: (d: string, e: string) => `Дәл емес. Δm = ${d} м.а.б., E ≈ ${e} МэВ.`, before: 'реакцияға дейін', after: 'реакциядан кейін', tilt: 'таразының ауытқуы үлкейтіп көрсетілген', lock: 'таразы бекітулі', perFuel: (m: string, e: string, k: string) => `${m} г зат реакцияға түссе, E = ${e} Дж — бұл ${k} т көмірдің жану жылуына тең.`, chart: 'Бөлінген энергияның масса ақауына тәуелділігі', col: { n: '№', p: 'Процесс', m1: 'm₁, м.а.б.', m2: 'm₂, м.а.б.', dm: 'Δm, м.а.б.', E: 'E, МэВ', Et: 'E (есеп), МэВ', ch: 'Тексеру' } },
      { scene: 'A two-pan balance comparing the particles before and after a reaction', pr: 'Process', go: 'Start the reaction', fuel: 'Mass of matter that reacts', dm: 'Mass defect Δm', E: 'Energy E', first: 'Start the reaction and read both pans of the balance first.', need: 'Enter Δm in u and E in MeV.', ok: (e: string) => `Correct! E = ${e} MeV.`, bad: (d: string, e: string) => `Too far off. Δm = ${d} u, E ≈ ${e} MeV.`, before: 'before the reaction', after: 'after the reaction', tilt: 'the tilt of the balance is exaggerated', lock: 'balance locked', perFuel: (m: string, e: string, k: string) => `If ${m} g of matter reacts, E = ${e} J, the same as the heat from burning ${k} t of coal.`, chart: 'Energy released against the mass defect', col: { n: 'No.', p: 'Process', m1: 'm₁, u', m2: 'm₂, u', dm: 'Δm, u', E: 'E, MeV', Et: 'E (calc.), MeV', ch: 'Check' } },
    );
    const uu = c.t('м.а.б.', 'u'), mev = c.t('МэВ', 'MeV');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 1, phase: Phase = 'ready', p = 0, fuel = 1;
    const P = () => PROCESSES[pi];
    const pS = c.select<string>({ label: S.pr, options: PROCESSES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '1', onChange: (v) => { pi = Number(v); phase = 'ready'; p = 0; dE.clear(); eE.clear(); } });
    const goB = c.button(S.go, () => { phase = 'react'; p = 0; });
    const fS = c.slider({ label: S.fuel, unit: c.t('г', 'g'), min: 1, max: 1000, step: 1, value: fuel, digits: 0, onInput: (v) => { fuel = v; } });
    const dE = c.entry({ label: S.dm, unit: uu });
    const eE = c.entry({ label: S.E, unit: mev });
    type Row = { pi: number; dm: number; E: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (phase !== 'done') { c.msg.say(S.first); return; }
      const dm = dE.read(), E = eE.read(), dt = defect(P().before, P().after), Et = energyMeV(dt);
      if (dm === null || E === null || dm <= 0 || E <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(dm - dt) <= 2e-6 + kit.slack(dt) && Math.abs(E - Et) <= 0.01 * Et + kit.slack(Et);
      table.add({ pi, dm, E, ok });
      dots.points.push([dm, E]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(E, 2)) : S.bad(c.n(dt, 6), c.n(Et, 2)));
      c.result({ process: P().id, dm_u: dm, E_MeV: E });
    }, 'pri');
    c.panel(c.group('', pS.el, c.acts(goB), fS.el), c.group('', dE.el, eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PROCESSES[r.pi][c.lang] },
      { head: S.col.m1, cell: (r) => c.n(total(PROCESSES[r.pi].before), 6) },
      { head: S.col.m2, cell: (r) => c.n(total(PROCESSES[r.pi].after), 6) },
      { head: S.col.dm, cell: (r) => c.n(r.dm, 6) },
      { head: S.col.E, cell: (r) => c.n(r.E, 2) },
      { head: S.col.Et, cell: (r) => c.n(energyMeV(defect(PROCESSES[r.pi].before, PROCESSES[r.pi].after)), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Δm, м.а.б.', 'Δm, u'), yLabel: c.t('E, МэВ', 'E, MeV'), x: [0, 0.2], y: [0, 200], legend: true });
    chart.add({ name: 'E = Δm·c²', color: '#adb5bd', points: [[0, 0], [0.2, 0.2 * U_MEV]], dash: [6, 4] });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: D.red, points: [], dots: true });
    chart.draw();

    /** Width a particle takes on a pan. */
    const size = (id: string) => { const s = SPECIES[id], A = s.p + s.n; return A ? (A > 20 ? 2.4 : 6) * 0.95 * Math.sqrt(A) : 6; };
    const drawSet = (ids: readonly string[], x: number, y: number, t: number) => {
      // shrink a crowded set so it stays on the pan (about 120 px wide)
      const raw = ids.map((id) => 2 * size(id) + 10), k = Math.min(1, 120 / raw.reduce((a, b) => a + b, 0));
      const ws = raw.map((w) => w * k), tot = ws.reduce((a, b) => a + b, 0);
      let cx = x - tot / 2;
      ids.forEach((id, i) => {
        const s = SPECIES[id], r = size(id) * k, px = cx + ws[i] / 2;
        cx += ws[i];
        if (s.kind === 'gamma') {
          const k = (t * 1.2) % 1, dx = (i ? 1 : -1) * (20 + k * 120), yy = y - 40 - k * 60;
          ctx.strokeStyle = '#e6a700'; ctx.lineWidth = 2; ctx.beginPath();
          for (let j = 0; j <= 24; j++) { const q = j / 24; ctx.lineTo(x + dx * q, y - 10 + (yy - y + 10) * q + Math.sin(q * 18) * 5); }
          ctx.stroke(); kit.txt(ctx, 'γ', x + dx + (i ? 10 : -10), yy, { size: 15, weight: 700, color: '#b07d00' });
          return;
        }
        if (s.kind) { kit.circle(ctx, px, y - r - 1, r, s.kind === 'e-' ? '#4dabf7' : '#ff8787', D.line, 1); }
        else nucleus(ctx, px, y - r - 1, s.p, s.n, (A(id) > 20 ? 2.4 : 6) * k);
        kit.txt(ctx, s.label, px, y - 2 * r - 12, { size: 12, weight: 600 });
      });
    };
    const A = (id: string) => SPECIES[id].p + SPECIES[id].n;
    const lcd = (x: number, text: string) => {
      kit.box(ctx, x - 100, 14, 200, 40, '#1f2a1f', D.line, 4);
      kit.txt(ctx, text, x + 90, 34, { size: 19, weight: 700, color: '#8ef58e', align: 'right' });
    };

    c.view3d(() => ({ P: P(), p, phase, fuel }));
    c.loop((dt, t) => {
      st.begin();
      if (phase === 'react') { p += dt / 1.6; if (p >= 1) { p = 1; phase = 'done'; } }
      const pr = P(), m1 = total(pr.before), m2 = total(pr.after), shown = phase === 'done';
      const pans = balance(ctx, BX, BY, BL, shown ? 0.05 : 0, 105, 165);
      if (!shown) { kit.box(ctx, BX - 34, BY + 40, 68, 16, '#ffe8cc', D.orange, 3); kit.txt(ctx, S.lock, BX + 42, BY + 48, { size: 11, color: D.orange, align: 'left' }); }
      drawSet(pr.before, pans.l[0], pans.l[1] - 6, t);
      if (shown) drawSet(pr.after, pans.r[0], pans.r[1] - 6, t);
      lcd(pans.l[0], `${c.n(m1, 6)} ${uu}`);
      lcd(pans.r[0], shown ? `${c.n(m2, 6)} ${uu}` : '—');
      kit.txt(ctx, `m₁: ${S.before}`, pans.l[0], 66, { size: 12, color: D.mute });
      kit.txt(ctx, `m₂: ${S.after}`, pans.r[0], 66, { size: 12, color: D.mute });
      if (phase === 'react') {
        const r = 20 + p * 120;
        ctx.fillStyle = `rgba(255,200,60,${0.6 * (1 - p)})`; ctx.beginPath(); ctx.arc(BX, 262, r, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; kit.arrow(ctx, BX + Math.cos(a) * r * 0.5, 262 + Math.sin(a) * r * 0.5, BX + Math.cos(a) * r, 262 + Math.sin(a) * r, '#e6a700', 2, 7); }
        kit.txt(ctx, 'E = Δm·c²', BX, 262, { size: 18, weight: 700, color: '#b07d00' });
      }
      // the equation and the energy of a given mass of matter
      const eq = `${pr.before.map((id) => SPECIES[id].label).join(' + ')}  →  ${pr.after.map((id) => SPECIES[id].label).join(' + ')}`;
      kit.txt(ctx, eq, BX, 372, { size: 18, weight: 600 });
      kit.txt(ctx, `1 ${uu} · c² = ${c.n(U_MEV, 1)} ${mev}`, BX, 400, { size: 13, color: D.mute });
      if (shown) {
        const E = energyPerMass(defect(pr.before, pr.after), m1, fuel / 1000);
        kit.txt(ctx, S.perFuel(c.n(fuel, 0), sci(E, 1, c.lang), sci(coalFor(E) / 1000, 1, c.lang)), BX, 428, { size: 13 });
        kit.txt(ctx, `(${S.tilt})`, BX, 454, { size: 11, color: D.mute });
      }
    });
    c.msg.say(c.t('Процесті таңдап, реакцияны бастаңыз да, таразының екі көрсетуін оқыңыз.', 'Choose a process, start the reaction and read both pans of the balance.'));
  },
});
