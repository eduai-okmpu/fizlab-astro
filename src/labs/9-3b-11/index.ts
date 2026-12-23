/** 9.3B-11 The electromagnetic spectrum: the wavelength of microwaves measured with a standing wave (λ = 2(x₂ − x₁)/n), c = λν checked and λ marked on the spectrum. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as M from '../_lib/QA-M';
import { C, BANDS, standing, lambdaFrom, toNode, GENS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрғын толқын әдісімен микротолқынның ұзындығын өлшеп, $c = λν$ қатынасын тексеру және микротолқындардың электромагниттік толқындар шкаласындағы орнын анықтау.',
    equipment: ['Жиілігі белгілі микротолқын генераторы мен рупорлы антенна', 'Металл шағылдырғыш пластина', 'Қабылдағыш зонд және микроамперметр', 'Миллиметрлік шкаласы бар өлшеуіш сызғыш'],
    theory: [
      'Барлық электромагниттік толқындар вакуумде (және ауада) бірдей жылдамдықпен таралады: $c ≈ 3·10^8$ м/с. Толқын ұзындығы мен жиілік байланысы: $$c = λν$$',
      'Толқын ұзындығы бойынша шкала: радиотолқындар ($λ > 1$ м), микротолқындар ($1$ мм – $1$ м), инфрақызыл сәуле, көрінетін жарық ($380$–$780$ нм), ультракүлгін, рентген және гамма-сәуле. Жиілік артқан сайын фотон энергиясы $E = hν$ артады.',
      'Генератор толқынын металл пластинаға бағыттаса, түскен және шағылған толқындар қосылып, тұрғын толқын түзеді. Пластинадан $λ/2$, $λ$, ${3λ}/2$ … қашықтықтарда өріс ең әлсіз (түйін), сондықтан зонд көрсетуі ең аз болады.',
      'Көршілес түйіндердің арақашықтығы $λ/2$. Араларында $n$ жарты толқын бар екі түйіннің орны $x_1$ мен $x_2$ болса: $$λ = {2(x_2 - x_1)}/n$$',
    ],
    steps: [
      'Генераторды таңдаңыз. Оның жиілігі $ν$ дисплейде көрсетілген.',
      'Зондты тінтуірмен немесе батырмалармен жылжытып, микроамперметр ең аз көрсететін орынды (түйінді) табыңыз. Оның орнын $x_1$ ұлғайтқыштан $1$ мм дәлдікпен оқыңыз.',
      'Зондты пластинаға қарай жылжыта отырып, тағы бірнеше минимумды санаңыз. Соңғы минимумның орнын $x_2$ және жарты толқындар санын $n$ жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз: кестеде $λ$ және $v = λν$ есептеледі, ал $λ$ шкалада белгіленеді.',
      'Барлық генераторлар үшін қайталап, $λ(1/ν)$ графигін қарастырыңыз.',
    ],
    questions: [
      'Әр генератор үшін $v = λν$ қандай болды? Ол $3·10^8$ м/с-қа жақын ба?',
      'Неге бір емес, бірнеше жарты толқынның ұзындығын өлшеген дәлірек?',
      'Сіз өлшеген толқындар шкаланың қай аймағына жатады? Олардан көрінетін жарықтың толқын ұзындығы шамамен неше есе үлкен?',
      '$λ(1/ν)$ графигі қандай болды? Оның еңісі нені көрсетеді?',
    ],
  },
  en: {
    aim: 'To measure the wavelength of microwaves by the standing-wave method, check that $c = λν$ and find where microwaves lie in the electromagnetic spectrum.',
    equipment: ['A microwave generator of known frequency with a horn aerial', 'A metal reflecting plate', 'A probe receiver and a microammeter', 'A measuring rule with millimetre marks'],
    theory: [
      'All electromagnetic waves travel through a vacuum (and air) at the same speed $c ≈ 3·10^8$ m/s. The wavelength and the frequency are related by $$c = λν$$',
      'The bands by wavelength are radio waves ($λ > 1$ m), microwaves ($1$ mm – $1$ m), infrared, visible light ($380$–$780$ nm), ultraviolet, X-rays and gamma rays. The higher the frequency, the larger the photon energy $E = hν$.',
      'When the wave from the generator falls on a metal plate, the incident and reflected waves add up to a standing wave. At distances $λ/2$, $λ$, ${3λ}/2$ … from the plate the field is weakest (a node), so the probe reading is smallest.',
      'Neighbouring nodes are $λ/2$ apart. If two nodes at $x_1$ and $x_2$ have $n$ half-waves between them, $$λ = {2(x_2 - x_1)}/n$$',
    ],
    steps: [
      'Choose a generator. Its frequency $ν$ is shown on the display.',
      'Move the probe with the mouse or the buttons and find a place where the microammeter reads least (a node). Read its position $x_1$ in the magnifier to $1$ mm.',
      'Moving the probe towards the plate, count several more minima. Enter the position of the last one $x_2$ and the number of half-waves $n$.',
      'Press "Record in the table": it works out $λ$ and $v = λν$, and marks $λ$ on the spectrum.',
      'Repeat for every generator and look at the graph of $λ$ against $1/ν$.',
    ],
    questions: [
      'What was $v = λν$ for each generator? Is it close to $3·10^8$ m/s?',
      'Why is it more accurate to measure several half-waves than one?',
      'Which band of the spectrum do your waves belong to? Roughly how many times longer are they than visible light?',
      'What did the graph of $λ$ against $1/ν$ look like? What does its slope show?',
    ],
  },
};

const W = 900, H = 500, X0 = 40, X1 = 860, LMAX = 4, LMIN = -14, BY = 44, BH = 34;
const RX = 120, PXC = 12, RCM = 60, BENCH = 268;
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const p10 = (e: number) => '10' + String(e).split('').map((ch) => SUP[ch] ?? ch).join('');
const X = (l: number) => X0 + ((LMAX - Math.log10(l)) / (LMAX - LMIN)) * (X1 - X0);
const RAIN = ['#7a3fc8', '#2b4bd8', '#1c9cc4', '#2f9e44', '#e8c100', '#f07a1a', '#e0312a'];
const COLORS = ['#2f6fdf', '#2b8a3e', '#d9480f', '#7048e8'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электромагниттік толқындар шкаласы; микротолқын генераторы, металл пластина, жылжымалы зонд, сызғыш, микроамперметр және ұлғайтқыш', gen: 'Генератор', l1: '← 1 мм', r1: '1 мм →', l10: '← 1 см', r10: '1 см →', x1: 'Бірінші минимум x₁', x2: 'Соңғы минимум x₂', n: 'Жарты толқындар саны n', need: 'x₁ < x₂ орындарын см-мен және бүтін n санын жазыңыз.', ok: (v: string) => `Дұрыс! v = λν = ${v}·10⁸ м/с.`, badR: 'Бұл орындар минимумға дәл келмейді. Микроамперметр ең аз көрсететін нүктені табыңыз.', badN: (l: string) => `Орындар дұрыс, бірақ λ дәл емес (≈ ${l} см): жарты толқындар санын n қайта санаңыз.`, spec: 'Жиілік ν, Гц', lam: 'Толқын ұзындығы λ, м', horn: 'генератор', plate: 'металл пластина', probe: 'зонд', meter: 'Микроамперметр', lens: 'Ұлғайтқыш: зонд көрсеткіші', disp: 'Генератор жиілігі', drag: 'Зондты тінтуірмен жылжытыңыз', col: { n: '№', g: 'Генератор', f: 'ν, ГГц', x1: 'x₁, см', x2: 'x₂, см', k: 'n', l: 'λ, см', v: 'v = λν, 10⁸ м/с', c1: 'Минимумдар', c2: 'λ' }, chart: 'Толқын ұзындығының 1/ν шамасына тәуелділігі' },
      { scene: 'The electromagnetic spectrum; a microwave generator, a metal plate, a sliding probe, a rule, a microammeter and a magnifier', gen: 'Generator', l1: '← 1 mm', r1: '1 mm →', l10: '← 1 cm', r10: '1 cm →', x1: 'First minimum x₁', x2: 'Last minimum x₂', n: 'Number of half-waves n', need: 'Enter the positions x₁ < x₂ in cm and a whole number n.', ok: (v: string) => `Correct! v = λν = ${v}·10⁸ m/s.`, badR: 'These positions are not at minima. Find where the microammeter reads least.', badN: (l: string) => `The positions are right, but λ is off (≈ ${l} cm): count the half-waves n again.`, spec: 'Frequency ν, Hz', lam: 'Wavelength λ, m', horn: 'generator', plate: 'metal plate', probe: 'probe', meter: 'Microammeter', lens: 'Magnifier: the probe pointer', disp: 'Generator frequency', drag: 'Drag the probe with the mouse', col: { n: 'No.', g: 'Generator', f: 'ν, GHz', x1: 'x₁, cm', x2: 'x₂, cm', k: 'n', l: 'λ, cm', v: 'v = λν, 10⁸ m/s', c1: 'Minima', c2: 'λ' }, chart: 'Wavelength against 1/ν' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = c.t('см', 'cm');
    let gi = 3, xp = kit.rand(55, 59, 0.1), x = 20, ph = 0;
    const lamCm = () => (C / GENS[gi].f) * 100;
    const marks: { gi: number; l: number }[] = [];
    const move = (d: number) => { x = Math.round(kit.clamp(x + d, 0, xp - 0.5) * 10) / 10; };
    const gSel = c.select<string>({ label: S.gen, options: GENS.map((g, i) => ({ value: String(i), text: `${g[c.lang]} (${c.n(g.f / 1e9, 2)} ${c.t('ГГц', 'GHz')})` })), value: String(gi), onChange: (v) => { gi = Number(v); } });
    const bs = [[S.l10, -1], [S.l1, -0.1], [S.r1, 0.1], [S.r10, 1]] as const;
    const moveBs = bs.map(([t, d]) => c.button(t, () => move(d)));
    const e1 = c.entry({ label: S.x1, unit: cm }), e2 = c.entry({ label: S.x2, unit: cm }), nE = c.entry({ label: S.n, unit: '', width: '4em' });
    type Row = { gi: number; x1: number; x2: number; n: number; okR: boolean; okL: boolean };
    const recB = c.button(c.w.record, () => {
      const x1 = e1.read(), x2 = e2.read(), n = nE.read();
      if (x1 === null || x2 === null || n === null || x2 <= x1 || n < 1 || n !== Math.round(n)) { c.msg.say(S.need); return; }
      const L = lamCm(), okR = toNode(x1, xp, L) <= 0.12 && toNode(x2, xp, L) <= 0.12;
      const l = lambdaFrom(x1, x2, n), okL = okR && Math.abs(l - L) <= 0.04 * L;
      table.add({ gi, x1, x2, n, okR, okL });
      marks.push({ gi, l });
      pts[gi].points.push([1e9 / GENS[gi].f, l]); chart.draw();
      c.msg.say(!okR ? S.badR : !okL ? S.badN(c.n(L, 2)) : S.ok(c.n((l / 100) * GENS[gi].f / 1e8, 2)));
      c.result({ generator: GENS[gi].id, f_GHz: GENS[gi].f / 1e9, x1_cm: x1, x2_cm: x2, n, lambda_cm: l, v_m_s: (l / 100) * GENS[gi].f });
    }, 'pri');
    c.panel(c.group('', gSel.el, c.acts(...moveBs)), c.group('', e1.el, e2.el, nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GENS[r.gi][c.lang] },
      { head: S.col.f, cell: (r) => c.n(GENS[r.gi].f / 1e9, 2) },
      { head: S.col.x1, cell: (r) => c.n(r.x1, 1) },
      { head: S.col.x2, cell: (r) => c.n(r.x2, 1) },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.l, cell: (r) => c.n(lambdaFrom(r.x1, r.x2, r.n), 2) },
      { head: S.col.v, cell: (r) => c.n((lambdaFrom(r.x1, r.x2, r.n) / 100) * GENS[r.gi].f / 1e8, 2) },
      { head: S.col.c1, cell: (r) => (r.okR ? '✓' : '✗') },
      { head: S.col.c2, cell: (r) => (r.okL ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/ν, нс', '1/ν, ns'), yLabel: c.t('λ, см', 'λ, cm'), x: [0, 0.45], y: [0, 14], legend: true });
    chart.add({ name: 'λ = c/ν', color: D.mute, points: [[0, 0], [0.45, 0.45e-9 * C * 100]], dash: [5, 4] });
    const pts = GENS.map((g, i) => chart.add({ name: g[c.lang], color: COLORS[i], points: [], dots: true }));

    const XB = (v: number) => RX + v * PXC;
    E.drag(st, (px, py) => py > BENCH - 110 && py < BENCH + 40 && Math.abs(px - XB(x)) < 30, (px) => { x = Math.round(kit.clamp((px - RX) / PXC, 0, xp - 0.5) * 10) / 10; });
    const ruler = () => {
      kit.box(ctx, RX - 10, BENCH, RCM * PXC + 20, 30, '#f6ecd0', D.woodDark, 2);
      for (const v of M.tickValues(0, RCM, 0.1)) {
        const maj = M.onStep(v, 1), mid = !maj && M.onStep(v, 0.5), L = maj ? (M.onStep(v, 5) ? 13 : 10) : mid ? 7 : 4;
        if (!maj && !mid) continue;
        kit.line(ctx, XB(v), BENCH, XB(v), BENCH + L, D.ink, maj ? 1 : 0.7);
        if (M.onStep(v, 5)) kit.txt(ctx, String(v), XB(v), BENCH + 22, { size: 10 });
      }
    };

    c.view3d(() => ({ g: GENS[gi], lam: lamCm(), xp, x, ph }));
    c.loop((dt) => {
      ph = (ph + dt * 2) % 1;
      const L = lamCm(), read = 100 * (0.03 + 0.97 * standing((xp - x) / 100, L / 100));
      st.begin();
      // spectrum: frequency axis above, bands, wavelength axis below, measured marks
      for (let e = 4; e <= 22; e += 2) { const xx = X(C / 10 ** e); if (xx >= X0 && xx <= X1) { kit.line(ctx, xx, BY - 6, xx, BY, D.mute, 1); kit.txt(ctx, p10(e), xx, BY - 14, { size: 10, color: D.mute }); } }
      kit.txt(ctx, S.spec, X0, BY - 30, { size: 11, weight: 600, align: 'left' });
      BANDS.forEach((b, k) => {
        const hi = k === 0 ? 10 ** LMAX : BANDS[k - 1].min, lo = b.min || 10 ** LMIN, xa = X(hi), xb = X(lo);
        if (b.id === 'vis') { for (let j = 0; j < 7; j++) { ctx.fillStyle = RAIN[j]; ctx.fillRect(xb + ((xa - xb) * j) / 7, BY, (xa - xb) / 7 + 0.5, BH); } kit.txt(ctx, b[c.lang], (xa + xb) / 2 + 6, BY - 30, { size: 11, weight: 600, align: 'left', bg: 'rgba(255,255,255,0.9)' }); kit.line(ctx, (xa + xb) / 2, BY - 2, (xa + xb) / 2 + 6, BY - 24, D.ink, 1); return; }
        ctx.fillStyle = b.color; ctx.fillRect(xa, BY, xb - xa, BH);
        kit.txtWrap(ctx, b[c.lang], (xa + xb) / 2, BY + (xb - xa < 90 ? 11 : 17), xb - xa - 6, { size: 11, weight: 600, lineH: 12 });
      });
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.strokeRect(X0, BY, X1 - X0, BH);
      for (let e = LMAX; e >= LMIN; e--) { const xx = X(10 ** e); kit.line(ctx, xx, BY + BH, xx, BY + BH + (e % 2 ? 4 : 8), D.ink, 1); if (!(e % 2)) kit.txt(ctx, p10(e), xx, BY + BH + 17, { size: 10 }); }
      kit.txt(ctx, S.lam, X1, BY + BH + 32, { size: 11, weight: 600, align: 'right' });
      const gx = X(L / 100);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(gx, BY + BH + 2); ctx.lineTo(gx - 6, BY + BH + 12); ctx.lineTo(gx + 6, BY + BH + 12); ctx.closePath(); ctx.fill();
      for (const m of marks) kit.circle(ctx, X(m.l / 100), BY + BH / 2, 4, COLORS[m.gi], '#fff', 1.5);
      // the bench: horn, wave arrows, plate, rule and the probe
      kit.box(ctx, 34, BENCH - 70, 50, 44, '#596070', null, 4);
      ctx.fillStyle = '#868e96'; ctx.beginPath(); ctx.moveTo(84, BENCH - 62); ctx.lineTo(112, BENCH - 82); ctx.lineTo(112, BENCH - 14); ctx.lineTo(84, BENCH - 34); ctx.closePath(); ctx.fill();
      kit.txt(ctx, S.horn, 60, BENCH - 84, { size: 11, color: D.mute });
      for (let k = 0; k < 6; k++) { const ax = 130 + ((k + ph) / 6) * (XB(xp) - 150); kit.arrow(ctx, ax, BENCH - 60, ax + 16, BENCH - 60, 'rgba(29,43,216,0.35)', 1.6, 6); }
      kit.box(ctx, XB(xp), BENCH - 110, 8, 108, '#adb5bd', D.metalDark, 1);
      kit.txt(ctx, S.plate, XB(xp) + 4, BENCH - 120, { size: 11, color: D.mute });
      const pxp = XB(x);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(pxp, BENCH); ctx.lineTo(pxp, 328); ctx.lineTo(150, 328); ctx.lineTo(150, 344); ctx.stroke();
      ruler();
      kit.line(ctx, pxp, BENCH - 46, pxp, BENCH - 2, D.metalDark, 3);
      kit.box(ctx, pxp - 4, BENCH - 66, 8, 22, '#343a40', null, 2);
      kit.line(ctx, pxp, BENCH - 66, pxp, BENCH - 82, D.ink, 2);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(pxp, BENCH); ctx.lineTo(pxp - 5, BENCH - 8); ctx.lineTo(pxp + 5, BENCH - 8); ctx.closePath(); ctx.fill();
      kit.txt(ctx, S.probe, pxp, BENCH - 92, { size: 11, color: D.mute });
      kit.txt(ctx, S.drag, XB(RCM) + 10, BENCH + 44, { size: 11, color: D.mute, align: 'right' });
      // meter, magnifier, generator display
      kit.box(ctx, 40, 344, 220, 146, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, S.meter, 50, 358, { size: 11, color: D.mute, align: 'left' });
      M.dialFace(ctx, 150, 426, 52, read, { max: 100, minor: 2, major: 20, fmt: (v) => String(v), unit: c.t('мкА', 'µA') });
      M.zoomScale(ctx, [300, 366, 300, 70], { value: x, span: 3, minor: 0.1, major: 1, fmt: (v) => c.n(v, 0), unit: cm, label: S.lens, spot: [pxp - 18, BENCH - 4, 36, 34], min: 0, max: RCM });
      kit.box(ctx, 640, 344, 240, 146, '#fbfcfd', D.rule, 8);
      E.lcd(ctx, 760, 390, 190, `${c.n(GENS[gi].f / 1e9, 2)} ${c.t('ГГц', 'GHz')}`, { size: 18, label: S.disp });
      kit.txt(ctx, GENS[gi][c.lang], 760, 428, { size: 13, weight: 600 });
      kit.txt(ctx, `c = 3·10⁸ ${c.t('м/с', 'm/s')}`, 760, 456, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Зондты жылжытып, микроамперметр ең аз көрсететін орындарды табыңыз.', 'Move the probe and find the places where the microammeter reads least.'));
  },
});
