/** 8.3-1 Internal energy into mechanical energy: steam shoots a cork out; heated air lifts a loaded piston (Q = ΔU + A). */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as J from '../_lib/QA-J';
import { zoom } from '../_lib/QA-A';
import { energyBar } from '../_lib/QA-Q';
import { P0, AREA, CORK, gasPressure, moles, heightAt, gasWork, liftEnergy, deltaU, heatIn, steamPressure, corkSpeed } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ыстық бу мен газдың ішкі энергиясының механикалық энергияға айналуын бақылау және қыздырылған газдың жұмысын өлшеу.',
    equipment: ['Сынауық, тығын, су', 'Спирт шамы, штатив', 'Поршені бар цилиндр ($S = 10$ см²)', 'Жүктер ($0$–$5$ кг)', 'Электр плитка', 'Сызғыш, температура датчигі'],
    theory: [
      'Дененің ішкі энергиясы — оның бөлшектерінің қозғалыс және өзара әрекеттесу энергиясы. Газ ұлғайып, поршеньді немесе тығынды итергенде жұмыс жасайды, яғни ішкі энергия механикалық энергияға айналады. Бу машиналары мен іштен жанатын қозғалтқыштар осылай жұмыс істейді.',
      'Тұрақты қысымда ұлғайған газдың жұмысы: $$A = p · S · Δh$$ мұндағы $S$ — поршень ауданы, $Δh$ — поршеньнің көтерілу биіктігі. Жүкті поршень астындағы газдың қысымы: $p = p_0 + {m g}/S$.',
      'Термодинамиканың бірінші заңы: газға берілген жылу мөлшері оның ішкі энергиясын арттыруға және жұмыс жасауға жұмсалады: $$Q = ΔU + A$$ Жұмыстың бір бөлігі ғана жүкті көтеруге ($E_п = m g Δh$) жұмсалады, қалғаны атмосфераны ығыстыруға кетеді.',
    ],
    steps: [
      'Сынауықты қыздырыңыз. Су қайнап, бу қысымы артқанда не болатынын бақылаңыз. Тығынның энергиясы қайдан алынды?',
      'Поршеньге жүк қойыңыз. Цилиндрдің түбінен поршеньге дейінгі бастапқы биіктікті $h_0$ сызғыштан оқыңыз.',
      'Плитканы қосып, газды қыздырыңыз да, кез келген температурада өшіріңіз. Поршень биіктігін $h$ ұлғайтқыш арқылы оқып, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Газдың жұмысын $A$, жүктің энергиясын $E_п$ және жылу мөлшерін $Q$ салыстырыңыз. Басқа жүкпен қайталаңыз.',
    ],
    questions: [
      'Тығын ұшып шыққанда будың ішкі энергиясы қалай өзгерді? Сынауық аузында неге тұман пайда болды?',
      'Газ қыздырылғанда поршень неге көтерілді? Газдың жұмысы немен анықталады?',
      'Газға берілген жылудың қандай бөлігі жұмысқа, қандай бөлігі ішкі энергияға жұмсалды?',
      'Неге газдың жұмысы жүктің потенциалдық энергиясының өсімінен үлкен?',
    ],
  },
  en: {
    aim: 'To watch the internal energy of hot steam and gas turn into mechanical energy, and to measure the work done by a heated gas.',
    equipment: ['A test tube, a cork, water', 'A spirit lamp, a stand', 'A cylinder with a piston ($S = 10$ cm²)', 'Loads ($0$–$5$ kg)', 'An electric hot plate', 'A ruler, a temperature sensor'],
    theory: [
      'The internal energy of a body is the energy of the motion and interaction of its particles. When a gas expands and pushes a piston or a cork, it does work: internal energy turns into mechanical energy. Steam engines and internal combustion engines work this way.',
      'The work of a gas expanding at constant pressure is $$A = p · S · Δh$$ where $S$ is the area of the piston and $Δh$ the height it rises. The pressure of the gas under a loaded piston is $p = p_0 + {m g}/S$.',
      'The first law of thermodynamics: the heat given to a gas goes into raising its internal energy and into doing work: $$Q = ΔU + A$$ Only part of the work lifts the load ($E_p = m g Δh$); the rest pushes back the atmosphere.',
    ],
    steps: [
      'Heat the test tube. Watch what happens when the water boils and the steam pressure grows. Where did the energy of the cork come from?',
      'Put a load on the piston. Read the starting height $h_0$ from the bottom of the cylinder to the piston on the ruler.',
      'Switch on the hot plate, heat the gas and switch it off at any temperature. Read the height of the piston $h$ through the magnifier and type it in.',
      'Press "Record in the table". Compare the work of the gas $A$, the energy of the load $E_p$ and the heat $Q$. Repeat with another load.',
    ],
    questions: [
      'How did the internal energy of the steam change when the cork flew out? Why did mist appear at the mouth of the tube?',
      'Why did the piston rise when the gas was heated? What does the work of the gas depend on?',
      'What part of the heat given to the gas went into work, and what part into internal energy?',
      'Why is the work of the gas larger than the gain in potential energy of the load?',
    ],
  },
};

