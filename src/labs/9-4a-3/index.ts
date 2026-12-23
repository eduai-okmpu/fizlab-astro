/** 9.4A-3 The photoelectric effect: find the stopping voltage for several wavelengths, then h and A from the U(ν) graph. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as B from '../_lib/B-circuit';
import * as QJ from '../_lib/QA-J';
import { METALS, photonEnergy, frequency, kmax, stopVoltage, photocurrent, fitLine, E } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Фотоэффекттің заңдылықтарын зерттеу: тежеуші кернеудің жарық жиілігіне тәуелділігін өлшеп, Планк тұрақтысын және металдан электронның шығу жұмысын анықтау.',
    equipment: ['Фотоэлемент (вакуумды шыны баллон, катод және анод)', 'Толқын ұзындығы өзгеретін жарық көзі', 'Микроамперметр', 'Вольтметр', 'Кернеуі және полярлығы реттелетін ток көзі'],
    theory: [
      'Жарық металға түскенде одан электрондар ұшып шығады. Бұл — фотоэффект. Эйнштейн теңдеуі: $$hν = A + {mv^2}/2$$ мұндағы $A$ — шығу жұмысы, $h = 6,63·10^{-34} "Дж·с"$.',
      'Анодқа кері кернеу берсек, электрондар тежеледі. Ток тоқтайтын кернеу $U_"т"$ — тежеуші кернеу: $$eU_"т" = {mv^2}/2 = hν - A$$',
      'Сондықтан $U_"т"(ν)$ графигі — түзу. Оның еңісі $h/e$-ге тең, ал $ν$ осімен қиылысуы фотоэффектінің қызыл шекарасын береді: $$ν_0 = A/h$$',
      'Жарық интенсивтілігі тек қанығу тогын арттырады, ал электрондардың ең үлкен энергиясы тек жиілікке тәуелді.',
    ],
    steps: [
      'Катод металын және толқын ұзындығын таңдаңыз. Кернеу $U = 0$ кезінде микроамперметр ток көрсете ме?',
      'Кернеуді теріс жаққа біртіндеп азайтыңыз. Ток дәл нөлге айналатын кернеуді табыңыз да, оны ток көзінің вольтметрінен лупа арқылы оқыңыз. Бұл — тежеуші кернеу $U_"т"$.',
      'Оның шамасын енгізіп, «Кестеге жазу» батырмасын басыңыз. Бірдей металл үшін кемінде 4 түрлі толқын ұзындығымен қайталаңыз.',
      'График $U_"т"(ν)$ бойынша еңісті тауып, $h = e·{ΔU_"т"}/{Δν}$ есептеңіз. Қызыл шекараны графиктен анықтаңыз.',
      'Интенсивтілікті өзгертіп, тежеуші кернеудің өзгермейтінін тексеріңіз.',
    ],
    questions: [
      'Неге тежеуші кернеу жарық интенсивтілігіне тәуелді емес?',
      'Цезий мен мырыш үшін түзулердің еңістері бірдей ме? Неге?',
      'Неге қызыл шекарадан ұзын толқынды жарық, қаншалықты жарқын болса да, фотоэффект тудырмайды?',
      'Сіз алған $h$ мәні кестедегі мәннен қаншаға ерекшеленеді?',
    ],
  },
  en: {
    aim: 'To study the laws of the photoelectric effect: measure how the stopping voltage depends on the frequency of light, and find the Planck constant and the work function of the metal.',
    equipment: ['A photocell (vacuum glass bulb with a cathode and an anode)', 'A light source of adjustable wavelength', 'A microammeter', 'A voltmeter', 'A power supply with adjustable voltage and polarity'],
    theory: [
      'Light falling on a metal knocks electrons out of it: the photoelectric effect. Einstein’s equation: $$hν = A + {mv^2}/2$$ where $A$ is the work function and $h = 6.63·10^{-34} "J·s"$.',
      'A reverse voltage on the anode slows the electrons down. The voltage at which the current stops is the stopping voltage $U_"s"$: $$eU_"s" = {mv^2}/2 = hν - A$$',
      'So the graph of $U_"s"(ν)$ is a straight line. Its slope is $h/e$, and it crosses the $ν$ axis at the threshold (red limit): $$ν_0 = A/h$$',
      'Brighter light only raises the saturation current; the largest energy of the electrons depends only on the frequency.',
    ],
    steps: [
      'Choose the cathode metal and the wavelength. Does the microammeter show a current at $U = 0$?',
      'Lower the voltage step by step into negative values. Find the voltage at which the current just becomes zero and read it on the supply’s voltmeter through the magnifier: this is the stopping voltage $U_"s"$.',
      'Enter its size and press "Record in the table". Repeat for at least 4 wavelengths with the same metal.',
      'From the $U_"s"(ν)$ graph find the slope and work out $h = e·{ΔU_"s"}/{Δν}$. Read the threshold frequency from the graph.',
      'Change the intensity and check that the stopping voltage stays the same.',
    ],
    questions: [
      'Why does the stopping voltage not depend on the intensity of light?',
      'Do the lines for caesium and zinc have the same slope? Why?',
      'Why does light with a wavelength longer than the red limit cause no effect, however bright it is?',
      'How far is your value of $h$ from the table value?',
    ],
  },
};

const W = 900, H = 480;
const CATH = 400, AN = 268, MIDY = 175;
// px/s² per volt, chosen so that an electron of energy eU just stops at the anode at −U
const MA: B.MeterGeo = { x: 480, y: 22, w: 200, h: 160 };
const PS = { x: 480, y: 212, w: 406, h: 258 };
const VM: B.MeterGeo = { x: 492, y: 300, w: 196, h: 160 };
const VZ: [number, number, number, number] = [702, 320, 170, 76];
const VR: B.Range = { min: -5, max: 5, minor: 0.2, major: 1 };
const ACC = 110 ** 2 / (2 * (CATH - AN - 10));

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Фотоэлемент, жарық көзі, микроамперметр, вольтметр және энергия диаграммасы', metal: 'Катод металы', lam: 'Толқын ұзындығы λ', int: 'Интенсивтілік', U: 'Анод кернеуі U', Us: 'Тежеуші кернеу Uт', need: 'Тежеуші кернеуді енгізіңіз.', none: 'Бұл толқын ұзындығында фотоэффект жоқ: фотон энергиясы шығу жұмысынан аз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Uт = ${v} В. Ток дәл нөлге айналатын кернеуді іздеңіз.`, uv: 'УК', lamp: 'Жарық көзі', cath: 'катод', anode: 'анод', diag: 'Энергия, эВ', ph: 'Фотон hν', A: 'Шығу жұмысы A', Ek: 'Eк max', col: { n: '№', m: 'Металл', l: 'λ, нм', nu: 'ν, 10¹⁴ Гц', U: 'Uт, В', E: 'Eк max, эВ', ch: 'Тексеру' }, chart: 'Тежеуші кернеудің жиілікке тәуелділігі', hval: (h: string, a: string) => `Графиктен: $h ≈ ${h}·10^{-34} "Дж·с"$, $A ≈ ${a} "эВ"$`, V: 'В', uA: 'мкА', nm: 'нм' },
      { scene: 'A photocell, a light source, a microammeter, a voltmeter and an energy diagram', metal: 'Cathode metal', lam: 'Wavelength λ', int: 'Intensity', U: 'Anode voltage U', Us: 'Stopping voltage Us', need: 'Enter the stopping voltage.', none: 'No photoelectric effect at this wavelength: the photon energy is less than the work function.', ok: 'Correct!', bad: (v: string) => `Wrong. Us = ${v} V. Look for the voltage at which the current just becomes zero.`, uv: 'UV', lamp: 'Lamp', cath: 'cathode', anode: 'anode', diag: 'Energy, eV', ph: 'Photon hν', A: 'Work function A', Ek: 'Ek max', col: { n: 'No.', m: 'Metal', l: 'λ, nm', nu: 'ν, 10¹⁴ Hz', U: 'Us, V', E: 'Ek max, eV', ch: 'Check' }, chart: 'Stopping voltage against frequency', hval: (h: string, a: string) => `From the graph: $h ≈ ${h}·10^{-34} "J·s"$, $A ≈ ${a} "eV"$`, V: 'V', uA: 'µA', nm: 'nm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, lam = 450, inten = 60, U = 0, shownI = 0;
    const A = () => METALS[mi].A;
    const I = () => photocurrent(U, lam, A(), inten);
    const mSel = c.select<string>({ label: S.metal, options: METALS.map((m, i) => ({ value: String(i), text: `${m[c.lang]} (A = ${c.n(m.A, 2)} ${c.t('эВ', 'eV')})` })), value: '0', onChange: (v) => { mi = Number(v); usE.clear(); } });
    const lS = c.slider({ label: S.lam, unit: S.nm, min: 200, max: 700, step: 5, value: lam, onInput: (v) => { lam = v; usE.clear(); } });
    const iS = c.slider({ label: S.int, unit: '%', min: 0, max: 100, step: 10, value: inten, onInput: (v) => (inten = v) });
    const uS = c.slider({ label: S.U, unit: S.V, min: -5, max: 3, step: 0.05, value: 0, digits: 2, onInput: (v) => (U = v) });
    const usE = c.entry({ label: S.Us, unit: S.V });
    type Row = { m: number; lam: number; Us: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = usE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const t = stopVoltage(lam, A());
      if (t <= 0) { c.msg.say(S.none); return; }
      const ok = Math.abs(Math.abs(a) - t) <= 0.1;
      table.add({ m: mi, lam, Us: Math.abs(a), ok });
      series[mi].points.push([frequency(lam) / 1e14, Math.abs(a)]);
      const pts = series[mi].points;
      if (new Set(pts.map((p) => p[0])).size >= 2) {
        const f = fitLine(pts);
        fit.points = [[4, f.a + f.b * 4], [15.5, f.a + f.b * 15.5]];
        hNote.set(S.hval(c.n((f.b * E) / 1e14 / 1e-34, 2), c.n(-f.a, 2)));
      }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 2)));
      c.result({ metal: METALS[mi].id, lambda_nm: lam, Us_V: Math.abs(a) });
    }, 'pri');
    const hNote = c.note('');
    c.panel(c.group('', mSel.el, lS.el, iS.el), c.group('', uS.el, usE.el, c.acts(recB), hNote.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => METALS[r.m][c.lang] },
      { head: S.col.l, cell: (r) => c.n(r.lam, 0) },
      { head: S.col.nu, cell: (r) => c.n(frequency(r.lam) / 1e14, 2) },
      { head: S.col.U, cell: (r) => c.n(r.Us, 2) },
      { head: S.col.E, cell: (r) => c.n(r.Us, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ν, 10¹⁴ Гц', 'ν, 10¹⁴ Hz'), yLabel: c.t('Uт, В', 'Us, V'), x: [4, 15.5], y: [0, 5], legend: true });
    const COLS = ['#d9822b', '#7a4fc2', '#2f8a4a', '#0b7285', '#2f6fdf', '#b5651d', '#62656f'];
    const series = METALS.map((m, i) => chart.add({ name: m.id, color: COLS[i], points: [], dots: true }));
    const fit = chart.add({ name: '', color: '#9aa1ad', points: [], dash: [6, 4] });

    type El = { x: number; y: number; v: number; vy: number };
    const els: El[] = [], phs: { p: number; y: number }[] = [];
    let acc = 0, pacc = 0;
    c.view3d(() => ({ m: METALS[mi], lam, inten, U, I: I(), A: A() }));
    c.loop((dt, T) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6);
      const ek = kmax(lam, A()), flux = (inten / 100) * (lam / 400);
      // photons from the lamp to the cathode
      pacc += dt * 14 * flux;
      while (pacc > 1) { pacc--; phs.push({ p: 0, y: (Math.random() - 0.5) * 70 }); }
      for (const p of phs) p.p += dt * 1.6;
      for (let i = phs.length - 1; i >= 0; i--) if (phs[i].p >= 1) phs.splice(i, 1);
      // electrons: start at the cathode with energy 0…Ek, field pushes them by U
      if (ek > 0) { acc += dt * 30 * flux; while (acc > 1 && els.length < 80) { acc--; els.push({ x: CATH - 4, y: MIDY + (Math.random() - 0.5) * 90, v: -110 * Math.sqrt(Math.random() * ek + 0.03), vy: (Math.random() - 0.5) * 12 }); } }
      for (const e of els) { e.v -= ACC * U * dt; e.x += e.v * dt; e.y += e.vy * dt; }
      for (let i = els.length - 1; i >= 0; i--) if (els[i].x <= AN + 6 || els[i].x > CATH) els.splice(i, 1);

      st.begin();
      // lamp and beam
      const col = F.wavelengthColor(lam);
      kit.box(ctx, 24, 34, 100, 56, '#e9ecf1', D.line, 6);
      kit.circle(ctx, 110, 62, 12, F.wavelengthColor(lam, 0.3 + 0.7 * inten / 100), D.line);
      kit.txt(ctx, S.lamp, 56, 62, { size: 11, color: D.mute });
      kit.txt(ctx, `λ = ${c.n(lam, 0)} ${S.nm}${lam < 380 ? ' (' + S.uv + ')' : ''}`, 74, 106, { size: 12, weight: 600 });
      ctx.fillStyle = F.wavelengthColor(lam, 0.08 + 0.25 * inten / 100);
      ctx.beginPath(); ctx.moveTo(122, 52); ctx.lineTo(122, 72); ctx.lineTo(CATH - 6, MIDY + 50); ctx.lineTo(CATH - 6, MIDY - 50); ctx.closePath(); ctx.fill();
      for (const p of phs) {
        const x = 124 + (CATH - 130) * p.p, y = 62 + (MIDY - 62) * p.p + p.y * p.p * 0.9;
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
        for (let k = 0; k <= 12; k++) { const xx = x - 14 + k * 1.6, yy = y - 8 + k * 0.6 + Math.sin(k * 1.4 + T * 20) * 2.5; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
        ctx.stroke();
      }
      // circuit: cathode → microammeter → supply (K); supply (A) → anode
      B.wire(ctx, [[CATH + 10, MIDY - 62], [CATH + 10, 14], [466, 14], [466, 177], [MA.x + 24, 177]]);
      B.wire(ctx, [[MA.x + MA.w - 24, 177], [MA.x + MA.w - 24, 198], [454, 198], [454, 248], [PS.x, 248]]);
      B.wire(ctx, [[AN - 2, MIDY + 34], [AN - 2, 288], [PS.x, 288]]);
      // photocell
      ctx.fillStyle = 'rgba(220,232,245,0.35)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(334, MIDY, 118, 92, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#b7bcc6'; ctx.beginPath(); ctx.ellipse(CATH + 8, MIDY, 18, 62, 0, Math.PI / 2, Math.PI * 1.5); ctx.fill(); ctx.strokeStyle = D.metalDark; ctx.stroke();
      kit.box(ctx, AN - 6, MIDY - 34, 8, 68, '#8d939e', D.metalDark, 2);
      kit.txt(ctx, `${S.cath} (K)`, CATH - 4, MIDY + 80, { size: 11, color: D.mute });
      kit.txt(ctx, `${S.anode} (A)`, AN - 12, MIDY + 48, { size: 11, color: D.mute, align: 'right' });
      for (const e of els) kit.circle(ctx, e.x, e.y, 3, '#2f6fdf', null);
      // microammeter
      B.meter(ctx, MA, Math.min(62, shownI), { max: 60, minor: 1, major: 10 }, { letter: 'μA', unit: S.uA, lang: c.lang });
      kit.txt(ctx, c.t('Микроамперметр', 'Microammeter'), MA.x + MA.w + 10, MA.y + 20, { size: 12, color: D.mute, align: 'left' });
      kit.txt(ctx, `I ${shownI < 0.05 ? '= 0' : '> 0'}`, MA.x + MA.w + 10, MA.y + 44, { size: 13, weight: 700, color: shownI < 0.05 ? D.red : D.green, align: 'left' });
      // power supply with its own centre-zero voltmeter
      kit.box(ctx, PS.x, PS.y, PS.w, PS.h, '#eef0f4', D.line, 8);
      kit.txt(ctx, c.t('Ток көзі (кернеу мен полярлық реттеледі)', 'Power supply (voltage and polarity can be set)'), PS.x + 12, PS.y + 14, { size: 11, color: D.mute, align: 'left' });
      for (const [y, t] of [[248, 'K'], [288, 'A']] as [number, string][]) { kit.circle(ctx, PS.x, y, 6, '#c9ccd3', D.ink, 1.2); kit.txt(ctx, t, PS.x + 14, y, { size: 12, weight: 700 }); }
      QJ.dialZ(ctx, VM, U, VR, { letter: 'V', unit: S.V, lang: c.lang }, VZ, c.t('Лупа: вольтметр тілі', 'Magnifier: voltmeter needle'));
      kit.txtWrap(ctx, c.t(`Анод ${U < 0 ? 'катодқа қарағанда теріс: электрондар тежеледі' : 'катодқа қарағанда оң: электрондар анодқа тартылады'}`, `The anode is ${U < 0 ? 'negative to the cathode: electrons are slowed down' : 'positive to the cathode: electrons are pulled to the anode'}`), VZ[0], VZ[1] + VZ[3] + 22, VZ[2], { size: 11, align: 'left', color: U < 0 ? D.red : D.green });
      // energy diagram: photon energy = work function + largest kinetic energy
      const ex = 40, base = 458, sc = 22, hv = photonEnergy(lam), a = A();
      kit.txt(ctx, S.diag, ex - 10, 316, { size: 12, align: 'left', weight: 600 });
      kit.line(ctx, ex - 10, base, ex + 360, base, D.ink, 1.2);
      ctx.fillStyle = F.wavelengthColor(lam, 0.85); ctx.fillRect(ex + 40, base - hv * sc, 34, hv * sc);
      kit.txt(ctx, `${S.ph} = ${c.n(hv, 2)}`, ex + 82, base - hv * sc + 8, { size: 11, align: 'left' });
      const ax = ex + 220, ah = Math.min(a, 6.5) * sc;
      kit.line(ctx, ex + 74, base - hv * sc, ax, base - hv * sc, D.mute, 1, [4, 3]);
      ctx.fillStyle = '#b7bcc6'; ctx.fillRect(ax, base - ah, 34, ah);
      kit.txt(ctx, `A = ${c.n(a, 2)}`, ax + 42, base - ah / 2, { size: 11, align: 'left' });
      if (ek > 0) {
        ctx.fillStyle = 'rgba(47,138,74,0.85)'; ctx.fillRect(ax, base - ah - ek * sc, 34, ek * sc);
        kit.txt(ctx, `${S.Ek} = ${c.n(ek, 2)}`, ax + 42, Math.min(base - ah - ek * sc / 2, base - ah / 2 - 16), { size: 11, align: 'left', color: D.green });
      } else kit.txt(ctx, 'hν < A', ax + 42, base - ah - 12, { size: 11, align: 'left', color: D.red });
    });
    c.msg.say(c.t('Металды және толқын ұзындығын таңдап, кернеуді нөлден төмен азайтыңыз.', 'Choose a metal and a wavelength, then lower the voltage below zero.'));
  },
});
