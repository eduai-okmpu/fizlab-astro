/** 10.2B-5 The ideal-gas equation: a known mass of gas in a closed vessel; the student works out R = pV/(νT). */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as A from '../_lib/A-heat';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { GASES } from '../10-2a-2/physics';
import { R, ZERO_C, moles, pressure, gasConstant } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Идеал газ күйінің теңдеуін (Менделеев–Клапейрон теңдеуін) тексеру және әмбебап газ тұрақтысын $R$ анықтау.',
    equipment: ['Көлемі белгілі болат ыдыс ($1$, $2$, $5$ л)', 'Әр түрлі газдары бар баллондар', 'Электрондық таразы', 'Сандық манометр', 'Термостат және сандық термометр'],
    theory: [
      'Идеал газ күйінің теңдеуі: $$pV = m/M RT$$ мұндағы $m/M = ν$ — зат мөлшері, $M$ — мольдік масса, $R$ — әмбебап газ тұрақтысы.',
      'Теңдеуден: $$R = (pV)/(νT)$$ Барлық газдар үшін $R ≈ 8,31$ Дж/(моль·К). Есептеу кезінде температураны кельвинмен алу керек: $T = t + 273$.',
      'Егер $p$ кПа-мен, $V$ литрмен алынса, онда $1$ кПа·л $= 1$ Дж, сондықтан $R$ бірден Дж/(моль·К)-мен шығады.',
    ],
    steps: [
      'Газды, ыдыс көлемін $V$ және газ массасын $m$ таңдаңыз (таразы бос ыдыспен нөлге келтірілген, сондықтан ол тек газдың массасын көрсетеді).',
      'Термостат температурасын орнатыңыз. Термометр мен манометр көрсетулері тұрақталғанша күтіңіз.',
      '$ν = m/M$, $T = t + 273$ табыңыз да, $R = pV/(νT)$ есептеп, жазыңыз.',
      'Газды, массаны, көлемді және температураны өзгертіп, кемінде $5$ өлшеу жасаңыз. Графиктегі нүктелер бір түзудің бойында жатыр ма?',
    ],
    questions: [
      'Әр түрлі газдар үшін $R$ мәні бірдей болды ма?',
      'Неге $R$ есептегенде температураны Цельсиймен алуға болмайды?',
      'Бірдей масса, көлем және температурада гелийдің қысымы азоттың қысымынан неше есе үлкен? Неге?',
      '$p$-ның $νT/V$-ға тәуелділік графигінің көлбеулігі нені білдіреді?',
    ],
  },
  en: {
    aim: 'To test the ideal-gas equation of state and to find the universal gas constant $R$.',
    equipment: ['A steel vessel of known volume ($1$, $2$, $5$ L)', 'Cylinders of different gases', 'An electronic balance', 'A digital pressure gauge', 'A thermostat and a digital thermometer'],
    theory: [
      'The ideal-gas equation of state: $$pV = m/M RT$$ where $m/M = ν$ is the amount of substance, $M$ the molar mass and $R$ the universal gas constant.',
      'From it: $$R = (pV)/(νT)$$ For every gas $R ≈ 8.31$ J/(mol·K). The temperature must be taken in kelvins: $T = t + 273$.',
      'If $p$ is in kPa and $V$ in litres, then $1$ kPa·L $= 1$ J, so $R$ comes out directly in J/(mol·K).',
    ],
    steps: [
      'Choose the gas, the volume $V$ of the vessel and the mass $m$ of gas (the balance was zeroed with the empty vessel, so it shows the mass of the gas only).',
      'Set the thermostat temperature. Wait for the thermometer and the gauge to settle.',
      'Find $ν = m/M$ and $T = t + 273$, work out $R = pV/(νT)$ and enter it.',
      'Change the gas, the mass, the volume and the temperature and take $5$ or more readings. Do the points on the graph lie on one line?',
    ],
    questions: [
      'Did you get the same $R$ for different gases?',
      'Why can the temperature not be taken in degrees Celsius when working out $R$?',
      'At the same mass, volume and temperature, how many times greater is the pressure of helium than that of nitrogen? Why?',
      'What does the slope of the graph of $p$ against $νT/V$ mean?',
    ],
  },
};

