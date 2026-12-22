/** 9.2A-5 Newton's third law: two hooked spring balances show equal forces; two carts pushed apart by a spring move distances in the inverse ratio of their masses. */
import * as kit from '../../kit';
import { carts } from './physics';
import { mark, trolley, readout } from '../_lib/D-mech';
import { zoomScale } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ньютонның үшінші заңын тексеру: екі дененің бір-біріне әсер ету күштері модулі бойынша тең және бағыттары қарама-қарсы екенін екі динамометрмен және екі арбамен көрсету.',
    equipment: ['Екі динамометр (0–5 Н)', 'Жолдағы екі арба және олардың арасындағы сығылған серіппе', 'Арбаларға қойылатын жүктер', 'Сызғыш (бөлік құны 1 см)', 'Стробоскоп (қозғалыс басталғаннан $0,5$ с кейінгі сурет)'],
    theory: [
      'Ньютонның үшінші заңы: денелер бір-біріне бір түзудің бойымен бағытталған, модулдері тең, бағыттары қарама-қарсы күштермен әсер етеді (векторлық түрде): $$F_{12} = -F_{21}$$ Бұл күштер әртүрлі денелерге түсірілген, сондықтан бірін-бірі теңгермейді.',
      'Ілгектері бір-біріне ілінген екі динамометрдің көрсетулері кез келген тартуда бірдей.',
      'Арасында сығылған серіппесі бар арбаларды босатқанда серіппе оларға бірдей $F$ күшпен әсер етеді. Олардың үдеулері массаларына кері пропорционал: $${a_1}/{a_2} = {m_2}/{m_1}$$ Бір уақытта жүрген жолдары да солай: $${s_1}/{s_2} = {m_2}/{m_1}, m_1 s_1 = m_2 s_2$$',
    ],
    steps: [
      '«Екі динамометр» тәжірибесінде оң жақ қолды тінтуірмен тартыңыз (немесе батырмаларды пайдаланыңыз). Ұлғайтқыштардан екі динамометрдің көрсетуін $F_1$ және $F_2$ оқып, енгізіңіз, кестеге жазыңыз.',
      'Бірнеше түрлі тартумен қайталаңыз. $F_1$ мен $F_2$ әрқашан тең бе?',
      '«Екі арба» тәжірибесінде арбалардың массаларын $m_1$, $m_2$ таңдап, «Жіберу» басыңыз. $0,5$ с кейін стробоскоп арбаларды «суретке түсіреді».',
      'Көрсеткіштер бойынша $s_1$ мен $s_2$ жолдарын сызғыштан оқып, енгізіңіз. ${s_1}/{s_2}$ мен ${m_2}/{m_1}$ қатынастарын салыстырыңыз.',
    ],
    questions: [
      'Неліктен әсер және қарсы әсер күштері бірін-бірі теңгермейді?',
      'Жеңіл арба ауыр арбадан неге алыс кетеді, егер оларға әсер ететін күштер тең болса?',
      'Атқан кезде мылтық иыққа неге соғады?',
      'Ат арбаны тартады, арба атты сондай күшпен кері тартады. Сонда олар неге қозғалады?',
    ],
  },
  en: {
    aim: 'To check Newton’s third law: to show with two spring balances and with two carts that two bodies act on each other with forces equal in size and opposite in direction.',
    equipment: ['Two spring balances (0–5 N)', 'Two carts on a track with a compressed spring between them', 'Masses to put on the carts', 'A ruler (division 1 cm)', 'A strobe (a picture $0.5$ s after the start)'],
    theory: [
      'Newton’s third law: bodies act on each other with forces along one line, equal in size and opposite in direction (as vectors): $$F_{12} = -F_{21}$$ These forces act on different bodies, so they do not balance each other.',
      'Two spring balances hooked to each other show the same reading however hard they are pulled.',
      'When carts with a compressed spring between them are released, the spring pushes both with the same force $F$. Their accelerations are inversely proportional to their masses: $${a_1}/{a_2} = {m_2}/{m_1}$$ and so are the distances they cover in the same time: $${s_1}/{s_2} = {m_2}/{m_1}, m_1 s_1 = m_2 s_2$$',
    ],
    steps: [
      'In “Two spring balances” pull the right hand with the mouse (or use the buttons). Read both balances $F_1$ and $F_2$ in the magnifiers, enter them and record.',
      'Repeat with several different pulls. Are $F_1$ and $F_2$ always equal?',
      'In “Two carts” choose the masses $m_1$, $m_2$ and press “Release”. After $0.5$ s the strobe “photographs” the carts.',
      'Read the distances $s_1$ and $s_2$ on the ruler at the pointers and enter them. Compare the ratios ${s_1}/{s_2}$ and ${m_2}/{m_1}$.',
    ],
    questions: [
      'Why do action and reaction forces not balance each other?',
      'Why does the light cart go farther than the heavy one if the forces on them are equal?',
      'Why does a gun kick back against the shoulder when it fires?',
      'A horse pulls a cart, and the cart pulls the horse back with the same force. Why do they move at all?',
    ],
  },
};

