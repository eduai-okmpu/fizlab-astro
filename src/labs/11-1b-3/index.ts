/** 11.1B-3 Thomson's formula: a radio LC circuit with a variable air capacitor and plug-in coils; measure the period on an oscilloscope, plot T² against C and find L. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { scopeScreen, inductor, coilSide } from '../_lib/K-mag';
import { wire, cell } from '../_lib/B-circuit';
import { COILS, CMIN, CMAX, capacitance, thomson, inductanceFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тербелмелі контурдың тербеліс периодының конденсатор сыйымдылығы мен катушка индуктивтілігіне тәуелділігін зерттеу, Томсон формуласын тексеру және катушканың индуктивтілігін анықтау.',
    equipment: ['Айнымалы сыйымдылықты ауа конденсаторы ($50$–$500$ пФ)', 'Ауыстырмалы катушкалар ($100$, $250$, $500$ мкГн)', 'Ток көзі және ауыстырып-қосқыш (конденсаторды зарядтап, катушкаға қосады)', 'Осциллограф'],
    theory: [
      'Зарядталған конденсаторды катушкаға қосқанда контурда электромагниттік тербелістер пайда болады: конденсатордың электр өрісінің энергиясы катушканың магнит өрісінің энергиясына айналады және керісінше. Сымдардың кедергісі әсерінен тербелістер біртіндеп өшеді, бірақ кедергі аз болса, олардың периоды Томсон формуласымен анықталады: $$T = 2π√{LC}$$',
      'Айнымалы конденсатордың роторын бұрғанда пластиналардың бір-бірін жабатын ауданы өзгереді, сондықтан сыйымдылық $C = {ε_0 S}/d$ өзгереді. Радиоқабылдағыш дәл осылай станцияға бапталады.',
      'Формуланы квадраттасақ: $T^2 = 4π^2 L · C$. Демек $T^2(C)$ графигі — координат басынан өтетін түзу, оның еңісі $4π^2 L$. Осыдан $$L = {T^2}/{4π^2 C}$$',
    ],
    steps: [
      'Катушканы таңдаңыз. Ротордың бұрылу бұрышын өзгертіп, конденсатор сыйымдылығын $C$ орнатыңыз (шкаладан оқыңыз).',
      'Ауыстырып-қосқыш конденсаторды кезекпен батареяға және катушкаға қосады, осциллограф әр жолы өшетін тербелістерді көрсетеді. «Уақыт масштабын» тербелістер анық көрінетіндей етіп таңдаңыз. $N$ толық тербеліс неше бөлікке $n$ созылатынын санап, периодты табыңыз: $T = {n · "масштаб"}/N$ (мкс).',
      'Периодты енгізіп, кестеге жазыңыз. Сыйымдылықтың $5$–$6$ мәні үшін қайталаңыз.',
      '$T^2(C)$ графигінің еңісінен катушканың индуктивтілігін табыңыз. Басқа катушкамен қайталаңыз.',
    ],
    questions: [
      'Сыйымдылық $4$ есе артқанда период неше есе өзгерді? Бұл Томсон формуласына сәйкес пе?',
      'Неліктен $T^2(C)$ графигі түзу сызық болады?',
      'Контурдың жиілігін арттыру үшін конденсатордың роторын қалай бұру керек?',
      'Осы контурға бапталған радиоқабылдағыш қандай толқын ұзындықтарын қабылдайды ($λ = cT$)?',
    ],
  },
  en: {
    aim: 'To study how the period of an LC circuit depends on the capacitance and the inductance, to test Thomson’s formula and to find the inductance of a coil.',
    equipment: ['A variable air capacitor ($50$–$500$ pF)', 'Plug-in coils ($100$, $250$ and $500$ µH)', 'A battery and a two-way switch (it charges the capacitor and then connects it to the coil)', 'An oscilloscope'],
    theory: [
      'When a charged capacitor is connected to a coil, electromagnetic oscillations start in the circuit: the energy of the electric field of the capacitor turns into the energy of the magnetic field of the coil and back. The resistance of the wires makes the oscillations die away slowly, but when it is small their period is given by Thomson’s formula: $$T = 2π√{LC}$$',
      'Turning the rotor of a variable capacitor changes the overlapping area of the plates and so the capacitance $C = {ε_0 S}/d$. This is how a radio is tuned to a station.',
      'Squaring the formula gives $T^2 = 4π^2 L · C$. So the graph of $T^2$ against $C$ is a straight line through the origin with gradient $4π^2 L$. Hence $$L = {T^2}/{4π^2 C}$$',
    ],
    steps: [
      'Choose a coil. Turn the rotor to set the capacitance $C$ (read it on the dial).',
      'The switch connects the capacitor in turn to the battery and to the coil, and each time the oscilloscope shows the damped oscillations. Choose a "Time base" on which they are clear. Count how many divisions $n$ the first $N$ full oscillations take and find the period: $T = {n · "time base"}/N$ (µs).',
      'Enter the period and record it. Repeat for $5$–$6$ values of the capacitance.',
      'Find the inductance of the coil from the gradient of the $T^2(C)$ graph. Repeat with another coil.',
    ],
    questions: [
      'How many times did the period change when the capacitance grew $4$ times? Does this agree with Thomson’s formula?',
      'Why is the graph of $T^2$ against $C$ a straight line?',
      'Which way must the rotor be turned to raise the frequency of the circuit?',
      'What wavelengths ($λ = cT$) does a radio tuned with this circuit receive?',
    ],
  },
};

const W = 900, H = 470;
const SC: L.Screen = { x: 40, y: 30, w: 500, h: 250, nx: 10, ny: 6 };
const TB = [0.1, 0.2, 0.5, 1]; // µs per division
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];
const CX = 728, CY = 164, R = 86;
const DECAY = 0.08; // fall of ln(amplitude) per period: the oscillations die away slowly

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Айнымалы ауа конденсаторы, катушка және осциллограф экраны', coil: 'Катушка', ang: 'Ротордың бұрылу бұрышы', tb: 'Уақыт масштабы', T: 'Период T', need: 'Периодты микросекундпен енгізіңіз.', ok: 'Дұрыс өлшедіңіз!', bad: (v: string) => `Дәл емес: T ≈ ${v} мкс. Бірнеше тербелістің уақытын қайта өлшеңіз.`, rotor: 'ротор', stator: 'статор', bat: 'батарея', key: 'К', toScope: 'осциллографқа', coils: 'Ауыстырмалы катушкалар', col: { n: '№', L: 'Катушка', C: 'C, пФ', T: 'T, мкс', T2: 'T², мкс²', Tt: '2π√(LC), мкс', Lc: 'L = T²/(4π²C), мкГн', lam: 'λ = cT, м', ch: 'Тексеру' }, chart: 'Период квадратының сыйымдылыққа тәуелділігі' },
      { scene: 'A variable air capacitor, a coil and an oscilloscope screen', coil: 'Coil', ang: 'Rotor angle', tb: 'Time base', T: 'Period T', need: 'Enter the period in microseconds.', ok: 'Measured correctly!', bad: (v: string) => `Too far off: T ≈ ${v} µs. Measure the time of several oscillations again.`, rotor: 'rotor', stator: 'stator', bat: 'battery', key: 'K', toScope: 'to the scope', coils: 'Plug-in coils', col: { n: 'No.', L: 'Coil', C: 'C, pF', T: 'T, µs', T2: 'T², µs²', Tt: '2π√(LC), µs', Lc: 'L = T²/(4π²C), µH', lam: 'λ = cT, m', ch: 'Check' }, chart: 'Square of the period against capacitance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, us = L.u('us', c.lang), pF = L.u('pF', c.lang), uH = L.u('uH', c.lang), dv = L.u('div', c.lang);
    let li = 1, ang = 60, tb = 0.5, shownAng = 60;
    const Lh = () => COILS[li];
    const C = () => capacitance(ang);
    const names = COILS.map((q, i) => `${['A', 'B', 'C'][i]} (${Math.round(q * 1e6)} ${uH})`);
    const lSel = c.select<string>({ label: S.coil, options: names.map((q, i) => ({ value: String(i), text: q })), value: '1', onChange: (v) => { li = Number(v); tE.clear(); } });
    const aS = c.slider({ label: S.ang, unit: '°', min: 0, max: 180, step: 10, value: ang, onInput: (v) => { ang = v; tE.clear(); } });
    const tbSel = c.select<string>({ label: S.tb, options: TB.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${us}/${dv}` })), value: '0.5', onChange: (v) => { tb = Number(v); } });
    const tE = c.entry({ label: S.T, unit: us });
    type Row = { li: number; C: number; T: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const T = tE.read();
      if (T === null || T <= 0) { c.msg.say(S.need); return; }
      const Tt = thomson(Lh(), C()) * 1e6, ok = Math.abs(T - Tt) <= Math.max(0.03, 0.03 * Tt) + kit.slack(Tt);
      table.add({ li, C: C(), T, ok });
      pts[li].points.push([C() * 1e12, T * T]); pts[li].points.sort((p, q) => p[0] - q[0]);
      if (!lines[li].points.length) lines[li].points.push([0, 0], [550, (thomson(Lh(), 550e-12) * 1e6) ** 2]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Tt, 2)));
      c.result({ L_uH: Lh() * 1e6, C_pF: C() * 1e12, T_us: T, L_from_T_uH: inductanceFrom(T * 1e-6, C()) * 1e6 });
    }, 'pri');
    c.panel(c.group('', lSel.el, aS.el), c.group('', tbSel.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.L, cell: (r) => ['A', 'B', 'C'][r.li] },
      { head: S.col.C, cell: (r) => c.n(r.C * 1e12, 0) },
      { head: S.col.T, cell: (r) => c.n(r.T, 2) },
      { head: S.col.T2, cell: (r) => c.n(r.T * r.T, 2) },
      { head: S.col.Tt, cell: (r) => c.n(thomson(COILS[r.li], r.C) * 1e6, 2) },
      { head: S.col.Lc, cell: (r) => c.n(inductanceFrom(r.T * 1e-6, r.C) * 1e6, 0) },
      { head: S.col.lam, cell: (r) => c.n(3e8 * r.T * 1e-6, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('C, пФ', 'C, pF'), yLabel: c.t('T², мкс²', 'T², µs²'), x: [0, 550], y: [0, 11], legend: true });
    const lines = COILS.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = COILS.map((_, i) => chart.add({ name: names[i], color: COLORS[i], points: [], dots: true }));

    /** Half-disc plates: the stator on the left half, the rotor turned by a (deg) into it. */
    const capPic = (a: number) => {
      kit.circle(ctx, CX, CY, R + 30, '#f8f9fa', D.line, 1.5);
      ctx.fillStyle = 'rgba(134,142,150,0.55)'; ctx.beginPath(); ctx.moveTo(CX, CY); ctx.arc(CX, CY, R, Math.PI / 2, 1.5 * Math.PI); ctx.closePath(); ctx.fill();
      const r0 = -Math.PI / 2 - (a * Math.PI) / 180;
      ctx.fillStyle = 'rgba(29,43,216,0.35)'; ctx.beginPath(); ctx.moveTo(CX, CY); ctx.arc(CX, CY, R - 6, r0, r0 + Math.PI); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.ac; ctx.lineWidth = 1.5; ctx.stroke();
      kit.circle(ctx, CX, CY, 7, D.metalDark, null);
      for (let cc = 50; cc <= 500; cc += 25) {
        const q = ((cc - CMIN * 1e12) / ((CMAX - CMIN) * 1e12)) * 180, aa = Math.PI / 2 + (q * Math.PI) / 180, maj = cc % 100 === 0 || cc === 50;
        kit.line(ctx, CX + (R + 14) * Math.cos(aa), CY + (R + 14) * Math.sin(aa), CX + (R + (maj ? 26 : 20)) * Math.cos(aa), CY + (R + (maj ? 26 : 20)) * Math.sin(aa), D.ink, 1.2);
        if (maj) kit.txt(ctx, c.n(cc, 0), CX + (R + 42) * Math.cos(aa), CY + (R + 42) * Math.sin(aa), { size: 10, color: D.mute });
      }
      const pa = Math.PI / 2 + (a * Math.PI) / 180;
      kit.arrow(ctx, CX + 20 * Math.cos(pa), CY + 20 * Math.sin(pa), CX + (R + 24) * Math.cos(pa), CY + (R + 24) * Math.sin(pa), D.red, 2, 8);
    };

    c.view3d(() => ({ ang: shownAng, C: C(), L: Lh(), li }));
    c.loop((dt, t) => {
      shownAng += (ang - shownAng) * Math.min(1, dt * 6);
      const T = thomson(Lh(), C()) * 1e6, span = 10 * tb;
      st.begin();
      // the scope: damped oscillations on the capacitor, started each time the switch connects it to the coil
      scopeScreen(ctx, SC);
      L.denseTrace(ctx, SC, (u) => { const tt = u * span; return 2.4 * Math.exp((-DECAY * tt) / T) * Math.cos((2 * Math.PI * tt) / T); }, '#2b8a3e', 1500, 2);
      kit.txt(ctx, `${c.n(tb, 1)} ${us}/${dv}`, SC.x + SC.w, SC.y + SC.h + 14, { size: 11, align: 'right', color: '#e8e9ee' });
      // variable capacitor seen from the front, with its pF dial
      capPic(shownAng);
      kit.txt(ctx, S.stator, CX - 60, CY + 6, { size: 11, color: '#fff' });
      kit.txt(ctx, `C = ${c.n(C() * 1e12, 0)} ${pF}`, CX, CY + R + 64, { size: 14, weight: 600 });
      // schematic: battery, two-way switch, the variable capacitor and the coil
      const yt = 340, yb = 446, xc = 280, xl = 430, toCoil = (t % 1.6) > 0.35;
      cell(ctx, 80, yb, 80, yt, { label: S.bat, side: -1 });
      wire(ctx, [[80, yt], [214, yt]]);
      wire(ctx, [[346, yt], [xl, yt], [xl, yt + 14]]);
      kit.circle(ctx, 214, yt, 4, '#fff', D.ink, 1.4); kit.circle(ctx, 346, yt, 4, '#fff', D.ink, 1.4);
      wire(ctx, [[xc, yt + 30], [xc, yt + 22]]);
      kit.circle(ctx, xc, yt + 22, 4, D.ink, null);
      kit.line(ctx, xc, yt + 22, toCoil ? 343 : 217, yt + 4, D.ink, 2.6);
      kit.txt(ctx, S.key, xc, yt - 12, { size: 13, weight: 600 });
      L.capacitor(ctx, xc, yt + 30, xc, yb, '', true);
      kit.txt(ctx, 'C', xc + 30, (yt + 30 + yb) / 2 + 14, { size: 13, align: 'left' });
      ctx.save(); ctx.translate(xl, (yt + 14 + yb) / 2); ctx.rotate(Math.PI / 2); inductor(ctx, -(yb - yt - 14) / 2, (yb - yt - 14) / 2, 0, false, 4); ctx.restore();
      kit.txt(ctx, `L = ${Math.round(Lh() * 1e6)} ${uH}`, xl + 18, (yt + yb) / 2, { size: 12, align: 'left' });
      wire(ctx, [[80, yb], [xl, yb]]);
      // probes from the capacitor to the scope
      for (const y of [yt + 30, yb]) kit.circle(ctx, xc, y, 3.5, D.ink, null);
      kit.line(ctx, xc, yt + 30, 236, yt + 58, 'rgba(29,43,216,0.6)', 1.2, [4, 3]);
      kit.line(ctx, xc, yb, 236, yb - 20, 'rgba(29,43,216,0.6)', 1.2, [4, 3]);
      kit.txt(ctx, `${S.toScope} ←`, 232, (yt + 30 + yb) / 2 + 2, { size: 11, align: 'right', color: D.ac });
      // the three plug-in coils; the one in use is highlighted
      kit.txt(ctx, S.coils, 760, 368, { size: 11, color: D.mute });
      COILS.forEach((q, i) => {
        const x = 668 + i * 92, on = i === li;
        kit.box(ctx, x - 36, 380, 72, 52, on ? '#eef1ff' : '#f4f5f7', on ? D.ac : D.line, 6);
        coilSide(ctx, x - 22, 388, 44, 18, 8 + 4 * i);
        kit.txt(ctx, `${['A', 'B', 'C'][i]}: ${Math.round(q * 1e6)} ${uH}`, x, 422, { size: 11, weight: on ? 700 : 400, color: on ? D.ac : D.ink });
      });
    });
    c.msg.say(c.t('Ротордың бұрышын өзгертіп, әр жолы осциллографтан периодты өлшеңіз.', 'Turn the rotor and measure the period on the oscilloscope each time.'));
  },
});
