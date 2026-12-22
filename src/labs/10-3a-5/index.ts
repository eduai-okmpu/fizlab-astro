/** 10.3A-5 Conductors and dielectrics in an electric field: a slab between charged plates, a field sensor, ε = E₀/E. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as B from '../_lib/B-circuit';
import * as Dm from '../_lib/D-mech';
import { MATERIALS, E0, GAP, SLAB, fieldIn, voltage, boundDensity, plateDensity } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өткізгіш пен диэлектриктің ішіндегі электр өрісін зерттеп, диэлектрлік өтімділікті $ε$ анықтау.',
    equipment: ['Зарядталған оқшауланған жазық конденсатор', 'Пластиналар: парафин, эбонит, слюда, шыны, металл', 'Өріс кернеулігінің датчигі (өлшеу шегі $60$ және $12$ кВ/м)', 'Электрометр'],
    theory: [
      'Өткізгіште еркін электрондар бар. Сыртқы өрісте олар ығысып, беттерде индукцияланған зарядтар пайда болады; олардың өрісі сыртқы өрісті толық жояды, сондықтан өткізгіштің ішінде $E = 0$ (электростатикалық қорғаныс).',
      'Диэлектрикте еркін зарядтар жоқ, бірақ молекулалар поляризацияланады: беттерде байланысқан зарядтар пайда болады. Олардың өрісі сыртқы өрісті әлсіретеді: $$E = {E_0}/ε$$ мұндағы $ε$ — заттың диэлектрлік өтімділігі.',
      'Пластиналардағы заряд өзгермейді, сондықтан ауа саңылауларында өріс бұрынғыдай $E_0$. Осыдан $$ε = {E_0}/E$$ Датчик пластинадағы өріс сызықтарының бойымен тесілген жіңішке арнаға енгізіледі.',
    ],
    steps: [
      'Материалды таңдап, «Пластинаны енгізу» батырмасын басыңыз.',
      'Датчикті ауа саңылауына қойып, $E_0$ оқыңыз; содан кейін пластинаның ішіне апарып, $E$ оқыңыз (қажет болса, өлшеу шегін $12$ кВ/м етіп ауыстырыңыз).',
      '$ε = {E_0}/E$ есептеп, үш мәнді енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Металл үшін тек өрістерді енгізіңіз.',
      'Барлық материалдарды тексеріп, $ε$ мәндерін кестедегі мәндермен салыстырыңыз. Пластинаны енгізгенде электрометр көрсетуі қалай өзгереді?',
    ],
    questions: [
      'Неге металдың ішінде өріс нөлге тең? Бұл қай жерде қолданылады?',
      'Өткізгіш пен диэлектриктің өрістегі айырмашылығы неде?',
      'Пластина енгізілгенде конденсатордың кернеуі неге азаяды? Сыйымдылығы ше?',
      'Неге пластинадан тыс ауа саңылауларындағы өріс өзгермейді?',
    ],
  },
  en: {
    aim: 'To study the electric field inside a conductor and inside a dielectric and to find the relative permittivity $ε$.',
    equipment: ['A charged, isolated parallel-plate capacitor', 'Slabs: paraffin, ebonite, mica, glass, metal', 'A field strength sensor (ranges $60$ and $12$ kV/m)', 'An electrometer'],
    theory: [
      'A conductor has free electrons. In an outside field they shift, and induced charges appear on its faces; their field cancels the outside field completely, so inside a conductor $E = 0$ (electrostatic shielding).',
      'A dielectric has no free charges, but its molecules become polarised: bound charges appear on its faces. Their field weakens the outside field: $$E = {E_0}/ε$$ where $ε$ is the relative permittivity of the substance.',
      'The charge on the plates stays the same, so in the air gaps the field is still $E_0$. Hence $$ε = {E_0}/E$$ The sensor goes into a narrow channel drilled in the slab along the field lines.',
    ],
    steps: [
      'Choose a material and press "Insert the slab".',
      'Put the sensor in an air gap and read $E_0$; then move it into the slab and read $E$ (switch to the $12$ kV/m range if needed).',
      'Work out $ε = {E_0}/E$, type in the three values and press "Record in the table". For the metal type in only the fields.',
      'Test every material and compare the values of $ε$ with the table values. How does the electrometer reading change when the slab goes in?',
    ],
    questions: [
      'Why is the field inside a metal zero? Where is this used?',
      'How do a conductor and a dielectric differ in an electric field?',
      'Why does the voltage of the capacitor fall when the slab goes in? And its capacitance?',
      'Why does the field in the air gaps outside the slab not change?',
    ],
  },
};

const W = 900, H = 450, PL = 110, PR = 410, TOP = 60, BOT = 380, PXC = (PR - PL) / (GAP * 100);
const SX1 = PL + ((GAP - SLAB) / 2) * 100 * PXC, SX2 = SX1 + SLAB * 100 * PXC;
const M: B.MeterGeo = { x: 570, y: 28, w: 300, h: 196 };
const RANGES: Record<string, B.Range> = { r60: { min: 0, max: 60, minor: 1, major: 10 }, r12: { min: 0, max: 12, minor: 0.2, major: 2 } };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Зарядталған жазық конденсатор, оның ішіндегі пластина, өріс датчигі және электрометр', mat: 'Материал', rng: 'Өлшеу шегі', ins: 'Пластинаны енгізу', out: 'Пластинаны шығару', e0: 'Саңылаудағы өріс E₀', e: 'Пластинадағы өріс E', eps: 'Өтімділік ε', u: 'кВ/м', needIn: 'Алдымен пластинаны енгізіңіз.', need: 'E₀ мен E мәндерін енгізіңіз.', needE: 'ε мәнін де енгізіңіз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Тексеріңіз: E₀ = ${a} кВ/м, E = ${b} кВ/м.`, badE: 'ε есебін тексеріңіз.', zoom: 'Ұлғайтқыш', U: 'Пластиналар арасындағы кернеу U', kV: 'кВ', drag: 'Датчикті сырғытыңыз', sensor: 'датчик', col: { n: '№', m: 'Материал', a: 'E₀, кВ/м', b: 'E, кВ/м', e: 'ε (есеп)', t: 'ε (кесте)', ch: 'Тексеру' }, chart: 'Пластинадағы өрістің 1/ε-ге тәуелділігі', meas: 'Өлшеу', th: 'E = E₀/ε' },
      { scene: 'A charged parallel-plate capacitor, a slab inside it, a field sensor and an electrometer', mat: 'Material', rng: 'Range', ins: 'Insert the slab', out: 'Take the slab out', e0: 'Field in the gap E₀', e: 'Field in the slab E', eps: 'Permittivity ε', u: 'kV/m', needIn: 'Insert the slab first.', need: 'Type in E₀ and E.', needE: 'Type in ε as well.', ok: 'Correct!', bad: (a: string, b: string) => `Check: E₀ = ${a} kV/m, E = ${b} kV/m.`, badE: 'Check your working for ε.', zoom: 'Magnifier', U: 'Voltage between the plates U', kV: 'kV', drag: 'Drag the sensor', sensor: 'sensor', col: { n: 'No.', m: 'Material', a: 'E₀, kV/m', b: 'E, kV/m', e: 'ε (worked out)', t: 'ε (table)', ch: 'Check' }, chart: 'Field in the slab against 1/ε', meas: 'Measured', th: 'E = E₀/ε' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, rng = 'r60', k = 0, target = 0, run = 0;
    const probe = { x: 150, y: 220 };
    const mat = () => MATERIALS[mi];
    const slabTop = () => TOP - (1 - k) * (BOT - TOP + 80);
    const inSlab = () => k > 0 && probe.x >= SX1 && probe.x <= SX2 && probe.y >= slabTop() && probe.y <= slabTop() + (BOT - TOP);
    const reading = () => (inSlab() ? kit.lerp(E0, fieldIn(E0, mat().eps), k) : E0) / 1000; // kV/m
    const U = () => voltage(E0, GAP, SLAB * k, mat().eps) / 1000;
    const clearE = () => { e0E.clear(); eE.clear(); epsE.clear(); };
    const matS = c.select<string>({ label: S.mat, options: MATERIALS.map((m, i) => ({ value: String(i), text: `${m[c.lang]}` })), value: '0', onChange: (v) => { mi = Number(v); clearE(); } });
    const rngS = c.select<string>({ label: S.rng, options: [{ value: 'r60', text: `60 ${S.u}` }, { value: 'r12', text: `12 ${S.u}` }], value: 'r60', onChange: (v) => { rng = v; } });
    const insB = c.button(S.ins, () => {
      target = target ? 0 : 1; insB.textContent = target ? S.out : S.ins;
      const from = k, id = ++run; kit.tween(900, (p) => { if (id === run) k = kit.lerp(from, target, p); });
    });
    const e0E = c.entry({ label: S.e0, unit: S.u });
    const eE = c.entry({ label: S.e, unit: S.u });
    const epsE = c.entry({ label: S.eps, unit: '' });
    type Row = { m: number; a: number; b: number; e: number | null; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (k < 0.999) { c.msg.say(S.needIn); return; }
      const a = e0E.read(), b = eE.read(), e = epsE.read(), m = mat(), cond = !Number.isFinite(m.eps);
      if (a === null || b === null) { c.msg.say(S.need); return; }
      if (!cond && e === null) { c.msg.say(S.needE); return; }
      const Et = fieldIn(E0, m.eps) / 1000, tolB = Et <= 12 && rng === 'r12' ? 0.1 : 0.5;
      const okA = Math.abs(a - E0 / 1000) <= 0.5 + 1e-9 + kit.slack(E0 / 1000), okB = Math.abs(b - Et) <= tolB + 1e-9 + kit.slack(Et);
      const okE = cond || (b > 0 && e !== null && Math.abs(e - a / b) <= 0.02 * (a / b) + kit.slack(a / b));
      table.add({ m: mi, a, b, e: cond ? null : e, ok: okA && okB && okE });
      meas.points.push([cond ? 0 : 1 / m.eps, b]); chart.draw();
      c.msg.say(okA && okB ? (okE ? S.ok : S.badE) : S.bad(c.n(E0 / 1000, 0), c.n(Et, 2)));
      c.result({ material: m.key, E0_kVm: a, E_kVm: b, ...(cond || e === null ? {} : { eps: e }), eps_table: cond ? 'conductor' : m.eps });
    }, 'pri');
    c.panel(c.group('', matS.el, rngS.el, c.acts(insB)), c.group('', e0E.el, eE.el, epsE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MATERIALS[r.m][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.a, 1) },
      { head: S.col.b, cell: (r) => c.n(r.b, 1) },
      { head: S.col.e, cell: (r) => (r.e === null ? '—' : c.n(r.e, 1)) },
      { head: S.col.t, cell: (r) => (Number.isFinite(MATERIALS[r.m].eps) ? c.n(MATERIALS[r.m].eps, 1) : '∞') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: '1/ε', yLabel: c.t('E, кВ/м', 'E, kV/m'), x: [0, 0.6], y: [0, 30], legend: true });
    chart.add({ name: S.th, color: D.mute, points: [[0, 0], [0.6, 0.6 * E0 / 1000]], dash: [5, 4] });
    const meas = chart.add({ name: S.meas, color: '#2f6fdf', points: [], dots: true });
    chart.draw();
    I.drag(st, (x, y) => Math.hypot(x - probe.x, y - probe.y) < 22, (x, y) => {
      probe.x = kit.clamp(x, PL + 10, PR - 10); probe.y = kit.clamp(y, TOP + 20, BOT - 20);
    });

    c.view3d(() => ({ mat: mat(), k, probe, E: reading(), U: U(), box: [SX1, SX2, TOP, BOT] }));
    c.loop((_, t) => {
      st.begin();
      const m = mat(), cond = !Number.isFinite(m.eps), sTop = slabTop();
      // field lines (behind)
      const nL = 15, step = cond ? 0 : Math.max(1, Math.round(m.eps));
      for (let i = 0; i < nL; i++) {
        const y = TOP + 12 + i * ((BOT - TOP - 24) / (nL - 1));
        const covered = k > 0 && y >= sTop && y <= sTop + (BOT - TOP);
        if (!covered) { kit.arrow(ctx, PL + 6, y, PR - 6, y, 'rgba(47,111,223,0.55)', 1.3, 6); continue; }
        kit.arrow(ctx, PL + 6, y, SX1 - 4, y, 'rgba(47,111,223,0.55)', 1.3, 6);
        kit.arrow(ctx, SX2 + 2, y, PR - 6, y, 'rgba(47,111,223,0.55)', 1.3, 6);
      }
      // slab
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, BOT + 2); ctx.clip();
      if (k > 0) {
        const h = BOT - TOP;
        kit.box(ctx, SX1, sTop, SX2 - SX1, h, cond ? '#c9ced6' : ['#f4ecd0', '#c9bfb2', '#e8dcc4', '#dcecf2'][mi], D.line, 3);
        if (!cond) {
          for (let i = 0; i < nL; i++) {
            const y = TOP + 12 + i * ((BOT - TOP - 24) / (nL - 1));
            if (i % step === 0 && y > sTop && y < sTop + h) kit.arrow(ctx, SX1 + 2, y, SX2 + 2, y, 'rgba(47,111,223,0.55)', 1.3, 6);
          }
          // polarised molecules
          for (let gx = 0; gx < 4; gx++) for (let gy = 0; gy < 9; gy++) {
            const x = SX1 + 18 + gx * 28, y = sTop + 24 + gy * 34 + 8;
            kit.box(ctx, x - 8, y - 4, 8, 8, 'rgba(47,111,223,0.7)', null, 4); kit.box(ctx, x, y - 4, 8, 8, 'rgba(214,69,53,0.7)', null, 4);
          }
        } else {
          for (let gx = 0; gx < 6; gx++) for (let gy = 0; gy < 14; gy++) kit.circle(ctx, SX1 + 10 + gx * 20 + 4 * Math.sin(t * 2 + gx + gy), sTop + 14 + gy * 22, 1.8, 'rgba(47,111,223,0.6)', null);
        }
        // bound / induced charges on the faces
        const n = Math.round(12 * boundDensity(plateDensity(E0), m.eps) / plateDensity(E0));
        for (let i = 0; i < n; i++) {
          const y = sTop + (i + 0.5) * (h / n);
          kit.txt(ctx, '−', SX1 + 7, y, { size: 13, weight: 700, color: D.ac });
          kit.txt(ctx, '+', SX2 - 7, y, { size: 13, weight: 700, color: D.red });
        }
        kit.txt(ctx, m[c.lang], (SX1 + SX2) / 2, sTop + h - 12, { size: 11, weight: 600, bg: 'rgba(255,255,255,0.8)' });
      }
      ctx.restore();
      // plates with their charges
      kit.box(ctx, PL - 12, TOP, 12, BOT - TOP, '#b9bec7', D.ink, 2);
      kit.box(ctx, PR, TOP, 12, BOT - TOP, '#b9bec7', D.ink, 2);
      for (let i = 0; i < 12; i++) {
        const y = TOP + (i + 0.5) * ((BOT - TOP) / 12);
        kit.txt(ctx, '+', PL - 20, y, { size: 14, weight: 700, color: D.red });
        kit.txt(ctx, '−', PR + 20, y, { size: 14, weight: 700, color: D.ac });
      }
      kit.txt(ctx, `E₀ = ${c.n(E0 / 1000, 0)} ${S.u}`, (PL + PR) / 2, TOP - 30, { size: 12, color: D.mute });
      kit.line(ctx, PL, TOP - 12, PR, TOP - 12, D.mute, 1); kit.txt(ctx, `d = ${c.n(GAP * 100, 0)} ${c.t('см', 'cm')}`, (PL + PR) / 2, TOP - 12, { size: 11, bg: '#fff' });
      // sensor
      kit.line(ctx, probe.x, probe.y + 14, probe.x, BOT + 30, '#444', 2);
      B.wire(ctx, [[probe.x, BOT + 30], [548, BOT + 30], [548, M.y + M.h - 40], [M.x, M.y + M.h - 40]], '#444', 2);
      kit.box(ctx, probe.x - 3, probe.y - 14, 6, 28, '#2f3440', D.ink, 2); kit.circle(ctx, probe.x, probe.y - 14, 4, '#d9a400', D.ink, 1);
      kit.txt(ctx, S.drag, (PL + PR) / 2, BOT + 52, { size: 12, color: D.mute });
      // instruments
      const v = reading(), R = RANGES[rng];
      const o = { letter: 'E', unit: S.u, lang: c.lang };
      kit.txt(ctx, c.t('Өріс кернеулігінің датчигі', 'Field strength sensor'), M.x + M.w / 2, M.y - 12, { size: 12, weight: 600, color: D.mute });
      B.dial(ctx, M, v, R, o);
      const ds = B.dialSpot(M, v, R);
      kit.inset(ctx, [ds[0] - 8, ds[1] - 10, ds[2] + 16, ds[3] + 12], [M.x, 238, M.w, 100], () => B.dial(ctx, M, v, R, o), S.zoom);
      Dm.readout(ctx, M.x, 354, M.w, S.U, `${c.n(U(), 2)} ${S.kV}`);
    });
    c.msg.say(c.t('Материалды таңдап, пластинаны енгізіңіз.', 'Choose a material and insert the slab.'));
  },
});