const W = 900, H = 400, VX = 70, VY = 96, VW = 260, VH = 220;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразыдағы газы бар болат ыдыс, сандық манометр және термометр', gas: 'Газ', V: 'Ыдыс көлемі V', m: 'Газ массасы m', t: 'Термостат', R: 'Есептелген R', need: 'Есептеген R мәнін жазыңыз.', wait: 'Көрсетулер әлі тұрақталған жоқ — күтіңіз.', ok: 'Дұрыс есептедіңіз!', bad: (v: string) => `Қате. R = pV/(νT) = ${v} Дж/(моль·К).`, man: 'Сандық манометр', therm: 'Сандық термометр', bal: 'Таразы (бос ыдыспен нөлге келтірілген)', vessel: 'болат ыдыс', col: { n: '№', g: 'Газ', m: 'm, г', V: 'V, л', t: 't, °C', p: 'p, кПа', nu: 'ν, моль', R: 'R, Дж/(моль·К)', ch: 'Тексеру' }, chart: 'Қысымның νT/V шамасына тәуелділігі', line: 'R = 8,31 Дж/(моль·К)' },
      { scene: 'A steel vessel of gas on a balance, a digital pressure gauge and a thermometer', gas: 'Gas', V: 'Vessel volume V', m: 'Mass of gas m', t: 'Thermostat', R: 'Calculated R', need: 'Enter the value of R you worked out.', wait: 'The readings have not settled yet: wait.', ok: 'Correct!', bad: (v: string) => `Wrong. R = pV/(νT) = ${v} J/(mol·K).`, man: 'Digital pressure gauge', therm: 'Digital thermometer', bal: 'Balance (zeroed with the empty vessel)', vessel: 'steel vessel', col: { n: 'No.', g: 'Gas', m: 'm, g', V: 'V, L', t: 't, °C', p: 'p, kPa', nu: 'ν, mol', R: 'R, J/(mol·K)', ch: 'Check' }, chart: 'Pressure against νT/V', line: 'R = 8.31 J/(mol·K)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, kPa = c.t('кПа', 'kPa'), L = c.t('л', 'L'), g = c.t('г', 'g');
    let gi = 1, V = 2, m = 5, tSet = 20, tNow = 20;
    const M = () => GASES[gi].M;
    const T = () => tNow + ZERO_C;
    const p = () => pressure(m, M(), V, T());
    const gas = new G.Gas(VW - 20, VH - 20, 1);
    const vRms = () => Math.sqrt((3 * R * T()) / (M() * 1e-3));
    const refill = () => {
      gas.ps = []; gas.setCount(kit.clamp(Math.round(120 * moles(m, M())), 3, 300), 0.12 * vRms() / Math.sqrt(3));
      rE.clear();
    };
    const gSel = c.select<string>({ label: S.gas, options: GASES.map((q, i) => ({ value: String(i), text: `${q[c.lang]} (${q.id.replace('2', '₂')})` })), value: '1', onChange: (q) => { gi = Number(q); refill(); } });
    const vSel = c.select<string>({ label: S.V, options: ['1', '2', '5'].map((q) => ({ value: q, text: `${q} ${L}` })), value: '2', onChange: (q) => { V = Number(q); rE.clear(); } });
    const mS = c.slider({ label: S.m, unit: g, min: 0.5, max: 10, step: 0.5, value: m, digits: 1, onInput: (q) => { m = q; refill(); } });
    const tS = c.slider({ label: S.t, unit: '°C', min: -20, max: 120, step: 10, value: tSet, onInput: (q) => { tSet = q; rE.clear(); } });
    const rE = c.entry({ label: S.R, unit: c.t('Дж/(моль·К)', 'J/(mol·K)') });
    type Row = { g: number; m: number; V: number; t: number; p: number; R: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = rE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (Math.abs(tNow - tSet) > 0.1) { c.msg.say(S.wait); return; }
      const pr = Math.round(p() * 10) / 10, rTrue = gasConstant(pr, V, m, M(), tSet + ZERO_C);
      const ok = Math.abs(a - rTrue) <= rTrue * 0.03 + kit.slack(rTrue);
      table.add({ g: gi, m, V, t: tSet, p: pr, R: a, ok });
      const x = (moles(m, M()) * (tSet + ZERO_C)) / V;
      dots.points.push([x, pr]);
      const xm = Math.max(...dots.points.map((q) => q[0])) * 1.1;
      line.points = [[0, 0], [xm, R * xm]];
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(rTrue, 2)));
      c.result({ gas: GASES[gi].id, m_g: m, V_L: V, t_C: tSet, p_kPa: pr, R: a });
    }, 'pri');
    c.panel(c.group('', gSel.el, vSel.el, mS.el, tS.el), c.group('', rE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GASES[r.g][c.lang] },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.V, cell: (r) => c.n(r.V, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.p, cell: (r) => c.n(r.p, 1) },
      { head: S.col.nu, cell: (r) => c.n(moles(r.m, GASES[r.g].M), 4) },
      { head: S.col.R, cell: (r) => c.n(r.R, 2) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('νT/V, моль·К/л', 'νT/V, mol·K/L'), yLabel: c.t('p, кПа', 'p, kPa'), x: [0, 10], y: [0, 100], autoX: true, autoY: true, legend: true });
    const line = chart.add({ name: S.line, color: D.mute, points: [], dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    refill();

    c.view3d(() => ({ g: GASES[gi], V, m, T: T(), p: p(), tNow }));
    c.loop((dt) => {
      const before = T();
      tNow = tSet + (tNow - tSet) * Math.exp(-dt / 1.5);
      if (Math.abs(tNow - tSet) < 0.01) tNow = tSet;
      gas.scale(Math.sqrt(T() / before));
      gas.step(Math.min(dt, 0.03), false);
      st.begin();
      // thermostat jacket, colour by temperature
      const f = kit.clamp((tNow + 20) / 140, 0, 1);
      kit.box(ctx, VX - 14, VY - 6, VW + 28, VH + 6, `rgba(${Math.round(150 + 90 * f)},${Math.round(200 - 70 * f)},${Math.round(240 - 120 * f)},0.35)`, D.line, 8);
      kit.box(ctx, VX, VY, VW, VH, '#f7f9fd', D.metalDark, 10);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 6; ctx.strokeRect(VX + 3, VY + 3, VW - 6, VH - 6);
      gas.draw(ctx, VX + 10, VY + 10, 0.12 * Math.sqrt((3 * R * 300) / 0.028));
      kit.txt(ctx, `${S.vessel}, V = ${c.n(V, 0)} ${L}`, VX + VW / 2, VY + VH - 18, { size: 12, color: D.mute });
      A.balance(ctx, VX + VW / 2, VY + VH + 12, c.n(m, 2), g, 200);
      kit.txt(ctx, S.bal, VX + VW / 2, VY + VH + 66, { size: 11, color: D.mute });
      // valve and tube to the gauge, probe to the thermometer
      kit.box(ctx, VX + VW / 2 - 8, VY - 24, 16, 18, D.metalDark, null, 2);
      ctx.strokeStyle = '#6f7580'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(VX + VW / 2, VY - 24); ctx.lineTo(VX + VW / 2, 50); ctx.lineTo(480, 50); ctx.stroke();
      kit.line(ctx, VX + VW - 20, VY + 150, 480, VY + 150, D.ink, 2);
      E.lcd(ctx, 590, 50, 220, `p = ${c.n(p(), 1)} ${kPa}`, { h: 40, size: 20, label: S.man });
      E.lcd(ctx, 590, VY + 150, 220, `t = ${c.n(tNow, 1)} °C`, { h: 40, size: 20, label: S.therm });
      kit.txt(ctx, `${GASES[gi][c.lang]}: M = ${c.n(M(), 2)} ${c.t('г/моль', 'g/mol')}`, 590, 140, { size: 14, weight: 600 });
      Q.infoCard(ctx, 470, 286, 240, [[c.t('зат мөлшері', 'amount'), 'ν = m/M'], [c.t('абсолют температура', 'absolute temperature'), 'T = t + 273'], [c.t('газ тұрақтысы', 'gas constant'), 'R = pV/(νT) = ?']], { gap: 22, size: 12, title: c.t('Есептеу', 'Work out') });
    });
    c.msg.say(c.t('Газды, көлемді, массаны және температураны таңдап, R есептеңіз.', 'Choose the gas, the volume, the mass and the temperature, and work out R.'));
  },
});
