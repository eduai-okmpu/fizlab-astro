/** 8.2-7 Boiling point and pressure: water under a bell jar boils where its saturated vapour pressure equals the pressure above it. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark } from '../_lib/QA-P';
import { satPressure, boilingPoint, PLACES, P_NORMAL } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Судың қайнау температурасының оның бетіндегі қысымға тәуелділігін зерттеу.',
    equipment: ['Вакуумдық тарелка және шыны қалпақ', 'Насос (сорғыш және сығымдағыш)', 'Манометр', 'Су құйылған колба', 'Электр плитка', 'Термометр'],
    theory: [
      'Сұйықтың бетінен ғана емес, бүкіл көлемінен булану — қайнау. Сұйықтың ішіндегі бу көпіршігі өсуі үшін ондағы қаныққан будың қысымы $p_0$ сұйық бетіндегі сыртқы қысымнан $p$ кем болмауы керек. Сондықтан сұйық $$p_0(t_қ) = p$$ болатын $t_қ$ температурада қайнайды.',
      'Қаныққан будың қысымы температура артқанда өте тез өседі: $20$ °C-та $2,3$ кПа, $60$ °C-та $19,9$ кПа, $100$ °C-та $101,3$ кПа. Сондықтан қалыпты атмосфералық қысымда ($101,3$ кПа) су $100$ °C-та қайнайды.',
      'Таулы жерде ауа қысымы аз, су төмен температурада қайнайды: Алматыда шамамен $97$ °C, Эверест шыңында $73$ °C. Қысымды қазанда қысым шамамен $200$ кПа, су $120$ °C-та қайнайды, сондықтан тамақ тезірек піседі. Қайнап жатқан судың температурасы қысым өзгермейінше тұрақты болады.',
    ],
    steps: [
      'Қысымды ($101$ кПа) орнатып, «Қыздыру» батырмасын басыңыз. Су қайнағанша күтіңіз.',
      'Су қайнап, термометр көрсетуі тұрақталғанда, оны ұлғайтқыш арқылы оқып, енгізіңіз. «Кестеге жазу» батырмасын басыңыз.',
      'Насоспен қалпақ астындағы қысымды азайтыңыз немесе орынды таңдаңыз. Су қайтадан қайнағанда температураны жазыңыз.',
      'Кемінде $6$ түрлі қысымда өлшеңіз. Графиктегі нүктелерді қаныққан бу қисығымен салыстырыңыз.',
    ],
    questions: [
      'Қысым азайғанда судың қайнау температурасы қалай өзгерді? Неге?',
      'Неге қайнап жатқан судың температурасы қыздыруды жалғастырса да өзгермейді?',
      'Қай жерде жұмыртқаны пісіру ұзаққа созылады: Алматыда ма, әлде теңіз жағалауында ма? Неге?',
      'Қысымды қазанда тамақ неге тезірек піседі?',
    ],
  },
  en: {
    aim: 'To find out how the boiling point of water depends on the pressure above it.',
    equipment: ['A vacuum plate and a glass bell jar', 'A pump (vacuum and compressor)', 'A pressure gauge', 'A flask of water', 'An electric hot plate', 'A thermometer'],
    theory: [
      'Boiling is evaporation from the whole volume of a liquid, not just from its surface. A vapour bubble inside the liquid can grow only if the pressure of saturated vapour in it $p_0$ is not less than the outside pressure $p$ on the liquid. So a liquid boils at the temperature $t_b$ where $$p_0(t_b) = p$$',
      'The pressure of saturated vapour grows very fast with temperature: $2.3$ kPa at $20$ °C, $19.9$ kPa at $60$ °C, $101.3$ kPa at $100$ °C. That is why water boils at $100$ °C at normal atmospheric pressure ($101.3$ kPa).',
      'In the mountains the air pressure is lower and water boils at a lower temperature: about $97$ °C in Almaty and $73$ °C on top of Everest. In a pressure cooker the pressure is about $200$ kPa and water boils at $120$ °C, so food cooks faster. Boiling water keeps a constant temperature as long as the pressure does not change.',
    ],
    steps: [
      'Set the pressure ($101$ kPa) and press "Heat". Wait until the water boils.',
      'When the water boils and the thermometer is steady, read it through the magnifier, type it in and press "Record in the table".',
      'Lower the pressure under the bell jar with the pump, or choose a place. When the water boils again, record its temperature.',
      'Measure at no fewer than $6$ different pressures. Compare your points on the graph with the saturated vapour curve.',
    ],
    questions: [
      'How did the boiling point of water change when the pressure was lowered? Why?',
      'Why does the temperature of boiling water not change even though it is still being heated?',
      'Where does it take longer to boil an egg: in Almaty or at the seaside? Why?',
      'Why does food cook faster in a pressure cooker?',
    ],
  },
};

const W = 900, H = 470, BASE = 420, TH = { min: 0, max: 130, minor: 1, major: 10 };
const GX = 470, GY = 345, GR = 62, PMAX = 250;
const PX = 600, PY = 400, PW = 270, PH = 340, tX = (t: number) => PX + (t / 130) * PW, pY = (p: number) => PY - (p / PMAX) * PH;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Шыны қалпақ астындағы плиткадағы су колбасы, термометр, манометр және қаныққан бу қысымының қисығы', place: 'Орын', custom: 'өз мәнім', p: 'Қалпақ астындағы қысым p', heat: 'Қыздыру', off: 'Плитканы өшіру', reading: 'Қайнау температурасы tқ', zoom: 'Ұлғайтқыш', ready: 'Қысымды орнатып, суды қыздырыңыз.', boil: 'Су қайнап жатыр! Термометрді оқып, кестеге жазыңыз.', notYet: 'Су әлі қайнаған жоқ. Күтіңіз.', need: 'Термометр көрсетуін енгізіңіз.', ok: 'Дұрыс оқылды.', bad: (v: string) => `Қате оқылды: tқ = ${v} °C.`, pump: 'насосқа', kPa: 'кПа', boiling: 'қайнау', liquid: 'сұйық су', vapour: 'бу', curve: 'Қаныққан бу қысымы p₀(t)', col: { n: '№', p: 'p, кПа', t: 'tқ, °C', p0: 'p₀(tқ), кПа', ch: 'Тексеру' }, chart: 'Судың қайнау температурасының қысымға тәуелділігі', ref: 'p₀(t) = p қисығы', meas: 'өлшеулер' },
      { scene: 'A flask of water on a hot plate under a glass bell jar, a thermometer, a pressure gauge and the saturated vapour pressure curve', place: 'Place', custom: 'my own value', p: 'Pressure under the jar p', heat: 'Heat', off: 'Switch the plate off', reading: 'Boiling point tb', zoom: 'Magnifier', ready: 'Set the pressure and heat the water.', boil: 'The water is boiling! Read the thermometer and record it.', notYet: 'The water is not boiling yet. Wait.', need: 'Type in the thermometer reading.', ok: 'Read correctly.', bad: (v: string) => `Misread: tb = ${v} °C.`, pump: 'to pump', kPa: 'kPa', boiling: 'boiling', liquid: 'liquid water', vapour: 'vapour', curve: 'Saturated vapour pressure p₀(t)', col: { n: 'No.', p: 'p, kPa', t: 'tb, °C', p0: 'p₀(tb), kPa', ch: 'Check' }, chart: 'Boiling point of water against pressure', ref: 'curve p₀(t) = p', meas: 'measurements' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let p = 101, on = false, T = 20, Tth = 20, fizz = 0, boilSaid = false;
    const tb = () => boilingPoint(p), boiling = () => fizz > 0.3;
    const plSel = c.select<string>({ label: S.place, options: [{ value: 'x', text: S.custom }, ...PLACES.map((q) => ({ value: q.id, text: q[c.lang] }))], value: 'x', onChange: (v) => { const q = PLACES.find((r) => r.id === v); if (q) pS.set(Math.round(q.p)); } });
    const pS = c.slider({ label: S.p, unit: S.kPa, min: 20, max: 210, step: 1, value: p, onInput: (v) => { p = v; } });
    const heatB = c.button(S.heat, () => { on = !on; heatB.textContent = on ? S.off : S.heat; c.msg.say(on ? S.notYet : S.ready); });
    const resB = c.button(c.w.reset, () => { T = Tth = 20; fizz = 0; on = false; heatB.textContent = S.heat; eT.clear(); c.msg.say(S.ready); }, 'ghost');
    const eT = c.entry({ label: S.reading, unit: '°C' });
    type Row = { p: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!boiling() || Math.abs(T - tb()) > 0.05) { c.msg.say(S.notYet); return; }
      const a = eT.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = withinHalf(a, tb(), TH.minor);
      table.add({ p, t: a, ok });
      meas.points.push([p, a]); meas.points.sort((u, v) => u[0] - v[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tb(), 1)));
      c.result({ p_kPa: p, tb_C: a, ok: ok ? 1 : 0 });
      eT.clear();
    }, 'pri');
    c.panel(c.group('', plSel.el, pS.el, c.acts(heatB, resB)), c.group('', eT.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => c.n(r.p, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.p0, cell: (r) => c.n(satPressure(r.t), 1) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('p, кПа', 'p, kPa'), yLabel: c.t('tқ, °C', 'tb, °C'), x: [0, 220], y: [50, 130], legend: true });
    const ref: [number, number][] = [];
    for (let q = 15; q <= 220; q += 5) ref.push([q, boilingPoint(q)]);
    chart.add({ name: S.ref, color: D.mute, points: ref, dash: [5, 4] });
    const meas = chart.add({ name: S.meas, color: D.red, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ p, on, T, tb: tb(), fizz, boil: boiling() }));
    c.loop((dt, time) => {
      const tB = tb(), loss = 0.02 * (T - 20);
      if (T > tB + 0.01) { T += (tB - T) * Math.min(1, dt * 1.5); fizz = Math.min(1, fizz + dt * 3); }
      else if (on && T >= tB - 0.02) { T = tB; fizz = Math.min(1, fizz + dt * 2); }
      else { T = Math.min(tB, T + ((on ? 10 : 0) - loss) * dt); fizz = Math.max(0, fizz - dt * 1.5); }
      Tth += (T - Tth) * Math.min(1, dt * 4);
      st.begin();
      kit.box(ctx, 0, BASE + 20, W, 6, D.table, null, 0);
      // vacuum plate, bell jar, pipe to the pump
      kit.box(ctx, 50, BASE, 300, 20, D.metal, D.metalDark, 3);
      ctx.fillStyle = `rgba(214,230,246,${0.15 + 0.25 * Math.min(1, p / 200)})`;
      ctx.beginPath(); ctx.moveTo(70, BASE); ctx.lineTo(70, 150); ctx.arc(200, 150, 130, Math.PI, 0); ctx.lineTo(330, BASE); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.stroke();
      kit.box(ctx, 190, 12, 20, 10, D.metal, D.metalDark, 3);
      kit.box(ctx, 350, BASE + 5, 60, 9, D.metalDark, null, 2);
      kit.line(ctx, GX, BASE + 9, 410, BASE + 9, D.metalDark, 9);
      kit.line(ctx, GX, BASE + 9, GX, GY + GR, D.metalDark, 6);
      kit.txt(ctx, `→ ${S.pump}`, GX + 14, BASE + 9, { size: 12, color: D.mute, align: 'left' });
      // hot plate, flask of water, thermometer
      A.hotplate(ctx, 200, BASE - 22, 160, on, time);
      const top = A.beaker(ctx, 200, BASE - 22, 120, 130, 90, A.waterColor(T, 0.6));
      A.bubbles(ctx, 148, 252, BASE - 108, BASE - 26, time, fizz);
      A.steam(ctx, 200, top + 30, time, fizz * 0.8, 70);
      const tho = { x: 225, top: 70, bottom: 320, t: Tth, ...TH };
      A.thermometer(ctx, tho);
      thermoLoupe(ctx, [380, 40, 170, 160], { t: Tth, minor: TH.minor, major: TH.major, every: 5, span: 14, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: TH.min, max: TH.max, spot: thermoSpot(tho) });
      // pressure gauge
      kit.circle(ctx, GX, GY, GR + 6, '#d0d4db', D.metalDark, 2); kit.circle(ctx, GX, GY, GR, '#fff', D.line, 1.4);
      const ang = (v: number) => Math.PI * (0.75 + 1.5 * (v / PMAX));
      for (let v = 0; v <= PMAX; v += 10) {
        const a = ang(v), maj = v % 50 === 0, r1 = maj ? GR - 10 : GR - 5;
        kit.line(ctx, GX + r1 * Math.cos(a), GY + r1 * Math.sin(a), GX + (GR - 1) * Math.cos(a), GY + (GR - 1) * Math.sin(a), D.ink, maj ? 1.6 : 0.8);
        if (maj) kit.txt(ctx, String(v), GX + (GR - 20) * Math.cos(a), GY + (GR - 20) * Math.sin(a), { size: 10 });
      }
      kit.line(ctx, GX, GY, GX + (GR - 8) * Math.cos(ang(p)), GY + (GR - 8) * Math.sin(ang(p)), D.red, 2.2);
      kit.circle(ctx, GX, GY, 4, D.red, null);
      kit.txt(ctx, S.kPa, GX, GY + 26, { size: 11, color: D.mute });
      kit.txt(ctx, `p = ${c.n(p, 0)} ${S.kPa}`, GX, GY - GR - 22, { size: 14, weight: 600 });
      // the saturated vapour pressure curve with the state of the water
      ctx.fillStyle = 'rgba(126,186,236,0.18)'; ctx.beginPath(); ctx.moveTo(PX, PY - PH);
      for (let t = 0; t <= 130; t += 2) ctx.lineTo(tX(t), Math.max(PY - PH, pY(satPressure(t))));
      ctx.lineTo(tX(130), PY - PH); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.ac; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let t = 0; t <= 130; t += 1) { const y = pY(satPressure(t)); if (y < PY - PH) break; t ? ctx.lineTo(tX(t), y) : ctx.moveTo(tX(t), y); }
      ctx.stroke();
      kit.line(ctx, PX, PY, PX + PW, PY, D.line, 1.2); kit.line(ctx, PX, PY, PX, PY - PH, D.line, 1.2);
      kit.scale(ctx, { x: PX, y: PY, from: 0, to: 130, px: PW / 130, minor: 10, major: 20, side: -1, tick: 6, size: 10 });
      kit.scale(ctx, { x: PX, y: PY, from: 0, to: PMAX, px: PH / PMAX, minor: 10, major: 50, vertical: true, side: -1, tick: 6, size: 10 });
      kit.txt(ctx, 't, °C', PX + PW, PY + 30, { size: 11, color: D.mute, align: 'right' });
      kit.txt(ctx, `p, ${S.kPa}`, PX - 6, PY - PH - 12, { size: 11, color: D.mute, align: 'right' });
      kit.txt(ctx, S.curve, PX + 8, PY - PH - 12, { size: 12, weight: 600, color: D.ac, align: 'left' });
      kit.txt(ctx, S.liquid, tX(25), pY(150), { size: 12, color: D.mute });
      kit.txt(ctx, S.vapour, tX(118), pY(40), { size: 12, color: D.mute });
      kit.line(ctx, PX, pY(P_NORMAL), tX(100), pY(P_NORMAL), D.mute, 1, [3, 3]);
      kit.line(ctx, PX, pY(p), PX + PW, pY(p), D.red, 1, [5, 4]);
      kit.circle(ctx, tX(T), pY(p), 6, boiling() ? D.orange : D.red, '#fff', 1.5);
      if (boiling()) kit.txt(ctx, S.boiling, tX(T) - 10, pY(p) - 16, { size: 12, weight: 600, color: D.orange, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      if (boiling() && Math.abs(T - tB) < 0.05 && fizz > 0.99 && !boilSaid) { boilSaid = true; c.msg.say(S.boil); }
      if (!boiling()) boilSaid = false;
    });
    c.msg.say(S.ready);
  },
});