const W = 900, H = 440, YA = 120, PXN = 30, XC = 450, TYB = 250, KB = 600, TSHOT = 0.5;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Бір-біріне ілінген екі динамометр немесе арасында серіппесі бар екі арба', exp: 'Тәжірибе', eA: 'Екі динамометр', eB: 'Екі арба', more: 'Тартуды күшейту', less: 'Әлсірету', F1: 'Сол жақ F₁', F2: 'Оң жақ F₂', N: 'Н', m1: 'Арба массасы m₁', m2: 'Арба массасы m₂', kg: 'кг', go: 'Жіберу', back: 'Орнына қою', s1: 'Жол s₁', s2: 'Жол s₂', m: 'м', needF: 'F₁ мен F₂ енгізіңіз.', needS: 's₁ мен s₂ енгізіңіз.', shot: 'Алдымен арбаларды жіберіп, суретті күтіңіз.', ok: 'Дұрыс оқылды!', badF: (f: string) => `Қате. Екі динамометр де ${f} Н көрсетеді.`, badS: (a: string, b: string) => `Қате. s₁ = ${a} м, s₂ = ${b} м.`, wall: 'қабырға', zoom1: '1-динамометр (ұлғайтылған)', zoom2: '2-динамометр (ұлғайтылған)', cap1: 'қабырғаға бекітілген', cap2: 'қолмен тартылады', flash: 'Стробоскоп: t = 0,5 с', peak: 'Ең үлкен күш', drag: 'Қолды тінтуірмен тартыңыз', colA: { n: '№', f1: 'F₁, Н', f2: 'F₂, Н', ch: 'Тексеру' }, colB: { n: '№', m1: 'm₁, кг', m2: 'm₂, кг', s1: 's₁, м', s2: 's₂, м', r: 's₁/s₂', q: 'm₂/m₁', p1: 'm₁s₁', p2: 'm₂s₂', ch: 'Тексеру' }, chart: 'Жолдар қатынасының массалар қатынасына тәуелділігі', start: 'Оң жақ қолды тартып, екі динамометрдің көрсетуін салыстырыңыз.' },
      { scene: 'Two spring balances hooked to each other, or two carts with a spring between them', exp: 'Experiment', eA: 'Two spring balances', eB: 'Two carts', more: 'Pull harder', less: 'Pull less', F1: 'Left F₁', F2: 'Right F₂', N: 'N', m1: 'Cart mass m₁', m2: 'Cart mass m₂', kg: 'kg', go: 'Release', back: 'Put back', s1: 'Distance s₁', s2: 'Distance s₂', m: 'm', needF: 'Enter F₁ and F₂.', needS: 'Enter s₁ and s₂.', shot: 'Release the carts first and wait for the picture.', ok: 'Read correctly!', badF: (f: string) => `Wrong. Both balances show ${f} N.`, badS: (a: string, b: string) => `Wrong. s₁ = ${a} m, s₂ = ${b} m.`, wall: 'wall', zoom1: 'Balance 1 (magnified)', zoom2: 'Balance 2 (magnified)', cap1: 'fixed to the wall', cap2: 'pulled by the hand', flash: 'Strobe: t = 0.5 s', peak: 'Greatest force', drag: 'Pull the hand with the mouse', colA: { n: 'No.', f1: 'F₁, N', f2: 'F₂, N', ch: 'Check' }, colB: { n: 'No.', m1: 'm₁, kg', m2: 'm₂, kg', s1: 's₁, m', s2: 's₂, m', r: 's₁/s₂', q: 'm₂/m₁', p1: 'm₁s₁', p2: 'm₂s₂', ch: 'Check' }, chart: 'Ratio of distances against ratio of masses', start: 'Pull the right hand and compare the readings of the two balances.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: 'A' | 'B' = 'A', F = 1.8, m1 = 0.4, m2 = 0.8, t = 0, run = false, drag = false;
    const setF = (v: number) => { F = Math.max(0, Math.min(5, v)); f1E.clear(); f2E.clear(); };
    const back = () => { run = false; t = 0; s1E.clear(); s2E.clear(); goB.textContent = S.go; };
    const show = (els: HTMLElement[], on: boolean) => els.forEach((e) => (e.style.display = on ? '' : 'none'));
    const eS = c.select<'A' | 'B'>({ label: S.exp, options: [{ value: 'A', text: S.eA }, { value: 'B', text: S.eB }], value: 'A', onChange: (v) => { mode = v; show(aEls, mode === 'A'); show(bEls, mode === 'B'); back(); } });
    const moreB = c.button(S.more, () => setF(F + kit.rand(0.25, 0.6, 0.01)));
    const lessB = c.button(S.less, () => setF(F - kit.rand(0.25, 0.6, 0.01)));
    const f1E = c.entry({ label: S.F1, unit: S.N }), f2E = c.entry({ label: S.F2, unit: S.N });
    const m1S = c.slider({ label: S.m1, unit: S.kg, min: 0.2, max: 1, step: 0.1, value: m1, onInput: (v) => { m1 = v; back(); } });
    const m2S = c.slider({ label: S.m2, unit: S.kg, min: 0.2, max: 1, step: 0.1, value: m2, onInput: (v) => { m2 = v; back(); } });
    const goB = c.button(S.go, () => { if (run || t) back(); else run = true; if (run) goB.textContent = S.back; }, 'pri');
    const s1E = c.entry({ label: S.s1, unit: S.m }), s2E = c.entry({ label: S.s2, unit: S.m });
    type RA = { f1: number; f2: number; ok: boolean };
    type RB = { m1: number; m2: number; s1: number; s2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (mode === 'A') {
        const a = f1E.read(), b = f2E.read();
        if (a === null || b === null) { c.msg.say(S.needF); return; }
        const ok = Math.abs(a - F) <= 0.05 + 1e-9 + kit.slack(F) && Math.abs(b - F) <= 0.05 + 1e-9 + kit.slack(F);
        tA.add({ f1: a, f2: b, ok });
        c.msg.say(ok ? S.ok : S.badF(c.n(F, 2)));
        c.result({ exp: 'balances', F1: a, F2: b, correct: ok ? 1 : 0 });
        return;
      }
      if (t < TSHOT) { c.msg.say(S.shot); return; }
      const a = s1E.read(), b = s2E.read();
      if (a === null || b === null || a <= 0 || b <= 0) { c.msg.say(S.needS); return; }
      const r = carts(m1, m2, TSHOT), ok = Math.abs(a - r.s1) <= 0.005 + 1e-9 + kit.slack(r.s1) && Math.abs(b - r.s2) <= 0.005 + 1e-9 + kit.slack(r.s2);
      tB.add({ m1, m2, s1: a, s2: b, ok });
      dots.points.push([m2 / m1, a / b]); chart.draw();
      c.msg.say(ok ? S.ok : S.badS(c.n(r.s1, 3), c.n(r.s2, 3)));
      c.result({ exp: 'carts', m1, m2, s1: a, s2: b, correct: ok ? 1 : 0 });
    }, 'pri');
    const gA = c.group('', moreB, lessB), gB = c.group('', m1S.el, m2S.el, c.acts(goB));
    const aEls = [gA, f1E.el, f2E.el], bEls = [gB, s1E.el, s2E.el];
    c.panel(c.group('', eS.el), gA, gB, c.group('', f1E.el, f2E.el, s1E.el, s2E.el, c.acts(recB)));
    show(bEls, false);
    const tA = c.table<RA>([
      { head: S.colA.n, cell: (_, i) => String(i + 1) },
      { head: S.colA.f1, cell: (r) => c.n(r.f1, 2) },
      { head: S.colA.f2, cell: (r) => c.n(r.f2, 2) },
      { head: S.colA.ch, cell: (r) => mark(r.ok) },
    ], c.t('Екі динамометр', 'Two spring balances'));
    const tB = c.table<RB>([
      { head: S.colB.n, cell: (_, i) => String(i + 1) },
      { head: S.colB.m1, cell: (r) => c.n(r.m1, 1) },
      { head: S.colB.m2, cell: (r) => c.n(r.m2, 1) },
      { head: S.colB.s1, cell: (r) => c.n(r.s1, 3) },
      { head: S.colB.s2, cell: (r) => c.n(r.s2, 3) },
      { head: S.colB.r, cell: (r) => c.n(r.s1 / r.s2, 2) },
      { head: S.colB.q, cell: (r) => c.n(r.m2 / r.m1, 2) },
      { head: S.colB.p1, cell: (r) => c.n(r.m1 * r.s1, 3) },
      { head: S.colB.p2, cell: (r) => c.n(r.m2 * r.s2, 3) },
      { head: S.colB.ch, cell: (r) => mark(r.ok) },
    ], c.t('Екі арба', 'Two carts'));
    const chart = c.chart({ title: S.chart, xLabel: c.t('m₂/m₁', 'm₂/m₁'), yLabel: c.t('s₁/s₂', 's₁/s₂'), x: [0, 5], y: [0, 5] });
    chart.add({ name: '', color: '#adb5bd', points: [[0, 0], [5, 5]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    // ── two spring balances: the left one hangs on the wall, the right one is pulled by a hand
    const handX = () => 507 + 2 * F * PXN;
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (mode === 'A' && Math.abs(x - handX()) < 34 && Math.abs(y - YA) < 40) drag = true; });
    st.canvas.addEventListener('pointermove', (e) => { if (drag) setF((st.point(e)[0] - 507) / (2 * PXN)); });
    st.canvas.addEventListener('pointerup', () => { drag = false; });
    const balance = (x: number, flip: boolean) => {
      kit.box(ctx, x, YA - 22, 200, 44, '#f2f3f6', D.line, 8);
      ctx.fillStyle = '#fff'; ctx.fillRect(x + 22, YA - 14, 156, 22);
      const z = flip ? x + 180 : x + 30, p = flip ? z - F * PXN : z + F * PXN;
      kit.scale(ctx, { x: z, y: YA - 14, from: 0, to: 5, px: flip ? -PXN : PXN, minor: 0.1, major: 1, side: -1, tick: 8, size: 9 });
      kit.spring(ctx, flip ? p : x + 6, YA + 14, flip ? x + 194 : p, YA + 14, 9, 8, D.metalDark);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(p, YA - 14); ctx.lineTo(p - 5, YA - 2); ctx.lineTo(p + 5, YA - 2); ctx.closePath(); ctx.fill();
      kit.txt(ctx, S.N, flip ? x + 14 : x + 186, YA - 8, { size: 10, color: D.mute });
      return p;
    };
    const sceneA = () => {
      kit.box(ctx, 14, YA - 70, 18, 140, '#ced4da', D.line, 2);
      kit.txt(ctx, S.wall, 23, YA + 84, { size: 10, color: D.mute });
      kit.circle(ctx, 38, YA, 6, 'rgba(0,0,0,0)', D.metalDark, 2);
      const p1 = balance(40, false), hj = 240 + 20 + F * PXN;
      kit.line(ctx, 240, YA, hj, YA, D.metalDark, 3);
      const b2 = hj + 20 + F * PXN;
      kit.line(ctx, hj, YA, b2, YA, D.metalDark, 3);
      const p2 = balance(b2, true);
      kit.circle(ctx, hj, YA, 5, D.ink, null);
      const hx = b2 + 200;
      kit.line(ctx, hx, YA, hx + 12, YA, D.metalDark, 3);
      kit.box(ctx, hx + 12, YA - 18, 30, 36, '#f0c8a8', '#c49a7a', 10);
      kit.box(ctx, hx + 36, YA - 12, 40, 24, '#4a6fa5', null, 4);
      if (F > 0.05) {
        kit.arrow(ctx, hj, YA - 34, hj + F * 18, YA - 34, D.red, 2.5, 9);
        kit.arrow(ctx, hj, YA + 36, hj - F * 18, YA + 36, D.ac, 2.5, 9);
        kit.txt(ctx, c.t('F₂₁ (1-ге)', 'F₂₁ (on 1)'), hj + 8, YA - 50, { size: 11, color: D.red, align: 'left' });
        kit.txt(ctx, c.t('F₁₂ (2-ге)', 'F₁₂ (on 2)'), hj - 8, YA + 54, { size: 11, color: D.ac, align: 'right' });
      }
      const zo = { value: F, span: 1.2, minor: 0.1, major: 1, every: 0.5, fmt: (v: number) => c.n(v, 1), unit: S.N, min: 0, max: 5, fill: '#fff' };
      zoomScale(ctx, [60, 250, 330, 84], { ...zo, label: S.zoom1, spot: [p1 - 18, YA - 18, 36, 26] });
      zoomScale(ctx, [510, 250, 330, 84], { ...zo, label: S.zoom2, spot: [p2 - 18, YA - 18, 36, 26], reverse: true });
      kit.txt(ctx, S.cap1, 225, 352, { size: 11, color: D.mute });
      kit.txt(ctx, S.cap2, 675, 352, { size: 11, color: D.mute });
      kit.txt(ctx, '1', 140, YA + 36, { size: 13, weight: 700, color: D.mute }); kit.txt(ctx, '2', b2 + 100, YA + 36, { size: 13, weight: 700, color: D.mute });
      kit.txt(ctx, S.drag, 880, 30, { size: 11, color: D.mute, align: 'right' });
    };
    // ── two carts pushed apart by a spring
    const sceneB = () => {
      const r = carts(m1, m2, Math.min(t, TSHOT)), d0 = 0.06;
      kit.box(ctx, 60, TYB, 780, 10, '#ced4da', D.metalDark, 2);
      kit.box(ctx, XC - 0.6 * KB - 8, TYB + 10, 1.2 * KB + 16, 28, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: XC - 0.6 * KB, y: TYB + 10, from: -0.6, to: 0.6, px: KB, minor: 0.01, major: 0.1, side: -1, tick: 10, size: 9, fmt: (v) => c.n(Math.abs(v), 1) });
      const e1 = XC - d0 * KB / 2 - r.s1 * KB, e2 = XC + d0 * KB / 2 + r.s2 * KB;
      kit.spring(ctx, e1, TYB - 18, Math.min(e2, e1 + 50), TYB - 18, 7, 12, D.metalDark);
      trolley(ctx, e1 - 100, TYB, 100, 34, '#4f7cc9', `${c.n(m1, 1)} ${S.kg}`);
      trolley(ctx, e2, TYB, 100, 34, D.orange, `${c.n(m2, 1)} ${S.kg}`);
      for (const [x0, s, col] of [[e1, -r.s1, '#4f7cc9'], [e2, r.s2, D.orange]] as const) {
        const px = XC + s * KB;
        kit.line(ctx, x0, TYB - 40, px, TYB - 52, col, 2); kit.line(ctx, px, TYB - 52, px, TYB + 22, col, 1.5);
      }
      kit.txt(ctx, '1', e1 - 50, TYB - 64, { size: 13, weight: 700, color: '#4f7cc9' });
      kit.txt(ctx, '2', e2 + 50, TYB - 64, { size: 13, weight: 700, color: D.orange });
      kit.txt(ctx, S.m, XC + 0.6 * KB + 14, TYB + 24, { size: 10, color: D.mute });
      const peak = run || t ? c.n(carts(m1, m2, 0).F, 1) : '0,0'.replace(',', c.lang === 'kk' ? ',' : '.');
      readout(ctx, 30, 20, 170, `${S.peak} 1`, `${peak} ${S.N}`);
      readout(ctx, 700, 20, 170, `${S.peak} 2`, `${peak} ${S.N}`);
      if (t >= TSHOT) {
        kit.txt(ctx, S.flash, XC, 40, { size: 13, weight: 700, color: D.violet });
        const zr = { span: 0.12, minor: 0.01, major: 0.1, every: 0.05, fmt: (v: number) => c.n(Math.abs(v), 2), unit: S.m, min: -0.6, max: 0.6, fill: '#f3e3b9', pointer: 'full' as const };
        zoomScale(ctx, [80, 330, 300, 74], { ...zr, value: -r.s1, label: c.t('Көрсеткіш 1 (ұлғайтылған)', 'Pointer 1 (magnified)'), spot: [XC - r.s1 * KB - 18, TYB + 6, 36, 34] });
        zoomScale(ctx, [520, 330, 300, 74], { ...zr, value: r.s2, label: c.t('Көрсеткіш 2 (ұлғайтылған)', 'Pointer 2 (magnified)'), spot: [XC + r.s2 * KB - 18, TYB + 6, 36, 34] });
      }
    };
    c.view3d(() => ({ mode, F, m1, m2, t, run }));
    c.loop((dt) => {
      if (run && t < TSHOT) t = Math.min(TSHOT, t + dt * 0.5);
      st.begin();
      if (mode === 'A') sceneA(); else sceneB();
    });
    c.msg.say(S.start);
  },
});
