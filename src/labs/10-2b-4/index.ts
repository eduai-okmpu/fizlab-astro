/** 10.2B-4 Isochoric process: a closed flask of air in a water bath; pressure against temperature, extrapolated to absolute zero. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as G from '../_lib/H-gas';
import { zoom } from '../_lib/QA-A';
import * as Q from '../_lib/QA-H';
import { ZERO_C, pressureAt, fit, zeroFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты көлемде газ қысымының абсолют температураға тура пропорционал екенін (Шарль заңын) тексеру және абсолют нөл температурасын бағалау.',
    equipment: ['Тығынмен жабылған колба', 'Манометр ($80…140$ кПа)', 'Су моншасы және электр плитасы', 'Мұз', 'Термометр'],
    theory: [
      'Газ массасы мен көлемі тұрақты болғанда өтетін процесс изохоралық деп аталады. Шарль заңы: $$p/T = "const"$$ немесе $p_1/p_2 = T_1/T_2$.',
      'Цельсий шкаласында қысым температураға сызықтық тәуелді: $p = p_0 (1 + α t)$, мұндағы $p_0$ — $0$ °C кездегі қысым, $α ≈ 1/273$ К⁻¹ — қысымның температуралық коэффициенті.',
      '$p(t)$ түзуін $p = 0$ болғанша жалғастырсақ, ол температура осін шамамен $-273$ °C нүктесінде қияды. Бұл — абсолют нөл, Кельвин шкаласының бастауы: $T = t + 273$.',
    ],
    steps: [
      'Колбадағы ауа $20$ °C температурада атмосфералық қысымда жабылған. Колба су моншасына толық батырылған.',
      'Су моншасының температурасын таңдаңыз ($0$ °C — мұзды су). Термометр мен манометр көрсетулері тұрақталғанша күтіңіз.',
      'Термометрден $t$, манометрден $p$ оқып, жазыңыз. Кестеде $T = t + 273$ және $p/T$ есептеледі.',
      'Кемінде $5$ температурада өлшеңіз. $p(t)$ графигіндегі түзуді $p = 0$ дейін жалғастырып, абсолют нөлді бағалаңыз.',
    ],
    questions: [
      'Кестедегі $p/T$ мәндері тұрақты ма?',
      'Графиктен абсолют нөл үшін қандай мән алдыңыз? Ол $-273$ °C-тан неге аздап өзгеше болуы мүмкін?',
      'Колбаны қыздырғанда оның көлемі аздап ұлғаяды. Бұл нәтижеге қалай әсер етеді?',
      'Неге газды абсолют нөлге дейін суыту мүмкін емес?',
    ],
  },
  en: {
    aim: 'To check that at constant volume the pressure of a gas is directly proportional to its absolute temperature (named in our textbook after Charles; many English books call it Gay-Lussac’s pressure law) and to estimate absolute zero.',
    equipment: ['A flask closed with a stopper', 'A pressure gauge ($80…140$ kPa)', 'A water bath and an electric hot plate', 'Ice', 'A thermometer'],
    theory: [
      'A change at constant mass and volume is called isochoric. The law: $$p/T = "const"$$ or $p_1/p_2 = T_1/T_2$.',
      'On the Celsius scale the pressure depends linearly on temperature: $p = p_0 (1 + α t)$, where $p_0$ is the pressure at $0$ °C and $α ≈ 1/273$ K⁻¹ is the pressure coefficient.',
      'If the line $p(t)$ is extended to $p = 0$, it meets the temperature axis at about $-273$ °C. This is absolute zero, the start of the kelvin scale: $T = t + 273$.',
    ],
    steps: [
      'The air in the flask was closed at $20$ °C and atmospheric pressure. The flask is fully under the water of the bath.',
      'Choose the bath temperature ($0$ °C is ice water). Wait for the thermometer and the gauge to settle.',
      'Read $t$ on the thermometer and $p$ on the gauge and enter them. The table works out $T = t + 273$ and $p/T$.',
      'Measure at $5$ or more temperatures. Extend the line on the graph of $p$ against $t$ to $p = 0$ and estimate absolute zero.',
    ],
    questions: [
      'Are the values of $p/T$ in the table the same?',
      'What value of absolute zero did you get from the graph? Why may it differ a little from $-273$ °C?',
      'The flask expands slightly when heated. How does this affect the result?',
      'Why is it impossible to cool a gas down to absolute zero?',
    ],
  },
};

const W = 900, H = 410, BX = 200, BOT = 350, SURF = 165, GX = 540, GY = 165, GR = 85, PMIN = 80, PMAX = 140;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Су моншасындағы жабық колба, манометр және термометр', bath: 'Су моншасының температурасы', t: 'Термометр көрсетуі t', p: 'Манометр көрсетуі p', need: 't және p мәндерін жазыңыз.', wait: 'Көрсетулер әлі тұрақталған жоқ — күтіңіз.', ok: 'Дұрыс оқылды!', bad: (t: string, p: string) => `Қате. t = ${t} °C, p = ${p} кПа.`, zero: (v: string) => `Графиктен абсолют нөл ≈ ${v} °C.`, zoomG: 'Манометр (ұлғайтқыш)', zoomT: 'Термометр (ұлғайтқыш)', gauge: 'Манометр', ice: 'мұз', col: { n: '№', t: 't, °C', p: 'p, кПа', T: 'T, К', pT: 'p/T, кПа/К', ch: 'Тексеру' }, chart: 'Қысымның температураға тәуелділігі', line: 'Түзу (экстраполяция)', abs: '−273 °C' },
      { scene: 'A closed flask in a water bath, a pressure gauge and a thermometer', bath: 'Water bath temperature', t: 'Thermometer reading t', p: 'Gauge reading p', need: 'Enter t and p.', wait: 'The readings have not settled yet: wait.', ok: 'Read correctly!', bad: (t: string, p: string) => `Wrong. t = ${t} °C, p = ${p} kPa.`, zero: (v: string) => `From the graph, absolute zero ≈ ${v} °C.`, zoomG: 'Gauge (magnified)', zoomT: 'Thermometer (magnified)', gauge: 'Pressure gauge', ice: 'ice', col: { n: 'No.', t: 't, °C', p: 'p, kPa', T: 'T, K', pT: 'p/T, kPa/K', ch: 'Check' }, chart: 'Pressure against temperature', line: 'Straight line (extrapolated)', abs: '−273 °C' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, kPa = c.t('кПа', 'kPa');
    let target = 20, Tw = 20, Tg = 20, shown = pressureAt(20);
    const bS = c.slider({ label: S.bath, unit: '°C', min: 0, max: 90, step: 10, value: target, onInput: (q) => { target = q; tE.clear(); pE.clear(); } });
    const tE = c.entry({ label: S.t, unit: '°C' });
    const pE = c.entry({ label: S.p, unit: kPa });
    type Row = { t: number; p: number; ok: boolean };
    const pts: [number, number][] = [];
    const recB = c.button(c.w.record, () => {
      const t = tE.read(), p = pE.read();
      if (t === null || p === null) { c.msg.say(S.need); return; }
      if (Math.abs(Tw - target) > 0.2 || Math.abs(Tg - Tw) > 0.2) { c.msg.say(S.wait); return; }
      const ok = Math.abs(t - Tw) <= 0.5 + 1e-9 + kit.slack(Tw) && Math.abs(p - pressureAt(Tg)) <= 0.5 + 1e-9 + kit.slack(pressureAt(Tg));
      table.add({ t, p, ok });
      pts.push([t, p]); dots.points.push([t, p]);
      const f = fit(pts);
      if (f && f.b > 0) {
        const z = zeroFrom(f);
        line.points = [[Math.max(-300, z), f.a + f.b * Math.max(-300, z)], [100, f.a + f.b * 100]];
        c.msg.say(`${ok ? S.ok : S.bad(c.n(Tw, 1), c.n(pressureAt(Tg), 1))} ${S.zero(c.n(z, 0))}`);
        c.result({ t_C: t, p_kPa: p, absolute_zero_C: z });
      } else { c.msg.say(ok ? S.ok : S.bad(c.n(Tw, 1), c.n(pressureAt(Tg), 1))); c.result({ t_C: t, p_kPa: p }); }
      chart.draw();
    }, 'pri');
    c.panel(c.group('', bS.el), c.group('', tE.el, pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.p, cell: (r) => c.n(r.p, 1) },
      { head: S.col.T, cell: (r) => c.n(r.t + ZERO_C, 1) },
      { head: S.col.pT, cell: (r) => c.n(r.p / (r.t + ZERO_C), 4) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 't, °C', yLabel: c.t('p, кПа', 'p, kPa'), x: [-300, 100], y: [0, 140], legend: true });
    chart.add({ name: S.abs, color: D.mute, points: [[-273.15, 0], [-273.15, 20]], dash: [3, 3] });
    const line = chart.add({ name: S.line, color: D.ac, points: [], dash: [6, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    const tho = () => ({ x: 268, top: 110, bottom: 320, t: Tw, min: -10, max: 110, minor: 1, major: 10 });

    c.view3d(() => ({ Tw, Tg, p: shown, target }));
    c.loop((dt) => {
      Tw = target + (Tw - target) * Math.exp(-dt / 3);
      Tg = Tw + (Tg - Tw) * Math.exp(-dt / 1.5);
      shown += (pressureAt(Tg) - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 30, BOT + 22, 420, 8, D.table, null, 0);
      A.hotplate(ctx, BX, BOT, 240, target > Tw + 0.3 || target >= 30, Tw);
      A.beaker(ctx, BX, BOT, 220, 230, BOT - SURF, A.waterColor(Tw));
      if (target <= 0 || Tw < 3) for (const [x, y] of [[110, SURF + 4], [140, SURF + 10], [235, SURF + 3], [270, SURF + 9]]) kit.box(ctx, x, y, 18, 14, 'rgba(255,255,255,0.85)', '#b8c6d6', 3);
      // the flask: bulb under water, neck, stopper and the tube to the gauge
      kit.circle(ctx, 190, 280, 58, 'rgba(250,252,255,0.75)', D.glass, 2);
      kit.box(ctx, 178, 128, 24, 98, 'rgba(250,252,255,0.75)', null, 0);
      kit.line(ctx, 178, 128, 178, 225, D.glass, 2); kit.line(ctx, 202, 128, 202, 225, D.glass, 2);
      kit.box(ctx, 174, 112, 32, 18, '#5b5f68', null, 3);
      ctx.strokeStyle = '#6f7580'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(190, 112); ctx.lineTo(190, 60); ctx.lineTo(GX, 60); ctx.lineTo(GX, GY - GR - 7); ctx.stroke();
      kit.txt(ctx, c.t('ауа', 'air'), 190, 280, { size: 12, color: D.mute });
      if (target <= 0 || Tw < 3) kit.txt(ctx, S.ice, 128, SURF - 12, { size: 11, color: D.mute });
      A.thermometer(ctx, tho());
      G.gauge(ctx, GX, GY, GR, shown, { min: PMIN, max: PMAX, minor: 1, major: 10, unit: kPa, lang: c.lang });
      kit.txt(ctx, S.gauge, GX, GY + GR + 24, { size: 12, weight: 600 });
      zoom(ctx, Q.gaugeSpotWide(GX, GY, GR, shown, PMIN, PMAX), [670, 40, 200, 130], () => G.gauge(ctx, GX, GY, GR, shown, { min: PMIN, max: PMAX, minor: 1, major: 10, unit: '', lang: c.lang }), S.zoomG);
      { const o = tho(), ty = A.thermoY(o, o.t); zoom(ctx, [o.x - 18, ty - 22, 64, 45], [670, 214, 200, 140], () => A.thermometer(ctx, { ...o, label: undefined }), S.zoomT); }
    });
    c.msg.say(c.t('Су моншасының температурасын таңдап, көрсетулер тұрақталғанда t пен p жазыңыз.', 'Choose the bath temperature and record t and p when the readings settle.'));
  },
});
