/** 8.3-2 Energy conservation in thermal equilibrium: hot water poured into cold water in a calorimeter, Q given against Q taken. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as J from '../_lib/QA-J';
import { thermoZ } from '../_lib/QA-Q';
import { CUPS, C_WATER, finalTemp, balance } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ыстық және суық суды араластырғанда ыстық судың берген жылу мөлшері суық су мен калориметрдің алған жылу мөлшеріне тең екенін тексеру.',
    equipment: ['Калориметр (көбік пластик, алюминий немесе болат стақан)', 'Шүмегі бар ыстық су ыдысы', 'Екі термометр', 'Суық және ыстық су'],
    theory: [
      'Температуралары әртүрлі денелер жанасқанда ыстық дене жылу береді, суығы жылу алады. Температуралар теңескенде жылулық тепе-теңдік орнайды, ортақ температура $θ$ болады. Энергияның сақталу заңы бойынша оқшауланған жүйеде $$Q_б = Q_а$$',
      'Ыстық судың берген жылуы: $Q_б = c m_ы (t_ы − θ)$. Суық су мен калориметр стақанының алған жылуы: $$Q_а = c m_с (θ − t_с) + c_к m_к (θ − t_с)$$ мұндағы $c = 4200$ Дж/(кг·°C) — судың меншікті жылусыйымдылығы, $c_к m_к$ — стақанның жылусыйымдылығы.',
      'Калориметрдің қақпағы жабық болмаса, жылудың бір бөлігі ауаға кетеді, сонда $Q_а < Q_б$ болады. Жылу шығынының үлесі: $$δ = {Q_б − Q_а}/{Q_б} · 100%$$',
    ],
    steps: [
      'Калориметр стақанын таңдап, суық судың $m_с$ және ыстық судың $m_ы$ массаларын, ыстық судың температурасын орнатыңыз.',
      'Екі термометрді ұлғайтқыш арқылы оқып, $t_с$ мен $t_ы$ мәндерін енгізіңіз.',
      '«Құю» батырмасын басыңыз. Температура тұрақталғанда $θ$ мәнін оқып, «Кестеге жазу» батырмасын басыңыз.',
      'Кестедегі $Q_б$ мен $Q_а$ мәндерін салыстырыңыз. Тәжірибені қақпақсыз және басқа стақанмен қайталаңыз.',
    ],
    questions: [
      'Ыстық судың берген жылу мөлшері суық су мен стақанның алған жылу мөлшеріне тең болды ма?',
      'Стақанның жылусыйымдылығын ескермесе, нәтиже қалай өзгереді? Қай стақан ең аз жылу алады?',
      'Қақпақсыз тәжірибеде неге $Q_а < Q_б$ болды? Жылу қайда кетті?',
      'Энергияның сақталу заңы жылулық құбылыстарда қалай орындалады?',
    ],
  },
  en: {
    aim: 'To check that when hot and cold water are mixed, the heat given by the hot water equals the heat taken by the cold water and the calorimeter.',
    equipment: ['A calorimeter (foam, aluminium or steel cup)', 'A vessel of hot water with a tap', 'Two thermometers', 'Cold and hot water'],
    theory: [
      'When bodies at different temperatures touch, the hot body gives heat and the cold body takes it. When the temperatures become equal, thermal equilibrium sets in at a common temperature $θ$. By conservation of energy, in an isolated system $$Q_g = Q_t$$',
      'The heat given by the hot water is $Q_g = c m_h (t_h − θ)$. The heat taken by the cold water and the calorimeter cup is $$Q_t = c m_c (θ − t_c) + c_k m_k (θ − t_c)$$ where $c = 4200$ J/(kg·°C) is the specific heat capacity of water and $c_k m_k$ the heat capacity of the cup.',
      'If the calorimeter lid is off, part of the heat escapes to the air and then $Q_t < Q_g$. The share of heat lost is $$δ = {Q_g − Q_t}/{Q_g} · 100%$$',
    ],
    steps: [
      'Choose the calorimeter cup, set the masses of cold water $m_c$ and hot water $m_h$, and the temperature of the hot water.',
      'Read both thermometers through the magnifiers and type in $t_c$ and $t_h$.',
      'Press "Pour". When the temperature is steady, read $θ$ and press "Record in the table".',
      'Compare $Q_g$ and $Q_t$ in the table. Repeat with the lid off and with another cup.',
    ],
    questions: [
      'Was the heat given by the hot water equal to the heat taken by the cold water and the cup?',
      'How would the result change if the heat capacity of the cup were ignored? Which cup takes the least heat?',
      'Why was $Q_t < Q_g$ with the lid off? Where did the heat go?',
      'How does conservation of energy hold in thermal processes?',
    ],
  },
};

const W = 900, H = 480, FLOOR = 446, TH = { min: 0, max: 100, minor: 1, major: 10 }, LOSS = { lid: 0.02, open: 0.14 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Шүмегі бар ыстық су ыдысы, суық суы бар калориметр, екі термометр және ұлғайтқыштар', cup: 'Калориметр стақаны', lid: 'Қақпақ', on: 'жабық', off: 'ашық', mc: 'Суық су mс', mh: 'Ыстық су mы', th: 'Ыстық судың температурасы', g: 'г', pour: 'Құю', fresh: 'Жаңа тәжірибе', tc: 'Суық су tс', thR: 'Ыстық су tы', th2: 'Қоспа θ', zoomH: 'Ыстық су', zoomC: 'Калориметр', ready: 'Екі термометрді оқып, мәндерін енгізіңіз, сосын «Құю» батырмасын басыңыз.', mixing: 'Су араласып жатыр. Температура тұрақталғанша күтіңіз.', steady: 'Температура тұрақталды. θ мәнін оқып, кестеге жазыңыз.', first: 'Алдымен «Құю» батырмасын басып, су араласқанша күтіңіз.', need: 'Үш температураны да енгізіңіз.', ok: (d: string) => `Дұрыс оқылды. Жылу шығыны ${d} %.`, bad: (a: string, b: string, q: string) => `Тексеріңіз: tс = ${a} °C, tы = ${b} °C, θ = ${q} °C.`, J: 'Дж', capC: 'Стақанның жылусыйымдылығы', col: { n: '№', cup: 'Стақан', lid: 'Қақпақ', mc: 'mс, г', mh: 'mы, г', tc: 'tс, °C', th: 'tы, °C', q: 'θ, °C', Qg: 'Qб, Дж', Qt: 'Qа, Дж', d: 'δ, %', ch: 'Тексеру' }, chart: 'Алынған жылу мөлшерінің берілген жылу мөлшеріне тәуелділігі', eq: 'Qа = Qб' },
      { scene: 'A vessel of hot water with a tap, a calorimeter with cold water, two thermometers and magnifiers', cup: 'Calorimeter cup', lid: 'Lid', on: 'on', off: 'off', mc: 'Cold water mc', mh: 'Hot water mh', th: 'Temperature of hot water', g: 'g', pour: 'Pour', fresh: 'New trial', tc: 'Cold water tc', thR: 'Hot water th', th2: 'Mixture θ', zoomH: 'Hot water', zoomC: 'Calorimeter', ready: 'Read both thermometers, type the values in, then press "Pour".', mixing: 'The water is mixing. Wait until the temperature is steady.', steady: 'The temperature is steady. Read θ and record it.', first: 'Press "Pour" first and wait until the water has mixed.', need: 'Type in all three temperatures.', ok: (d: string) => `Read correctly. Heat lost: ${d} %.`, bad: (a: string, b: string, q: string) => `Check: tc = ${a} °C, th = ${b} °C, θ = ${q} °C.`, J: 'J', capC: 'Heat capacity of the cup', col: { n: 'No.', cup: 'Cup', lid: 'Lid', mc: 'mc, g', mh: 'mh, g', tc: 'tc, °C', th: 'th, °C', q: 'θ, °C', Qg: 'Qg, J', Qt: 'Qt, J', d: 'δ, %', ch: 'Check' }, chart: 'Heat taken against heat given', eq: 'Qt = Qg' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 1, lid = true, mc = 0.1, mh = 0.1, th = 70, tc = 20, poured = 0, mix = 0, phase: 'ready' | 'pour' | 'mix' | 'done' = 'ready';
    const cup = () => CUPS[ci], C = () => cup().c * cup().m;
    const theta = () => finalTemp(mh, th, mc, tc, C(), lid ? LOSS.lid : LOSS.open);
    const fresh = () => { tc = kit.rand(17, 24, 1); poured = 0; mix = 0; phase = 'ready'; eC.clear(); eH.clear(); eQ.clear(); sync(); c.msg.say(S.ready); };
    const sync = () => { const busy = phase !== 'ready'; for (const x of [mcS, mhS, thS]) x.setDisabled(busy); cSel.setDisabled(busy); lSel.setDisabled(busy); pourB.disabled = busy; };
    const cSel = c.select<string>({ label: S.cup, options: CUPS.map((u, i) => ({ value: String(i), text: u[c.lang] })), value: '1', onChange: (v) => { ci = Number(v); } });
    const lSel = c.select<string>({ label: S.lid, options: [{ value: 'on', text: S.on }, { value: 'off', text: S.off }], value: 'on', onChange: (v) => { lid = v === 'on'; } });
    const mcS = c.slider({ label: S.mc, unit: S.g, min: 50, max: 200, step: 10, value: 100, onInput: (v) => { mc = v / 1000; } });
    const mhS = c.slider({ label: S.mh, unit: S.g, min: 50, max: 200, step: 10, value: 100, onInput: (v) => { mh = v / 1000; } });
    const thS = c.slider({ label: S.th, unit: '°C', min: 50, max: 90, step: 1, value: 70, onInput: (v) => { th = v; } });
    const pourB = c.button(S.pour, () => { if (phase === 'ready') { phase = 'pour'; sync(); c.msg.say(S.mixing); } });
    const newB = c.button(S.fresh, () => fresh(), 'ghost');
    const eC = c.entry({ label: S.tc, unit: '°C' }), eH = c.entry({ label: S.thR, unit: '°C' }), eQ = c.entry({ label: S.th2, unit: '°C' });
    type Row = { ci: number; lid: boolean; mc: number; mh: number; tc: number; th: number; q: number; ok: boolean };
    const heats = (r: Row) => { const b = balance(r.mh, r.th, r.mc, r.tc, CUPS[r.ci].c * CUPS[r.ci].m, r.q); return { ...b, d: ((b.given - b.taken) / b.given) * 100 }; };
    const recB = c.button(c.w.record, () => {
      if (phase !== 'done') { c.msg.say(S.first); return; }
      const a = eC.read(), b = eH.read(), q = eQ.read();
      if (a === null || b === null || q === null) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, tc, 1) && A.readOk(b, th, 1) && A.readOk(q, theta(), 1);
      const row = { ci, lid, mc, mh, tc: a, th: b, q, ok }, hq = heats(row);
      table.add(row); pts.points.push([hq.given, hq.taken]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(hq.d, 0)) : S.bad(c.n(tc, 0), c.n(th, 0), c.n(theta(), 1)));
      c.result({ cup: cup().id, lid: lid ? 1 : 0, Qg_J: hq.given, Qt_J: hq.taken, loss_pct: hq.d, ok: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', cSel.el, lSel.el, mcS.el, mhS.el, thS.el, c.acts(pourB, newB)), c.group('', eC.el, eH.el, eQ.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.cup, cell: (r) => CUPS[r.ci][c.lang] },
      { head: S.col.lid, cell: (r) => (r.lid ? S.on : S.off) },
      { head: S.col.mc, cell: (r) => c.n(r.mc * 1000, 0) },
      { head: S.col.mh, cell: (r) => c.n(r.mh * 1000, 0) },
      { head: S.col.tc, cell: (r) => c.n(r.tc, 0) },
      { head: S.col.th, cell: (r) => c.n(r.th, 0) },
      { head: S.col.q, cell: (r) => c.n(r.q, 0) },
      { head: S.col.Qg, cell: (r) => c.n(heats(r).given, 0) },
      { head: S.col.Qt, cell: (r) => c.n(heats(r).taken, 0) },
      { head: S.col.d, cell: (r) => c.n(heats(r).d, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Qб, Дж', 'Qg, J'), yLabel: c.t('Qа, Дж', 'Qt, J'), x: [0, 40000], y: [0, 40000], legend: true });
    chart.add({ name: S.eq, color: D.mute, points: [[0, 0], [40000, 40000]], dash: [5, 4] });
    const pts = chart.add({ name: c.t('өлшеулер', 'measurements'), color: D.red, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ cup: cup(), lid, mc, mh, th, tc, poured, mix, phase, fin: theta() }));
    c.loop((dt, T) => {
      if (phase === 'pour') { poured = Math.min(1, poured + dt * 0.6); mix = poured * 0.3; if (poured >= 1) phase = 'mix'; }
      else if (phase === 'mix') { mix = Math.min(1, mix + dt * 0.35); if (mix >= 1) { phase = 'done'; c.msg.say(S.steady); } }
      const tCal = tc + (theta() - tc) * kit.easeInOut(mix);
      st.begin();
      const lev = 30 + ((mc + mh * poured) / 0.4) * 95;
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // shelf with the hot-water vessel and its tap
      kit.line(ctx, 110, 236, 110, FLOOR, D.metalDark, 5); kit.box(ctx, 90, 236, 220, 8, D.wood, D.woodDark, 2);
      const vx = 220, vb = 232;
      A.beaker(ctx, vx, vb, 100, 120, (mh * (1 - poured) / 0.2) * 100, A.waterColor(th, 0.7));
      kit.line(ctx, vx + 30, vb, vx + 30, 262, D.glass, 6); kit.line(ctx, vx + 30, 262, 452, 262, D.glass, 6); kit.line(ctx, 452, 262, 452, 280, D.glass, 6);
      kit.circle(ctx, 340, 262, 9, phase === 'pour' ? D.green : D.red, D.line, 1.5);
      kit.line(ctx, 340, 255, 340, 269, '#fff', 2.5);
      if (phase === 'pour') kit.line(ctx, 452, 282, 452, FLOOR - 6 - lev, A.waterColor(th, 0.8), 4);
      const thoH = { x: vx + 18, top: 36, bottom: 196, t: th, ...TH };
      A.thermometer(ctx, thoH);
      // calorimeter with its thermometer
      A.calorimeter(ctx, 470, FLOOR, 120, 150, lev, A.waterColor(tCal, 0.7), lid);
      const thoC = { x: 492, top: 168, bottom: 400, t: tCal, ...TH };
      A.thermometer(ctx, thoC);
      if (!lid && mix > 0 && mix < 1) A.steam(ctx, 470, FLOOR - 160, T, 0.7, 70);
      thermoZ(ctx, thoH, [620, 40, 120, 186], S.zoomH);
      thermoZ(ctx, thoC, [762, 40, 120, 186], S.zoomC);
      J.panel(ctx, 616, 256, 270, 170);
      kit.txt(ctx, `${S.mh} = ${c.n(mh * 1000, 0)} ${S.g}`, 630, 282, { size: 13, align: 'left' });
      kit.txt(ctx, `${S.mc} = ${c.n(mc * 1000, 0)} ${S.g}`, 630, 308, { size: 13, align: 'left' });
      kit.txt(ctx, `${S.capC}: ${c.n(C(), 0)} ${c.t('Дж/°C', 'J/°C')}`, 630, 342, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `c = ${C_WATER} ${c.t('Дж/(кг·°C)', 'J/(kg·°C)')}`, 630, 366, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `${S.lid}: ${lid ? S.on : S.off}`, 630, 402, { size: 13, weight: 600, align: 'left', color: lid ? D.green : D.orange });
    });
    fresh();
  },
});
