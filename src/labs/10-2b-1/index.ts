/** 10.2B-1 Isoprocesses: a fixed amount of gas under a piston is taken through isothermal, isobaric and isochoric changes. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { zoom } from '../_lib/QA-A';
import { P0, V0, T0, state, combined, type Process } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Массасы тұрақты газдың изотермиялық, изобаралық және изохоралық процестерін зерттеу және $pV/T$ шамасының тұрақты болатынын тексеру.',
    equipment: ['Поршеньді цилиндрдегі газ', 'Манометр ($0…250$ кПа)', 'Цилиндрдегі көлем шкаласы ($0…2,5$ л)', 'Термостат және термометр', 'Поршеньге қойылатын жүктер, бекіткіш'],
    theory: [
      'Газдың үш параметрінің ($p$, $V$, $T$) біреуі тұрақты болып өтетін процестер изопроцестер деп аталады.',
      'Изотермиялық процесс ($T = "const"$) — Бойль–Мариотт заңы: $pV = "const"$. Изобаралық процесс ($p = "const"$) — Гей-Люссак заңы: $V/T = "const"$. Изохоралық процесс ($V = "const"$) — Шарль заңы: $p/T = "const"$.',
      'Үш заң да біріккен газ заңынан шығады: $$(pV)/T = "const"$$',
      '$p$–$V$ диаграммасында изотерма — гипербола, изобара — $V$ осіне параллель түзу, изохора — $p$ осіне параллель түзу.',
    ],
    steps: [
      'Процесті таңдаңыз. Газ бастапқы күйге оралады: $p_0 = 100$ кПа, $V_0 = 1$ л, $T_0 = 300$ К.',
      'Изотермиялық процесте поршеньді жылжытып көлемді өзгертіңіз, манометрден $p$ оқыңыз.',
      'Изобаралық процесте термостат температурасын өзгертіңіз (поршень еркін, үстінде жүк), шкаладан $V$ оқыңыз. Изохоралық процесте поршень бекітілген, манометрден $p$ оқыңыз.',
      'Термометр көрсетуі тұрақталғанда өлшеуді жазыңыз. Әр процесс үшін $4–5$ өлшеу жасап, кестедегі $pV/T$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'Үш процестің барлығында $pV/T$ шамасы бірдей болды ма? Неге?',
      'Изотермиялық процесте газ көлемін $2$ есе кішірейткенде қысым қалай өзгерді?',
      'Изобаралық процесте газ температурасы $300$ К-нен $600$ К-ге дейін артса, көлемі қалай өзгереді?',
      '$p$–$V$ диаграммасындағы үш сызықтың пішінін түсіндіріңіз.',
    ],
  },
  en: {
    aim: 'To study isothermal, isobaric and isochoric changes of a fixed mass of gas and to check that $pV/T$ stays the same.',
    equipment: ['Gas in a cylinder with a piston', 'A pressure gauge ($0…250$ kPa)', 'A volume scale on the cylinder ($0…2.5$ L)', 'A thermostat and a thermometer', 'Weights for the piston and a clamp'],
    theory: [
      'Changes of state in which one of the three quantities ($p$, $V$, $T$) stays constant are called isoprocesses.',
      'Isothermal ($T = "const"$), Boyle’s law: $pV = "const"$. Isobaric ($p = "const"$): $V/T = "const"$; our textbook names this law after Gay-Lussac (many English books call it Charles’s law). Isochoric ($V = "const"$): $p/T = "const"$; our textbook names it after Charles (in many English books, Gay-Lussac’s pressure law).',
      'All three laws follow from the combined gas law: $$(pV)/T = "const"$$',
      'On a $p$–$V$ diagram an isotherm is a hyperbola, an isobar is a line parallel to the $V$ axis and an isochore is a line parallel to the $p$ axis.',
    ],
    steps: [
      'Choose a process. The gas goes back to the starting state: $p_0 = 100$ kPa, $V_0 = 1$ L, $T_0 = 300$ K.',
      'In the isothermal process move the piston to change the volume and read $p$ on the gauge.',
      'In the isobaric process change the thermostat temperature (the piston is free, with a weight on it) and read $V$ on the scale. In the isochoric process the piston is clamped; read $p$ on the gauge.',
      'Record a reading once the thermometer has settled. Take $4–5$ readings for each process and compare the values of $pV/T$ in the table.',
    ],
    questions: [
      'Was $pV/T$ the same in all three processes? Why?',
      'How did the pressure change when the volume was halved in the isothermal process?',
      'In the isobaric process, how does the volume change if the temperature rises from $300$ K to $600$ K?',
      'Explain the shapes of the three lines on the $p$–$V$ diagram.',
    ],
  },
};

const W = 900, H = 430, CX = 90, CW = 160, CB = 370, PXL = 110, GX = 470, GY = 160, GR = 80, PMAX = 250, KPX = 1;
const PROCS: Process[] = ['T', 'p', 'V'];
const COLORS: Record<Process, string> = { T: kit.COL.red, p: kit.COL.ac, V: kit.COL.green };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Поршеньді цилиндрдегі газ, манометр және термостат', proc: 'Процесс', names: { T: 'Изотермиялық (T = const)', p: 'Изобаралық (p = const)', V: 'Изохоралық (V = const)' } as Record<Process, string>, short: { T: 'изотермиялық', p: 'изобаралық', V: 'изохоралық' } as Record<Process, string>, V: 'Көлем V (поршень)', T: 'Термостат T', pR: 'Манометр көрсетуі p', vR: 'Шкала бойынша көлем V', need: 'Өлшенген шаманы жазыңыз.', wait: 'Газ температурасы әлі тұрақталған жоқ — күтіңіз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате. Дұрыс мәні ${v}.`, zoom: 'Ұлғайтқыш: манометр', zoomV: 'Ұлғайтқыш: поршень және көлем шкаласы (л)', gauge: 'Манометр', weight: 'жүк', clamp: 'бекіткіш', hand: 'поршеньді қолмен жылжытамыз', col: { n: '№', pr: 'Процесс', p: 'p, кПа', V: 'V, л', T: 'T, К', k: 'pV/T, Дж/К', ch: 'Тексеру' }, chart: 'p–V диаграммасы' },
      { scene: 'Gas in a cylinder with a piston, a pressure gauge and a thermostat', proc: 'Process', names: { T: 'Isothermal (T = const)', p: 'Isobaric (p = const)', V: 'Isochoric (V = const)' } as Record<Process, string>, short: { T: 'isothermal', p: 'isobaric', V: 'isochoric' } as Record<Process, string>, V: 'Volume V (piston)', T: 'Thermostat T', pR: 'Gauge reading p', vR: 'Volume on the scale V', need: 'Enter the measured quantity.', wait: 'The gas temperature has not settled yet: wait.', ok: 'Read correctly!', bad: (v: string) => `Wrong. The right value is ${v}.`, zoom: 'Magnifier: pressure gauge', zoomV: 'Magnifier: piston and volume scale (L)', gauge: 'Pressure gauge', weight: 'weight', clamp: 'clamp', hand: 'the piston is moved by hand', col: { n: 'No.', pr: 'Process', p: 'p, kPa', V: 'V, L', T: 'T, K', k: 'pV/T, J/K', ch: 'Check' }, chart: 'p–V diagram' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, kPa = c.t('кПа', 'kPa'), L = c.t('л', 'L'), K = c.t('К', 'K');
    let proc: Process = 'T', Vset = V0, Tset = T0, Tg = T0, shown = P0;
    const now = () => state(proc, proc === 'T' ? Vset : Tg);
    const gas = new G.Gas(CW, V0 * PXL, KPX);
    gas.setCount(150, 60);
    const choose = (q: Process) => {
      proc = q; Vset = V0; Tset = T0; Tg = T0; gas.scale(Math.sqrt(10800 / gas.meanSq())); // mean square speed of the dots stands for T₀
      vS.set(V0, true); tS.set(T0, true);
      vS.el.hidden = q !== 'T'; tS.el.hidden = q === 'T';
      pE.el.hidden = q === 'p'; vE.el.hidden = q !== 'p'; pE.clear(); vE.clear();
    };
    const pSel = c.select<Process>({ label: S.proc, options: PROCS.map((q) => ({ value: q, text: S.names[q] })), value: 'T', onChange: (q) => choose(q) });
    const vS = c.slider({ label: S.V, unit: L, min: 0.5, max: 2.5, step: 0.05, value: V0, digits: 2, onInput: (q) => { if (proc === 'T') { Vset = q; pE.clear(); } } });
    const tS = c.slider({ label: S.T, unit: K, min: 250, max: 500, step: 10, value: T0, onInput: (q) => { if (proc !== 'T') { Tset = q; pE.clear(); vE.clear(); } } });
    const pE = c.entry({ label: S.pR, unit: kPa });
    const vE = c.entry({ label: S.vR, unit: L });
    type Row = { pr: Process; p: number; V: number; T: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const s = now(), byV = proc === 'p', a = byV ? vE.read() : pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (Math.abs(Tg - Tset) > 0.5) { c.msg.say(S.wait); return; }
      const ok = byV ? Math.abs(a - s.V) <= 0.025 + 1e-9 : Math.abs(a - s.p) <= 2.5 + 1e-9;
      const r: Row = { pr: proc, p: byV ? s.p : a, V: byV ? a : s.V, T: s.T, ok };
      table.add(r);
      dots[proc].points.push([r.V, r.p]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(byV ? `V = ${c.n(s.V, 2)} ${L}` : `p = ${c.n(s.p, 1)} ${kPa}`));
      c.result({ process: proc, p_kPa: r.p, V_L: r.V, T_K: r.T });
    }, 'pri');
    c.panel(c.group('', pSel.el, vS.el, tS.el), c.group('', pE.el, vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.pr, cell: (r) => S.short[r.pr] },
      { head: S.col.p, cell: (r) => c.n(r.p, 1) },
      { head: S.col.V, cell: (r) => c.n(r.V, 2) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.k, cell: (r) => c.n(combined(r.p, r.V, r.T), 3) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('V, л', 'V, L'), yLabel: c.t('p, кПа', 'p, kPa'), x: [0, 2.6], y: [0, 220], legend: true });
    const iso: [number, number][] = [];
    for (let v = 0.5; v <= 2.501; v += 0.05) iso.push([v, (P0 * V0) / v]);
    chart.add({ name: S.names.T, color: D.red, points: iso, dash: [5, 4] });
    chart.add({ name: S.names.p, color: D.ac, points: [[(V0 * 250) / T0, P0], [(V0 * 500) / T0, P0]], dash: [5, 4] });
    chart.add({ name: S.names.V, color: D.green, points: [[V0, (P0 * 250) / T0], [V0, (P0 * 500) / T0]], dash: [5, 4] });
    const dots = Object.fromEntries(PROCS.map((q) => [q, chart.add({ name: '', color: COLORS[q], points: [], dots: true })])) as Record<Process, ReturnType<typeof chart.add>>;
    chart.draw();
    choose('T');

    c.view3d(() => ({ proc, ...now() }));
    c.loop((dt) => {
      const T1 = Tset + (Tg - Tset) * Math.exp(-dt / 1.2);
      gas.scale(Math.sqrt(T1 / Tg)); Tg = T1;
      const s = now();
      shown += (s.p - shown) * Math.min(1, dt * 6);
      gas.h = s.V * PXL;
      gas.step(Math.min(dt, 0.03), false);
      st.begin();
      // thermostat jacket: blue when cold, red when hot
      const f = kit.clamp((Tg - 250) / 250, 0, 1);
      kit.box(ctx, CX - 20, 95, CW + 64, CB - 77, `rgba(${Math.round(150 + 90 * f)},${Math.round(200 - 70 * f)},${Math.round(240 - 120 * f)},0.35)`, D.line, 6);
      const top = G.pistonCylinder(ctx, CX, CB, CW, 2.5 * PXL, s.V * PXL, '#f7f9fd');
      gas.draw(ctx, CX, top, 104);
      kit.scale(ctx, { x: CX + CW + 2, y: CB, from: 0, to: 2.5, px: PXL, minor: 0.05, major: 0.5, vertical: true, side: 1, size: 10, fmt: (v) => c.n(v, 1) });
      kit.txt(ctx, L, CX + CW + 28, CB - 2.5 * PXL - 14, { size: 11, color: D.mute });
      kit.box(ctx, CX + CW / 2 - 40, 58, 80, 10, '#8d939e', D.metalDark, 3);
      if (proc === 'p') { kit.box(ctx, CX + 12, top - 46, 56, 30, '#6f7580', D.ink, 3); kit.box(ctx, CX + CW - 68, top - 46, 56, 30, '#6f7580', D.ink, 3); kit.txt(ctx, S.weight, CX + 40, top - 31, { size: 11, color: '#fff' }); }
      if (proc === 'V') { kit.box(ctx, CX - 26, top - 24, 34, 8, D.ink, null, 2); kit.box(ctx, CX + CW - 8, top - 24, 34, 8, D.ink, null, 2); kit.txt(ctx, S.clamp, CX - 4, top - 34, { size: 11, color: D.mute, align: 'left' }); }
      if (proc === 'T') kit.txt(ctx, S.hand, CX + CW / 2, 44, { size: 11, color: D.mute });
      // tube from the bottom of the cylinder to the gauge
      ctx.strokeStyle = '#6f7580'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(CX + CW / 2, CB); ctx.lineTo(CX + CW / 2, CB + 30); ctx.lineTo(GX, CB + 30); ctx.lineTo(GX, GY + GR + 7); ctx.stroke();
      G.gauge(ctx, GX, GY, GR, shown, { max: PMAX, minor: 5, major: 50, unit: kPa, lang: c.lang, title: S.gauge });
      // the magnifier looks at the gauge, or (isobaric process) at the piston on the volume scale
      if (proc === 'p') zoom(ctx, [CX + CW - 40, top - 32, 98, 64], [600, 40, 200, 130], () => { kit.scale(ctx, { x: CX + CW + 2, y: CB, from: 0, to: 2.5, px: PXL, minor: 0.05, major: 0.5, vertical: true, side: 1, size: 10, fmt: (v) => c.n(v, 1) }); ctx.fillStyle = '#f7f9fd'; ctx.fillRect(CX + CW - 60, top, 60, 60); kit.box(ctx, CX + CW - 62, top - 16, 60, 16, '#8d939e', D.metalDark, 2); kit.line(ctx, CX + CW - 60, top, CX + CW + 12, top, D.red, 1); }, S.zoomV);
      else zoom(ctx, Q.gaugeSpotWide(GX, GY, GR, shown, 0, PMAX), [600, 40, 200, 130], () => G.gauge(ctx, GX, GY, GR, shown, { max: PMAX, minor: 5, major: 50, unit: '', lang: c.lang }), S.zoom);
      E.lcd(ctx, 700, 230, 220, `T = ${c.n(Tg, 1)} ${K}`, { label: c.t('Термометр', 'Thermometer'), size: 18, h: 36 });
      kit.txt(ctx, S.names[proc], 700, 280, { size: 14, weight: 600, color: COLORS[proc] });
      if (proc === 'T') kit.txt(ctx, `V = ${c.n(Vset, 2)} ${L}`, 700, 305, { size: 13 });
      if (proc === 'V') kit.txt(ctx, `V = ${c.n(V0, 2)} ${L}`, 700, 305, { size: 13 });
      if (proc === 'p') kit.txt(ctx, `p = ${c.n(P0, 0)} ${kPa}`, 700, 305, { size: 13 });
    });
    c.msg.say(c.t('Процесті таңдап, бір шаманы өзгертіңіз де, екіншісін өлшеңіз.', 'Choose a process, change one quantity and measure the other.'));
  },
});
