/** 10.2A-1 Two atoms: drag one and watch the force and the potential energy; find the equilibrium distance. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { ATOMS, EV, AMU, epsJ, potential, force, equilibrium } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі атомның өзара әсерлесу күші мен потенциалдық энергиясының ара қашықтыққа тәуелділігін зерттеу және тепе-теңдік қашықтықты анықтау.',
    equipment: ['Екі атомның өзара әсерлесуінің компьютерлік моделі', 'Күш пен энергияның графиктері'],
    theory: [
      'Молекулалар (атомдар) арасында бір мезгілде тартылыс және тебілу күштері әсер етеді. Алыс қашықтықта тартылыс басым, ал атомдардың электрондық қабықшалары жақындағанда тебілу күші күрт артады.',
      'Бұл өзара әсерлесуді Леннард-Джонс потенциалы жақсы сипаттайды: $$U(r) = 4ε({(σ/r)}^{12} - {(σ/r)}^6)$$ мұндағы $σ$ — атомның «өлшемі», $ε$ — потенциалдық шұңқырдың тереңдігі.',
      'Тепе-теңдік қашықтықта $r_0$ күштер теңеседі ($F = 0$), ал потенциалдық энергия ең аз: $U_0 = -ε$. Леннард-Джонс моделінде $r_0 = 2^{1/6} σ ≈ 1,12σ$. $r < r_0$ болса атомдар тебіледі, $r > r_0$ болса тартылады.',
    ],
    steps: [
      'Атом түрін таңдаңыз. Екінші атомды тышқанмен (немесе жүгірткімен) жылжытып, күш пен энергияның өзгерісін бақылаңыз.',
      'Күш нөлге тең болатын тепе-теңдік қашықтықты $r_0$ тауып, сол кездегі потенциалдық энергияны $U_0$ оқыңыз.',
      '$r_0$ мен $U_0$ мәндерін жазыңыз. Тәжірибені басқа атомдар үшін қайталаңыз.',
      'Атомды тепе-теңдік маңында босатып («Босату»), молекуланың тербелісін бақылаңыз.',
    ],
    questions: [
      'Қандай қашықтықта атомдар тебіледі, қандай қашықтықта тартылады?',
      'Неге тепе-теңдік қашықтықта потенциалдық энергия ең аз болады?',
      'Атомның өлшемі $σ$ мен тепе-теңдік қашықтық $r_0$ арасында қандай байланыс бар?',
      'Неге газдарда молекулалардың өзара әсерлесуін ескермеуге болады, ал сұйықтар мен қатты денелерде болмайды?',
    ],
  },
  en: {
    aim: 'To study how the force and the potential energy of two atoms depend on the distance between them, and to find the equilibrium distance.',
    equipment: ['A computer model of two interacting atoms', 'Graphs of force and energy'],
    theory: [
      'Between molecules (atoms) there are attractive and repulsive forces at the same time. At large distances attraction wins; when the electron clouds of the atoms come close, repulsion grows very fast.',
      'This interaction is described well by the Lennard-Jones potential: $$U(r) = 4ε({(σ/r)}^{12} - {(σ/r)}^6)$$ where $σ$ is the "size" of the atom and $ε$ the depth of the potential well.',
      'At the equilibrium distance $r_0$ the forces balance ($F = 0$) and the potential energy is lowest: $U_0 = -ε$. In the Lennard-Jones model $r_0 = 2^{1/6} σ ≈ 1.12σ$. For $r < r_0$ the atoms repel, for $r > r_0$ they attract.',
    ],
    steps: [
      'Choose the kind of atom. Drag the second atom (or use the slider) and watch the force and the energy change.',
      'Find the equilibrium distance $r_0$ where the force is zero and read the potential energy $U_0$ there.',
      'Enter $r_0$ and $U_0$. Repeat for the other atoms.',
      'Release the atom near equilibrium ("Release") and watch the molecule vibrate.',
    ],
    questions: [
      'At what distances do the atoms repel, and at what distances do they attract?',
      'Why is the potential energy lowest at the equilibrium distance?',
      'How is the size of the atom $σ$ related to the equilibrium distance $r_0$?',
      'Why can the interaction of molecules be neglected in gases but not in liquids and solids?',
    ],
  },
};

const W = 900, H = 450, AX = 80, PXN = 400, AY = 88, RMIN = 0.22, RMAX = 1.2, UY = 262, UPX = 4, FY = 395, FPX = 1.6, TS = 1e-12;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі атом, олардың өзара әсерлесу күші және потенциалдық энергия мен күштің графиктері', atom: 'Атом', r: 'Ара қашықтық r', go: 'Босату', hold: 'Ұстау', r0: 'Тепе-теңдік қашықтық r₀', U0: 'Энергия U₀', need: 'r₀ мен U₀ мәндерін жазыңыз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Қате. r₀ = ${a} нм, U₀ = ${b} мэВ.`, rep: 'тебілу', att: 'тартылыс', eq: 'тепе-теңдік', weak: 'әсер өте әлсіз', fixed: 'бекітілген', drag: 'жылжытыңыз', col: { n: '№', a: 'Атом', s: 'σ, нм', r: 'r₀, нм', u: 'U₀, мэВ', k: 'r₀/σ', ch: 'Тексеру' }, chart: 'Тепе-теңдік қашықтықтың атом өлшеміне тәуелділігі', nm: 'нм', meV: 'мэВ', pN: 'пН' },
      { scene: 'Two atoms, the force between them and graphs of the potential energy and the force', atom: 'Atom', r: 'Distance r', go: 'Release', hold: 'Hold', r0: 'Equilibrium distance r₀', U0: 'Energy U₀', need: 'Enter r₀ and U₀.', ok: 'Correct!', bad: (a: string, b: string) => `Wrong. r₀ = ${a} nm, U₀ = ${b} meV.`, rep: 'repulsion', att: 'attraction', eq: 'equilibrium', weak: 'very weak attraction', fixed: 'held', drag: 'drag me', col: { n: 'No.', a: 'Atom', s: 'σ, nm', r: 'r₀, nm', u: 'U₀, meV', k: 'r₀/σ', ch: 'Check' }, chart: 'Equilibrium distance against the size of the atom', nm: 'nm', meV: 'meV', pN: 'pN' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ai = 1, r = 0.6, vel = 0, free = false;
    const A = () => ATOMS[ai], eps = () => epsJ(A().epsK);
    const U = (q: number) => (potential(q, A().sigma, eps()) / EV) * 1000; // meV
    const F = (q: number) => force(q * 1e-9, A().sigma * 1e-9, eps()) * 1e12; // pN
    const set = (q: number) => { r = kit.clamp(q, RMIN, RMAX); vel = 0; };
    const aSel = c.select<string>({ label: S.atom, options: ATOMS.map((q, i) => ({ value: String(i), text: `${q[c.lang]} (${q.id})` })), value: '1', onChange: (q) => { ai = Number(q); free = false; goB.textContent = S.go; r0E.clear(); u0E.clear(); } });
    const rS = c.slider({ label: S.r, unit: S.nm, min: RMIN, max: RMAX, step: 0.002, value: r, digits: 3, onInput: (q) => { free = false; goB.textContent = S.go; set(q); } });
    const goB = c.button(S.go, () => { free = !free; vel = 0; goB.textContent = free ? S.hold : S.go; });
    const r0E = c.entry({ label: S.r0, unit: S.nm }), u0E = c.entry({ label: S.U0, unit: S.meV });
    type Row = { a: number; r0: number; u0: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = r0E.read(), b = u0E.read();
      if (a === null || b === null) { c.msg.say(S.need); return; }
      const tr = equilibrium(A().sigma), tu = U(tr);
      const ok = Math.abs(a - tr) <= 0.006 + kit.slack(tr) && Math.abs(b - tu) <= Math.abs(tu) * 0.05 + 0.05 + kit.slack(tu);
      table.add({ a: ai, r0: a, u0: b, ok });
      pts.points.push([A().sigma, a]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tr, 3), c.n(tu, 2)));
      c.result({ atom: A().id, r0_nm: a, U0_meV: b });
    }, 'pri');
    c.panel(c.group('', aSel.el, rS.el, c.acts(goB)), c.group('', r0E.el, u0E.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.a, cell: (q) => ATOMS[q.a][c.lang] },
      { head: S.col.s, cell: (q) => c.n(ATOMS[q.a].sigma, 3) },
      { head: S.col.r, cell: (q) => c.n(q.r0, 3) },
      { head: S.col.u, cell: (q) => c.n(q.u0, 2) },
      { head: S.col.k, cell: (q) => c.n(q.r0 / ATOMS[q.a].sigma, 2) },
      { head: S.col.ch, cell: (q) => G.mark(q.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('σ, нм', 'σ, nm'), yLabel: c.t('r₀, нм', 'r₀, nm'), x: [0.25, 0.4], y: [0.25, 0.45] });
    chart.add({ name: '', color: D.mute, points: [[0.25, equilibrium(0.25)], [0.4, equilibrium(0.4)]], dash: [5, 4] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    const X = (q: number) => AX + q * PXN;
    E.drag(st, (x, y) => Math.abs(x - X(r)) < 60 && y < AY + 80, (x) => { free = false; goB.textContent = S.go; set((x - AX) / PXN); rS.set(Math.round(r / 0.002) * 0.002, true); });

    const plot = (y0: number, f: (q: number) => number, k: number, lo: number, hi: number, color: string, unit: string, step: number) => {
      kit.line(ctx, AX, y0, X(RMAX), y0, D.line, 1.2);
      kit.line(ctx, AX, y0 - hi * k, AX, y0 - lo * k, D.line, 1.2);
      for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) { kit.line(ctx, AX - 4, y0 - v * k, AX, y0 - v * k, D.line, 1); kit.txt(ctx, c.n(v, 0), AX - 6, y0 - v * k, { size: 10, color: D.mute, align: 'right' }); }
      kit.txt(ctx, unit, AX + 6, y0 - hi * k - 2, { size: 11, color: color, align: 'left', weight: 600 });
      ctx.save(); ctx.beginPath(); ctx.rect(AX, y0 - hi * k, X(RMAX) - AX, (hi - lo) * k); ctx.clip();
      ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let q = 0.2; q <= RMAX; q += 0.004) { const Y = y0 - kit.clamp(f(q), lo - 5, hi + 5) * k; q === 0.2 ? ctx.moveTo(X(q), Y) : ctx.lineTo(X(q), Y); }
      ctx.stroke(); ctx.restore();
      kit.circle(ctx, X(r), y0 - kit.clamp(f(r), lo, hi) * k, 5, color, '#fff', 1.5);
    };
    c.view3d(() => ({ A: A(), r, eps: eps(), U: U(r), F: F(r), Uf: U }));
    c.loop((dt) => {
      if (free) {
        const m = A().mass * AMU, n = 40, h = (dt * TS) / n;
        for (let i = 0; i < n; i++) {
          const a1 = (F(r) * 1e-12) / m;
          r += (vel * h + 0.5 * a1 * h * h) * 1e9;
          const a2 = (F(r) * 1e-12) / m;
          vel += 0.5 * (a1 + a2) * h;
          if (r > RMAX) { r = RMAX; vel = 0; free = false; goB.textContent = S.go; break; }
          if (r < RMIN) { r = RMIN; vel = Math.abs(vel); }
        }
        rS.set(Math.round(r / 0.002) * 0.002, true);
      }
      const f = F(r), u = U(r), R = (A().sigma / 2) * PXN;
      st.begin();
      for (const [x, lbl] of [[AX, S.fixed], [X(r), S.drag]] as [number, string][]) {
        const g = ctx.createRadialGradient(x - R * 0.3, AY - R * 0.3, R * 0.1, x, AY, R);
        g.addColorStop(0, '#ffffff'); g.addColorStop(1, A().color);
        ctx.fillStyle = g; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, AY, R, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        kit.circle(ctx, x, AY, 4, D.ink, null);
        kit.txt(ctx, lbl, x, AY + R + 12, { size: 11, color: D.mute });
      }
      const fl = kit.clamp(f * 2, -110, 110);
      if (Math.abs(fl) > 3) { kit.arrow(ctx, X(r), AY, X(r) + fl, AY, D.red, 3, 10); kit.arrow(ctx, AX, AY, AX - fl * 0.5, AY, D.red, 3, 10); }
      kit.line(ctx, AX, AY + R + 26, X(r), AY + R + 26, D.mute, 1);
      kit.txt(ctx, `r = ${c.n(r, 3)} ${S.nm}`, (AX + X(r)) / 2, AY + R + 36, { size: 12, bg: 'rgba(255,255,255,0.85)' });
      plot(UY, U, UPX, -16, 14, D.ac, `U, ${S.meV}`, 5);
      plot(FY, F, FPX, -20, 30, D.red, `F, ${S.pN}`, 10);
      kit.txt(ctx, `r, ${S.nm}`, X(RMAX), FY + 46, { size: 11, color: D.mute, align: 'right' });
      for (let q = 0.2; q <= 1.0 + 1e-9; q += 0.2) { kit.line(ctx, X(q), FY - 2, X(q), FY + 3, D.line, 1); kit.txt(ctx, c.n(q, 1), X(q), FY + 46, { size: 10, color: D.mute }); }
      E.lcd(ctx, 762, 150, 220, `r = ${c.n(r, 3)} ${S.nm}`, { label: c.t('Атомдар арасы', 'Distance') });
      E.lcd(ctx, 762, 210, 220, `U = ${c.n(u, 2)} ${S.meV}`, { label: c.t('Потенциалдық энергия', 'Potential energy') });
      E.lcd(ctx, 762, 270, 220, `F = ${c.n(f, 1)} ${S.pN}`, { label: c.t('Өзара әсер күші', 'Force between the atoms') });
      // a near-zero force far away is a weak attraction, not the equilibrium
      const near = r < 1.3 * equilibrium(A().sigma), zero = Math.abs(f) < 0.3;
      const kind = zero ? (near ? S.eq : S.weak) : f > 0 ? S.rep : S.att;
      kit.txt(ctx, kind, 762, 308, { size: 14, weight: 600, color: zero ? (near ? D.green : D.mute) : D.red });
      Q.infoCard(ctx, 652, 336, 220, [[`${A()[c.lang]} (${A().id})`, ''], [c.t('атом өлшемі', 'atom size'), `σ = ${c.n(A().sigma, 3)} ${S.nm}`], [c.t('шұңқыр тереңдігі', 'well depth'), `ε = ${c.n((epsJ(A().epsK) / EV) * 1000, 2)} ${S.meV}`]], { gap: 21, size: 12 });
    });
    c.msg.say(c.t('Екінші атомды жылжытып, күш нөлге тең болатын қашықтықты табыңыз.', 'Drag the second atom and find the distance where the force is zero.'));
  },
});
