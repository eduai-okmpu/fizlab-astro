/** 10.3D-2 Electrolysis of copper sulfate: weigh the cathode before and after, read the current and the time, find k and the charge of a Cu²⁺ ion. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as A from '../_lib/A-heat';
import * as M from '../_lib/D-mech';
import * as Q from '../_lib/QA-J';
import { current, rheo, deposit, ionCharge, kFrom, E_CHARGE, EMF } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Мыс купоросы ерітіндісінің электролизі арқылы мыстың электрохимиялық эквивалентін анықтау, Фарадей заңын тексеру және мыс ионының зарядын табу.',
    equipment: ['Мыс купоросы (CuSO₄) ерітіндісі бар электролиттік ванна', 'Мыс электродтар (анод және катод)', 'Ток көзі ($4$ В), реостат, кілт', 'Амперметр ($0$–$2$ А)', 'Секундомер', 'Аналитикалық таразы ($0,001$ г дәлдікпен)'],
    theory: [
      'Ерітіндіде мыс купоросы иондарға ыдырайды: CuSO₄ → Cu²⁺ + SO₄²⁻. Ток жүргенде оң иондар Cu²⁺ катодқа барып, онда мыс болып тұнады.',
      'Фарадейдің бірінші заңы: катодта бөлінген заттың массасы электролит арқылы өткен зарядқа пропорционал: $$m = k I t$$ мұндағы $k$ — электрохимиялық эквивалент.',
      'Катодқа $N = m/{m_0}$ ион келді, мұндағы бір ионның массасы $m_0 = M/{N_A}$. Әр ион $q_0$ заряд әкеледі, сондықтан $I t = N q_0$. Бұдан ион заряды: $$q_0 = {M I t}/{m N_A}$$',
      'Ион зарядын элементар зарядпен салыстырып, ионның валенттілігін табамыз: $z = {q_0}/e$, мұндағы $e = 1,6·10^{-19}$ Кл. Мыс үшін $M = 0,0635$ кг/моль.',
    ],
    steps: [
      'Катодты таразыда өлшеңіз (бастапқы масса $m_1$ автоматты жазылады).',
      'Реостатпен ток күшін таңдап, «Электролизді бастау» батырмасын басыңыз. Секундомер уақыты $60$ есе жылдам өтеді. Амперметр көрсетуін енгізіңіз.',
      '$10$–$30$ минуттан кейін электролизді тоқтатып, катодты кептіріп өлшеңіз. Таразы көрсетуін $m_2$ енгізіп, кестеге жазыңыз.',
      'Кестеде $Δm$, $k = {Δm}/{I t}$, ион заряды $q_0$ және $z = {q_0}/e$ есептеледі. «Жаңа катод» батырмасын басып, басқа ток күшімен немесе уақытпен қайталаңыз.',
      'Графикте $Δm$ массасының өткен заряд $q = I t$-ға тәуелділігі сызылады. Нүктелер координат басынан өтетін түзуде жатса, Фарадей заңы орындалады, ал түзудің көлбеуі $k$-ға тең.',
    ],
    questions: [
      'Мыстың электрохимиялық эквиваленті қандай болып шықты? Анықтамалық мәнмен ($0,329$ мг/Кл) салыстырыңыз.',
      'Мыс ионының заряды неше элементар зарядқа тең болды? Бұл мыстың валенттілігімен сәйкес пе?',
      'Ток күшін $2$ есе арттырса, сол уақытта катодта бөлінген мыстың массасы қалай өзгереді?',
      'Неге электролиз кезінде мыс анодтың массасы азаяды?',
    ],
  },
  en: {
    aim: 'To find the electrochemical equivalent of copper by electrolysis of copper sulfate solution, check Faraday’s law and find the charge of a copper ion.',
    equipment: ['An electrolytic bath with copper sulfate (CuSO₄) solution', 'Copper electrodes (anode and cathode)', 'A power supply ($4$ V), a rheostat and a switch', 'An ammeter ($0$–$2$ A)', 'A stopwatch', 'An analytical balance (to $0.001$ g)'],
    theory: [
      'In solution copper sulfate splits into ions: CuSO₄ → Cu²⁺ + SO₄²⁻. When current flows, the positive ions Cu²⁺ go to the cathode and are deposited there as copper.',
      'Faraday’s first law: the mass of substance deposited at the cathode is proportional to the charge passed through the electrolyte: $$m = k I t$$ where $k$ is the electrochemical equivalent.',
      'The cathode received $N = m/{m_0}$ ions, where the mass of one ion is $m_0 = M/{N_A}$. Each ion brings a charge $q_0$, so $I t = N q_0$. Hence the charge of an ion is $$q_0 = {M I t}/{m N_A}$$',
      'Comparing the ion’s charge with the elementary charge gives its valence: $z = {q_0}/e$, where $e = 1.6·10^{-19}$ C. For copper $M = 0.0635$ kg/mol.',
    ],
    steps: [
      'Weigh the cathode on the balance (the starting mass $m_1$ is recorded automatically).',
      'Set the current with the rheostat and press “Start electrolysis”. The stopwatch runs $60$ times faster than real time. Enter the ammeter reading.',
      'After $10$–$30$ minutes stop the electrolysis, dry the cathode and weigh it. Enter the balance reading $m_2$ and record.',
      'The table works out $Δm$, $k = {Δm}/{I t}$, the ion charge $q_0$ and $z = {q_0}/e$. Press “New cathode” and repeat with another current or time.',
      'The graph shows $Δm$ against the charge passed $q = I t$. If the points lie on a straight line through the origin, Faraday’s law holds, and the slope of the line is $k$.',
    ],
    questions: [
      'What electrochemical equivalent of copper did you find? Compare it with the table value ($0.329$ mg/C).',
      'How many elementary charges does a copper ion carry? Does this agree with the valence of copper?',
      'If the current is doubled, how does the mass of copper deposited in the same time change?',
      'Why does the mass of the copper anode decrease during electrolysis?',
    ],
  },
};

const W = 900, H = 470, SPEED = 60;
const SA: B.Scale = { max: 2, minor: 0.05, major: 0.5 };
const AM: B.MeterGeo = { x: 480, y: 14, w: 200, h: 160 };
type St = 'ready' | 'run' | 'stopped' | 'weighed';
type Row = { I: number; t: number; m1: number; m2: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Мыс купоросы ерітіндісі бар ванна, мыс электродтар, ток көзі, кілт, амперметр, реостат, секундомер және таразы', k: 'Реостат жүгірткісі', start: 'Электролизді бастау', stop: 'Тоқтату', weigh: 'Катодты өлшеу', fresh: 'Жаңа катод', I: 'Амперметр көрсетуі I', m: 'Таразы көрсетуі m₂', A: 'А', g: 'г', V: 'В', zoom: 'Ұлғайтқыш', anode: 'Анод (+)', cathode: 'Катод (−)', need: 'Электролизді тоқтатып, катодты өлшеңіз, содан кейін ток күші мен массаны енгізіңіз.', notStop: 'Алдымен электролизді тоқтатыңыз.', ok: 'Дұрыс!', bad: (i: string, m: string) => `Қате. I = ${i} А, m₂ = ${m} г.`, col: { n: '№', I: 'I, А', t: 't, с', q: 'q = It, Кл', m1: 'm₁, г', m2: 'm₂, г', dm: 'Δm, мг', k: 'k, мг/Кл', q0: 'q₀, 10⁻¹⁹ Кл', z: 'z = q₀/e', ch: 'Тексеру' }, x60: 'Уақыт 60 есе жылдам', bal: 'Таразы', onPan: 'Катод', cu: 'Cu²⁺ иондары', so4: 'SO₄²⁻ иондары', chart: 'Катодта бөлінген мыс массасының өткен зарядқа тәуелділігі', fit: (k: string) => `Түзудің көлбеуі: k = ${k} мг/Кл`, rk: 'Реостат' },
      { scene: 'A bath of copper sulfate solution, copper electrodes, a power supply, a switch, an ammeter, a rheostat, a stopwatch and a balance', k: 'Rheostat slider', start: 'Start electrolysis', stop: 'Stop', weigh: 'Weigh the cathode', fresh: 'New cathode', I: 'Ammeter reading I', m: 'Balance reading m₂', A: 'A', g: 'g', V: 'V', zoom: 'Magnifier', anode: 'Anode (+)', cathode: 'Cathode (−)', need: 'Stop the electrolysis and weigh the cathode, then enter the current and the mass.', notStop: 'Stop the electrolysis first.', ok: 'Correct!', bad: (i: string, m: string) => `Wrong. I = ${i} A, m₂ = ${m} g.`, col: { n: 'No.', I: 'I, A', t: 't, s', q: 'q = It, C', m1: 'm₁, g', m2: 'm₂, g', dm: 'Δm, mg', k: 'k, mg/C', q0: 'q₀, 10⁻¹⁹ C', z: 'z = q₀/e', ch: 'Check' }, x60: 'Time runs 60 times faster', bal: 'Balance', onPan: 'Cathode', cu: 'Cu²⁺ ions', so4: 'SO₄²⁻ ions', chart: 'Mass of copper deposited on the cathode against the charge passed', fit: (k: string) => `Slope of the line: k = ${k} mg/C`, rk: 'Rheostat' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const newM = () => Math.round(kit.rand(30, 40) * 1000) / 1000;
    let k = 0.4, state: St = 'ready', t = 0, m1 = newM(), dm = 0, shownI = 0, phase = 0;
    const I = () => current(rheo(k)), Ion = () => (state === 'run' ? I() : 0);
    const ions = Array.from({ length: 22 }, (_, i) => ({ x: ((i * 37) % 100) / 100, y: ((i * 53 + 11) % 100) / 100, pos: i % 2 === 0 }));
    const kS = c.slider({ label: S.k, unit: '%', min: 0, max: 100, step: 5, value: 40, onInput: (v) => { k = v / 100; iE.clear(); } });
    const sB = c.button(S.start, () => { if (state !== 'ready') return; state = 'run'; t = 0; dm = 0; kS.setDisabled(true); });
    const pB = c.button(S.stop, () => { if (state === 'run') { state = 'stopped'; t = Math.round(t); dm = deposit(I(), t); kS.setDisabled(false); } });
    const wB = c.button(S.weigh, () => { if (state === 'stopped') state = 'weighed'; else if (state === 'run') c.msg.say(S.notStop); });
    const nB = c.button(S.fresh, () => { state = 'ready'; t = 0; dm = 0; m1 = newM(); kS.setDisabled(false); iE.clear(); mE.clear(); });
    const iE = c.entry({ label: S.I, unit: S.A }), mE = c.entry({ label: S.m, unit: S.g });
    const recB = c.button(c.w.record, () => {
      const i = iE.read(), m2 = mE.read();
      if (i === null || m2 === null || state !== 'weighed' || m2 <= m1) { c.msg.say(S.need); return; }
      const truth = Math.round((m1 + dm * 1000) * 1000) / 1000;
      const ok = B.readOk(i, I(), SA.minor) && B.readOk(m2, truth, 0.001);
      table.add({ I: i, t, m1, m2, ok });
      pts.points.push([i * t, (m2 - m1) * 1000]); pts.points.sort((p, q) => p[0] - q[0]);
      const b = Q.slope0(pts.points);
      if (b !== null) { const xm = Math.max(...pts.points.map((p) => p[0])) * 1.08; fit.points = [[0, 0], [xm, xm * b]]; fitN.set(S.fit(c.n(b, 3))); }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(I(), SA.minor), 2), c.n(truth, 3)));
      const d = (m2 - m1) / 1000;
      c.result({ I: i, t_s: t, m1_g: m1, m2_g: m2, k_mg_per_C: kFrom(d, i, t) * 1e6, q0: ionCharge(i, t, d), z: ionCharge(i, t, d) / E_CHARGE });
    }, 'pri');
    const fitN = c.note('');
    c.panel(c.group('', kS.el, c.acts(sB, pB), c.acts(wB, nB)), c.group('', iE.el, mE.el, c.acts(recB), fitN.el));
    const dmOf = (r: Row) => (r.m2 - r.m1) / 1000;
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.q, cell: (r) => c.n(r.I * r.t, 0) },
      { head: S.col.m1, cell: (r) => c.n(r.m1, 3) },
      { head: S.col.m2, cell: (r) => c.n(r.m2, 3) },
      { head: S.col.dm, cell: (r) => c.n((r.m2 - r.m1) * 1000, 0) },
      { head: S.col.k, cell: (r) => c.n(kFrom(dmOf(r), r.I, r.t) * 1e6, 3) },
      { head: S.col.q0, cell: (r) => c.n(ionCharge(r.I, r.t, dmOf(r)) * 1e19, 2) },
      { head: S.col.z, cell: (r) => c.n(ionCharge(r.I, r.t, dmOf(r)) / E_CHARGE, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('q = It, Кл', 'q = It, C'), yLabel: c.t('Δm, мг', 'Δm, mg'), x: [0, 3600], y: [0, 1200], autoX: true, autoY: true });
    const fit = chart.add({ name: '', color: D.ac, points: [], dash: [6, 4] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });

    const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    // geometry of the bath and the electrodes
    const BX = 245, BOT = 430, BW = 330, BH = 210, SURF = BOT - 168, ETOP = 212, EBOT = 400, XA = 135, XC = 355;
    /** The cathode: a copper plate with the deposit (darker, thicker) on its lower part. */
    const cathode = (x: number, top: number, bottom: number) => {
      const th = Math.min(5, 1.2 + dm * 1e3 * 5);
      Q.electrode(ctx, x, top, bottom, 14);
      if (dm > 0) {
        const y0 = top + (bottom - top) * ((SURF - ETOP) / (EBOT - ETOP)) + 3;
        ctx.fillStyle = '#9c4a2c';
        ctx.fillRect(x - 7 - th, y0, th, bottom - y0); ctx.fillRect(x + 7, y0, th, bottom - y0);
      }
    };
    c.view3d(() => ({ k, state, t, m1, dm, I: Ion() }));
    c.loop((dt) => {
      if (state === 'run') { t += dt * SPEED; dm = deposit(I(), t); }
      shownI += (Ion() - shownI) * Math.min(1, dt * 6); phase += Ion() * 90 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 872, 442, '#fff', D.rule, 8);
      const inBath = state === 'run' || state === 'stopped';
      // circuit: + of the supply → anode → solution → cathode → rheostat → ammeter → switch → −
      const yT = 58, xR = 448, yC = 178;
      B.wire(ctx, [[XA, ETOP - 11], [XA, yT]]);
      B.cell(ctx, XA, yT, 200, yT, { label: `${EMF} ${S.V}`, side: 1 });
      B.key(ctx, 200, yT, 262, yT, state === 'run', 'K');
      B.wire(ctx, [[262, yT], [278, yT]]);
      B.meterSym(ctx, 334, yT, 278, yT, 'A');
      B.wire(ctx, [[334, yT], [356, yT]]);
      B.rheostat(ctx, 356, yT, 430, yT, k);
      kit.txt(ctx, S.rk, 393, yT - 32, { size: 11, color: D.mute });
      B.wire(ctx, [[430, yT], [xR, yT], [xR, yC], [XC, yC], [XC, inBath ? ETOP - 11 : 196]]);
      if (!inBath) { kit.circle(ctx, XC, 200, 4, '#fff', D.ink, 1.5); }
      if (state === 'run') {
        B.flow(ctx, [[XA + 8, yT + 4], [XA, yT + 4], [XA, ETOP - 12]], phase);
        B.flow(ctx, [[XC, ETOP - 12], [XC, yC], [xR, yC], [xR, yT], [200, yT]], phase);
      }
      // bath with the solution
      A.beaker(ctx, BX, BOT, BW, BH, BOT - SURF, 'rgba(70,140,220,0.42)');
      // anode: copper plate, slowly thinning
      const an = Math.max(10, 14 - dm * 1e3 * 2);
      Q.electrode(ctx, XA, ETOP, EBOT, an);
      Q.tag(ctx, S.anode, XA + 14, ETOP - 26, D.red, 12, 600, 'left');
      if (inBath) cathode(XC, ETOP, EBOT);
      else { ctx.strokeStyle = D.mute; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.strokeRect(XC - 7, ETOP, 14, EBOT - ETOP); ctx.setLineDash([]); }
      Q.tag(ctx, S.cathode, XC - 14, ETOP - 26, D.ac, 12, 600, 'right');
      // ions: Cu²⁺ drift to the cathode, SO₄²⁻ to the anode
      for (const p of ions) {
        if (state === 'run') { p.x += (p.pos ? 1 : -1) * dt * 0.1 * I(); if (p.x > 1) p.x -= 1; if (p.x < 0) p.x += 1; }
        const x = XA + 18 + p.x * (XC - XA - 36), y = SURF + 14 + p.y * (EBOT - SURF - 20);
        kit.circle(ctx, x, y, p.pos ? 4.5 : 6.5, p.pos ? 'rgba(214,69,53,0.9)' : 'rgba(29,43,216,0.55)', null);
      }
      kit.txt(ctx, 'CuSO₄', BX, BOT - 14, { size: 13, weight: 600, color: '#1d4f91' });
      // legend under the bath
      kit.circle(ctx, 110, 446, 4.5, 'rgba(214,69,53,0.9)', null); kit.txt(ctx, S.cu, 120, 446, { size: 11, align: 'left', color: D.mute });
      kit.circle(ctx, 250, 446, 6.5, 'rgba(29,43,216,0.55)', null); kit.txt(ctx, S.so4, 262, 446, { size: 11, align: 'left', color: D.mute });
      // instruments
      Q.meterZ(ctx, AM, shownI, SA, { letter: 'A', unit: S.A, lang: c.lang }, [480, 204, 200, 80], S.zoom);
      M.stopwatch(ctx, 790, 118, mmss(t), S.x60, state === 'run');
      const onPan = state === 'ready' || state === 'weighed';
      const pan = A.balance(ctx, 745, 396, c.n(onPan ? m1 + dm * 1000 : 0, 3), S.g, 210);
      kit.txt(ctx, S.bal, 745, 448, { size: 11, color: D.mute });
      if (onPan) { ctx.save(); ctx.translate(745 - (EBOT - ETOP) / 2, pan - 7); ctx.rotate(-Math.PI / 2); cathode(0, 0, EBOT - ETOP); ctx.restore(); kit.txt(ctx, S.onPan, 745, pan - 30, { size: 11, color: D.ac }); }
    });
    c.msg.say(c.t('Катодтың бастапқы массасын қарап, реостатты қойып, электролизді бастаңыз.', 'Look at the starting mass of the cathode, set the rheostat and start the electrolysis.'));
  },
});
