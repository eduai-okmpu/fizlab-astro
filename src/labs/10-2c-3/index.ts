/** 10.2C-3 First law of thermodynamics: gas in a cylinder in four processes; find ΔU and A, check Q = ΔU + A. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import { NU, R, T0, V0, after, path, type Process } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Идеал газдағы изопроцестер мен адиабаталық процесте газға берілген жылу мөлшері, ішкі энергияның өзгерісі және газдың жұмысы арасындағы байланысты (термодинамиканың бірінші заңын) зерттеу.',
    equipment: ['Поршеньді цилиндрдегі бір атомды идеал газ ($ν = 0,05$ моль)', 'Жылу мөлшерін есептегіші бар қыздырғыш', 'Манометр, термометр және көлем шкаласы', 'Жылу оқшаулағыш қабық'],
    theory: [
      'Термодинамиканың бірінші заңы: газға берілген жылу мөлшері оның ішкі энергиясын арттыруға және газдың сыртқы күштерге қарсы жұмысына жұмсалады: $$Q = ΔU + A$$',
      'Бір атомды идеал газдың ішкі энергиясы тек температураға тәуелді: $$ΔU = 3/2 ν R ΔT$$',
      'Газдың жұмысы $p–V$ диаграммасындағы қисық астындағы ауданға тең. Изобаралық процесте $A = p ΔV$, изохоралық процесте $A = 0$. Изотермиялық процесте $ΔU = 0$, сондықтан $A = Q$. Адиабаталық процесте $Q = 0$, сондықтан $A = −ΔU$.',
    ],
    steps: [
      'Процесті таңдап, жылу мөлшерін (адиабаталық процесте сыртқы күштің жұмысын) орнатыңыз. «Бастау» батырмасын басыңыз.',
      'Процеске дейінгі және кейінгі $p$, $V$, $T$ мәндерін тақтадан оқыңыз.',
      '$ΔU = 3/2 ν R ΔT$ және газдың жұмысын $A$ есептеп, енгізіңіз. «Кестеге жазу» батырмасын басыңыз.',
      'Төрт процестің бәрін зерттеп, әр жолы $ΔU + A$ қосындысын $Q$-мен салыстырыңыз.',
    ],
    questions: [
      'Қай процесте газға берілген жылу толығымен ішкі энергияға айналады? Қайсысында толығымен жұмысқа айналады?',
      'Неге бірдей $Q$ берілгенде изобаралық процесте газ изохоралыққа қарағанда аз қызады?',
      'Адиабаталық сығылғанда газдың температурасы неге артады? Мұны қай жерде қолданады?',
      'Барлық өлшеулерде $Q = ΔU + A$ орындалды ма?',
    ],
  },
  en: {
    aim: 'To study how the heat given to an ideal gas, the change of its internal energy and the work done by the gas are related (the first law of thermodynamics) in the isoprocesses and in an adiabatic process.',
    equipment: ['A monatomic ideal gas ($ν = 0.05$ mol) in a cylinder with a piston', 'A heater with a heat counter', 'A pressure gauge, a thermometer and a volume scale', 'An insulating jacket'],
    theory: [
      'The first law of thermodynamics: the heat given to a gas goes into raising its internal energy and into the work the gas does against outside forces: $$Q = ΔU + A$$',
      'The internal energy of a monatomic ideal gas depends only on its temperature: $$ΔU = 3/2 ν R ΔT$$',
      'The work of a gas equals the area under the curve on the $p–V$ diagram. At constant pressure $A = p ΔV$, at constant volume $A = 0$. At constant temperature $ΔU = 0$, so $A = Q$. In an adiabatic process $Q = 0$, so $A = −ΔU$.',
    ],
    steps: [
      'Choose a process and set the heat given (in the adiabatic process, the work done by the outside force). Press "Start".',
      'Read $p$, $V$ and $T$ before and after the process on the panel.',
      'Work out $ΔU = 3/2 ν R ΔT$ and the work of the gas $A$, type them in and press "Record in the table".',
      'Study all four processes and each time compare $ΔU + A$ with $Q$.',
    ],
    questions: [
      'In which process does all the heat given go into internal energy? In which does it all become work?',
      'For the same $Q$, why does the gas warm less at constant pressure than at constant volume?',
      'Why does the temperature of a gas rise when it is compressed adiabatically? Where is this used?',
      'Did $Q = ΔU + A$ hold in all your measurements?',
    ],
  },
};

const W = 900, H = 480, CX = 150, CW = 130, CB = 420, PXL = 130;
const PROCS: Process[] = ['V', 'p', 'T', 'Q'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Поршеньді цилиндрдегі газ, қыздырғыш, p–V диаграмма және өлшеу тақтасы', proc: 'Процесс', names: ['Изохоралық (V = const)', 'Изобаралық (p = const)', 'Изотермиялық (T = const)', 'Адиабаталық (Q = 0)'], E: 'Берілген жылу Q', Ead: 'Сыртқы күштің жұмысы', start: 'Бастау', eU: 'Ішкі энергия өзгерісі ΔU', eA: 'Газдың жұмысы A', need: 'Екі мәнді де енгізіңіз.', first: 'Алдымен процесті өткізіңіз.', ok: 'Дұрыс! Q = ΔU + A орындалады.', bad: (u: string, a: string) => `Тексеріңіз: ΔU = ${u} Дж, A = ${a} Дж.`, before: 'Дейін', after: 'Кейін', heat: 'Q есептегіші', col: { n: '№', p: 'Процесс', Q: 'Q, Дж', U: 'ΔU, Дж', A: 'A, Дж', s: 'ΔU + A, Дж', ch: 'Тексеру' }, short: ['изохоралық', 'изобаралық', 'изотермиялық', 'адиабаталық'] },
      { scene: 'Gas in a cylinder with a piston, a heater, a p–V diagram and a readout panel', proc: 'Process', names: ['Isochoric (V = const)', 'Isobaric (p = const)', 'Isothermal (T = const)', 'Adiabatic (Q = 0)'], E: 'Heat given Q', Ead: 'Work of the outside force', start: 'Start', eU: 'Change of internal energy ΔU', eA: 'Work of the gas A', need: 'Type in both values.', first: 'Run the process first.', ok: 'Correct! Q = ΔU + A holds.', bad: (u: string, a: string) => `Check: ΔU = ${u} J, A = ${a} J.`, before: 'Before', after: 'After', heat: 'Q counter', col: { n: 'No.', p: 'Process', Q: 'Q, J', U: 'ΔU, J', A: 'A, J', s: 'ΔU + A, J', ch: 'Check' }, short: ['isochoric', 'isobaric', 'isothermal', 'adiabatic'] },
    );
    const J = c.t('Дж', 'J');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, E = 60, f = 0, runId = 0, done = false, shown = false;
    const proc = () => PROCS[pi];
    const reset = () => { runId++; f = 0; done = false; shown = false; eU.clear(); eA.clear(); eS.el.querySelector('label')!.textContent = proc() === 'Q' ? S.Ead : S.E; };
    const pS = c.select<string>({ label: S.proc, options: PROCS.map((_, i) => ({ value: String(i), text: S.names[i] })), value: '0', onChange: (v) => { pi = Number(v); reset(); } });
    const eS = c.slider({ label: S.E, unit: J, min: 20, max: 100, step: 10, value: E, onInput: (v) => { E = v; reset(); } });
    const goB = c.button(S.start, () => { reset(); const id = runId; kit.tween(2500, (k) => { if (id === runId) { f = k; if (k >= 1) done = true; } }); });
    const eU = c.entry({ label: S.eU, unit: J }), eA = c.entry({ label: S.eA, unit: J });
    type Row = { p: number; Q: number; U: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.first); return; }
      const u = eU.read(), a = eA.read();
      if (u === null || a === null) { c.msg.say(S.need); return; }
      const s = after(proc(), E), close = (x: number, y: number) => Math.abs(x - y) <= Math.max(1, 0.03 * Math.abs(y));
      const ok = close(u, s.dU) && close(a, s.A);
      table.add({ p: pi, Q: s.Q, U: u, A: a, ok }); shown = true;
      c.msg.say(ok ? S.ok : S.bad(c.n(s.dU, 1), c.n(s.A, 1)));
      c.result({ process: proc(), Q_J: s.Q, dU_J: u, A_J: a, ok: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', pS.el, eS.el, c.acts(goB)), c.group('', eU.el, eA.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => S.short[r.p] },
      { head: S.col.Q, cell: (r) => c.n(r.Q, 0) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.A, cell: (r) => c.n(r.A, 1) },
      { head: S.col.s, cell: (r) => c.n(r.U + r.A, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    c.loop((_dt, T) => {
      st.begin();
      const s = after(proc(), E * f), s0 = after(proc(), 0), heating = f > 0 && f < 1 && proc() !== 'Q';
      // cylinder, heater, jacket
      const top = CB - 2.5 * PXL, py = CB - s.V * 1000 * PXL;
      if (proc() === 'Q') kit.box(ctx, CX - CW / 2 - 18, top - 6, CW + 36, CB - top + 26, '#f1e6c9', D.woodDark, 8);
      I.gasCylinder(ctx, { x: CX, w: CW, top, bottom: CB, pistonY: py, T: s.T, t: T, locked: proc() === 'V' });
      kit.scale(ctx, { x: CX + CW / 2 + 6, y: CB, from: 0, to: 2.5, px: PXL, minor: 0.1, major: 0.5, vertical: true, side: 1, size: 10, fmt: (v) => c.n(v, 1) });
      kit.txt(ctx, c.t('V, л', 'V, L'), CX + CW / 2 + 30, top - 12, { size: 11, color: D.mute });
      kit.box(ctx, CX - CW / 2, CB + 6, CW, 14, heating ? `rgba(230,90,50,${0.7 + 0.2 * Math.sin(T * 9)})` : '#6b6e76', D.ink, 3);
      if (proc() === 'Q' && f > 0 && f < 1) kit.arrow(ctx, CX, py - 90, CX, py - 40, D.ac, 4, 12);
      Dm.lcd(ctx, CX, CB + 44, 110, `${S.heat}: ${c.n(s.Q, 0)} ${J}`, 11);
      // p–V diagram
      const pts = path(proc(), E * f), pmax = proc() === 'Q' ? 400 : 250;
      const pl = Dm.plot(ctx, { x: 400, y: 30, w: 250, h: 180, xr: [0, 2.5], yr: [0, pmax], xStep: 0.5, yStep: 50, xLabel: c.t('V, л', 'V, L'), yLabel: c.t('p, кПа', 'p, kPa'), fmt: (v) => c.n(v, v % 1 ? 1 : 0), lines: [{ pts, color: D.red, width: 2.5 }] });
      if (pts.length > 1) {
        ctx.fillStyle = 'rgba(214,69,53,0.15)'; ctx.beginPath(); ctx.moveTo(pl.X(pts[0][0]), pl.Y(0));
        for (const [v, p] of pts) ctx.lineTo(pl.X(v), pl.Y(p));
        ctx.lineTo(pl.X(pts[pts.length - 1][0]), pl.Y(0)); ctx.closePath(); ctx.fill();
      }
      kit.circle(ctx, pl.X(s.V * 1000), pl.Y(s.p / 1000), 5, D.red, null);
      // readout panel: before and after
      const rows: [string, (x: typeof s) => string][] = [
        ['p, ' + c.t('кПа', 'kPa'), (x) => c.n(x.p / 1000, 1)], ['V, ' + c.t('л', 'L'), (x) => c.n(x.V * 1000, 3)], ['T, K', (x) => c.n(x.T, 1)],
      ];
      kit.box(ctx, 680, 36, 200, 130, '#212529', null, 8);
      kit.txt(ctx, S.before, 790, 52, { size: 11, color: '#adb5bd' }); kit.txt(ctx, S.after, 850, 52, { size: 11, color: '#adb5bd' });
      rows.forEach(([lab, fn], i) => {
        const y = 80 + i * 28;
        kit.txt(ctx, lab, 692, y, { size: 12, color: '#adb5bd', align: 'left' });
        kit.txt(ctx, fn(s0), 790, y, { size: 13, color: '#69db7c', weight: 700 });
        kit.txt(ctx, done ? fn(s) : '…', 850, y, { size: 13, color: '#69db7c', weight: 700 });
      });
      kit.txt(ctx, `ν = ${c.n(NU, 2)} ${c.t('моль', 'mol')},  R = ${c.n(R, 3)} ${c.t('Дж/(моль·К)', 'J/(mol·K)')}`, 780, 186, { size: 11, color: D.mute });
      // energy bars
      const k = 0.8;
      I.energyBar(ctx, 470, 340, 44, s.Q, k, '#f0a35e', 'Q', `${c.n(s.Q, 0)} ${J}`, 100);
      I.energyBar(ctx, 570, 340, 44, s.dU, k, '#7aa6e8', 'ΔU', shown ? `${c.n(s.dU, 0)} ${J}` : '?', 100);
      I.energyBar(ctx, 670, 340, 44, s.A, k, '#8ccf9a', 'A', shown ? `${c.n(s.A, 0)} ${J}` : '?', 100);
      kit.line(ctx, 430, 340, 710, 340, D.ink, 1);
      kit.txt(ctx, '=', 520, 318, { size: 20, weight: 700 }); kit.txt(ctx, '+', 620, 318, { size: 20, weight: 700 });
      kit.txt(ctx, S.names[pi], 790, 300, { size: 14, weight: 600, color: D.ac });
      kit.txt(ctx, `T₀ = ${c.n(T0, 0)} K,  V₀ = ${c.n(V0 * 1000, 1)} ${c.t('л', 'L')}`, 790, 326, { size: 12, color: D.mute });
    });
    reset();
    c.msg.say(c.t('Процесті таңдап, «Бастау» батырмасын басыңыз.', 'Choose a process and press "Start".'));
  },
});
