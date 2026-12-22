/** 10.4B-4 The generator and the electric motor: one machine (a coil turning between magnet poles) used both ways. */
import * as kit from '../../kit';
import { K, R, amplitude, genEmf, linkage, motorOmega, motorCurrent, motorStep, voltsPerDiv } from './physics';
import { meter, needleSpot, wire, lamp, cell } from '../_lib/B-circuit';
import { endOn, lcd, scopeScreen, scopeTrace, tag, type Scope } from '../_lib/K-mag';
import { zoom } from '../_lib/QA-A';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Айнымалы және тұрақты ток генераторының, электр қозғалтқышының жұмыс принципін зерттеу: генератордың ЭҚК амплитудасының айналу жиілігіне тәуелділігін және қозғалтқыштың кері ЭҚК-ін анықтау.',
    equipment: ['Электр машинасының моделі: тұрақты магнит полюстері ($B = 0,1$ Тл), $N = 200$ орамды рамка ($5 × 8$ см)', 'Түйіспелі сақиналар және коллектор (жартылай сақиналар), щеткалар', 'Осциллограф, шам', 'Реттелетін тұрақты ток көзі, амперметр, тахометр'],
    theory: [
      'Рамка магнит өрісінде $ω$ бұрыштық жылдамдықпен айналғанда оны тесіп өтетін ағын $Φ = N B S "cos" ωt$ өзгереді, рамкада ЭҚК индукцияланады: $$ε = N B S ω "sin" ωt$$ $$ε_"max" = N B S · 2π n$$ Түйіспелі сақиналар арқылы айнымалы ток, коллектор арқылы бағыты тұрақты (пульсацияланатын) ток алынады.',
      'Сол машинаға кернеу берсек, рамкадағы токқа Ампер күші әсер етіп, ол айналады — бұл электр қозғалтқышы. Айналатын рамкада генератордағыдай кері ЭҚК $ε_"кері" = N B S ω$ пайда болады, ол токты азайтады: $$I = {U - ε_"кері"}/R$$',
      'Қозғалтқыш білігін ұстап тұрса ($ω = 0$), кері ЭҚК жоқ, ток $I = U/R$ өте үлкен болады — орамдар қызып кетуі мүмкін.',
    ],
    steps: [
      '«Генератор» режимінде шығысты (сақиналар немесе коллектор) және айналу жиілігін $n$ таңдаңыз. Осциллограммадан ЭҚК-тің ең үлкен мәнін $ε_"max"$ оқып, кестеге жазыңыз.',
      'Жиілікті өзгертіп, $ε_"max"(n)$ графигін салыңыз. Сақиналар мен коллектор берген сигналдарды салыстырыңыз.',
      '«Қозғалтқыш» режимінде кернеуді $U$ өзгертіп, амперметр көрсетуін $I$ оқыңыз. Кері ЭҚК $ε_"кері" = U - IR$ есептеледі.',
      'Білікті ұстап тұрып, ток қалай өзгеретінін байқаңыз.',
    ],
    questions: [
      'Генератордың ЭҚК-і айналу жиілігіне қалай тәуелді? Неге?',
      'Түйіспелі сақиналар мен коллектордың айырмашылығы неде?',
      'Неге қозғалтқыш айналғанда тұтынатын ток іске қосқандағыдан аз?',
      'Генератор мен қозғалтқышта қандай энергия түрлендірулері жүреді?',
    ],
  },
  en: {
    aim: 'To study how a generator of alternating and direct current and an electric motor work: to find how the EMF amplitude of a generator depends on the rotation rate, and to find the back EMF of a motor.',
    equipment: ['A model electric machine: permanent magnet poles ($B = 0.1$ T) and a coil of $N = 200$ turns ($5 × 8$ cm)', 'Slip rings and a commutator (split ring), brushes', 'An oscilloscope and a lamp', 'An adjustable DC supply, an ammeter and a tachometer'],
    theory: [
      'When the coil turns at angular speed $ω$ in a magnetic field, the flux through it $Φ = N B S "cos" ωt$ changes and an EMF is induced: $$ε = N B S ω "sin" ωt$$ $$ε_"max" = N B S · 2π n$$ Slip rings give an alternating current; a commutator gives a current of one direction (pulsating).',
      'If we connect the same machine to a voltage, the Ampère force on the current in the coil makes it turn: it is an electric motor. As in a generator, a back EMF $ε_"back" = N B S ω$ appears in the turning coil and reduces the current: $$I = {U - ε_"back"}/R$$',
      'If the shaft of the motor is held still ($ω = 0$), there is no back EMF and the current $I = U/R$ is very large: the winding can overheat.',
    ],
    steps: [
      'In the "Generator" mode choose the output (slip rings or commutator) and the rotation rate $n$. Read the peak EMF $ε_"max"$ on the oscilloscope and record it.',
      'Change the rate and plot $ε_"max"(n)$. Compare the signals from the slip rings and from the commutator.',
      'In the "Motor" mode change the voltage $U$ and read the ammeter $I$. The back EMF $ε_"back" = U - IR$ is worked out.',
      'Hold the shaft and see how the current changes.',
    ],
    questions: [
      'How does the EMF of a generator depend on the rotation rate? Why?',
      'What is the difference between slip rings and a commutator?',
      'Why does a running motor draw less current than at start-up?',
      'What energy changes take place in a generator and in a motor?',
    ],
  },
};

