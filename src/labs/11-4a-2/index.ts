/** 11.4A-2 Particles and antiparticles: e⁻e⁺ pair production by a photon in a bubble chamber (read the track diameters, check energy), and annihilation into two photons. */
import * as kit from '../../kit';
import { mark } from '../_lib/D-mech';
import { ME, threshold, pairKinetic, pcOf, ekOf, radius, pcFromRadius, annihilation, wavelength, within } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электрон-позитрон жұбының пайда болуы мен аннигиляциясын зерттеу: көпіршікті камерадағы іздер бойынша бөлшектердің энергиясын анықтап, энергия мен импульстің сақталу заңдарын тексеру.',
    equipment: ['Магнит өрісіндегі көпіршікті камера моделі (қорғасын пластинасы бар)', 'Энергиясы реттелетін гамма-кванттар көзі', 'Камерадағы сантиметрлік сызғыш', 'Позитрондар көзі'],
    theory: [
      'Әр бөлшектің массасы мен спині бірдей, ал заряды (және басқа зарядтық кванттық сандары) қарама-қарсы антибөлшегі бар: электрон $e^-$ — позитрон $e^+$, протон $p$ — антипротон. Позитронды 1932 жылы К. Андерсон ғарыштық сәулелерден ашқан.',
      'Ядро маңында гамма-квант электрон-позитрон жұбына айналуы мүмкін: $γ → e^- + e^+$. Энергияның сақталу заңы: $$E_γ = 2m_e c^2 + E_{k1} + E_{k2}$$ Сондықтан шекті энергия $E_γ = 2m_e c^2 = 1,022$ МэВ. Импульстің артығын ядро алады.',
      'Камерадағы $B$ магнит өрісінде бөлшектер шеңбер бойымен қозғалады: $r = p/{eB}$, электрон мен позитрон қарама-қарсы жаққа бұрылады. Ізден импульс табылады: $pc = 299,8·B·r$ (МэВ, Тл, м), ал кинетикалық энергия $$E_k = √{(pc)^2 + (mc^2)^2} - mc^2$$',
      'Аннигиляция кезінде электрон мен позитрон жоғалып, екі фотон пайда болады: $e^- + e^+ → 2γ$. Тыныштықтағы жұп үшін әр фотонның энергиясы $m_e c^2 = 0,511$ МэВ, олар қарама-қарсы ұшады. Қозғалыстағы позитрон үшін $$E_1 + E_2 = E_k + 2m_e c^2, E_1 - E_2 = pc$$',
    ],
    steps: [
      '«Жұптың пайда болуы» режимінде $E_γ$ энергиясын $1,022$ МэВ-тан кіші етіп қойыңыз: жұп пайда бола ма? Содан кейін $E_γ$-ны үлкейтіңіз.',
      'Іздер камерадан шықпайтындай $B$ индукциясын таңдаңыз. Сызғыштан әр із шеңберінің диаметрін $D$ ұлғайтқыштан оқып, енгізіңіз.',
      'Кестеге жазыңыз: $r = D/2$ бойынша бөлшектердің кинетикалық энергиясы есептеліп, $E_γ$ мен $2m_e c^2 + E_{k1} + E_{k2}$ салыстырылады. $E_γ$-ның бірнеше мәні үшін қайталаңыз.',
      '«Аннигиляция» режимінде позитронның $E_k$ энергиясын таңдап, сақталу заңдары бойынша екі фотонның $E_1$ және $E_2$ энергиясын есептеп енгізіңіз және кестеге жазыңыз.',
    ],
    questions: [
      'Неліктен энергиясы $1,022$ МэВ-тан кіші фотон электрон-позитрон жұбын тудыра алмайды? Протон-антипротон жұбы үшін шекті энергия қандай?',
      'Неліктен электрон мен позитронның іздері қарама-қарсы жаққа бұрылады? Қай із электрондікі екенін қалай анықтадыңыз?',
      'Тыныштықтағы электрон мен позитрон аннигиляцияланғанда неге бір емес, екі фотон пайда болады? Олардың толқын ұзындығы қандай?',
      'Графиктен шекті энергияны анықтаңыз. Ол $2m_e c^2$-қа сәйкес келе ме?',
    ],
  },
  en: {
    aim: 'To study the creation and annihilation of an electron–positron pair: to find the energies of the particles from their tracks in a bubble chamber and to check the conservation of energy and momentum.',
    equipment: ['A model bubble chamber in a magnetic field (with a lead plate)', 'A source of gamma rays of adjustable energy', 'A centimetre ruler in the chamber', 'A source of positrons'],
    theory: [
      'Every particle has an antiparticle with the same mass and spin but the opposite charge (and other charge-like quantum numbers): electron $e^-$ and positron $e^+$, proton $p$ and antiproton. C. Anderson discovered the positron in cosmic rays in 1932.',
      'Near a nucleus a gamma photon can turn into an electron–positron pair: $γ → e^- + e^+$. Conservation of energy gives $$E_γ = 2m_e c^2 + E_{k1} + E_{k2}$$ so the threshold energy is $E_γ = 2m_e c^2 = 1.022$ MeV. The nucleus takes up the extra momentum.',
      'In the magnetic field $B$ of the chamber the particles move on circles: $r = p/{eB}$, and the electron and the positron turn opposite ways. The track gives the momentum $pc = 299.8·B·r$ (MeV, T, m) and the kinetic energy $$E_k = √{(pc)^2 + (mc^2)^2} - mc^2$$',
      'In annihilation the electron and the positron disappear and two photons appear: $e^- + e^+ → 2γ$. For a pair at rest each photon has $m_e c^2 = 0.511$ MeV and they fly apart in opposite directions. For a moving positron $$E_1 + E_2 = E_k + 2m_e c^2, E_1 - E_2 = pc$$',
    ],
    steps: [
      'In Pair production set the energy $E_γ$ below $1.022$ MeV: does a pair appear? Then increase $E_γ$.',
      'Choose the field $B$ so that the tracks stay inside the chamber. Read the diameter $D$ of each circular track on the ruler in the magnifiers and enter it.',
      'Record: the kinetic energies are worked out from $r = D/2$, and $E_γ$ is compared with $2m_e c^2 + E_{k1} + E_{k2}$. Repeat for several values of $E_γ$.',
      'In Annihilation choose the positron energy $E_k$, work out the photon energies $E_1$ and $E_2$ from the conservation laws, enter them and record.',
    ],
    questions: [
      'Why can a photon of less than $1.022$ MeV not create an electron–positron pair? What is the threshold for a proton–antiproton pair?',
      'Why do the tracks of the electron and the positron turn opposite ways? How did you tell which track is the electron’s?',
      'Why do an electron and a positron at rest annihilate into two photons and not one? What is their wavelength?',
      'Find the threshold energy from the graph. Does it agree with $2m_e c^2$?',
    ],
  },
};

