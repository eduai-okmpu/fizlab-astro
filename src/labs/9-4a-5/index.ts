/** 9.4A-5 X-rays: spectrum of an X-ray tube; read the short-wavelength limit at several voltages and find h. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { ANODES, lambdaMin, planckFrom, continuum, lines, efficiency } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Рентген түтігінің сәуле шығару спектрін зерттеу: тұтас спектрдің қысқа толқынды шекарасының үдетуші кернеуге тәуелділігін өлшеп, Планк тұрақтысын анықтау.',
    equipment: ['Рентген түтігі (катод, вольфрам, молибден немесе мыс анод)', 'Жоғары вольтты ток көзі (10–50 кВ)', 'Кристалды спектрометр', 'Курсоры бар спектр графигі'],
    theory: [
      'Рентген сәулелері — толқын ұзындығы шамамен $10^{-12}$–$10^{-8}$ м электромагниттік толқындар. Оларды 1895 жылы В. Рентген ашты. Түтікте $U$ кернеумен үдетілген электрондар анодқа соғылып, кенет тежеледі.',
      'Тежелу кезінде тұтас (тежеуіш) спектр пайда болады. Электрон өзінің бүкіл энергиясын $eU$ бір фотонға берсе, ең қысқа толқын шығады: $$eU = {hc}/{λ_"min"}, λ_"min" = {hc}/{eU}$$',
      'Сондықтан $λ_"min"$ кернеуге кері пропорционал, ал одан Планк тұрақтысын табуға болады: $$h = {eUλ_"min"}/c$$',
      'Кернеу жеткілікті болса, тұтас спектрдің үстіне анод затына тән сызықтар (сипаттауыш сәуле, $K_α$, $K_β$) шығады. Электрон энергиясының тек $1 %$-дан азы рентген сәулесіне айналады, қалғаны анодты қыздырады.',
    ],
    steps: [
      'Анод затын таңдап, кернеуді $U = 20 "кВ"$ етіп қойыңыз. Спектрдің пішінін қараңыз.',
      'Графикті басып немесе сүйреп, курсорды тұтас спектр басталатын нүктеге (қисықтың сол жақ шетіне) қойыңыз. $λ_"min"$ мәнін оқыңыз.',
      'Оны енгізіп, кестеге жазыңыз. Кернеуді өзгертіп (10–50 кВ), кемінде 5 өлшеу жасаңыз.',
      'Кестедегі $h$ мәндерін салыстырыңыз. График $λ_"min"(1/U)$ — түзу ме?',
      'Молибден мен мыс анодтарда сипаттауыш сызықтар қай кернеуден бастап пайда болатынын анықтаңыз.',
    ],
    questions: [
      'Неге $λ_"min"$ анод затына тәуелді емес, ал сипаттауыш сызықтар тәуелді?',
      'Кернеуді 2 есе арттырса, $λ_"min"$ қалай өзгереді?',
      'Неге рентген түтігінің аноды күшті салқындатылады?',
      'Рентген сәулелерін медицинада қалай қолданады және олардан неге қорғану керек?',
    ],
  },
  en: {
    aim: 'To study the spectrum of an X-ray tube: measure how the short-wavelength limit of the continuous spectrum depends on the accelerating voltage, and find the Planck constant.',
    equipment: ['An X-ray tube (cathode; tungsten, molybdenum or copper anode)', 'A high-voltage supply (10–50 kV)', 'A crystal spectrometer', 'A spectrum graph with a cursor'],
    theory: [
      'X-rays are electromagnetic waves with wavelengths of about $10^{-12}$–$10^{-8}$ m, discovered by W. Röntgen in 1895. In the tube, electrons accelerated by a voltage $U$ hit the anode and stop suddenly.',
      'Stopping gives a continuous (braking) spectrum. When an electron gives all its energy $eU$ to one photon, the shortest wave appears: $$eU = {hc}/{λ_"min"}, λ_"min" = {hc}/{eU}$$',
      'So $λ_"min"$ is inversely proportional to the voltage, and it gives the Planck constant: $$h = {eUλ_"min"}/c$$',
      'If the voltage is high enough, lines typical of the anode material (characteristic radiation, $K_α$, $K_β$) appear on top of the continuous spectrum. Less than $1 %$ of the electrons’ energy becomes X-rays; the rest heats the anode.',
    ],
    steps: [
      'Choose the anode metal and set $U = 20 "kV"$. Look at the shape of the spectrum.',
      'Click or drag on the graph to put the cursor where the continuous spectrum begins (the left end of the curve). Read $λ_"min"$.',
      'Enter it and record it. Change the voltage (10–50 kV) and make at least 5 measurements.',
      'Compare the values of $h$ in the table. Is the graph of $λ_"min"(1/U)$ a straight line?',
      'For the molybdenum and copper anodes, find the voltage at which the characteristic lines appear.',
    ],
    questions: [
      'Why does $λ_"min"$ not depend on the anode material, while the characteristic lines do?',
      'How does $λ_"min"$ change if the voltage is doubled?',
      'Why is the anode of an X-ray tube cooled strongly?',
      'How are X-rays used in medicine, and why must we protect ourselves from them?',
    ],
  },
};

const W = 900, H = 440;
const PX = 340, PY = 40, PW = 530, PH = 320, XMAX = 0.25;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Рентген түтігі және оның сәуле шығару спектрі', an: 'Анод', U: 'Үдетуші кернеу U', I: 'Түтік тогы I', lm: 'Шекара λmin', need: 'λmin мәнін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. λmin ≈ ${v} нм. Курсорды қисық нөлден көтеріле бастайтын жерге қойыңыз.`, cur: (v: string) => `Курсор: λ = ${v} нм`, x: 'λ, нм', y: 'Интенсивтілік, шартты бірлік', cath: 'катод', anode: 'анод', xr: 'рентген сәулесі', eff: (v: string) => `Рентгенге айналатын энергия: ${v} %`, col: { n: '№', a: 'Анод', U: 'U, кВ', l: 'λmin, нм', h: 'h = eUλmin/c, 10⁻³⁴ Дж·с', ch: 'Тексеру' }, chart: 'λmin-нің 1/U-ға тәуелділігі', kV: 'кВ', mA: 'мА' },
      { scene: 'An X-ray tube and its radiation spectrum', an: 'Anode', U: 'Accelerating voltage U', I: 'Tube current I', lm: 'Limit λmin', need: 'Enter λmin.', ok: 'Correct!', bad: (v: string) => `Wrong. λmin ≈ ${v} nm. Put the cursor where the curve starts to rise from zero.`, cur: (v: string) => `Cursor: λ = ${v} nm`, x: 'λ, nm', y: 'Intensity, arbitrary units', cath: 'cathode', anode: 'anode', xr: 'X-rays', eff: (v: string) => `Energy turned into X-rays: ${v} %`, col: { n: 'No.', a: 'Anode', U: 'U, kV', l: 'λmin, nm', h: 'h = eUλmin/c, 10⁻³⁴ J·s', ch: 'Check' }, chart: 'λmin against 1/U', kV: 'kV', mA: 'mA' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ai = 0, U = 20, mA = 5, cur = 0.15;
    const a = () => ANODES[ai];
    const aSel = c.select<string>({ label: S.an, options: ANODES.map((x, i) => ({ value: String(i), text: `${x[L]} (Z = ${x.Z})` })), value: '0', onChange: (v) => { ai = Number(v); } });
    const uS = c.slider({ label: S.U, unit: S.kV, min: 10, max: 50, step: 1, value: U, onInput: (v) => { U = v; lE.clear(); } });
    const iS = c.slider({ label: S.I, unit: S.mA, min: 1, max: 10, step: 1, value: mA, onInput: (v) => (mA = v) });
    const lE = c.entry({ label: S.lm, unit: c.t('нм', 'nm') });
    type Row = { a: number; U: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = lE.read();
      if (v === null) { c.msg.say(S.need); return; }
      const t = lambdaMin(U), ok = Math.abs(v - t) <= Math.max(0.04 * t, 0.0015) + kit.slack(t);
      table.add({ a: ai, U, l: v, ok });
      dots.points.push([1 / U, v]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 4)));
      c.result({ anode: a().id, U_kV: U, lambda_min_nm: v });
    }, 'pri');
    c.panel(c.group('', aSel.el, uS.el, iS.el), c.group('', lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.a, cell: (r) => ANODES[r.a][L] },
      { head: S.col.U, cell: (r) => c.n(r.U, 0) },
      { head: S.col.l, cell: (r) => c.n(r.l, 4) },
      { head: S.col.h, cell: (r) => c.n(planckFrom(r.U, r.l) / 1e-34, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/U, кВ⁻¹', '1/U, kV⁻¹'), yLabel: c.t('λmin, нм', 'λmin, nm'), x: [0, 0.1], y: [0, 0.13], legend: true });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    chart.add({ name: 'λmin = hc/(eU)', color: '#9aa1ad', points: [[0, 0], [0.1, lambdaMin(10)]], dash: [6, 4] });

    F.dragger(st, {
      pick: (x, y) => (x >= PX && x <= PX + PW && y >= PY - 10 && y <= PY + PH + 10 ? 1 : null),
      move: (_, x) => { cur = Math.max(0, Math.min(1, (x - PX) / PW)) * XMAX; },
      drop: () => {},
    });

    c.view3d(() => ({ a: a(), U, mA, cur }));
    c.loop((dt, T) => {
      st.begin();
      // the tube
      ctx.fillStyle = 'rgba(220,232,245,0.45)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(165, 150, 140, 62, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.box(ctx, 40, 140, 40, 20, '#8d939e', D.metalDark, 2);
      ctx.strokeStyle = '#d9822b'; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 8; i++) ctx.lineTo(82 + i * 4, 150 + (i % 2 ? -5 : 5));
      ctx.stroke();
      ctx.fillStyle = '#b08a5a'; ctx.beginPath(); ctx.moveTo(300, 110); ctx.lineTo(250, 130); ctx.lineTo(250, 170); ctx.lineTo(300, 190); ctx.closePath(); ctx.fill();
      kit.box(ctx, 300, 110, 30, 80, '#c87533', D.woodDark, 2);
      kit.txt(ctx, a().id, 268, 150, { size: 13, weight: 700, color: '#fff' });
      kit.txt(ctx, S.cath, 60, 178, { size: 11, color: D.mute }); kit.txt(ctx, S.anode, 270, 98, { size: 11, color: D.mute });
      // electrons
      const n = 3 + mA;
      for (let i = 0; i < n; i++) { const p = (T * (0.6 + U / 60) + i / n) % 1; kit.circle(ctx, 120 + p * 128, 150 + Math.sin(i * 7.1) * 8, 2.5, '#2f6fdf', null); }
      // X-rays leaving through the window
      for (let i = 0; i < 4; i++) {
        const ang = Math.PI / 2 + (i - 1.5) * 0.18, p = (T * 1.4 + i * 0.25) % 1, r0 = 30 + p * 140;
        ctx.strokeStyle = `rgba(122,79,194,${0.3 + 0.07 * mA})`; ctx.lineWidth = 2; ctx.beginPath();
        for (let k = 0; k <= 12; k++) { const r = r0 + k * 2.2, o = Math.sin(k * 1.6 - T * 25) * 3; ctx.lineTo(255 + Math.cos(ang) * r - Math.sin(ang) * o, 150 + Math.sin(ang) * r + Math.cos(ang) * o); }
        ctx.stroke();
      }
      kit.txt(ctx, S.xr, 255, 345, { size: 12, color: D.violet, weight: 600 });
      // high voltage
      kit.line(ctx, 60, 140, 60, 70, D.line, 2); kit.line(ctx, 60, 70, 315, 70, D.line, 2); kit.line(ctx, 315, 70, 315, 110, D.line, 2);
      kit.box(ctx, 140, 52, 100, 36, '#f2f3f6', D.line, 4);
      kit.txt(ctx, `${c.n(U, 0)} ${S.kV}`, 190, 70, { size: 15, weight: 700, color: D.red });
      kit.txt(ctx, S.eff(c.n(efficiency(U, a().Z) * 100, 2)), 165, 390, { size: 12, color: D.mute });
      // spectrum
      const peak = continuum(2 * lambdaMin(U), U, a().Z, mA); // the continuum peak is at 2·λmin
      let vmax = 1;
      for (let i = 0; i <= 530; i++) { const nm = (i / 530) * XMAX; vmax = Math.max(vmax, (continuum(nm, U, a().Z, mA) + lines(nm, U, a(), mA)) / peak); }
      const y1 = Math.min(3.4, vmax * 1.08);
      const { X, Y } = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: XMAX, y0: 0, y1, xStep: 0.025, xLabel: S.x, yLabel: S.y, fmtX: (v) => c.n(v, 3) });
      ctx.save(); ctx.beginPath(); ctx.rect(PX, PY, PW, PH); ctx.clip();
      ctx.fillStyle = 'rgba(122,79,194,0.18)'; ctx.strokeStyle = D.violet; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0));
      for (let i = 0; i <= 530; i++) { const nm = (i / 530) * XMAX, v = (continuum(nm, U, a().Z, mA) + lines(nm, U, a(), mA)) / peak; ctx.lineTo(X(nm), Y(v)); }
      ctx.lineTo(X(XMAX), Y(0)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      if (U > a().excite) a().lines.forEach((l, i) => {
        const v = (continuum(l.nm, U, a().Z, mA) + lines(l.nm, U, a(), mA)) / peak;
        kit.txt(ctx, l.n, X(l.nm) + (i ? -5 : 5), Math.max(PY + 10, Y(v) - 10), { size: 12, weight: 600, color: D.violet, align: i ? 'right' : 'left', bg: 'rgba(255,255,255,0.8)' });
      });
      kit.line(ctx, X(cur), PY, X(cur), PY + PH, D.ac, 1.5, [5, 4]);
      kit.txt(ctx, S.cur(c.n(cur, 4)), PX + PW, PY - 22, { size: 12, align: 'right', color: D.ac, weight: 600 });
    });
    c.msg.say(c.t('Курсорды спектрдің сол жақ шетіне сүйреңіз.', 'Drag the cursor to the left end of the spectrum.'));
  },
});
