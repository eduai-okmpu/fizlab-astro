/** 10.3D-7 Current in a vacuum and in gases: the vacuum diode (three-halves law, saturation) and a gas discharge (non-self-sustained and self-sustained). */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as M from '../_lib/D-mech';
import { I_SAT, IONIZER, U_B, vacuum, vacSatU, gas } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Вакуумдағы және газдағы электр тогының вольт-амперлік сипаттамаларын зерттеу, қанығу тогын және газ разрядының түрлерін бақылау.',
    equipment: ['Вакуумдық диод (қыздырылатын катод және анод)', 'Газ толтырылған разряд түтігі және ультракүлгін ионизатор', 'Реттелетін ток көзі ($0$…$400$ В)', 'Миллиамперметр, микроамперметр, вольтметр'],
    theory: [
      'Вакуумда еркін заряд тасушылар жоқ. Катодты қыздырғанда одан электрондар ұшып шығады — бұл термоэлектрондық эмиссия. Анодқа оң кернеу берсе, электрондар анодқа ұшып, тізбекте ток жүреді. Кері кернеуде ток жоқ: вакуумдық диод токты бір бағытта өткізеді.',
      'Кернеу аз болғанда катод маңында электрондар бұлты (кеңістік заряды) жиналады. Кернеу артқанда ток «үштен екі» заңы бойынша өседі: $$I = k U^{3/2}$$ Катод шығаратын электрондардың бәрі анодқа жеткенде ток өспейді — бұл қанығу тогы. Катод неғұрлым қатты қызса, қанығу тогы соғұрлым үлкен.',
      'Қалыпты жағдайда газ — диэлектрик. Ионизатор (ультракүлгін сәуле, жалын, рентген сәулесі) газ молекулаларын иондайды, сонда электрондар мен оң иондар пайда болып, ток жүреді. Ионизаторды өшірсе, ток тоқтайды — бұл тәуелді разряд. Барлық иондар электродтарға жеткенде ток қанығады.',
      'Кернеу одан әрі артқанда электрондар соққылық иондау жасап, ток көбейеді. Тесілу кернеуінде $U_т$ разряд тәуелсіз болады: ол ионизаторсыз да жүреді, түтік жарқырайды. Тәуелсіз разряд түрлері: солғын, ұшқын, доғалық, тәждік разряд.',
    ],
    steps: [
      'Вакуумдық диодты таңдаңыз. Қыздыру деңгейін қойып, анод кернеуін біртіндеп $400$ В-қа дейін арттырыңыз, $8$–$10$ нүктені жазыңыз.',
      'Басқа қыздыру деңгейімен қайталаңыз. Қанығу тогын салыстырыңыз.',
      'Газ разряды түтігін таңдаңыз. Ионизаторды қосып, кернеуді арттырыңыз. Тесілу кернеуіне дейін және одан кейін нүктелер жазыңыз.',
      'Ионизаторды өшіріп, тесілуге дейін және одан кейін не болатынын бақылаңыз.',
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
    equipment: ['A vacuum diode (heated cathode and anode)', 'A gas discharge tube and an ultraviolet ionizer', 'An adjustable supply ($0$…$400$ V)', 'A milliammeter, a microammeter and a voltmeter'],
    theory: [
      'There are no free charge carriers in a vacuum. A heated cathode gives off electrons — this is thermionic emission. With a positive voltage on the anode the electrons fly to it and a current flows. With the reverse voltage there is no current: a vacuum diode conducts in one direction only.',
      'At a low voltage a cloud of electrons (a space charge) gathers near the cathode. As the voltage rises the current grows by the three-halves law: $$I = k U^{3/2}$$ When every electron the cathode gives off reaches the anode the current stops rising — this is the saturation current. The hotter the cathode, the larger the saturation current.',
      'Normally a gas is an insulator. An ionizer (ultraviolet light, a flame, X-rays) ionizes the gas molecules, making electrons and positive ions, and a current flows. Switch the ionizer off and the current stops — this is a non-self-sustained discharge. When all the ions reach the electrodes the current saturates.',
      'At a higher voltage electrons cause impact ionisation and the current multiplies. At the breakdown voltage $U_b$ the discharge becomes self-sustained: it goes on without the ionizer and the tube glows. Types of self-sustained discharge: glow, spark, arc and corona discharge.',
    ],
    steps: [
      'Choose the vacuum diode. Set the heating level and raise the anode voltage step by step up to $400$ V, recording $8$–$10$ points.',
      'Repeat with another heating level. Compare the saturation currents.',
      'Choose the gas discharge tube. Switch on the ionizer and raise the voltage. Record points before and after the breakdown voltage.',
      'Switch the ionizer off and see what happens before and after breakdown.',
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

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Вакуумдық диод немесе газ разряды түтігі, ток көзі, вольтметр мен амперметр көрсетулері және вольт-амперлік сипаттама', dev: 'Аспап', devs: { vac: 'Вакуумдық диод', gas: 'Газ разряды түтігі' } as Record<Dev, string>, heat: 'Катодты қыздыру', heats: ['әлсіз', 'орташа', 'күшті'], ion: 'Ионизатор', ions: ['өшірулі', 'әлсіз', 'орташа', 'күшті'], U: 'Кернеу U', V: 'В', mA: 'мА', uA: 'мкА', cath: 'Катод', an: 'Анод', cloud: 'Кеңістік заряды', sat: 'Қанығу тогы', self: 'Тәуелсіз разряд: түтік жарқырайды', nonself: 'Тәуелді разряд', none: 'Ток жоқ', off: 'шкаладан тыс', col: { n: '№', d: 'Аспап', s: 'Режим', U: 'U, В', I: 'I', u: 'Бірлік', k: 'Разряд' }, chV: 'Вакуумдық диодтың сипаттамасы', chG: 'Газ разрядының сипаттамасы', ka: 'тәуелді', ks: 'тәуелсіз', rec: 'Жазылды.' },
      { scene: 'A vacuum diode or a gas discharge tube, a supply, voltmeter and ammeter readings and the current–voltage curve', dev: 'Device', devs: { vac: 'Vacuum diode', gas: 'Gas discharge tube' } as Record<Dev, string>, heat: 'Cathode heating', heats: ['low', 'medium', 'high'], ion: 'Ionizer', ions: ['off', 'weak', 'medium', 'strong'], U: 'Voltage U', V: 'V', mA: 'mA', uA: 'µA', cath: 'Cathode', an: 'Anode', cloud: 'Space charge', sat: 'Saturation current', self: 'Self-sustained discharge: the tube glows', nonself: 'Non-self-sustained discharge', none: 'No current', off: 'off scale', col: { n: 'No.', d: 'Device', s: 'Setting', U: 'U, V', I: 'I', u: 'Unit', k: 'Discharge' }, chV: 'Vacuum diode characteristic', chG: 'Gas discharge characteristic', ka: 'non-self-sustained', ks: 'self-sustained', rec: 'Recorded.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let dev: Dev = 'vac', hl = 1, il = 2, U = 0, sI = 0;
    const read = () => {
      if (dev === 'vac') { const I = vacuum(U, I_SAT[hl]) * 1e3; return { I: Math.round(I * 100) / 100, unit: S.mA, self: false, f: I / 20 }; }
      const g = gas(U, il ? IONIZER[il - 1] : 0, il > 0), I = g.I * 1e6;
      return { I: Math.round(I * 10) / 10, unit: S.uA, self: g.self, f: Math.min(I / 30, 1) };
    };
    const setting = (d: Dev, k: number) => (d === 'vac' ? `${S.heat}: ${S.heats[k]}` : `${S.ion}: ${S.ions[k]}`);
    const dS = c.select<Dev>({ label: S.dev, options: (['vac', 'gas'] as Dev[]).map((v) => ({ value: v, text: S.devs[v] })), value: dev, onChange: (v) => { dev = v; } });
    const hS = c.select<string>({ label: S.heat, options: S.heats.map((x, i) => ({ value: String(i), text: x })), value: '1', onChange: (v) => { hl = Number(v); } });
    const iS = c.select<string>({ label: S.ion, options: S.ions.map((x, i) => ({ value: String(i), text: x })), value: '2', onChange: (v) => { il = Number(v); } });
    const uS = c.slider({ label: S.U, unit: S.V, min: 0, max: 400, step: 5, value: 0, digits: 0, onInput: (v) => { U = v; } });
    type Row = { dev: Dev; k: number; U: number; I: number; self: boolean };
    const series = new Map<string, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const r = read(), k = dev === 'vac' ? hl : il, key = `${dev}${k}`;
      table.add({ dev, k, U, I: r.I, self: r.self });
      const ch = dev === 'vac' ? chV : chG;
      if (!series.has(key)) series.set(key, ch.add({ name: setting(dev, k), color: COLORS[dev === 'vac' ? k + 1 : k], points: [[0, 0]] }));
      const s = series.get(key)!; s.points.push([U, r.I]); s.points.sort((p, q) => p[0] - q[0]); ch.draw();
      c.msg.say(`${S.rec} U = ${c.n(U, 0)} ${S.V}, I = ${c.n(r.I, dev === 'vac' ? 2 : 1)} ${r.unit}`);
      c.result({ device: dev, setting: k, U, I: r.I, unit: dev === 'vac' ? 'mA' : 'uA' });
    }, 'pri');
    c.panel(c.group('', dS.el, hS.el, iS.el), c.group('', uS.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.d, cell: (r) => S.devs[r.dev] },
      { head: S.col.s, cell: (r) => (r.dev === 'vac' ? S.heats[r.k] : S.ions[r.k]) },
      { head: S.col.U, cell: (r) => c.n(r.U, 0) },
      { head: S.col.I, cell: (r) => c.n(r.I, r.dev === 'vac' ? 2 : 1) },
      { head: S.col.u, cell: (r) => (r.dev === 'vac' ? S.mA : S.uA) },
      { head: S.col.k, cell: (r) => (r.dev === 'vac' ? '—' : r.self ? S.ks : S.ka) },
    ]);
    const chV = c.chart({ title: S.chV, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мА', 'I, mA'), x: [0, 400], y: [0, 25], legend: true });
    const chG = c.chart({ title: S.chG, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, мкА', 'I, µA'), x: [0, 400], y: [0, 40], autoY: true, legend: true });

    const parts = Array.from({ length: 40 }, (_, i) => ({ x: (i * 53) % 230, y: (i * 37) % 80, s: 0.7 + ((i * 13) % 10) / 15 }));
    c.loop((dt) => {
      const r = read();
      sI += (r.I - sI) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 14, 14, 872, 422, '#fff', D.rule, 8);
      const n = Math.round(parts.length * Math.min(r.f, 1));
      if (dev === 'vac') {
        // glass bulb
        ctx.fillStyle = 'rgba(220,232,245,0.45)'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(235, 150, 175, 95, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        const hot = [0.45, 0.7, 1][hl];
        B.glowAt(ctx, 110, 150, hot, 30);
        ctx.strokeStyle = `rgb(${200 + 55 * hot},${90 + 80 * hot},40)`; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let i = 0; i <= 8; i++) ctx.lineTo(110 + (i % 2 ? 6 : -6), 110 + i * 10);
        ctx.stroke();
        kit.box(ctx, 340, 95, 12, 110, '#9aa0ab', D.metalDark, 2);
        if (U > 0 && r.I < I_SAT[hl] * 1e3 * 0.98) { ctx.fillStyle = `rgba(47,111,223,${0.25 * hot})`; ctx.beginPath(); ctx.ellipse(132, 150, 26, 44, 0, 0, 2 * Math.PI); ctx.fill(); kit.txt(ctx, S.cloud, 150, 218, { size: 11, color: D.ac }); }
        for (let i = 0; i < n; i++) { const p = parts[i]; p.x = (p.x + dt * 160 * p.s) % 220; kit.circle(ctx, 120 + p.x, 112 + p.y, 3, D.ac, null); }
        kit.txt(ctx, `${S.cath} −`, 110, 80, { size: 12, weight: 600 }); kit.txt(ctx, `${S.an} +`, 346, 80, { size: 12, weight: 600 });
        B.wire(ctx, [[110, 190], [110, 300], [180, 300]]);
        B.wire(ctx, [[352, 150], [440, 150], [440, 300], [360, 300]]);
      } else {
        const self = r.self;
        kit.box(ctx, 70, 105, 330, 90, self ? 'rgba(205,95,205,0.38)' : 'rgba(220,232,245,0.45)', D.line, 40);
        kit.box(ctx, 88, 118, 10, 64, '#9aa0ab', D.metalDark, 2); kit.box(ctx, 372, 118, 10, 64, '#9aa0ab', D.metalDark, 2);
        if (il > 0) {
          kit.box(ctx, 180, 30, 110, 30, '#e9e2fb', D.line, 6); kit.txt(ctx, `${S.ion}`, 235, 45, { size: 11, weight: 600, color: '#6a3fc8' });
          for (const x of [200, 235, 270]) kit.arrow(ctx, x, 62, x, 100, '#8a5cf0', 1.2 + 0.4 * il, 7);
        }
        for (let i = 0; i < n; i++) {
          const p = parts[i]; p.x = (p.x + dt * (self ? 200 : 90) * p.s) % 260;
          kit.circle(ctx, 105 + p.x, 122 + (p.y * 0.7), 2.5, D.ac, null);
          kit.txt(ctx, '+', 365 - p.x * 0.8, 130 + ((p.y * 0.6 + 20) % 56), { size: 12, weight: 700, color: D.red });
        }
        kit.txt(ctx, `${S.cath} −`, 93, 92, { size: 12, weight: 600 }); kit.txt(ctx, `${S.an} +`, 377, 92, { size: 12, weight: 600 });
        B.wire(ctx, [[93, 182], [93, 300], [180, 300]]);
        B.wire(ctx, [[382, 150], [440, 150], [440, 300], [360, 300]]);
      }
      B.cell(ctx, 180, 300, 240, 300, { plusFirst: false, label: `0…400 ${S.V}`, side: 1 });
      B.wire(ctx, [[240, 300], [300, 300]]);
      B.meterSym(ctx, 300, 300, 360, 300, dev === 'vac' ? S.mA : S.uA);
      M.readout(ctx, 40, 360, 180, S.U, `${c.n(U, 0)} ${S.V}`);
      M.readout(ctx, 240, 360, 200, 'I', `${c.n(sI, dev === 'vac' ? 2 : 1)} ${r.unit}`);
      // live curve
      const ymax = dev === 'vac' ? 25 : 40, curve: [number, number][] = [];
      for (let u = 0; u <= 400; u += 2) {
        const y = dev === 'vac' ? vacuum(u, I_SAT[hl]) * 1e3 : gas(u, il ? IONIZER[il - 1] : 0, il > 0).I * 1e6;
        if (y > ymax) break;
        curve.push([u, y]);
      }
      const g = M.plot(ctx, { x: 520, y: 50, w: 340, h: 250, xr: [0, 400], yr: [0, ymax], xStep: 100, yStep: dev === 'vac' ? 5 : 10, xLabel: c.t('U, В', 'U, V'), yLabel: c.t(`I, ${dev === 'vac' ? 'мА' : 'мкА'}`, `I, ${dev === 'vac' ? 'mA' : 'µA'}`), fmt: (x) => kit.numShort(x, 0, c.lang), lines: [{ pts: curve, color: '#c9ccd3', width: 1.5 }] });
      if (r.I <= ymax) kit.circle(ctx, g.X(U), g.Y(r.I), 5, D.red, null);
      else { kit.arrow(ctx, g.X(U), g.Y(ymax) + 24, g.X(U), g.Y(ymax) + 4, D.red, 2, 8); kit.txt(ctx, S.off, Math.min(g.X(U), 800), g.Y(ymax) + 36, { size: 11, color: D.red }); }
      if (dev === 'vac') kit.line(ctx, g.X(Math.min(vacSatU(I_SAT[hl]), 400)), g.Y(0), g.X(Math.min(vacSatU(I_SAT[hl]), 400)), g.Y(ymax), D.mute, 1, [3, 4]);
      else kit.line(ctx, g.X(U_B), g.Y(0), g.X(U_B), g.Y(ymax), D.mute, 1, [3, 4]);
      const state = r.I === 0 ? S.none : dev === 'vac' ? (r.I >= I_SAT[hl] * 1e3 - 1e-9 ? S.sat : '') : r.self ? S.self : S.nonself;
      if (state) kit.txt(ctx, state, 690, 372, { size: 13, weight: 600, color: r.self ? '#a23ca2' : r.I === 0 ? D.mute : D.ink });
      kit.txt(ctx, `${S.devs[dev]} · ${setting(dev, dev === 'vac' ? hl : il)}`, 690, 400, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Аспапты таңдап, кернеуді біртіндеп арттырыңыз.', 'Choose a device and raise the voltage step by step.'));
  },
});