const W = 900, H = 500, CX = 14, CY = 14, CW = 540, CH = 472, VX = 250, VY = 250, PX = 10, AX = 300;
const POS = '#d64535', ELE = '#1d6fd8';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Магнит өрісіндегі көпіршікті камера: электрон мен позитронның іздері, энергия балансы', mode: 'Процесс', pair: 'Жұптың пайда болуы', ann: 'Аннигиляция', Eg: 'Фотон энергиясы Eγ', share: 'Электронның энергия үлесі', B: 'Магнит индукциясы B', Ek: 'Позитрон энергиясы Ek', MeV: 'МэВ', T: 'Тл', cm: 'см', De: 'Электрон ізі D⁻', Dp: 'Позитрон ізі D⁺', E1: 'Алға ұшқан фотон E₁', E2: 'Артқа ұшқан фотон E₂', replay: 'Қайталау', below: 'Eγ < 2mc² = 1,022 МэВ: жұп пайда болмайды.', out: 'Із камерадан шығып кетеді: B-ны үлкейтіңіз немесе Eγ-ны азайтыңыз.', need: 'Екі мәнді де енгізіңіз.', okP: 'Дұрыс оқылды! Энергия сақталды.', badP: (a: string, b: string) => `Қате. D⁻ = ${a} см, D⁺ = ${b} см.`, okA: 'Дұрыс! Энергия да, импульс те сақталды.', badA: 'Қате. E₁ + E₂ = Ek + 2mc² және E₁ − E₂ = pc теңдіктерін пайдаланыңыз.', bal: 'Энергия, МэВ', before: 'Дейін', after: 'Кейін', rest: '2mc²', lead: 'Pb', zoomP: 'Позитрон ізі', zoomE: 'Электрон ізі', atRest: 'e⁻ (тыныштықта)', proc: { pair: 'γ → e⁻ + e⁺', ann: 'e⁻ + e⁺ → 2γ' }, lam: (v: string) => `λ = ${v} пм`, col: { n: '№', p: 'Процесс', b: 'Дейін, МэВ', a: 'Кейін, МэВ', r: 'Өлшеулер', ch: 'Тексеру' }, chart: 'Жұптың кинетикалық энергиясының фотон энергиясына тәуелділігі', start: 'Eγ мен B-ны таңдап, іздердің диаметрлерін ұлғайтқыштардан оқыңыз.' },
      { scene: 'A bubble chamber in a magnetic field: tracks of an electron and a positron, and the energy balance', mode: 'Process', pair: 'Pair production', ann: 'Annihilation', Eg: 'Photon energy Eγ', share: 'Electron’s share of energy', B: 'Magnetic field B', Ek: 'Positron energy Ek', MeV: 'MeV', T: 'T', cm: 'cm', De: 'Electron track D⁻', Dp: 'Positron track D⁺', E1: 'Forward photon E₁', E2: 'Backward photon E₂', replay: 'Replay', below: 'Eγ < 2mc² = 1.022 MeV: no pair is created.', out: 'A track leaves the chamber: increase B or lower Eγ.', need: 'Enter both values.', okP: 'Read correctly! Energy is conserved.', badP: (a: string, b: string) => `Wrong. D⁻ = ${a} cm, D⁺ = ${b} cm.`, okA: 'Correct! Both energy and momentum are conserved.', badA: 'Wrong. Use E₁ + E₂ = Ek + 2mc² and E₁ − E₂ = pc.', bal: 'Energy, MeV', before: 'Before', after: 'After', rest: '2mc²', lead: 'Pb', zoomP: 'Positron track', zoomE: 'Electron track', atRest: 'e⁻ (at rest)', proc: { pair: 'γ → e⁻ + e⁺', ann: 'e⁻ + e⁺ → 2γ' }, lam: (v: string) => `λ = ${v} pm`, col: { n: 'No.', p: 'Process', b: 'Before, MeV', a: 'After, MeV', r: 'Readings', ch: 'Check' }, chart: 'Kinetic energy of the pair against the photon energy', start: 'Choose Eγ and B, and read the diameters of the tracks in the magnifiers.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: 'pair' | 'ann' = 'pair', Eg = 4, share = 0.5, B = 0.1, EkP = 1, t = 0;
    const kin = () => { const k = pairKinetic(Eg); return [k * share, k * (1 - share)] as const; };
    const diam = () => kin().map((k) => 2 * 100 * radius(pcOf(k), B)) as [number, number]; // cm: [electron, positron]
    const fits = () => Math.max(...diam()) <= 22;
    const restart = () => { t = 0; };

    const mS = c.select<'pair' | 'ann'>({ label: S.mode, options: [{ value: 'pair', text: S.pair }, { value: 'ann', text: S.ann }], value: 'pair', onChange: (v) => { mode = v; show(); restart(); } });
    const egS = c.slider({ label: S.Eg, unit: S.MeV, min: 0.5, max: 10, step: 0.1, value: Eg, onInput: (v) => { Eg = v; restart(); clearE(); } });
    const shS = c.slider({ label: S.share, unit: '%', min: 10, max: 90, step: 5, value: 50, onInput: (v) => { share = v / 100; restart(); clearE(); } });
    const bS = c.slider({ label: S.B, unit: S.T, min: 0.05, max: 0.5, step: 0.01, value: B, digits: 2, onInput: (v) => { B = v; restart(); clearE(); } });
    const ekS = c.slider({ label: S.Ek, unit: S.MeV, min: 0, max: 3, step: 0.1, value: EkP, onInput: (v) => { EkP = v; restart(); clearE(); } });
    const eDe = c.entry({ label: S.De, unit: S.cm }), eDp = c.entry({ label: S.Dp, unit: S.cm });
    const eE1 = c.entry({ label: S.E1, unit: S.MeV }), eE2 = c.entry({ label: S.E2, unit: S.MeV });
    const clearE = () => [eDe, eDp, eE1, eE2].forEach((e) => e.clear());
    const show = () => {
      const p = mode === 'pair';
      egS.setDisabled(!p); shS.setDisabled(!p); ekS.setDisabled(p);
      eDe.el.style.display = eDp.el.style.display = p ? '' : 'none';
      eE1.el.style.display = eE2.el.style.display = p ? 'none' : '';
    };
    type Row = { p: 'pair' | 'ann'; b: number; a: number; r: string; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (mode === 'pair') {
        if (Eg < threshold()) { c.msg.say(S.below); return; }
        if (!fits()) { c.msg.say(S.out); return; }
        const de = eDe.read(), dp = eDp.read();
        if (de === null || dp === null) { c.msg.say(S.need); return; }
        const [te, tp] = diam(), ok = within(de, te, 0.5) && within(dp, tp, 0.5);
        const ks = ekOf(pcFromRadius(de / 200, B)) + ekOf(pcFromRadius(dp / 200, B));
        table.add({ p: 'pair', b: Eg, a: 2 * ME + ks, r: `D⁻ = ${c.n(de, 1)}, D⁺ = ${c.n(dp, 1)} ${S.cm}`, ok });
        dots.points.push([Eg, ks]); chart.draw();
        c.msg.say(ok ? S.okP : S.badP(c.n(te, 1), c.n(tp, 1)));
        c.result({ process: 'pair', Eg, B, De: de, Dp: dp, Ek: ks, correct: ok ? 1 : 0 });
      } else {
        const e1 = eE1.read(), e2 = eE2.read();
        if (e1 === null || e2 === null) { c.msg.say(S.need); return; }
        const [t1, t2] = annihilation(EkP), ok = Math.abs(e1 - t1) <= Math.max(0.005, 0.01 * t1) + kit.slack(t1) && Math.abs(e2 - t2) <= Math.max(0.005, 0.01 * t2) + kit.slack(t2);
        table.add({ p: 'ann', b: EkP + 2 * ME, a: e1 + e2, r: `E₁ = ${c.n(e1, 3)}, E₂ = ${c.n(e2, 3)} ${S.MeV}`, ok });
        c.msg.say(ok ? S.okA : S.badA);
        c.result({ process: 'annihilation', Ek: EkP, E1: e1, E2: e2, correct: ok ? 1 : 0 });
      }
    }, 'pri');
    const repB = c.button(S.replay, restart);
    c.panel(c.group('', mS.el, egS.el, shS.el, bS.el, ekS.el), c.group('', eDe.el, eDp.el, eE1.el, eE2.el, c.acts(recB, repB)));
    show();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => S.proc[r.p] },
      { head: S.col.b, cell: (r) => c.n(r.b, 3) },
      { head: S.col.a, cell: (r) => c.n(r.a, 3) },
      { head: S.col.r, cell: (r) => r.r },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Eγ, МэВ', 'Eγ, MeV'), yLabel: c.t('Ek₁ + Ek₂, МэВ', 'Ek₁ + Ek₂, MeV'), x: [0, 10], y: [0, 10] });
    chart.add({ name: '', color: '#adb5bd', points: [[threshold(), 0], [10, 10 - threshold()]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    // ── drawing pieces (scene coordinates, reused in the magnifiers)
    const ruler = () => {
      kit.box(ctx, VX - 30, CY + 4, 30, CH - 8, '#fffdf5', D.woodDark, 2);
      for (let i = -44; i <= 44; i++) {
        const y = VY - i * PX / 2, L = i % 4 === 0 ? 12 : i % 2 === 0 ? 8 : 5;
        if (y < CY + 6 || y > CY + CH - 6) continue;
        kit.line(ctx, VX - L, y, VX, y, D.ink, 0.8);
        if (i % 4 === 0) kit.txt(ctx, String(Math.abs(i / 2)), VX - 15, y, { size: 9, color: D.mute, align: 'right' });
      }
    };
    const track = (cx: number, cy: number, r: number, a0: number, a1: number, ccw: boolean, col: string) => {
      ctx.save(); ctx.beginPath(); ctx.rect(CX, CY, CW, CH); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.setLineDash([0.5, 3.5]);
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(r, 0.5), a0, a1, ccw); ctx.stroke();
      ctx.setLineDash([]); ctx.lineCap = 'butt'; ctx.restore();
    };
    const pairTracks = (p: number) => {
      const [de, dp] = diam(), re = (de / 2) * PX, rp = (dp / 2) * PX;
      track(VX, VY - rp, rp, Math.PI / 2, Math.PI / 2 - 2 * Math.PI * p, true, POS);
      track(VX, VY + re, re, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * p, false, ELE);
    };
    const wave = (x1: number, x2: number, y: number, lam: number, col: string) => {
      ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
      const n = Math.abs(x2 - x1), sg = Math.sign(x2 - x1);
      for (let s = 0; s <= n; s += 1) { const yy = y + 5 * Math.sin((2 * Math.PI * s) / lam); s ? ctx.lineTo(x1 + sg * s, yy) : ctx.moveTo(x1, yy); }
      ctx.stroke();
    };
    const bar = (x: number, y0: number, px: number, parts: [number, string, string][]) => {
      let y = y0;
      for (const [v, col, lab] of parts) {
        const h = v * px; if (h < 0.5) continue;
        kit.box(ctx, x, y - h, 70, h, col, D.line, 2);
        if (lab && h > 14) kit.txt(ctx, lab, x + 35, y - h / 2, { size: 11, weight: 600, color: '#fff' });
        y -= h;
      }
      return y;
    };

    c.view3d(() => ({ mode, Eg, share, B, EkP, t }));
    c.loop((dt) => {
      t += dt;
      st.begin();
      kit.box(ctx, CX, CY, CW, CH, '#f6f8fb', D.line, 6);
      for (let x = CX + 40; x < CX + CW; x += 50) kit.line(ctx, x, CY, x, CY + CH, 'rgba(98,101,111,0.08)', 1);
      for (let y = VY % 50; y < CY + CH; y += 50) if (y > CY) kit.line(ctx, CX, y, CX + CW, y, 'rgba(98,101,111,0.08)', 1);
      for (let i = 0; i < 3; i++) kit.txt(ctx, '⊗', CX + CW - 22 - i * 26, CY + 16, { size: 15, color: D.mute });
      kit.txt(ctx, `B = ${c.n(B, 2)} ${S.T}`, CX + CW - 98, CY + 16, { size: 12, align: 'right', color: D.mute });
      if (mode === 'pair') {
        ruler();
        kit.box(ctx, VX - 2, VY - 26, 5, 52, '#9aa0a8', D.metalDark, 1);
        kit.txt(ctx, S.lead, VX + 2, VY + 38, { size: 10, color: D.mute });
        const pg = Math.min(1, t / 0.5);
        ctx.setLineDash([6, 4]); wave(CX + 36, CX + 36 + (VX - CX - 36) * pg, VY, 14, D.violet); ctx.setLineDash([]);
        kit.txt(ctx, `γ, ${c.n(Eg, 1)} ${S.MeV}`, CX + 40, VY - 16, { size: 12, align: 'left', color: D.violet, bg: 'rgba(246,248,251,0.9)' });
        if (Eg >= threshold() && t > 0.5) {
          const p = Math.min(1, (t - 0.5) / 1.6);
          pairTracks(p);
          kit.txt(ctx, 'e⁺', VX + 22, VY - 14, { size: 13, weight: 700, color: POS });
          kit.txt(ctx, 'e⁻', VX + 22, VY + 16, { size: 13, weight: 700, color: ELE });
        }
      } else {
        const [E1, E2] = annihilation(EkP), R = Math.max(18, Math.min(220, 100 * radius(pcOf(EkP), B) * PX));
        const p1 = Math.min(1, t / 1.2), p2 = Math.max(0, Math.min(1, (t - 1.2) / 1));
        const a0 = Math.PI / 2 + 1.3;
        if (p2 === 0) kit.circle(ctx, AX, VY, 4, ELE, null);
        kit.txt(ctx, S.atRest, AX, VY + 22, { size: 11, color: ELE });
        track(AX, VY - R, R, a0, a0 - 1.3 * p1, true, POS);
        kit.txt(ctx, `e⁺, Ek = ${c.n(EkP, 1)} ${S.MeV}`, Math.max(CX + 150, AX + Math.cos(a0) * R - 6), VY - R + Math.sin(a0) * R + 14, { size: 12, color: POS, align: 'right', bg: 'rgba(246,248,251,0.9)' });
        if (p2 > 0) {
          if (p2 < 0.3) kit.circle(ctx, AX, VY, 14 * (1 - p2 / 0.3) + 3, 'rgba(250,176,5,0.7)', null);
          const lam = (E: number) => Math.max(5, Math.min(30, 12 / E));
          wave(AX, AX + (CX + CW - 20 - AX) * p2, VY, lam(E1), D.violet);
          wave(AX, AX - (AX - CX - 20) * p2, VY, lam(E2), D.violet);
          if (p2 === 1) {
            kit.txt(ctx, `γ₁: E₁ = ?, ${S.lam('?')}`, AX + 40, VY - 20, { size: 12, align: 'left', color: D.violet });
            kit.txt(ctx, `γ₂: E₂ = ?`, AX - 40, VY - 20, { size: 12, align: 'right', color: D.violet });
            if (EkP === 0) kit.txt(ctx, S.lam(c.n(wavelength(ME), 2)), AX, VY + 60, { size: 12, color: D.mute });
          }
        }
      }
      // ── the energy balance
      const RX = 570;
      kit.txt(ctx, S.bal, RX + 158, 26, { size: 13, weight: 700 });
      const tot = mode === 'pair' ? Math.max(Eg, threshold()) : EkP + 2 * ME, px = 200 / Math.max(tot, 1.2), base = 250;
      kit.line(ctx, RX + 20, base, RX + 300, base, D.ink, 1.5);
      if (mode === 'pair') {
        bar(RX + 50, base, px, [[Eg, D.violet, 'Eγ']]);
        kit.txt(ctx, `${c.n(Eg, 1)}`, RX + 85, base - Eg * px - 10, { size: 12, weight: 600 });
        if (Eg >= threshold()) { const [ke, kp] = kin(); bar(RX + 190, base, px, [[threshold(), '#868e96', S.rest], [ke, ELE, 'Ek⁻'], [kp, POS, 'Ek⁺']]); }
      } else {
        const [E1, E2] = annihilation(EkP);
        bar(RX + 50, base, px, [[2 * ME, '#868e96', S.rest], [EkP, POS, 'Ek']]);
        kit.txt(ctx, `${c.n(EkP + 2 * ME, 3)}`, RX + 85, base - (EkP + 2 * ME) * px - 10, { size: 12, weight: 600 });
        if (t > 2.2) bar(RX + 190, base, px, [[E2, '#9775fa', 'E₂'], [E1, D.violet, 'E₁']]);
      }
      kit.txt(ctx, S.before, RX + 85, base + 14, { size: 12 });
      kit.txt(ctx, S.after, RX + 225, base + 14, { size: 12 });
      if (mode === 'pair' && Eg >= threshold() && t > 2.1) {
        const [de, dp] = diam();
        if (dp <= 22) kit.inset(ctx, [VX - 36, VY - dp * PX - 22, 60, 44], [RX + 4, 300, 148, 150], () => { ruler(); pairTracks(1); }, S.zoomP);
        if (de <= 22) kit.inset(ctx, [VX - 36, VY + de * PX - 22, 60, 44], [RX + 162, 300, 148, 150], () => { ruler(); pairTracks(1); }, S.zoomE);
        if (!fits()) kit.txtWrap(ctx, S.out, RX + 158, 470, 300, { size: 11, color: D.red });
      } else if (mode === 'pair' && Eg < threshold()) kit.txtWrap(ctx, S.below, RX + 158, 330, 290, { size: 13, color: D.red });
    });
    c.msg.say(S.start);
  },
});
