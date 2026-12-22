/** 10.3D-7 Current in a vacuum and in gases: the vacuum diode (three-halves law, saturation) and a gas discharge (non-self-sustained and self-sustained). */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as M from '../_lib/D-mech';
import * as Q from '../_lib/QA-J';
import { I_SAT, IONIZER, U_B, vacuum, vacSatU, gas } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Вакуумдағы және газдағы электр тогының вольт-амперлік сипаттамаларын зерттеу, қанығу тогын және газ разрядының түрлерін бақылау.',
    equipment: ['Вакуумдық диод (қыздырылатын катод және анод)', 'Газ толтырылған разряд түтігі және ультракүлгін ионизатор', 'Реттелетін ток көзі ($0$…$400$ В)', 'Көп шекті амперметр ($50$ мкА, $1$ мА, $25$ мА), вольтметр ($0$–$400$ В)'],
    theory: [
      'Вакуумда еркін заряд тасушылар жоқ. Катодты қыздырғанда одан электрондар ұшып шығады — бұл термоэлектрондық эмиссия. Анодқа оң кернеу берсе, электрондар анодқа ұшып, тізбекте ток жүреді. Кері кернеуде ток жоқ: вакуумдық диод токты бір бағытта өткізеді.',
      'Кернеу аз болғанда катод маңында электрондар бұлты (кеңістік заряды) жиналады. Кернеу артқанда ток «үштен екі» заңы бойынша өседі: $$I = k U^{3/2}$$ Катод шығаратын электрондардың бәрі анодқа жеткенде ток өспейді — бұл қанығу тогы. Катод неғұрлым қатты қызса, қанығу тогы соғұрлым үлкен.',
      'Қалыпты жағдайда газ — диэлектрик. Ионизатор (ультракүлгін сәуле, жалын, рентген сәулесі) газ молекулаларын иондайды, сонда электрондар мен оң иондар пайда болып, ток жүреді. Ионизаторды өшірсе, ток тоқтайды — бұл тәуелді разряд. Барлық иондар электродтарға жеткенде ток қанығады.',
      'Кернеу одан әрі артқанда электрондар соққылық иондау жасап, ток көбейеді. Тесілу кернеуінде $U_т$ разряд тәуелсіз болады: ол ионизаторсыз да жүреді, түтік жарқырайды. Тәуелсіз разряд түрлері: солғын, ұшқын, доғалық, тәждік разряд.',
    ],
    steps: [
      'Вакуумдық диодты таңдаңыз, амперметр шегі — $25$ мА. Қыздыру деңгейін қойып, анод кернеуін біртіндеп $400$ В-қа дейін арттырыңыз. Әр жолы вольтметр мен амперметрдің көрсетуін ұлғайтқыштар арқылы оқып, енгізіңіз де, кестеге жазыңыз ($8$–$10$ нүкте).',
      'Басқа қыздыру деңгейімен қайталаңыз. Графиктен қанығу тогын және қанығу басталатын кернеуді табыңыз.',
      'Газ разряды түтігін таңдаңыз (амперметр шегі — $50$ мкА). Ионизаторды қосып, кернеуді арттырыңыз, тесілу кернеуіне дейін нүктелер жазыңыз.',
      'Тесілуден кейін ток күрт өседі: амперметрдің $1$ мА шегін таңдап, тәуелсіз разрядтың бірнеше нүктесін жазыңыз. Ионизаторды өшіріп, тесілуге дейін және одан кейін не болатынын бақылаңыз.',
    ],
    questions: [
      'Неге вакуумдық диодта кері кернеуде ток жүрмейді?',
      'Қанығу тогы неге тәуелді? Графиктерді салыстырыңыз.',
      'Тәуелді разряд тәуелсіз разрядтан немен ерекшеленеді?',
      'Газ разрядының қандай түрлері техникада және табиғатта кездеседі?',
    ],
  },
  en: {
    aim: 'To study the current–voltage characteristics of an electric current in a vacuum and in a gas, and to observe the saturation current and the types of gas discharge.',
    equipment: ['A vacuum diode (heated cathode and anode)', 'A gas discharge tube and an ultraviolet ionizer', 'An adjustable supply ($0$…$400$ V)', 'A multi-range ammeter ($50$ µA, $1$ mA, $25$ mA) and a voltmeter ($0$–$400$ V)'],
    theory: [
      'There are no free charge carriers in a vacuum. A heated cathode gives off electrons — this is thermionic emission. With a positive voltage on the anode the electrons fly to it and a current flows. With the reverse voltage there is no current: a vacuum diode conducts in one direction only.',
      'At a low voltage a cloud of electrons (a space charge) gathers near the cathode. As the voltage rises the current grows by the three-halves law: $$I = k U^{3/2}$$ When every electron the cathode gives off reaches the anode the current stops rising — this is the saturation current. The hotter the cathode, the larger the saturation current.',
      'Normally a gas is an insulator. An ionizer (ultraviolet light, a flame, X-rays) ionizes the gas molecules, making electrons and positive ions, and a current flows. Switch the ionizer off and the current stops — this is a non-self-sustained discharge. When all the ions reach the electrodes the current saturates.',
      'At a higher voltage electrons cause impact ionisation and the current multiplies. At the breakdown voltage $U_b$ the discharge becomes self-sustained: it goes on without the ionizer and the tube glows. Types of self-sustained discharge: glow, spark, arc and corona discharge.',
    ],
    steps: [
      'Choose the vacuum diode; the ammeter range is $25$ mA. Set the heating level and raise the anode voltage step by step up to $400$ V. Each time read the voltmeter and the ammeter through the magnifiers, enter the readings and record them ($8$–$10$ points).',
      'Repeat with another heating level. From the graph find the saturation current and the voltage at which saturation begins.',
      'Choose the gas discharge tube (ammeter range $50$ µA). Switch on the ionizer, raise the voltage and record points up to the breakdown voltage.',
      'After breakdown the current jumps: choose the $1$ mA range and record a few points of the self-sustained discharge. Switch the ionizer off and see what happens before and after breakdown.',
    ],
    questions: [
      'Why is there no current in a vacuum diode with the reverse voltage?',
      'What does the saturation current depend on? Compare the graphs.',
      'How does a non-self-sustained discharge differ from a self-sustained one?',
      'What types of gas discharge are found in technology and in nature?',
    ],
  },
};

