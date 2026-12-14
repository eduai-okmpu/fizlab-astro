/** 10.3D-2 Electrolysis of copper sulfate: weigh the cathode before and after, read the current and the time, find k and the charge of a Cu²⁺ ion. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as A from '../_lib/A-heat';
import * as M from '../_lib/D-mech';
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
      'Кестеде $Δm$, $k = {Δm}/{I t}$, ион заряды $q_0$ және $z = {q_0}/e$ есептеледі. Басқа ток күшімен қайталаңыз.',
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
      'The table works out $Δm$, $k = {Δm}/{I t}$, the ion charge $q_0$ and $z = {q_0}/e$. Repeat with another current.',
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
type St = 'ready' | 'run' | 'stopped' | 'weighed';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Мыс купоросы ерітіндісі бар ванна, мыс электродтар, амперметр, секундомер және таразы', k: 'Реостат жүгірткісі', start: 'Электролизді бастау', stop: 'Тоқтату', weigh: 'Катодты өлшеу', fresh: 'Жаңа катод', I: 'Амперметр көрсетуі I', m: 'Таразы көрсетуі m₂', A: 'А', g: 'г', V: 'В', zoom: 'Ұлғайтқыш', anode: 'Анод (+)', cathode: 'Катод (−)', need: 'Катодты өлшеп, ток күші мен массаны енгізіңіз.', notStop: 'Алдымен электролизді тоқтатыңыз.', ok: 'Дұрыс!', bad: (i: string, m: string) => `Қате. I = ${i} А, m₂ = ${m} г.`, col: { n: '№', I: 'I, А', t: 't, с', m1: 'm₁, г', m2: 'm₂, г', dm: 'Δm, г', k: 'k, мг/Кл', q: 'q₀, 10⁻¹⁹ Кл', z: 'z = q₀/e', ch: 'Тексеру' }, x60: 'Уақыт 60 есе жылдам', bal: 'Таразы', ions: 'Cu²⁺ — катодқа, SO₄²⁻ — анодқа' },
      { scene: 'A bath of copper sulfate solution, copper electrodes, an ammeter, a stopwatch and a balance', k: 'Rheostat slider', start: 'Start electrolysis', stop: 'Stop', weigh: 'Weigh the cathode', fresh: 'New cathode', I: 'Ammeter reading I', m: 'Balance reading m₂', A: 'A', g: 'g', V: 'V', zoom: 'Magnifier', anode: 'Anode (+)', cathode: 'Cathode (−)', need: 'Weigh the cathode and enter the current and the mass.', notStop: 'Stop the electrolysis first.', ok: 'Correct!', bad: (i: string, m: string) => `Wrong. I = ${i} A, m₂ = ${m} g.`, col: { n: 'No.', I: 'I, A', t: 't, s', m1: 'm₁, g', m2: 'm₂, g', dm: 'Δm, g', k: 'k, mg/C', q: 'q₀, 10⁻¹⁹ C', z: 'z = q₀/e', ch: 'Check' }, x60: 'Time runs 60 times faster', bal: 'Balance', ions: 'Cu²⁺ go to the cathode, SO₄²⁻ to the anode' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const newM = () => Math.round(kit.rand(30, 40) * 1000) / 1000;
    let k = 0.4, state: St = 'ready', t = 0, m1 = newM(), dm = 0, shownI = 0, phase = 0;
    const I = () => current(rheo(k)), Ion = () => (state === 'run' ? I() : 0);
    const ions = Array.from({ length: 18 }, (_, i) => ({ x: (i * 37) % 100 / 100, y: ((i * 53) % 100) / 100, pos: i % 2 === 0 }));
    const kS = c.slider({ label: S.k, unit: '%', min: 0, max: 100, step: 5, value: 40, onInput: (v) => { k = v / 100; iE.clear(); } });
    const sB = c.button(S.start, () => { if (state !== 'ready') return; state = 'run'; t = 0; dm = 0; kS.setDisabled(true); });
    const pB = c.button(S.stop, () => { if (state === 'run') { state = 'stopped'; kS.setDisabled(false); } });
    const wB = c.button(S.weigh, () => { if (state === 'stopped') state = 'weighed'; else if (state === 'run') c.msg.say(S.notStop); });
    const nB = c.button(S.fresh, () => { state = 'ready'; t = 0; dm = 0; m1 = newM(); kS.setDisabled(false); iE.clear(); mE.clear(); });
    const iE = c.entry({ label: S.I, unit: S.A }), mE = c.entry({ label: S.m, unit: S.g });
    type Row = { I: number; t: number; m1: number; m2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const i = iE.read(), m2 = mE.read();
      if (i === null || m2 === null || state !== 'weighed' || m2 <= m1) { c.msg.say(S.need); return; }
      const truth = Math.round((m1 + dm * 1000) * 1000) / 1000;
      const ok = B.readOk(i, I(), SA.minor) && B.readOk(m2, truth, 0.001);
      table.add({ I: i, t, m1, m2, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(I(), SA.minor), 2), c.n(truth, 3)));
      const d = (m2 - m1) / 1000;
      c.result({ I: i, t_s: t, m1_g: m1, m2_g: m2, k_mg_per_C: kFrom(d, i, t) * 1e6, q0: ionCharge(i, t, d), z: ionCharge(i, t, d) / E_CHARGE });
    }, 'pri');
    c.panel(c.group('', kS.el, c.acts(sB, pB), c.acts(wB, nB)), c.group('', iE.el, mE.el, c.acts(recB)));
    const dmOf = (r: Row) => (r.m2 - r.m1) / 1000;
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.m1, cell: (r) => c.n(r.m1, 3) },
      { head: S.col.m2, cell: (r) => c.n(r.m2, 3) },
      { head: S.col.dm, cell: (r) => c.n(r.m2 - r.m1, 3) },
      { head: S.col.k, cell: (r) => c.n(kFrom(dmOf(r), r.I, r.t) * 1e6, 3) },
      { head: S.col.q, cell: (r) => c.n(ionCharge(r.I, r.t, dmOf(r)) * 1e19, 2) },
      { head: S.col.z, cell: (r) => c.n(ionCharge(r.I, r.t, dmOf(r)) / E_CHARGE, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    const cathode = (x: number, y: number) => {
      const th = 2 + Math.min(6, dm * 1e3 * 8);
      kit.box(ctx, x - 6, y, 12, 130, '#c87533', '#8a4b1c', 1);
      if (dm > 0) { ctx.fillStyle = '#b5532a'; ctx.fillRect(x - 6 - th, y + 40, th, 88); ctx.fillRect(x + 6, y + 40, th, 88); }
    };
    c.loop((dt) => {
      if (state === 'run') { t += dt * SPEED; dm = deposit(I(), t); }
      shownI += (Ion() - shownI) * Math.min(1, dt * 6); phase += Ion() * 100 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 872, 442, '#fff', D.rule, 8);
      // circuit
      if (state === 'run') B.flow(ctx, [[175, 225], [175, 70], [440, 70], [440, 150], [295, 150], [295, 225]], -phase);
      B.wire(ctx, [[175, 225], [175, 70]]);
      B.cell(ctx, 175, 70, 235, 70, { label: `${EMF} ${S.V}`, side: 1 });
      B.key(ctx, 235, 70, 290, 70, state === 'run', 'K');
      B.meterSym(ctx, 360, 70, 300, 70, 'A'); B.wire(ctx, [[290, 70], [300, 70]]);
      B.rheostat(ctx, 370, 70, 440, 70, k); B.wire(ctx, [[360, 70], [370, 70]]);
      // bath
      A.beaker(ctx, 230, 420, 230, 180, 150, 'rgba(70,140,220,0.5)');
      kit.txt(ctx, 'CuSO₄', 230, 405, { size: 13, weight: 600, color: '#1d4f91' });
      kit.box(ctx, 169, 225, 12, 130, '#c87533', '#8a4b1c', 1);
      kit.txt(ctx, S.anode, 165, 210, { size: 12, color: D.red, align: 'right' });
      if (state !== 'weighed' && state !== 'ready') { B.wire(ctx, [[440, 150], [295, 150], [295, 225]]); cathode(295, 225); }
      else B.wire(ctx, [[440, 150], [330, 150], [330, 190]]);
      kit.txt(ctx, S.cathode, 318, 210, { size: 12, color: D.ac, align: 'left' });
      // ions
      for (const p of ions) {
        if (state === 'run') { p.x += (p.pos ? 1 : -1) * dt * 0.12 * I(); if (p.x > 1) p.x -= 1; if (p.x < 0) p.x += 1; }
        const x = 190 + p.x * 92, y = 280 + p.y * 120;
        kit.circle(ctx, x, y, p.pos ? 5 : 7, p.pos ? 'rgba(214,69,53,0.85)' : 'rgba(29,43,216,0.55)', null);
      }
      kit.txt(ctx, S.ions, 230, 440, { size: 11, color: D.mute });
      // instruments
      B.meterWithZoom(ctx, { x: 480, y: 14, w: 200, h: 160 }, Math.min(shownI, SA.max * 1.04), SA, { letter: 'A', unit: S.A, lang: c.lang }, [480, 186, 200, 88], S.zoom);
      M.stopwatch(ctx, 790, 100, mmss(t), S.x60, state === 'run');
      const onPan = state === 'ready' || state === 'weighed';
      const pan = A.balance(ctx, 700, 390, c.n(onPan ? m1 + dm * 1000 : 0, 3), S.g, 180);
      kit.txt(ctx, S.bal, 700, 444, { size: 11, color: D.mute });
      if (onPan) { ctx.save(); ctx.translate(700, pan - 7); ctx.rotate(-Math.PI / 2); cathode(0, -65); ctx.restore(); }
    });
    c.msg.say(c.t('Катодтың бастапқы массасын қарап, электролизді бастаңыз.', 'Look at the starting mass of the cathode and start the electrolysis.'));
  },
});