const W = 900, H = 480, FLOOR = 452, T0 = 20, H0 = 0.1, PXCM = 22, CX = 500, CB = 420, CW = 70, LOADS = [0, 1, 2, 5];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тығынмен жабылған сынауық спирт шамының үстінде; жүкті поршені бар цилиндр, сызғыш, ұлғайтқыш және энергия бағандары', tube: 'Сынауықты қыздыру', again: 'Қайта', load: 'Поршеньдегі жүк', kg: 'кг', heat: 'Газды қыздыру', off: 'Плитканы өшіру', reading: 'Поршень биіктігі h', cm: 'см', zoom: 'Ұлғайтқыш', zoomR: 'Ұлғайтқыш: сызғыш', p1: '1. Бу тығынды атқылайды', p2: '2. Қыздырылған газ жүкті көтереді', eTitle: 'Газдың энергия балансы', ready: 'Сынауықты қыздырып көріңіз, сосын поршень астындағы газды қыздырыңыз.', pop: (v: string) => `Тығын ${v} м/с жылдамдықпен ұшты: будың ішкі энергиясы тығынның кинетикалық энергиясына айналды.`, stopFirst: 'Алдымен плитканы өшіріңіз, поршень тоқтасын.', need: 'Поршень биіктігін енгізіңіз.', ok: 'Дұрыс оқылды.', bad: (v: string) => `Қате оқылды: h = ${v} см.`, kPa: 'кПа', J: 'Дж', Ek: 'Тығынның энергиясы', gas: 'газ', col: { n: '№', m: 'm, кг', t: 't, °C', h: 'h, см', dh: 'Δh, см', A: 'A, Дж', E: 'Eп, Дж', U: 'ΔU, Дж', Q: 'Q, Дж', ch: 'Тексеру' }, chart: 'Газдың жұмысы мен жылу мөлшерінің температура өзгерісіне тәуелділігі', bars: { Q: 'Q жылу', U: 'ΔU', A: 'A жұмыс', E: 'Eп жүк' } },
      { scene: 'A corked test tube over a spirit lamp; a cylinder with a loaded piston, a ruler, a magnifier and energy bars', tube: 'Heat the test tube', again: 'Again', load: 'Load on the piston', kg: 'kg', heat: 'Heat the gas', off: 'Switch the plate off', reading: 'Height of the piston h', cm: 'cm', zoom: 'Magnifier', zoomR: 'Magnifier: ruler', p1: '1. Steam shoots out a cork', p2: '2. Heated gas lifts a load', eTitle: 'Energy balance of the gas', ready: 'Try heating the test tube, then heat the gas under the piston.', pop: (v: string) => `The cork flew out at ${v} m/s: the internal energy of the steam turned into kinetic energy of the cork.`, stopFirst: 'Switch the plate off first and let the piston stop.', need: 'Type in the height of the piston.', ok: 'Read correctly.', bad: (v: string) => `Misread: h = ${v} cm.`, kPa: 'kPa', J: 'J', Ek: 'Energy of the cork', gas: 'gas', col: { n: 'No.', m: 'm, kg', t: 't, °C', h: 'h, cm', dh: 'Δh, cm', A: 'A, J', E: 'Ep, J', U: 'ΔU, J', Q: 'Q, J', ch: 'Check' }, chart: 'Work of the gas and heat against the change of temperature', bars: { Q: 'Q heat', U: 'ΔU', A: 'A work', E: 'Ep load' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    // the cork demonstration
    let lamp = false, tw = 20, popped = -1, v = 0;
    // the piston
    let m = 1, on = false, t = T0, hShow = H0;
    const p = () => gasPressure(m), n = () => moles(p(), AREA * H0, T0 + 273.15), h = () => heightAt(H0, T0 + 273.15, t + 273.15);
    const tubeB = c.button(S.tube, () => { lamp = true; });
    const againB = c.button(S.again, () => { lamp = false; tw = 20; popped = -1; v = 0; }, 'ghost');
    const lSel = c.select<string>({ label: S.load, options: LOADS.map((k) => ({ value: String(k), text: `${k} ${S.kg}` })), value: '1', onChange: (x) => { m = Number(x); t = T0; hShow = H0; on = false; heatB.textContent = S.heat; } });
    const heatB = c.button(S.heat, () => { on = !on; heatB.textContent = on ? S.off : S.heat; });
    const eH = c.entry({ label: S.reading, unit: S.cm });
    type Row = { m: number; t: number; h: number; ok: boolean };
    const work = (r: Row) => { const dh = (r.h - H0 * 100) / 100, dT = r.t - T0, nn = moles(gasPressure(r.m), AREA * H0, T0 + 273.15); return { dh, A: gasWork(gasPressure(r.m), dh), E: liftEnergy(r.m, dh), U: deltaU(nn, dT), Q: heatIn(nn, dT) }; };
    const recB = c.button(c.w.record, () => {
      if (on || Math.abs(hShow - h()) > 1e-4) { c.msg.say(S.stopFirst); return; }
      const a = eH.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, h() * 100, 0.1), row = { m, t: Math.round(t), h: a, ok }, w = work(row);
      table.add(row);
      ptsA.points.push([row.t - T0, w.A]); ptsQ.points.push([row.t - T0, w.Q]);
      for (const s of [ptsA, ptsQ]) s.points.sort((x, y) => x[0] - y[0]);
      chart.draw(); eH.clear();
      c.msg.say(ok ? S.ok : S.bad(c.n(h() * 100, 2)));
      c.result({ m_kg: m, t_C: row.t, h_cm: a, A_J: w.A, Q_J: w.Q, ok: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', c.acts(tubeB, againB)), c.group('', lSel.el, c.acts(heatB)), c.group('', eH.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.h, cell: (r) => c.n(r.h, 2) },
      { head: S.col.dh, cell: (r) => c.n(work(r).dh * 100, 2) },
      { head: S.col.A, cell: (r) => c.n(work(r).A, 2) },
      { head: S.col.E, cell: (r) => c.n(work(r).E, 2) },
      { head: S.col.U, cell: (r) => c.n(work(r).U, 2) },
      { head: S.col.Q, cell: (r) => c.n(work(r).Q, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'Δt, °C', yLabel: c.t('Энергия, Дж', 'Energy, J'), x: [0, 100], y: [0, 20], autoY: true, legend: true });
    const ptsA = chart.add({ name: 'A', color: D.ac, points: [], dots: true }), ptsQ = chart.add({ name: 'Q', color: D.red, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ m, on, t, h: hShow, lamp, tw, popped }));
    c.loop((dt, T) => {
      // cork: water heats, then closed steam builds pressure until the cork gives way
      if (lamp && popped < 0) {
        tw = Math.min(110, tw + dt * (tw < 100 ? 12 : 1.5));
        if (steamPressure(tw) - P0 >= CORK.hold) { popped = T; v = corkSpeed(steamPressure(tw) - P0); c.msg.say(S.pop(c.n(v, 1))); }
      }
      if (popped >= 0) tw = Math.max(100, tw - dt * 4);
      // piston: heat at 4 °C/s up to 120 °C, cool slowly when off
      if (on) t = Math.min(120, t + dt * 4);
      hShow += (h() - hShow) * Math.min(1, dt * 6); if (Math.abs(h() - hShow) < 1e-4) hShow = h();
      st.begin();
      J.panel(ctx, 8, 8, 300, FLOOR - 12, S.p1);
      J.panel(ctx, 318, 8, 574, FLOOR - 12, S.p2);
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // stand, tube, lamp
      kit.box(ctx, 30, FLOOR - 8, 200, 8, D.metalDark, null, 2); kit.line(ctx, 50, FLOOR - 8, 50, 120, D.metalDark, 5);
      kit.line(ctx, 50, 200, 140, 200, D.metalDark, 4); kit.box(ctx, 132, 190, 36, 20, D.metal, D.metalDark, 3);
      const tx = 150, ttop = 130, tbot = 340;
      ctx.fillStyle = A.waterColor(tw, 0.7); ctx.fillRect(tx - 14, tbot - 70, 28, 70);
      A.bubbles(ctx, tx - 12, tx + 12, tbot - 68, tbot - 4, T, lamp && tw >= 100 ? 0.8 : 0);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - 16, ttop); ctx.lineTo(tx - 16, tbot - 16); ctx.arc(tx, tbot - 16, 16, Math.PI, 0, true); ctx.lineTo(tx + 16, ttop); ctx.stroke();
      A.spiritLamp(ctx, tx, FLOOR, lamp, T);
      let cx = tx, cy = ttop - 6;
      if (popped >= 0) {
        const s = Math.min(1, (T - popped) / 1.6);
        cx = tx + 100 * s; cy = ttop - 6 - 626 * s + 942 * s * s;
        const fog = Math.max(0, 1 - (T - popped) / 3);
        if (fog > 0) for (let i = 0; i < 6; i++) kit.circle(ctx, tx + 12 * Math.sin(i * 2.1), ttop - 14 - i * 9 * (1 - fog * 0.5), 9 + i * 2, `rgba(225,230,238,${0.7 * fog})`, null);
      }
      kit.box(ctx, cx - 11, cy - 10, 22, 22, '#b48a5a', D.woodDark, 3);
      kit.txt(ctx, `t = ${c.n(tw, 0)} °C`, 190, 260, { size: 13, align: 'left' });
      kit.txt(ctx, `p = ${c.n((popped >= 0 ? P0 : Math.max(P0, steamPressure(tw))) / 1000, 0)} ${S.kPa}`, 190, 282, { size: 13, align: 'left' });
      if (popped >= 0) { kit.txt(ctx, `${S.Ek}:`, 190, 308, { size: 12, align: 'left', color: D.orange }); kit.txt(ctx, `${c.n(0.5 * CORK.m * v * v, 2)} ${S.J}`, 190, 326, { size: 12, weight: 600, align: 'left', color: D.orange }); }
      // cylinder with the gas, piston and load
      A.hotplate(ctx, CX, CB + 4, 130, on, T);
      const gy = CB - hShow * 100 * PXCM;
      ctx.fillStyle = A.waterColor(t, 0.25); ctx.fillRect(CX - CW / 2, gy, CW, CB - gy);
      kit.txt(ctx, S.gas, CX, CB - 30, { size: 12, color: D.mute });
      kit.box(ctx, CX - CW / 2, gy - 14, CW, 14, D.metal, D.metalDark, 2);
      kit.line(ctx, CX, gy - 14, CX, gy - 22, D.metalDark, 4);
      if (m > 0) kit.box(ctx, CX - 24, gy - 22 - 10 - 4 * m, 48, 10 + 4 * m, '#b9bec7', D.line, 3);
      if (m > 0) kit.txt(ctx, `${m} ${S.kg}`, CX, gy - 27 - 2 * m, { size: 11, weight: 600 });
      ctx.strokeStyle = D.glass; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(CX - CW / 2 - 2, CB - 15 * PXCM); ctx.lineTo(CX - CW / 2 - 2, CB + 2); ctx.lineTo(CX + CW / 2 + 2, CB + 2); ctx.lineTo(CX + CW / 2 + 2, CB - 15 * PXCM); ctx.stroke();
      kit.box(ctx, CX - CW / 2 - 40, CB - 15 * PXCM - 8, 30, 15 * PXCM + 16, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: CX - CW / 2 - 10, y: CB, from: 0, to: 15, px: PXCM, minor: 0.1, major: 1, vertical: true, side: -1, tick: 12, size: 10 });
      kit.txt(ctx, S.cm, CX - CW / 2 - 25, CB - 15 * PXCM - 18, { size: 11, color: D.mute });
      kit.line(ctx, CX - CW / 2 - 10, gy, CX - CW / 2, gy, D.red, 1);
      zoom(ctx, [CX - CW / 2 - 44, gy - 24, 80, 48], [640, 44, 240, 144], () => {
        kit.box(ctx, CX - CW / 2 - 40, gy - 40, 30, 80, '#f3e3b9', null, 0);
        kit.scale(ctx, { x: CX - CW / 2 - 10, y: CB, from: 0, to: 15, px: PXCM, minor: 0.1, major: 1, vertical: true, side: -1, tick: 12, size: 10 });
        ctx.fillStyle = A.waterColor(t, 0.25); ctx.fillRect(CX - CW / 2, gy, CW, 40);
        kit.box(ctx, CX - CW / 2, gy - 14, CW, 14, D.metal, D.metalDark, 2);
      }, S.zoomR);
      kit.txt(ctx, `t = ${c.n(t, 0)} °C`, CX + CW / 2 + 16, CB - 60, { size: 14, weight: 600, align: 'left', bg: '#22303a', color: '#7ef2a8' });
      kit.txt(ctx, `p = ${c.n(p() / 1000, 1)} ${S.kPa}`, CX + CW / 2 + 16, CB - 30, { size: 12, align: 'left' });
      // energy bars Q = ΔU + A, A ⊃ Ep
      const dh = h() - H0, dT = t - T0, bars: [string, number, string][] = [[S.bars.Q, heatIn(n(), dT), D.red], [S.bars.U, deltaU(n(), dT), D.orange], [S.bars.A, gasWork(p(), dh), D.ac], [S.bars.E, liftEnergy(m, dh), D.green]];
      kit.txt(ctx, S.eTitle, 640, 222, { size: 11, color: D.mute, align: 'left' });
      bars.forEach(([lab, val, col], i) => energyBar(ctx, 640, 248 + i * 34, 112, lab, val, 20, `${c.n(val, 2)} ${S.J}`, col, 70));
      kit.txt(ctx, 'Q = ΔU + A', 640, 248 + 4 * 34, { size: 12, weight: 600, align: 'left', color: D.ink });
    });
    c.msg.say(S.ready);
  },
});