const W = 900, H = 450;
type Dev = 'vac' | 'gas';
const COLORS = ['#9aa0ab', '#2f6fdf', '#d64535', '#2e9e5b'];
/** Ammeter ranges, in the meter's own unit; k converts amperes to that unit. */
const RANGES = [
  { id: 'u50', max: 50, minor: 1, major: 10, k: 1e6, unit: ['мкА', 'µA'] },
  { id: 'm1', max: 1, minor: 0.02, major: 0.2, k: 1e3, unit: ['мА', 'mA'] },
  { id: 'm25', max: 25, minor: 0.5, major: 5, k: 1e3, unit: ['мА', 'mA'] },
] as const;
const SV: B.Scale = { max: 400, minor: 10, major: 100 };
const MV: B.MeterGeo = { x: 494, y: 14, w: 186, h: 150 }, MA: B.MeterGeo = { x: 696, y: 14, w: 186, h: 150 };
type Row = { dev: Dev; k: number; U: number; I: number; ok: boolean; self: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Вакуумдық диод немесе газ разряды түтігі, ток көзі, вольтметр, көп шекті амперметр және вольт-амперлік сипаттама', dev: 'Аспап', devs: { vac: 'Вакуумдық диод', gas: 'Газ разряды түтігі' } as Record<Dev, string>, heat: 'Катодты қыздыру', heats: ['әлсіз', 'орташа', 'күшті'], ion: 'Ионизатор', ions: ['өшірулі', 'әлсіз', 'орташа', 'күшті'], U: 'Ток көзінің кернеуі', V: 'В', rg: 'Амперметр шегі', eU: 'Вольтметр көрсетуі U', eI: 'Амперметр көрсетуі I', cath: 'Катод', an: 'Анод', cloud: 'Кеңістік заряды', sat: 'Қанығу тогы', self: 'Тәуелсіз разряд: түтік жарқырайды', nonself: 'Тәуелді разряд', none: 'Ток жоқ', zoom: 'Ұлғайтқыш', need: 'Екі көрсетуді де енгізіңіз.', over: 'Амперметрдің тілшесі шкаладан шықты — үлкенірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. Дұрыс мәндер: U = ${u}, I = ${i}.`, col: { n: '№', d: 'Аспап', s: 'Режим', U: 'U, В', I: 'I', k: 'Разряд', ch: 'Тексеру' }, chV: 'Вакуумдық диодтың сипаттамасы', chG: 'Газ разрядының сипаттамасы', ka: 'тәуелді', ks: 'тәуелсіз', live: 'Сипаттама (теория)' },
      { scene: 'A vacuum diode or a gas discharge tube, a supply, a voltmeter, a multi-range ammeter and the current–voltage curve', dev: 'Device', devs: { vac: 'Vacuum diode', gas: 'Gas discharge tube' } as Record<Dev, string>, heat: 'Cathode heating', heats: ['low', 'medium', 'high'], ion: 'Ionizer', ions: ['off', 'weak', 'medium', 'strong'], U: 'Supply voltage', V: 'V', rg: 'Ammeter range', eU: 'Voltmeter reading U', eI: 'Ammeter reading I', cath: 'Cathode', an: 'Anode', cloud: 'Space charge', sat: 'Saturation current', self: 'Self-sustained discharge: the tube glows', nonself: 'Non-self-sustained discharge', none: 'No current', zoom: 'Magnifier', need: 'Enter both readings.', over: 'The ammeter needle is off the scale: choose a larger range.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. The right values are U = ${u}, I = ${i}.`, col: { n: 'No.', d: 'Device', s: 'Setting', U: 'U, V', I: 'I', k: 'Discharge', ch: 'Check' }, chV: 'Vacuum diode characteristic', chG: 'Gas discharge characteristic', ka: 'non-self-sustained', ks: 'self-sustained', live: 'Characteristic (theory)' },
    );
    const L = c.lang === 'kk' ? 0 : 1;
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let dev: Dev = 'vac', hl = 1, il = 2, U = 0, ri = 2, sI = 0, sU = 0;
    /** True current, A, and whether the gas discharge is self-sustained. */
    const now = () => (dev === 'vac' ? { I: vacuum(U, I_SAT[hl]), self: false } : gas(U, il ? IONIZER[il - 1] : 0, il > 0));
    const setting = (d: Dev, k: number) => (d === 'vac' ? `${S.heat}: ${S.heats[k]}` : `${S.ion}: ${S.ions[k]}`);
    const unitOf = (i: number) => RANGES[i].unit[L];
    const clear = () => { uE.clear(); iE.clear(); };
    const dS = c.select<Dev>({ label: S.dev, options: (['vac', 'gas'] as Dev[]).map((v) => ({ value: v, text: S.devs[v] })), value: dev, onChange: (v) => { dev = v; setR(v === 'vac' ? 2 : 0); clear(); } });
    const hS = c.select<string>({ label: S.heat, options: S.heats.map((x, i) => ({ value: String(i), text: x })), value: '1', onChange: (v) => { hl = Number(v); clear(); } });
    const iS = c.select<string>({ label: S.ion, options: S.ions.map((x, i) => ({ value: String(i), text: x })), value: '2', onChange: (v) => { il = Number(v); clear(); } });
    const uS = c.slider({ label: S.U, unit: S.V, min: 0, max: 400, step: 5, value: 0, digits: 0, onInput: (v) => { U = v; clear(); } });
    const rS = c.select<string>({ label: S.rg, options: RANGES.map((r, i) => ({ value: String(i), text: `${kit.numShort(r.max, 0, c.lang)} ${r.unit[L]}` })), value: String(ri), onChange: (v) => setR(Number(v)) });
    const uE = c.entry({ label: S.eU, unit: S.V }), iE = c.entry({ label: S.eI, unit: unitOf(ri) });
    const iUnit = iE.el.querySelector('.kit-unit') as HTMLElement;
    function setR(i: number) { ri = i; (rS.el.querySelector('select') as HTMLSelectElement).value = String(i); rS.value = String(i); iUnit.textContent = unitOf(i); iE.clear(); }
    const series = new Map<string, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const r = now(), rg = RANGES[ri], Ir = r.I * rg.k;
      if (Ir > rg.max * 1.02) { c.msg.say(S.over); return; }
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || u < 0 || i < 0) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, U, SV.minor) && B.readOk(i, Ir, rg.minor);
      const IA = i / rg.k, k = dev === 'vac' ? hl : il, key = `${dev}${k}`;
      table.add({ dev, k, U: u, I: IA, ok, self: r.self });
      const ch = dev === 'vac' ? chV : chG;
      if (!series.has(key)) series.set(key, ch.add({ name: setting(dev, k), color: COLORS[dev === 'vac' ? k + 1 : k], points: [[0, 0]] }));
      const s = series.get(key)!; s.points.push([u, IA * (dev === 'vac' ? 1e3 : 1e6)]); s.points.sort((p, q) => p[0] - q[0]); ch.draw();
      c.msg.say(ok ? S.ok : S.bad(`${c.n(kit.toDivision(U, SV.minor), 0)} ${S.V}`, `${c.n(kit.toDivision(Ir, rg.minor), rg.minor < 0.1 ? 2 : rg.minor < 1 ? 1 : 0)} ${unitOf(ri)}`));
      c.result({ device: dev, setting: k, U_V: u, I_A: IA });
    }, 'pri');
    c.panel(c.group('', dS.el, hS.el, iS.el, uS.el), c.group('', rS.el, uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.d, cell: (r) => S.devs[r.dev] },
      { head: S.col.s, cell: (r) => (r.dev === 'vac' ? `${S.heat}: ${S.heats[r.k]}` : `${S.ion}: ${S.ions[r.k]}`) },
      { head: S.col.U, cell: (r) => c.n(r.U, 0) },
      { head: S.col.I, cell: (r) => (r.dev === 'vac' ? `${c.n(r.I * 1e3, 1)} ${RANGES[2].unit[L]}` : `${c.n(r.I * 1e6, 0)} ${RANGES[0].unit[L]}`) },
      { head: S.col.k, cell: (r) => (r.dev === 'vac' ? '—' : r.self ? S.ks : S.ka) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chV = c.chart({ title: S.chV, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), x: [0, 400], y: [0, 25], legend: true });
    const chG = c.chart({ title: S.chG, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мкА', 'I, µA'), x: [0, 400], y: [0, 40], autoY: true, legend: true });

    const parts = Array.from({ length: 40 }, (_, i) => ({ x: (i * 53) % 230, y: (i * 37) % 80, s: 0.7 + ((i * 13) % 10) / 15 }));
    c.view3d(() => ({ dev, hl, il, U, now: now() }));
    c.loop((dt) => {
      const r = now(), rg = RANGES[ri];
      const f = dev === 'vac' ? r.I / 0.02 : Math.min((r.I * 1e6) / 30, 1);
      sI += (r.I * rg.k - sI) * Math.min(1, dt * 6); sU += (U - sU) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 14, 14, 872, 422, '#fff', D.rule, 8);
      const n = Math.round(parts.length * Math.min(f, 1));
      if (dev === 'vac') {
        // glass bulb with a heated filament (cathode) and a plate (anode)
        ctx.fillStyle = 'rgba(220,232,245,0.45)'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(245, 140, 185, 92, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        const hot = [0.45, 0.7, 1][hl];
        B.glowAt(ctx, 110, 140, hot, 30);
        ctx.strokeStyle = `rgb(${200 + 55 * hot},${90 + 80 * hot},40)`; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let i = 0; i <= 8; i++) ctx.lineTo(110 + (i % 2 ? 6 : -6), 100 + i * 10);
        ctx.stroke();
        kit.box(ctx, 360, 85, 12, 110, '#9aa0ab', D.metalDark, 2);
        if (U > 0 && r.I < I_SAT[hl] * 0.98) { ctx.fillStyle = `rgba(47,111,223,${0.25 * hot})`; ctx.beginPath(); ctx.ellipse(132, 140, 26, 44, 0, 0, 2 * Math.PI); ctx.fill(); kit.txt(ctx, S.cloud, 150, 204, { size: 11, color: D.ac }); }
        for (let i = 0; i < n; i++) { const p = parts[i]; p.x = (p.x + dt * 160 * p.s) % 236; kit.circle(ctx, 120 + p.x, 102 + p.y, 3, D.ac, null); }
        kit.txt(ctx, `${S.cath} −`, 110, 74, { size: 12, weight: 600 }); kit.txt(ctx, `${S.an} +`, 366, 74, { size: 12, weight: 600 });
        B.wire(ctx, [[110, 180], [110, 300], [170, 300]]);
        B.wire(ctx, [[372, 140], [450, 140], [450, 300], [400, 300]]);
      } else {
        const self = r.self;
        kit.box(ctx, 70, 95, 350, 90, self ? 'rgba(205,95,205,0.38)' : 'rgba(220,232,245,0.45)', D.line, 40);
        kit.box(ctx, 88, 108, 10, 64, '#9aa0ab', D.metalDark, 2); kit.box(ctx, 392, 108, 10, 64, '#9aa0ab', D.metalDark, 2);
        if (il > 0) {
          kit.box(ctx, 190, 26, 110, 28, '#e9e2fb', D.line, 6); kit.txt(ctx, S.ion, 245, 40, { size: 11, weight: 600, color: '#6a3fc8' });
          for (const x of [210, 245, 280]) kit.arrow(ctx, x, 56, x, 92, '#8a5cf0', 1.2 + 0.4 * il, 7);
        }
        for (let i = 0; i < n; i++) {
          const p = parts[i]; p.x = (p.x + dt * (self ? 200 : 90) * p.s) % 280;
          kit.circle(ctx, 105 + p.x, 112 + p.y * 0.7, 2.5, D.ac, null);
          kit.txt(ctx, '+', 385 - p.x * 0.8, 120 + ((p.y * 0.6 + 20) % 56), { size: 12, weight: 700, color: D.red });
        }
        kit.txt(ctx, `${S.cath} −`, 93, 82, { size: 12, weight: 600 }); kit.txt(ctx, `${S.an} +`, 397, 82, { size: 12, weight: 600 });
        B.wire(ctx, [[93, 172], [93, 300], [170, 300]]);
        B.wire(ctx, [[402, 140], [450, 140], [450, 300], [400, 300]]);
      }
      // supply with a voltmeter across it, ammeter in series
      B.cell(ctx, 170, 300, 240, 300, { plusFirst: false, label: `0…400 ${S.V}`, side: 1 });
      B.wire(ctx, [[240, 300], [320, 300]]);
      B.meterSym(ctx, 320, 300, 400, 300, 'A');
      B.wire(ctx, [[150, 300], [150, 360], [178, 360]]); B.wire(ctx, [[232, 360], [262, 360], [262, 300]]);
      B.meterSym(ctx, 232, 360, 178, 360, 'V');
      B.node(ctx, 150, 300); B.node(ctx, 262, 300);
      // meters with magnifiers
      Q.meterZ(ctx, MV, sU, SV, { letter: 'V', unit: S.V, lang: c.lang }, [494, 190, 186, 76], S.zoom);
      Q.meterZ(ctx, MA, sI, rg, { letter: rg.k === 1e6 ? 'µA' : 'mA', unit: unitOf(ri), lang: c.lang }, [696, 190, 186, 76], S.zoom);
      if (r.I * rg.k > rg.max * 1.02) kit.txt(ctx, '!', MA.x + MA.w - 22, MA.y + 26, { size: 16, weight: 700, color: D.red });
      // theory curve with the working point
      const ymax = dev === 'vac' ? 25 : 40, curve: [number, number][] = [];
      for (let u = 0; u <= 400; u += 2) {
        const y = dev === 'vac' ? vacuum(u, I_SAT[hl]) * 1e3 : gas(u, il ? IONIZER[il - 1] : 0, il > 0).I * 1e6;
        if (y > ymax) break;
        curve.push([u, y]);
      }
      const g = M.plot(ctx, { x: 540, y: 300, w: 320, h: 104, xr: [0, 400], yr: [0, ymax], xStep: 100, yStep: dev === 'vac' ? 5 : 10, xLabel: c.t('U, В', 'U, V'), yLabel: c.t(`I, ${dev === 'vac' ? 'мА' : 'мкА'}`, `I, ${dev === 'vac' ? 'mA' : 'µA'}`), fmt: (x) => kit.numShort(x, 0, c.lang), lines: [{ pts: curve, color: '#c9ccd3', width: 1.5 }] });
      const yv = r.I * (dev === 'vac' ? 1e3 : 1e6);
      if (yv <= ymax) kit.circle(ctx, g.X(U), g.Y(yv), 5, D.red, null);
      else kit.arrow(ctx, g.X(U), g.Y(ymax) + 22, g.X(U), g.Y(ymax) + 4, D.red, 2, 8);
      const state = r.I === 0 ? S.none : dev === 'vac' ? (r.I >= I_SAT[hl] - 1e-12 ? S.sat : '') : r.self ? S.self : S.nonself;
      kit.txt(ctx, `${S.devs[dev]} · ${setting(dev, dev === 'vac' ? hl : il)}`, 245, 404, { size: 12, color: D.mute });
      if (state) kit.txt(ctx, state, 245, 424, { size: 13, weight: 600, color: r.self ? '#a23ca2' : r.I === 0 ? D.mute : D.ink });
    });
    c.msg.say(c.t('Аспапты таңдап, кернеуді біртіндеп арттырыңыз да, екі аспаптың көрсетуін жазыңыз.', 'Choose a device, raise the voltage step by step and record the readings of both meters.'));
  },
});
