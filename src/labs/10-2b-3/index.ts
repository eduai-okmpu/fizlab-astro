/** 10.2B-3 Boyle's law: squeeze the air in a syringe, wait for it to cool and read the pressure gauge. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { zoom } from '../_lib/QA-A';
import { V0, P0, T0, boyle, quickT, relax, pressure } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты температурада газ массасы өзгермегенде оның қысымы мен көлемінің көбейтіндісі тұрақты болатынын (Бойль–Мариотт заңын) тексеру.',
    equipment: ['Шприц ($60$ мл)', 'Манометр ($0…250$ кПа)', 'Жалғағыш түтік', 'Термометр'],
    theory: [
      'Газдың массасы мен температурасы тұрақты болғанда өтетін процесс изотермалық деп аталады. Бойль–Мариотт заңы бойынша: $$pV = "const"$$ немесе $p_1 V_1 = p_2 V_2$.',
      'Газ көлемі кішірейгенде бірлік көлемдегі молекулалар саны артады, сондықтан қабырғаға соққылар жиілейді және қысым артады. $p(V)$ графигі — гипербола (изотерма).',
      'Поршеньді тез жылжытқанда газ қызады (немесе суиды), сондықтан өлшеу алдында газ температурасы бөлме температурасына теңелгенше күту керек.',
    ],
    steps: [
      'Шприцте $V_0 = 50$ мл ауа атмосфералық қысымда ($p_0 = 100$ кПа) жабылған.',
      'Поршеньді жылжытып (немесе жүгірткімен), газ көлемін $V$ өзгертіңіз. Термометр бөлме температурасын көрсеткенше күтіңіз.',
      'Манометр көрсетуін $p$ оқып, жазыңыз. Кестеде $pV$ көбейтіндісі есептеледі.',
      'Әр түрлі көлем үшін $5–6$ өлшеу жасаңыз. $p(V)$ графигін салып, $pV$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'Өлшеулерде $pV$ көбейтіндісі тұрақты болды ма? Айырмашылықтың себебі неде?',
      'Көлемді $2$ есе азайтқанда қысым қалай өзгерді?',
      'Неге поршеньді тез жылжытқаннан кейін манометр көрсетуі біраз өзгеріп барып тұрақталады?',
      '$p$-ның $1/V$-ға тәуелділік графигі қандай болады?',
    ],
  },
  en: {
    aim: 'To check that for a fixed mass of gas at constant temperature the product of pressure and volume stays the same (Boyle’s law).',
    equipment: ['A syringe ($60$ mL)', 'A pressure gauge ($0…250$ kPa)', 'A connecting tube', 'A thermometer'],
    theory: [
      'A change of state at constant mass and temperature is called isothermal. Boyle’s law says $$pV = "const"$$ or $p_1 V_1 = p_2 V_2$.',
      'When the volume gets smaller, there are more molecules in each unit of volume, so they hit the walls more often and the pressure rises. The graph of $p$ against $V$ is a hyperbola (an isotherm).',
      'When the plunger is moved quickly, the gas warms up (or cools down), so before reading wait until the gas is back at room temperature.',
    ],
    steps: [
      'The syringe holds $V_0 = 50$ mL of air at atmospheric pressure ($p_0 = 100$ kPa).',
      'Move the plunger (or use the slider) to change the volume $V$. Wait until the thermometer shows room temperature.',
      'Read the gauge $p$ and enter it. The table works out the product $pV$.',
      'Take $5–6$ readings at different volumes. Plot $p$ against $V$ and compare the values of $pV$.',
    ],
    questions: [
      'Did the product $pV$ stay the same? Why does it vary slightly?',
      'How did the pressure change when the volume was halved?',
      'Why does the gauge reading drift for a while after the plunger is moved quickly?',
      'What does the graph of $p$ against $1/V$ look like?',
    ],
  },
};

const W = 900, H = 430, SX = 150, SY = 330, SL = 300, SMAX = 60, GX = 330, GY = 150, GR = 82, PMAX = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Манометрге жалғанған шприц және термометр', V: 'Көлем V', p: 'Манометр көрсетуі p', need: 'Манометр көрсетуін жазыңыз.', warm: 'Газ әлі бөлме температурасына теңелген жоқ — күтіңіз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате. p = ${v} кПа.`, zoom: 'Ұлғайтқыш', drag: 'поршеньді жылжытыңыз', gauge: 'Манометр', col: { n: '№', V: 'V, мл', p: 'p, кПа', pV: 'pV, кПа·мл', iv: '1/V, 1/мл', ch: 'Тексеру' }, chart: 'Қысымның көлемге тәуелділігі (изотерма)', chart2: 'Қысымның 1/V-ға тәуелділігі', theory: 'pV = const' },
      { scene: 'A syringe joined to a pressure gauge, and a thermometer', V: 'Volume V', p: 'Gauge reading p', need: 'Enter the gauge reading.', warm: 'The gas is not back at room temperature yet: wait.', ok: 'Read correctly!', bad: (v: string) => `Wrong. p = ${v} kPa.`, zoom: 'Magnifier', drag: 'drag the plunger', gauge: 'Pressure gauge', col: { n: 'No.', V: 'V, mL', p: 'p, kPa', pV: 'pV, kPa·mL', iv: '1/V, 1/mL', ch: 'Check' }, chart: 'Pressure against volume (isotherm)', chart2: 'Pressure against 1/V', theory: 'pV = const' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, mL = c.t('мл', 'mL');
    let V = V0, T = T0, shown = P0;
    const peq = () => boyle(P0, V0, V);
    const setV = (v: number) => { v = kit.clamp(Math.round(v), 20, SMAX); if (v === V) return; T = quickT(T, V, v); V = v; pE.clear(); };
    const vS = c.slider({ label: S.V, unit: mL, min: 20, max: SMAX, step: 1, value: V, onInput: (q) => setV(q) });
    const pE = c.entry({ label: S.p, unit: c.t('кПа', 'kPa') });
    type Row = { V: number; p: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (Math.abs(T - T0) > 0.5) { c.msg.say(S.warm); return; }
      const ok = Math.abs(a - peq()) <= 2.5 + 1e-9 + kit.slack(peq());
      table.add({ V, p: a, ok });
      dots.points.push([V, a]); chart.draw();
      dots2.points.push([1000 / V, a]); chart2.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(peq(), 1)));
      c.result({ V_mL: V, p_kPa: a });
    }, 'pri');
    const backB = c.button(c.t('Бастапқы көлем', 'Starting volume'), () => { setV(V0); vS.set(V, true); });
    c.panel(c.group('', vS.el, c.acts(backB)), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.V, cell: (r) => c.n(r.V, 0) },
      { head: S.col.p, cell: (r) => c.n(r.p, 0) },
      { head: S.col.pV, cell: (r) => c.n(r.p * r.V, 0) },
      { head: S.col.iv, cell: (r) => c.n(1 / r.V, 4) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('V, мл', 'V, mL'), yLabel: c.t('p, кПа', 'p, kPa'), x: [0, 60], y: [0, 260], legend: true });
    const iso: [number, number][] = [];
    for (let v = 19; v <= 60; v += 1) iso.push([v, boyle(P0, V0, v)]);
    chart.add({ name: S.theory, color: D.mute, points: iso, dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    // the same readings against 1/V: a straight line through the origin
    const chart2 = c.chart({ title: S.chart2, xLabel: c.t('1/V, 1/л', '1/V, 1/L'), yLabel: c.t('p, кПа', 'p, kPa'), x: [0, 55], y: [0, 260] });
    chart2.add({ name: '', color: D.mute, points: [[0, 0], [55, (P0 * V0 * 55) / 1000]], dash: [5, 4] });
    const dots2 = chart2.add({ name: '', color: D.ac, points: [], dots: true });
    chart2.draw();
    const px = SL / SMAX;
    E.drag(st, (x, y) => Math.abs(y - SY) < 40 && x > SX + V * px + SL - 5 && x < SX + V * px + SL + 35, (x) => { setV((x - SX - SL - 15) / px); vS.set(V, true); });

    c.view3d(() => ({ V, T, p: shown }));
    c.loop((dt) => {
      T = relax(T, T0, dt);
      const p = pressure(V, T);
      shown += (p - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 40, SY + 62, 820, 8, D.table, null, 0);
      // tube from the nozzle to the gauge
      ctx.strokeStyle = '#6f7580'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(SX - 26, SY); ctx.lineTo(96, SY); ctx.lineTo(96, GY); ctx.lineTo(GX - GR - 7, GY); ctx.stroke();
      const warm = kit.clamp((T - T0) / 20, -1, 1);
      Q.syringeTop(ctx, SX, SY, SL, SMAX, V, { minor: 1, major: 10, unit: mL, lang: c.lang, gas: warm > 0 ? `rgba(240,170,120,${0.3 + 0.4 * warm})` : `rgba(160,200,245,${0.45 - 0.3 * warm})` });
      kit.txt(ctx, S.drag, SX + V * px + SL + 15, SY + 44, { size: 11, color: D.mute });
      G.gauge(ctx, GX, GY, GR, shown, { max: PMAX, minor: 5, major: 50, unit: c.t('кПа', 'kPa'), lang: c.lang, title: S.gauge });
      zoom(ctx, Q.gaugeSpotWide(GX, GY, GR, shown, 0, PMAX), [470, 40, 220, 140], () => G.gauge(ctx, GX, GY, GR, shown, { max: PMAX, minor: 5, major: 50, unit: '', lang: c.lang }), S.zoom);
      E.lcd(ctx, 790, 110, 150, `t = ${c.n(T - 273.15, 1)} °C`, { label: c.t('Термометр', 'Thermometer'), size: 16 });
      kit.txt(ctx, `V = ${c.n(V, 0)} ${mL}`, 790, 160, { size: 15, weight: 600 });
    });
    c.msg.say(c.t('Поршеньді жылжытып, газ суығанша күтіңіз де, манометрді оқыңыз.', 'Move the plunger, wait for the gas to cool and read the gauge.'));
  },
});