const W = 900, H = 480, CX = 230, CY = 165, A = 88, SLOW = 20, AX = 390;
const AR = [{ max: 0.5, minor: 0.01, major: 0.1, digits: 1 }, { max: 3, minor: 0.05, major: 0.5, digits: 1 }];
const SC: Scope = { x: 490, y: 30, w: 380, h: 256, nx: 10, ny: 8 };
const MA = { x: 490, y: 24, w: 210, h: 160 };
type Mode = 'gen' | 'mot';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Магнит полюстері арасында айналатын рамка, сақиналар немесе коллектор, осциллограф немесе амперметр', mode: 'Режим', modes: { gen: 'Генератор', mot: 'Қозғалтқыш' }, out: 'Шығыс', outs: { rings: 'Түйіспелі сақиналар', comm: 'Коллектор' }, n: 'Айналу жиілігі n', e: 'ЭҚК амплитудасы εmax', U: 'Кернеу U', hold: 'Білікті ұстау', free: 'Білікті босату', I: 'Амперметр көрсетуі I', need: 'Мәнді жазыңыз.', still: 'Қозғалтқыш әлі жылдамдығын арттырып жатыр, күте тұрыңыз.', ok: 'Дұрыс!', bad: (v: string, u: string) => `Қате. Дұрыс мәні ${v} ${u}.`, zoom: 'Ұлғайтқыш', vdiv: (a: string, b: string) => `${a} В/бөл., ${b} мс/бөл.`, slow: `Сурет ${SLOW} есе баяулатылған`, tacho: 'Тахометр', sup: 'Ток көзі', col1: { n: '№', o: 'Шығыс', f: 'n, айн/с', e: 'εmax, В', r: 'εmax/n, В·с', ch: 'Тексеру' }, col2: { n: '№', U: 'U, В', f: 'n, айн/с', I: 'I, А', b: 'εкері = U − IR, В', ch: 'Тексеру' }, t1: 'Генератор', t2: 'Қозғалтқыш', ch1: 'Генератор: ЭҚК амплитудасының айналу жиілігіне тәуелділігі', ch2: 'Қозғалтқыш: айналу жиілігінің кернеуге тәуелділігі', rps: 'айн/с', frame: 'Рамка (бүйірінен)', V: 'В', A: 'А' },
      { scene: 'A coil turning between magnet poles, slip rings or a commutator, an oscilloscope or an ammeter', mode: 'Mode', modes: { gen: 'Generator', mot: 'Motor' }, out: 'Output', outs: { rings: 'Slip rings', comm: 'Commutator' }, n: 'Rotation rate n', e: 'EMF amplitude εmax', U: 'Voltage U', hold: 'Hold the shaft', free: 'Release the shaft', I: 'Ammeter reading I', need: 'Enter the value.', still: 'The motor is still speeding up, please wait.', ok: 'Correct!', bad: (v: string, u: string) => `Wrong. The right value is ${v} ${u}.`, zoom: 'Magnifier', vdiv: (a: string, b: string) => `${a} V/div, ${b} ms/div`, slow: `Picture slowed down ${SLOW} times`, tacho: 'Tachometer', sup: 'Power supply', col1: { n: 'No.', o: 'Output', f: 'n, rev/s', e: 'εmax, V', r: 'εmax/n, V·s', ch: 'Check' }, col2: { n: 'No.', U: 'U, V', f: 'n, rev/s', I: 'I, A', b: 'εback = U − IR, V', ch: 'Check' }, t1: 'Generator', t2: 'Motor', ch1: 'Generator: EMF amplitude against the rotation rate', ch2: 'Motor: rotation rate against the voltage', rps: 'rev/s', frame: 'Coil (side view)', V: 'V', A: 'A' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'gen', comm = false, n = 4, U = 4, held = false, w = 0, th = 0, ai = 0;
    const mS = c.select<Mode>({ label: S.mode, options: (['gen', 'mot'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'gen', onChange: (v) => { mode = v; g1.style.display = v === 'gen' ? '' : 'none'; g2.style.display = v === 'mot' ? '' : 'none'; w = 0; } });
    const oS = c.select<'rings' | 'comm'>({ label: S.out, options: (['rings', 'comm'] as const).map((o) => ({ value: o, text: S.outs[o] })), value: 'rings', onChange: (v) => { comm = v === 'comm'; eE.clear(); } });
    const nS = c.slider({ label: S.n, unit: S.rps, min: 1, max: 10, step: 1, value: 4, digits: 0, onInput: (v) => { n = v; eE.clear(); } });
    const eE = c.entry({ label: S.e, unit: S.V });
    const vd = () => voltsPerDiv(amplitude(n));
    const tb = () => [10, 20, 50, 100, 200].find((s) => 10 * s >= 2000 / n) ?? 200;
    type R1 = { comm: boolean; n: number; e: number; ok: boolean };
    const rec1 = c.button(c.w.record, () => {
      const a = eE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const tru = amplitude(n), ok = Math.abs(a - tru) <= vd() * 0.1 + 0.005 + kit.slack(tru);
      t1.add({ comm, n, e: a, ok });
      p1.points.push([n, a]); p1.points.sort((p, q) => p[0] - q[0]); ch1.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 2), S.V));
      c.result({ output: comm ? 'commutator' : 'rings', n_rps: n, emf_V: a });
    }, 'pri');
    const uS = c.slider({ label: S.U, unit: S.V, min: 0, max: 6, step: 0.5, value: 4, onInput: (v) => { U = v; iE.clear(); } });
    const aS = c.select<string>({ label: c.t('Амперметр шегі', 'Ammeter range'), options: AR.map((r, i) => ({ value: String(i), text: `${c.n(r.max, 1)} ${S.A}` })), value: '0', onChange: (v) => { ai = Number(v); iE.clear(); } });
    const holdB = c.button(S.hold, () => { held = !held; holdB.textContent = held ? S.free : S.hold; iE.clear(); });
    const iE = c.entry({ label: S.I, unit: S.A });
    type R2 = { U: number; n: number; I: number; ok: boolean };
    const rec2 = c.button(c.w.record, () => {
      const target = held ? 0 : motorOmega(U);
      if (Math.abs(w - target) > 0.5) { c.msg.say(S.still); return; }
      const a = iE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const tru = motorCurrent(U, w);
      if (tru > AR[ai].max * 1.02) { c.msg.say(c.t('Тілше шкаладан шығып кетті: үлкенірек шекті таңдаңыз.', 'The needle is off the scale: choose a larger range.')); return; }
      const ok = Math.abs(a - tru) <= AR[ai].minor / 2 + 1e-6 + kit.slack(tru);
      t2.add({ U, n: w / (2 * Math.PI), I: a, ok });
      if (!held) { p2.points.push([U, w / (2 * Math.PI)]); p2.points.sort((p, q) => p[0] - q[0]); ch2.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 2), S.A));
      c.result({ U_V: U, n_rps: Number((w / (2 * Math.PI)).toFixed(2)), I_A: a });
    }, 'pri');
    const g1 = c.group(S.t1, oS.el, nS.el, eE.el, c.acts(rec1));
    const g2 = c.group(S.t2, uS.el, aS.el, c.acts(holdB), iE.el, c.acts(rec2));
    g2.style.display = 'none';
    c.panel(c.group('', mS.el), g1, g2);
    const t1 = c.table<R1>([
      { head: S.col1.n, cell: (_, i) => String(i + 1) },
      { head: S.col1.o, cell: (r) => S.outs[r.comm ? 'comm' : 'rings'] },
      { head: S.col1.f, cell: (r) => c.n(r.n, 0) },
      { head: S.col1.e, cell: (r) => c.n(r.e, 2) },
      { head: S.col1.r, cell: (r) => c.n(r.e / r.n, 3) },
      { head: S.col1.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.t1);
    const t2 = c.table<R2>([
      { head: S.col2.n, cell: (_, i) => String(i + 1) },
      { head: S.col2.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col2.f, cell: (r) => c.n(r.n, 1) },
      { head: S.col2.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col2.b, cell: (r) => c.n(r.U - r.I * R, 2) },
      { head: S.col2.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.t2);
    const ch1 = c.chart({ title: S.ch1, xLabel: c.t('n, айн/с', 'n, rev/s'), yLabel: c.t('εmax, В', 'εmax, V'), x: [0, 10], y: [0, 6] });
    const p1 = ch1.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const ch2 = c.chart({ title: S.ch2, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('n, айн/с', 'n, rev/s'), x: [0, 6], y: [0, 12] });
    const p2 = ch2.add({ name: '', color: '#d9822b', points: [], dots: true });

    const emfNow = () => (mode === 'gen' ? genEmf(th, 2 * Math.PI * n, comm) : 0);
    const screen = () => {
      scopeScreen(ctx, SC, S.vdiv(c.n(vd(), 1), c.n(tb(), 0)));
      const Tw = (10 * tb()) / 1000, wr = 2 * Math.PI * n;
      scopeTrace(ctx, SC, (u) => genEmf(th - wr * (1 - u) * Tw, wr, comm) / vd());
    };
    const machine = () => {
      // poles and field
      kit.box(ctx, 30, 75, 80, 180, '#d64535', D.ink, 4); kit.box(ctx, 350, 75, 80, 180, '#3b6fd8', D.ink, 4);
      kit.txt(ctx, 'N', 70, 165, { size: 26, weight: 700, color: '#fff' }); kit.txt(ctx, 'S', 390, 165, { size: 26, weight: 700, color: '#fff' });
      for (const dy of [-60, -30, 0, 30, 60]) kit.arrow(ctx, 118, CY + dy, 342, CY + dy, 'rgba(29,43,216,0.25)', 1.3, 8);
      // the coil seen end-on: its normal makes angle th with B
      // current in the side at +u: generator current follows the EMF (into the page when sin θ > 0);
      // motor current (through the commutator) is opposite, so the Ampère force turns the coil the same way
      const ux = -Math.sin(th), uy = Math.cos(th), sn = Math.sin(th);
      const on = mode === 'gen' ? Math.abs(sn) > 0.02 : Math.abs(motorCurrent(U, w)) > 0.005 && Math.abs(sn) > 0.02;
      const s: 1 | -1 = (mode === 'gen') === (sn > 0) ? -1 : 1;
      kit.line(ctx, CX - ux * A, CY - uy * A, CX + ux * A, CY + uy * A, '#b5651d', 5);
      kit.circle(ctx, CX, CY, 6, '#5c6370', D.ink);
      if (on) { endOn(ctx, CX + ux * A, CY + uy * A, 10, s, '#e9a86b'); endOn(ctx, CX - ux * A, CY - uy * A, 10, s > 0 ? -1 : 1, '#e9a86b'); }
      else { kit.circle(ctx, CX + ux * A, CY + uy * A, 10, '#e9a86b', D.ink); kit.circle(ctx, CX - ux * A, CY - uy * A, 10, '#e9a86b', D.ink); }
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(CX, CY, 112, -2.2, -1.2); ctx.stroke();
      kit.arrow(ctx, CX + 112 * Math.cos(-1.3), CY + 112 * Math.sin(-1.3), CX + 112 * Math.cos(-1.15), CY + 112 * Math.sin(-1.15), D.mute, 1.5, 8);
      kit.txt(ctx, `Φ = NBS cos θ = ${c.n(linkage(th) * 1e3, 0)} ${c.t('мВб', 'mWb')}`, CX, 290, { size: 12, color: D.mute });
      // the axle seen from the side: the coil frame (its visible height follows cos θ), slip rings or a commutator, brushes
      kit.line(ctx, 40, AX, 320, AX, D.metalDark, 6);
      const hh = Math.max(3, 52 * Math.abs(Math.cos(th))), front = Math.cos(th) > 0;
      kit.box(ctx, 70, AX - hh, 170, 2 * hh, front ? 'rgba(232,206,170,0.85)' : 'rgba(214,190,156,0.85)', '#b5651d', 2);
      ctx.strokeStyle = '#b5651d'; ctx.lineWidth = 1;
      for (let x = 78; x < 236; x += 8) { ctx.beginPath(); ctx.moveTo(x, AX - hh); ctx.lineTo(x + 4, AX + hh); ctx.stroke(); }
      kit.txt(ctx, S.frame, 155, AX - 66, { size: 11, color: D.mute });
      const useComm = mode === 'mot' || comm;
      if (useComm) {
        // two half-rings: they swap brushes every half-turn
        const a = th % Math.PI < Math.PI / 2 ? 0 : 1;
        kit.box(ctx, 266, AX - 20, 44, 20, a ? '#d9a441' : '#c98f2c', D.ink, 2); kit.box(ctx, 266, AX, 44, 20, a ? '#c98f2c' : '#d9a441', D.ink, 2);
        kit.box(ctx, 280, AX - 38, 16, 16, '#5c6370', D.ink, 2); kit.box(ctx, 280, AX + 22, 16, 16, '#5c6370', D.ink, 2);
        wire(ctx, [[288, AX - 38], [288, AX - 52], [455, AX - 52]]); wire(ctx, [[288, AX + 38], [288, AX + 52], [455, AX + 52]]);
      } else {
        for (const x of [262, 302]) { ctx.fillStyle = '#d9a441'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, AX, 7, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); kit.box(ctx, x - 7, AX + 26, 14, 14, '#5c6370', D.ink, 2); }
        wire(ctx, [[262, AX + 40], [262, AX + 52], [455, AX + 52]]); wire(ctx, [[302, AX + 40], [302, AX + 46], [440, AX + 46], [440, AX - 52], [455, AX - 52]]);
      }
      kit.txt(ctx, useComm ? S.outs.comm : S.outs.rings, 286, AX + 70, { size: 12, color: D.mute });
      if (mode === 'gen') lamp(ctx, 455, AX - 52, 455, AX + 52, Math.min(1, (emfNow() / 5) ** 2));
      else cell(ctx, 455, AX - 52, 455, AX + 52, { label: 'U' });
      tag(ctx, S.slow, 30, 460, D.mute, 11);
    };

    c.view3d(() => ({ mode, comm, n, U, w, th, ai, e: emfNow() }));
    c.loop((dt) => {
      if (mode === 'gen') th += (2 * Math.PI * n * dt) / SLOW;
      else {
        for (let k = 0; k < 10; k++) w = held ? 0 : motorStep(U, w, dt / 10);
        th += (w * dt) / SLOW;
      }
      th %= 4 * Math.PI;
      st.begin();
      machine();
      if (mode === 'gen') {
        screen();
        const yP = SC.y + SC.h / 2 - (amplitude(n) / vd()) * (SC.h / SC.ny);
        // magnify the crest of the trace nearest the middle of the screen
        const wr = 2 * Math.PI * n, Tw = (10 * tb()) / 1000, per = comm ? Math.PI : 2 * Math.PI, ph0 = th - Math.PI / 2;
        const kk = Math.round((ph0 - 0.5 * wr * Tw) / per), uP = kit.clamp(1 - (ph0 - per * kk) / (wr * Tw), 0.1, 0.9);
        zoom(ctx, [SC.x + uP * SC.w - 40, yP - 18, 80, 36], [490, 346, 380, 112], screen, S.zoom);
        kit.txt(ctx, `ε = ${c.n(emfNow(), 2)} ${S.V}`, CX, 310, { size: 12, color: D.mute });
      } else {
        const I = motorCurrent(U, w), rg = AR[ai], mPic = () => meter(ctx, MA, Math.min(I, rg.max * 1.05), rg, { letter: 'A', unit: S.A, lang: c.lang });
        mPic();
        zoom(ctx, needleSpot(MA, Math.min(I, rg.max * 1.05), rg), [490, 214, 210, 86], mPic, S.zoom);
        kit.txt(ctx, S.tacho, 790, 34, { size: 11, color: D.mute });
        lcd(ctx, 715, 44, 150, 40, c.n(w / (2 * Math.PI), 1));
        kit.txt(ctx, S.rps, 790, 96, { size: 11, color: D.mute });
        kit.box(ctx, 715, 110, 150, 70, '#e9eaee', D.line, 6);
        kit.txt(ctx, S.sup, 790, 126, { size: 11, color: D.mute });
        kit.txt(ctx, `U = ${c.n(U, 1)} ${S.V}`, 790, 152, { size: 15, weight: 600 });
        kit.txt(ctx, `R = ${c.n(R, 0)} ${c.t('Ом', 'Ω')}`, 715, 210, { size: 13, align: 'left' });
        kit.txt(ctx, `k = NBS = ${c.n(K, 2)} ${c.t('В·с', 'V·s')}`, 715, 236, { size: 13, align: 'left' });
        if (held) kit.txt(ctx, c.t('Білік ұсталған: ω = 0, I = U/R', 'Shaft held: ω = 0, I = U/R'), 708, 262, { size: 12, align: 'left', color: D.red });
      }
    });
    c.msg.say(c.t('Айналу жиілігін таңдап, осциллограммадан ЭҚК амплитудасын оқыңыз.', 'Choose the rotation rate and read the EMF amplitude on the oscilloscope.'));
  },
});
